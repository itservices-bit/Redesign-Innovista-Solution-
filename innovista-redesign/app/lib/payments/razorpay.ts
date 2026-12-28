import crypto from "node:crypto";
import type {
  PaymentProvider,
  CreatePaymentInput,
  CreatePaymentResult,
  NormalizedPaymentEvent,
  OrderStatus,
  PaymentProviderName,
} from "./types";

export const RAZORPAY_PROVIDER_ID: PaymentProviderName = "razorpay";

function getConfig() {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_API_KEY_ID || process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  return { keyId, secret };
}

function amountToRazorpayUnits(amountCents: number): number {
  return Math.round(amountCents);
}

export const razorpayProvider: PaymentProvider = {
  id: RAZORPAY_PROVIDER_ID,
  supports: () => true,
  createPayment: async (input: CreatePaymentInput): Promise<CreatePaymentResult> => {
    const { keyId, secret } = getConfig();
    if (!keyId || !secret) {
      throw new Error("Razorpay is not configured. Set RAZORPAY_API_KEY_ID and RAZORPAY_KEY_SECRET.");
    }

    const amount = amountToRazorpayUnits(input.amountCents);
    const auth = Buffer.from(`${keyId}:${secret}`).toString("base64");

    const body: Record<string, unknown> = {
      amount,
      currency: input.currency,
      receipt: `rcpt_${input.orderId}`,
      notes: {
        serviceSlug: input.serviceSlug,
        planId: input.planId,
        name: input.customerName,
        email: input.customerEmail,
        phone: input.customerPhone,
        website: input.website || "",
      },
    };

    const upstream = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const result = await upstream.json().catch(() => null);
    if (!upstream.ok) {
      throw new Error(result?.error?.description || "Razorpay could not create the order.");
    }

    return {
      providerOrderId: result.id,
      providerKey: keyId,
      amount,
      currency: input.currency,
      checkoutUrl: undefined,
    };
  },
  handleWebhook: async (rawBody: string, headers: Headers): Promise<NormalizedPaymentEvent> => {
    const { secret } = getConfig();
    const signature = headers.get("x-razorpay-signature");

    if (!secret || !signature) {
      throw new Error("Razorpay webhook is not configured.");
    }

    const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
    if (expected.length !== signature.length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) {
      throw new Error("Invalid Razorpay webhook signature.");
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event as string;
    const payment = payload.payload?.payment?.entity || {};
    const order = payload.payload?.order?.entity || {};

    let status: OrderStatus = "PENDING";
    if (event === "payment.captured" || event === "order.paid") {
      status = "PAID";
    } else if (event === "payment.failed" || event === "order.failed") {
      status = "FAILED";
    } else if (event === "order.cancelled") {
      status = "CANCELLED";
    }

    return {
      orderId: order.receipt?.replace("rcpt_", "") || order.id,
      providerPaymentId: payment.id || order.id,
      status,
      amount: Number(payment.amount || order.amount || 0),
      currency: payment.currency || order.currency || "USD",
    };
  },
};
