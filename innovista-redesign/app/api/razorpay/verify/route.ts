import crypto from "node:crypto";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const paymentId = body?.razorpay_payment_id as string;
  const subscriptionId = body?.razorpay_subscription_id as string;
  const signature = body?.razorpay_signature as string;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!paymentId || !subscriptionId || !signature || !secret) return NextResponse.json({ error: "Missing payment verification data." }, { status: 400 });
  const expected = crypto.createHmac("sha256", secret).update(`${paymentId}|${subscriptionId}`).digest("hex");
  const valid = expected.length === signature.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  return valid ? NextResponse.json({ verified: true }) : NextResponse.json({ error: "Payment signature verification failed." }, { status: 400 });
}
