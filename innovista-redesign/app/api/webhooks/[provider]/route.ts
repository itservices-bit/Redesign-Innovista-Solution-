import { NextResponse } from "next/server";
import { createRegistry, getAdapter, isProviderEnabled } from "@/app/lib/payments/registry";
import { razorpayProvider } from "@/app/lib/payments/razorpay";
import { cashfreeProvider } from "@/app/lib/payments/cashfree";
import { paypalProvider } from "@/app/lib/payments/paypal";
import { stripeProvider } from "@/app/lib/payments/stripe";
import { isWebhookEventProcessed, markWebhookEventProcessed, updateOrder } from "@/app/lib/payments/store";
import type { PaymentProviderName } from "@/app/lib/payments/types";

const registry = createRegistry({
  razorpay: razorpayProvider,
  cashfree: cashfreeProvider,
  paypal: paypalProvider,
  stripe: stripeProvider,
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ provider: string }> }
): Promise<Response> {
  try {
    const { provider: providerName } = await params;
    const name = (providerName ?? "razorpay") as PaymentProviderName;

    if (!isProviderEnabled(name)) {
      return NextResponse.json({ error: `Payment provider "${name}" is not enabled.` }, { status: 403 });
    }

    const adapter = getAdapter(registry, name);
    if (!adapter) {
      return NextResponse.json({ error: `Payment provider "${name}" is not available.` }, { status: 503 });
    }

    // Read the RAW body for signature verification
    const rawBody = await request.text();
    const headers = request.headers;

    // Verify signature in the adapter
    const event = await adapter.handleWebhook(rawBody, headers);

    // Dedupe through webhook_events
    if (await isWebhookEventProcessed(event.providerPaymentId)) {
      return NextResponse.json({ received: true, duplicate: true });
    }
    await markWebhookEventProcessed(event.providerPaymentId);

    // Update order status - never mark PAID from client redirect, only from webhook
    const updated = await updateOrder(event.orderId, {
      status: event.status,
    });

    if (!updated) {
      console.error(`Webhook: order ${event.orderId} not found for provider ${name}`);
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    return NextResponse.json({ received: true, orderId: event.orderId, status: event.status });
  } catch (error) {
    console.error("Webhook error:", error instanceof Error ? error.message : String(error));
    return NextResponse.json({ error: "Webhook processing failed." }, { status: 400 });
  }
}
