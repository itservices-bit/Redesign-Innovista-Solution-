import { NextResponse } from "next/server";
import { getServiceData, type Plan } from "../../lib/services-data";
import { isValidPhone, normalizePhone } from "../../lib/phone";
import { createOrder, type Order } from "../../lib/payments/store";

type OrderRequest = {
  serviceSlug: string;
  planId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  website?: string;
  terms: boolean;
  provider?: string;
};

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateWebsite(website?: string): boolean {
  if (!website) return true;
  try {
    const url = website.match(/^https?:\/\//i) ? website : `https://${website}`;
    return /^https?:$/.test(new URL(url).protocol);
  } catch {
    return false;
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as OrderRequest;
    const { serviceSlug, planId, customerName, customerEmail, customerPhone, website, terms, provider = "razorpay" } = body;

    // Validate required fields
    if (!serviceSlug || !planId) {
      return NextResponse.json({ error: "Service and plan are required." }, { status: 400 });
    }
    if (!customerName || customerName.trim().length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!validateEmail(customerEmail)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!isValidPhone(customerPhone)) {
      return NextResponse.json({ error: "Include your country code, for example +91 98765 43210." }, { status: 400 });
    }
    if (!validateWebsite(website)) {
      return NextResponse.json({ error: "Enter a valid website, such as example.com." }, { status: 400 });
    }
    if (!terms) {
      return NextResponse.json({ error: "Please accept the Terms and Refund Policy to continue." }, { status: 400 });
    }

    // Compute amount ON THE SERVER from services-data (never trust client amount)
    const service = getServiceData(serviceSlug);
    if (!service) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    const plan: Plan | undefined = service.plans.find((p) => p.id === planId);
    if (!plan) {
      return NextResponse.json({ error: "Plan not found." }, { status: 404 });
    }

    const amountCents = Math.round(plan.priceUsd * 100);
    const currency = "USD";

    // Create order
    const order: Order = await createOrder({
      service: service.name,
      plan: plan.name,
      amountCents,
      currency,
      status: "CREATED",
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: normalizePhone(customerPhone),
      website: website?.trim(),
      provider,
    });

    return NextResponse.json({
      orderId: order.id,
      amount: plan.priceUsd,
      currency,
      status: order.status,
    });
  } catch (error) {
    console.error("Orders API error:", error instanceof Error ? error.message : String(error));
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
