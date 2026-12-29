import { NextResponse } from "next/server";
import { verifyRazorpayPayment } from "@/app/lib/payments/razorpay";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const paymentId = body?.razorpay_payment_id as string;
    const subscriptionId = body?.razorpay_subscription_id as string;
    const orderId = body?.razorpay_order_id as string;
    const signature = body?.razorpay_signature as string;

    if (!paymentId || !signature) {
      return NextResponse.json({ error: "Missing payment verification data." }, { status: 400 });
    }

    const reference = subscriptionId || orderId;
    if (!reference) {
      return NextResponse.json({ error: "Missing payment verification data." }, { status: 400 });
    }

    const valid = await verifyRazorpayPayment({ paymentId, subscriptionId, orderId, signature });
    return valid ? NextResponse.json({ verified: true }) : NextResponse.json({ error: "Payment signature verification failed." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Payment verification failed." }, { status: 400 });
  }
}
