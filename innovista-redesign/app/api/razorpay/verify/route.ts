import { NextResponse } from "next/server";
import { verifyRazorpayPayment, fetchRazorpaySubscription } from "@/app/lib/payments/razorpay";
import { findOrderBySubscriptionId, getOrder, updateOrder } from "@/app/lib/payments/store";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const paymentId = body?.razorpay_payment_id as string | undefined;
    const subscriptionId = body?.razorpay_subscription_id as string | undefined;
    const orderId = body?.razorpay_order_id as string | undefined;
    const signature = body?.razorpay_signature as string | undefined;

    if (!paymentId || !signature) {
      return NextResponse.json({ error: "Missing payment verification data." }, { status: 400 });
    }
    if (!subscriptionId && !orderId) {
      return NextResponse.json({ error: "Missing payment verification data." }, { status: 400 });
    }

    const valid = await verifyRazorpayPayment({ paymentId, subscriptionId, orderId, signature });
    if (!valid) {
      return NextResponse.json({ error: "Payment signature verification failed." }, { status: 400 });
    }

    // Resolve the internal order server-side; never trust the redirect.
    const order = subscriptionId ? await findOrderBySubscriptionId(subscriptionId) : (orderId ? await getOrder(orderId) : undefined);
    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    // Idempotent: an already-verified payment is not an error.
    if (order.status === "PAID") {
      return NextResponse.json({ verified: true, orderId: order.id, subscriptionId: order.subscriptionId, status: "PAID" });
    }

    // Best-effort server-side confirmation of the Razorpay subscription state.
    if (subscriptionId) {
      try {
        const subscription = await fetchRazorpaySubscription(subscriptionId);
        if (subscription.status === "halted" || subscription.status === "cancelled" || subscription.status === "expired") {
          await updateOrder(order.id, { status: "CANCELLED", providerPaymentId: paymentId });
          return NextResponse.json({ verified: false, orderId: order.id, status: "CANCELLED" }, { status: 409 });
        }
      } catch {
        // If Razorpay cannot be reached, the signature verification still stands.
      }
    }

    const updated = await updateOrder(order.id, { status: "PAID", providerPaymentId: paymentId });
    if (!updated) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    return NextResponse.json({ verified: true, orderId: order.id, subscriptionId: order.subscriptionId, status: "PAID" });
  } catch {
    return NextResponse.json({ error: "Payment verification failed." }, { status: 400 });
  }
}
