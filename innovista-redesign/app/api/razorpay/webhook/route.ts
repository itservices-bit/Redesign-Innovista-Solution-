import { NextResponse } from "next/server";
import { processProviderWebhook } from "@/app/lib/payments/webhook";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const result = await processProviderWebhook("razorpay", rawBody, request.headers);

  if (result.error) {
    return NextResponse.json({ error: result.error.message }, { status: result.error.status });
  }

  return NextResponse.json({ received: true, duplicate: result.duplicate, orderId: result.orderId, status: result.status });
}
