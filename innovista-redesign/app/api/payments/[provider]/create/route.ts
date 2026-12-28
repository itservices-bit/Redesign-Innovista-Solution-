import { NextResponse } from "next/server";
import { createRegistry, getAdapter, isProviderEnabled } from "@/app/lib/payments/registry";
import { razorpayProvider } from "@/app/lib/payments/razorpay";
import { cashfreeProvider } from "@/app/lib/payments/cashfree";
import { paypalProvider } from "@/app/lib/payments/paypal";
import { stripeProvider } from "@/app/lib/payments/stripe";
import { getOrder, updateOrder } from "@/app/lib/payments/store";
import type { PaymentProviderName } from "@/app/lib/payments/types";

const registry = createRegistry({
  razorpay: razorpayProvider,
  cashfree: cashfreeProvider,
  paypal: paypalProvider,
  stripe: stripeProvider,
});

type CreatePaymentRequest = {
  orderId: string;
  provider?: string;
};

export async function POST(
  request: Request,
  { params }: { params: Promise<{ provider: string }> }
): Promise<Response> {
  try {
    const { provider: providerName } = await params;
    const { orderId } = (await request.json()) as CreatePaymentRequest;

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required." }, { status: 400 });
    }

    const name = (providerName ?? "razorpay") as PaymentProviderName;

    if (!isProviderEnabled(name)) {
      return NextResponse.json({ error: `Payment provider "${name}" is not enabled.` }, { status: 403 });
    }

    const adapter = getAdapter(registry, name);
    if (!adapter) {
      return NextResponse.json({ error: `Payment provider "${name}" is not available.` }, { status: 503 });
    }

    const order = await getOrder(orderId);
    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    if (order.status !== "CREATED") {
      return NextResponse.json({ error: `Order is already ${order.status}.` }, { status: 409 });
    }

    const result = await adapter.createPayment({
      orderId: order.id,
      amountCents: order.amountCents,
      currency: order.currency,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      website: order.website,
      serviceSlug: order.service.toLowerCase().replace(/\s+/g, "-"),
      planId: order.plan.toLowerCase().replace(/\s+/g, "-"),
    });

    // Update order with provider details
    await updateOrder(order.id, {
      status: "PENDING",
      providerOrderId: result.providerOrderId,
    });

    return NextResponse.json({
      orderId: order.id,
      providerOrderId: result.providerOrderId,
      providerKey: result.providerKey,
      providerSubscriptionId: result.providerSubscriptionId,
      checkoutUrl: result.checkoutUrl,
      amount: result.amount,
      currency: result.currency,
    });
  } catch (error) {
    console.error("Payment create error:", error instanceof Error ? error.message : String(error));
    return NextResponse.json({ error: "Payment creation failed. Please try again." }, { status: 500 });
  }
}
