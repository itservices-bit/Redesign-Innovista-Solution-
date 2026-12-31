import { NextResponse } from "next/server";
import { processProviderWebhook } from "@/app/lib/payments/webhook";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ provider: string }> }
): Promise<Response> {
  try {
    const { provider: providerName } = await params;
    const result = await processProviderWebhook(providerName ?? "razorpay", await request.text(), request.headers);

    if (result.error) {
      return NextResponse.json({ error: result.error.message }, { status: result.error.status });
    }

    return NextResponse.json({ received: true, duplicate: result.duplicate, orderId: result.orderId, status: result.status });
  } catch (error) {
    console.error("Webhook error:", error instanceof Error ? error.message : String(error));
    return NextResponse.json({ error: "Webhook processing failed." }, { status: 400 });
  }
}
