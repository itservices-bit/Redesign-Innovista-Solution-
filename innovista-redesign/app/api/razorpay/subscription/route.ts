import { NextResponse } from "next/server";
import { razorpayProvider } from "@/app/lib/payments/razorpay";
import { getServiceData, type Plan } from "@/app/lib/services-data";
import { isValidPhone } from "@/app/lib/phone";
import { createOrder, updateOrder, findOrderByCustomerServicePlan } from "@/app/lib/payments/store";

type SubscriptionRequest = {
  planId: string;
  serviceSlug: string;
  oneTime?: boolean;
  customer: {
    name?: string;
    email?: string;
    phone?: string;
    website?: string;
    billingCountry?: string;
  };
};

function validateWebsite(website?: string): boolean {
  if (!website) return true;
  try {
    const url = website.match(/^https?:\/\//i) ? website : `https://${website}`;
    return /^https?:$/.test(new URL(url).protocol);
  } catch {
    return false;
  }
}

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as SubscriptionRequest | null;
    const planId = body?.planId;
    const serviceSlug = body?.serviceSlug;
    const oneTime = body?.oneTime === true;
    const customer = body?.customer ?? {};

    if (!serviceSlug || typeof planId !== "string" || planId.trim().length === 0) {
      return errorResponse("Service and plan are required.", 400);
    }

    const name = typeof customer.name === "string" ? customer.name.trim() : "";
    const email = typeof customer.email === "string" ? customer.email.trim() : "";
    const phone = typeof customer.phone === "string" ? customer.phone.trim() : "";
    const website = typeof customer.website === "string" ? customer.website.trim() : "";

    if (name.length < 2) {
      return errorResponse("Please enter your name.", 400);
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return errorResponse("Please enter a valid email address.", 400);
    }
    if (phone && !isValidPhone(phone)) {
      return errorResponse("Please enter a valid phone number with country code.", 400);
    }
    if (website && !validateWebsite(website)) {
      return errorResponse("Enter a valid website, such as example.com.", 400);
    }

    // Service and plan are validated on the server from the source of truth;
    // the frontend is never trusted for pricing or plan identity.
    const service = getServiceData(serviceSlug);
    if (!service) {
      return errorResponse("Service not found.", 404);
    }

    const plan: Plan | undefined = service.plans.find((p) => p.id === planId);
    if (!plan) {
      return errorResponse("Plan not found.", 404);
    }

    const amountCents = Math.round(plan.priceUsd * 100);
    const currency = "USD";

    // Idempotency: never create duplicate subscriptions for the same customer,
    // service, and plan while an order is pending or already paid.
    const existing = await findOrderByCustomerServicePlan(service.name, plan.name, email);
    if (existing) {
      return NextResponse.json({
        orderId: existing.id,
        subscriptionId: existing.subscriptionId ?? undefined,
        keyId: process.env.RAZORPAY_TEST_KEY_ID || process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_API_KEY_ID,
        currency: existing.currency,
        amount: existing.amountCents,
        duplicate: true,
        status: existing.status,
      });
    }

    const order = await createOrder({
      service: service.name,
      plan: plan.name,
      amountCents,
      currency,
      status: "CREATED",
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      website: website || undefined,
      provider: "razorpay",
    });

    const result = await razorpayProvider.createPayment({
      orderId: order.id,
      amountCents,
      currency,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      website,
      serviceSlug,
      planId,
      isSubscription: !oneTime,
    });

    if (!oneTime && !result.providerSubscriptionId) {
      await updateOrder(order.id, { status: "FAILED" });
      return errorResponse("Razorpay did not return a subscription.", 502);
    }

    if (oneTime && result.providerOrderId) {
      await updateOrder(order.id, { status: "PENDING", providerOrderId: result.providerOrderId });
    } else if (!oneTime) {
      await updateOrder(order.id, {
        status: "PENDING",
        subscriptionId: result.providerSubscriptionId,
      });
    }

    return NextResponse.json({
      orderId: order.id,
      subscriptionId: result.providerSubscriptionId ?? undefined,
      keyId: result.providerKey,
      currency: result.currency,
      amount: result.amount,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Razorpay could not create the subscription.";
    if (message.includes("not configured")) {
      return errorResponse(message, 503);
    }
    console.error("Razorpay subscription error:", message);
    return errorResponse(message, 502);
  }
}
