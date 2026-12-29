import { NextResponse } from "next/server";
import { razorpayProvider, getRazorpayPlanExpectation } from "@/app/lib/payments/razorpay";
import { isValidPhone } from "@/app/lib/phone";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const planId = body?.planId as string;
    const serviceSlug = body?.serviceSlug as string;
    const oneTime = body?.oneTime === true;
    const customer = body?.customer;

    let websiteIsValid = !customer?.website;
    try {
      const website = customer?.website?.match(/^https?:\/\//i) ? customer.website : `https://${customer?.website}`;
      if (customer?.website) websiteIsValid = /^https?:$/.test(new URL(website).protocol);
    } catch { websiteIsValid = false; }
    const phoneIsValid = !customer?.phone || (typeof customer?.phone === "string" && isValidPhone(customer.phone));
    const emailIsValid = typeof customer?.email === "string" && /^\S+@\S+\.\S+$/.test(customer.email);

    if (
      !serviceSlug || !planId ||
      typeof customer?.name !== "string" || customer.name.trim().length < 2 ||
      !emailIsValid || !phoneIsValid || !websiteIsValid
    ) {
      return NextResponse.json({ error: "Please provide valid checkout details." }, { status: 400 });
    }

    const expectation = getRazorpayPlanExpectation(serviceSlug, planId);
    if (!expectation) {
      return NextResponse.json({ error: "Plan not found." }, { status: 404 });
    }

    const result = await razorpayProvider.createPayment({
      orderId: `rcpt_${Date.now()}`,
      amountCents: expectation.amountCents,
      currency: expectation.currency,
      customerName: customer.name,
      customerEmail: customer.email,
      customerPhone: customer.phone ?? "",
      website: customer.website ?? "",
      serviceSlug,
      planId,
      isSubscription: !oneTime,
      billingCountry: customer?.billingCountry,
    });

    return NextResponse.json({
      orderId: result.providerOrderId ?? undefined,
      subscriptionId: result.providerSubscriptionId ?? undefined,
      keyId: result.providerKey,
      currency: result.currency,
      amount: result.amount / 100,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Razorpay could not create the subscription.";
    const status = message.includes("not configured") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
