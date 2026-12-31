import type { PaymentProviderName, OrderStatus } from "./types";
import { createRegistry, getAdapter, isProviderEnabled } from "./registry";
import { razorpayProvider } from "./razorpay";
import { cashfreeProvider } from "./cashfree";
import { paypalProvider } from "./paypal";
import { stripeProvider } from "./stripe";
import { isWebhookEventProcessed, markWebhookEventProcessed, findOrderBySubscriptionId, getOrder, updateOrder } from "./store";

const registry = createRegistry({
  razorpay: razorpayProvider,
  cashfree: cashfreeProvider,
  paypal: paypalProvider,
  stripe: stripeProvider,
});

export type WebhookOutcome = {
  received?: boolean;
  duplicate?: boolean;
  orderId?: string;
  status?: OrderStatus;
  error?: { status: number; message: string };
};

export async function processProviderWebhook(providerName: string, rawBody: string, headers: Headers): Promise<WebhookOutcome> {
  const name = (providerName ?? "razorpay") as PaymentProviderName;

  if (!isProviderEnabled(name)) {
    return { error: { status: 403, message: `Payment provider "${name}" is not enabled.` } };
  }

  const adapter = getAdapter(registry, name);
  if (!adapter) {
    return { error: { status: 503, message: `Payment provider "${name}" is not available.` } };
  }

  // Signature verification happens in the adapter against the RAW body
  const event = await adapter.handleWebhook(rawBody, headers);

  // Idempotency: duplicate Razorpay events must not create duplicate records/receipts
  if (await isWebhookEventProcessed(name, event.eventId)) {
    return { received: true, duplicate: true };
  }
  await markWebhookEventProcessed(name, event.eventId);

  // Resolve the internal order: subscriptions are keyed by Razorpay subscription id
  const order = event.subscriptionId
    ? await findOrderBySubscriptionId(event.subscriptionId)
    : event.orderId
      ? await getOrder(event.orderId)
      : undefined;

  if (!order) {
    return { error: { status: 404, message: "Order not found." } };
  }

  const updated = await updateOrder(order.id, {
    status: event.status,
    ...(event.providerPaymentId ? { providerPaymentId: event.providerPaymentId } : {}),
  });

  if (!updated) {
    return { error: { status: 404, message: "Order not found." } };
  }

  return { received: true, orderId: order.id, status: updated.status };
}
