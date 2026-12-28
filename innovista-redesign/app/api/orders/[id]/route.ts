import { NextResponse } from "next/server";
import { getOrder } from "@/app/lib/payments/store";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  try {
    const { id } = await params;
    const order = await getOrder(id);

    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    return NextResponse.json({
      orderId: order.id,
      status: order.status,
      amount: order.amountCents / 100,
      currency: order.currency,
      service: order.service,
      plan: order.plan,
      customerEmail: order.customerEmail,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    });
  } catch (error) {
    console.error("Order status error:", error instanceof Error ? error.message : String(error));
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
