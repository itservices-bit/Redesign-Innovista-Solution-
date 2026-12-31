import crypto from "node:crypto";
import type {
  PaymentProvider,
  CreatePaymentInput,
  CreatePaymentResult,
  NormalizedPaymentEvent,
  OrderStatus,
  PaymentProviderName,
} from "./types";
import { servicesData, type Plan, type BillingType } from "../services-data";

export const RAZORPAY_PROVIDER_ID: PaymentProviderName = "razorpay";

export type RazorpayMode = "test" | "live";

export type RazorpayPlanExpectation = {
  serviceSlug: string;
  planId: string;
  planName: string;
  amountCents: number; // expected amount in minor units (USD cents)
  currency: string; // expected settlement currency from services-data (USD)
  interval: BillingType;
  testPlanEnv: string;
  livePlanEnv: string;
};

export type RazorpayPlanRecord = {
  id: string;
  currency: string; // currency of the Razorpay plan (e.g. USD / INR)
  amount: number; // amount in minor units as defined on the Razorpay plan
  name: string;
  period: string;
  interval: number;
  active: boolean;
};

const SUPPORTED_CURRENCIES = ["USD", "INR"];

const TAX_RATES: Record<string, number> = { IN: 0.18 };

export function computeTotalWithTax(amountCents: number, billingCountry: string): { subtotalCents: number; taxCents: number; totalCents: number } {
  const rate = TAX_RATES[billingCountry] ?? 0;
  const taxCents = Math.round(amountCents * rate);
  return { subtotalCents: amountCents, taxCents, totalCents: amountCents + taxCents };
}

function formatMoney(amountCents: number, currency: string): string {
  const units = currency === "USD" ? 100 : 100;
  return `${currency} ${(amountCents / units).toFixed(2)}`;
}

function envForPlan(serviceSlug: string, planId: string, mode: RazorpayMode): string {
  const slug = serviceSlug.toUpperCase().replace(/[^A-Z0-9]/g, "_");
  const plan = planId.toUpperCase().replace(/[^A-Z0-9]/g, "_");
  const suffix = mode === "live" ? "_LIVE_ID" : "_ID";
  return `RAZORPAY_PLAN_${slug}_${plan}${suffix}`;
}

export function getRazorpayPlanExpectation(
  serviceSlug: string,
  planId: string,
): RazorpayPlanExpectation | undefined {
  const service = servicesData.find((s) => s.slug === serviceSlug);
  if (!service) return undefined;
  const plan: Plan | undefined = service.plans.find((p) => p.id === planId);
  if (!plan) return undefined;
  return {
    serviceSlug,
    planId: plan.id,
    planName: plan.name,
    amountCents: Math.round(plan.priceUsd * 100),
    currency: "USD",
    interval: plan.billingType,
    testPlanEnv: envForPlan(serviceSlug, planId, "test"),
    livePlanEnv: envForPlan(serviceSlug, planId, "live"),
  };
}

export function listRazorpayPlanExpectations(): RazorpayPlanExpectation[] {
  const expectations: RazorpayPlanExpectation[] = [];
  for (const service of servicesData) {
    for (const plan of service.plans) {
      expectations.push(getRazorpayPlanExpectation(service.slug, plan.id) as RazorpayPlanExpectation);
    }
  }
  return expectations;
}

function getConfig(mode: RazorpayMode = "test") {
  const configuredMode = (process.env.RAZORPAY_MODE ?? "test") as RazorpayMode;
  const active = mode ?? configuredMode;
  const keyId =
    active === "live"
      ? process.env.RAZORPAY_LIVE_KEY_ID
      : process.env.RAZORPAY_TEST_KEY_ID || process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_API_KEY_ID;
  const secret =
    active === "live"
      ? process.env.RAZORPAY_LIVE_KEY_SECRET
      : process.env.RAZORPAY_TEST_KEY_SECRET || process.env.RAZORPAY_KEY_SECRET;
  return { keyId: keyId?.trim(), secret: secret?.trim(), mode: active };
}

function amountToRazorpayUnits(amountCents: number): number {
  return Math.round(amountCents);
}

function razorpayApiHeaders(keyId: string, secret: string) {
  const auth = Buffer.from(`${keyId}:${secret}`).toString("base64");
  return {
    Authorization: `Basic ${auth}`,
    "Content-Type": "application/json",
  };
}

export async function fetchRazorpayPlan(planId: string, mode: RazorpayMode = "test"): Promise<RazorpayPlanRecord> {
  const { keyId, secret } = getConfig(mode);
  if (!keyId || !secret) {
    throw new Error("Razorpay is not configured. Set RAZORPAY_API_KEY_ID and RAZORPAY_KEY_SECRET (test) or RAZORPAY_LIVE_KEY_ID / RAZORPAY_LIVE_KEY_SECRET (live).");
  }

  const upstream = await fetch(`https://api.razorpay.com/v1/plans/${encodeURIComponent(planId)}`, {
    method: "GET",
    headers: razorpayApiHeaders(keyId, secret),
  });

  const result = await upstream.json().catch(() => null);
  if (!upstream.ok) {
    throw new Error(result?.error?.description || `Unable to fetch Razorpay plan ${planId}.`);
  }

  const item = result?.item ?? {};
  return {
    id: String(result.id ?? planId),
    currency: String(item.currency ?? "").toUpperCase(),
    amount: Number(item.amount ?? item.unit_amount ?? 0),
    name: String(item.name ?? ""),
    period: String(result.period ?? ""),
    interval: Number(result.interval ?? 0),
    active: Boolean(item.active),
  };
}

export async function validateRazorpayPlanForSubscription(
  expectation: RazorpayPlanExpectation,
  planId: string,
  mode: RazorpayMode = "test",
): Promise<RazorpayPlanRecord> {
  const plan = await fetchRazorpayPlan(planId, mode);
  const problems: string[] = [];
  if (!plan.active) {
    problems.push(`Razorpay plan ${planId} is not active.`);
  }
  if (plan.currency !== expectation.currency.toUpperCase()) {
    problems.push(
      `Razorpay plan ${planId} (${plan.name}) uses ${plan.currency}, but ${expectation.serviceSlug} ${expectation.planName} is priced in ${expectation.currency} (${formatMoney(expectation.amountCents, expectation.currency)}). Do not reuse ${plan.currency} plans for ${expectation.currency} subscriptions.`,
    );
  }
  if (plan.amount !== expectation.amountCents) {
    problems.push(
      `Razorpay plan ${planId} amount ${formatMoney(plan.amount, plan.currency)} does not match expected ${formatMoney(expectation.amountCents, expectation.currency)}.`,
    );
  }
  if (problems.length > 0) {
    problems.push(
      `Create a ${expectation.currency} plan in the Razorpay Dashboard and set its ID in ${expectation.testPlanEnv} (test) / ${expectation.livePlanEnv} (live). International recurring payments must be enabled on the Razorpay account before ${expectation.currency} plans can be created.`,
    );
    throw new Error(problems.join(" "));
  }
  return plan;
}

export async function fetchRazorpaySubscription(subscriptionId: string, mode: RazorpayMode = "test"): Promise<{ id: string; status: string; current_start?: number }> {
  const { keyId, secret } = getConfig(mode);
  if (!keyId || !secret) {
    throw new Error("Razorpay is not configured. Set RAZORPAY_API_KEY_ID and RAZORPAY_KEY_SECRET (test) or RAZORPAY_LIVE_KEY_ID / RAZORPAY_LIVE_KEY_SECRET (live).");
  }

  const upstream = await fetch(`https://api.razorpay.com/v1/subscriptions/${encodeURIComponent(subscriptionId)}`, {
    method: "GET",
    headers: razorpayApiHeaders(keyId, secret),
  });

  const result = await upstream.json().catch(() => null);
  if (!upstream.ok) {
    throw new Error(result?.error?.description || `Unable to fetch Razorpay subscription ${subscriptionId}.`);
  }
  return { id: String(result.id ?? subscriptionId), status: String(result.status ?? ""), current_start: result.current_start ?? undefined };
}

export async function createRazorpayOrder(input: {
  amountCents: number;
  currency: string;
  receipt?: string;
  notes?: Record<string, unknown>;
}): Promise<{ id: string; amount: number; currency: string }> {
  const { keyId, secret } = getConfig();
  if (!keyId || !secret) {
    throw new Error("Razorpay is not configured. Set RAZORPAY_API_KEY_ID and RAZORPAY_KEY_SECRET (test) or RAZORPAY_LIVE_KEY_ID / RAZORPAY_LIVE_KEY_SECRET (live).");
  }

  const body: Record<string, unknown> = {
    amount: amountToRazorpayUnits(input.amountCents),
    currency: input.currency,
    receipt: input.receipt ?? `rcpt_${Date.now()}`,
    notes: input.notes ?? {},
  };

  const upstream = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: razorpayApiHeaders(keyId, secret),
    body: JSON.stringify(body),
  });

  const result = await upstream.json().catch(() => null);
  if (!upstream.ok) {
    throw new Error(result?.error?.description || "Razorpay could not create the order.");
  }

  return { id: result.id, amount: result.amount ?? input.amountCents, currency: result.currency ?? input.currency };
}

export async function createRazorpaySubscription(input: {
  planId: string;
  totalCount?: number;
  customerNotify?: number;
  notes?: Record<string, unknown>;
  expectCurrency?: string;
  expectAmountCents?: number;
}): Promise<{ id: string; currency: string; amount: number }> {
  const { keyId, secret, mode } = getConfig();
  if (!keyId || !secret) {
    throw new Error("Razorpay is not configured. Set RAZORPAY_API_KEY_ID and RAZORPAY_KEY_SECRET (test) or RAZORPAY_LIVE_KEY_ID / RAZORPAY_LIVE_KEY_SECRET (live).");
  }

  if (input.expectCurrency && input.expectAmountCents !== undefined) {
    await validateRazorpayPlanForSubscription(
      {
        serviceSlug: "",
        planId: input.planId,
        planName: "",
        amountCents: input.expectAmountCents,
        currency: input.expectCurrency,
        interval: "monthly",
        testPlanEnv: "",
        livePlanEnv: "",
      },
      input.planId,
      mode,
    );
  }

  const body: Record<string, unknown> = {
    plan_id: input.planId,
    total_count: input.totalCount ?? Number(process.env.RAZORPAY_TOTAL_COUNT ?? 12),
    customer_notify: input.customerNotify ?? 1,
    notes: input.notes ?? {},
  };

  const upstream = await fetch("https://api.razorpay.com/v1/subscriptions", {
    method: "POST",
    headers: razorpayApiHeaders(keyId, secret),
    body: JSON.stringify(body),
  });

  const result = await upstream.json().catch(() => null);
  if (!upstream.ok) {
    throw new Error(result?.error?.description || "Razorpay could not create the subscription.");
  }

  return {
    id: result.id,
    currency: String(result.currency ?? input.expectCurrency ?? "USD").toUpperCase(),
    amount: Number(result.amount ?? input.expectAmountCents ?? 0),
  };
}

export async function verifyRazorpayPayment(input: {
  paymentId: string;
  subscriptionId?: string;
  orderId?: string;
  signature: string;
  mode?: RazorpayMode;
}): Promise<boolean> {
  const { secret } = getConfig(input.mode);
  if (!secret) {
    throw new Error("Razorpay is not configured. Set RAZORPAY_KEY_SECRET (test) or RAZORPAY_LIVE_KEY_SECRET (live).");
  }
  if (!input.paymentId || !input.signature) {
    return false;
  }
  const reference = input.subscriptionId ?? input.orderId ?? "";
  if (!reference) {
    return false;
  }
  const expected = crypto.createHmac("sha256", secret).update(`${input.paymentId}|${reference}`).digest("hex");
  if (expected.length !== input.signature.length) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(input.signature));
}

export function isRazorpayCurrencySupported(currency: string): boolean {
  return SUPPORTED_CURRENCIES.includes(String(currency).toUpperCase());
}

export const razorpayProvider: PaymentProvider = {
  id: RAZORPAY_PROVIDER_ID,
  supports: (currency: string): boolean => isRazorpayCurrencySupported(currency),
  createPayment: async (input: CreatePaymentInput): Promise<CreatePaymentResult> => {
    const { keyId, mode } = getConfig();
    if (!keyId) {
      throw new Error("Razorpay is not configured. Set RAZORPAY_API_KEY_ID and RAZORPAY_KEY_SECRET (test) or RAZORPAY_LIVE_KEY_ID / RAZORPAY_LIVE_KEY_SECRET (live).");
    }

    const expectation = getRazorpayPlanExpectation(input.serviceSlug, input.planId);
    const isSubscription = input.isSubscription ?? expectation?.interval === "monthly";

    const { billingCountry } = input;
    const baseAmountCents = input.amountCents ?? (expectation ? expectation.amountCents : 0);
    const tax = billingCountry ? computeTotalWithTax(baseAmountCents, billingCountry) : { subtotalCents: baseAmountCents, taxCents: 0, totalCents: baseAmountCents };
    const totalCents = tax.totalCents;

    if (isSubscription) {
      if (!expectation) {
        throw new Error(`Razorpay plan not configured: ${input.serviceSlug}:${input.planId}`);
      }
      const planEnvVar = mode === "live" ? expectation.livePlanEnv : expectation.testPlanEnv;
      const planIdFromEnv = process.env[planEnvVar]?.trim();
      if (!planIdFromEnv) {
        throw new Error(`Razorpay plan not configured: ${input.serviceSlug}:${input.planId} (set ${planEnvVar})`);
      }
      const result = await createRazorpaySubscription({
        planId: planIdFromEnv,
        expectCurrency: expectation.currency,
        expectAmountCents: expectation.amountCents,
        notes: {
          serviceSlug: input.serviceSlug,
          planId: input.planId,
          name: input.customerName,
          email: input.customerEmail,
          phone: input.customerPhone,
          website: input.website || "",
          subtotalCents: String(tax.subtotalCents),
          taxCents: String(tax.taxCents),
          totalCents: String(totalCents),
          billingCountry: billingCountry ?? "",
        },
      });
      return {
        providerOrderId: undefined,
        providerKey: keyId,
        providerSubscriptionId: result.id,
        checkoutUrl: undefined,
        amount: result.amount,
        currency: result.currency,
      };
    }

    const amount = amountToRazorpayUnits(totalCents);
    const currency = expectation?.currency ?? input.currency;
    const result = await createRazorpayOrder({
      amountCents: amount,
      currency,
      receipt: `rcpt_${input.orderId}`,
      notes: {
        serviceSlug: input.serviceSlug,
        planId: input.planId,
        name: input.customerName,
        email: input.customerEmail,
        phone: input.customerPhone,
        website: input.website || "",
        subtotalCents: String(tax.subtotalCents),
        taxCents: String(tax.taxCents),
        totalCents: String(totalCents),
        billingCountry: billingCountry ?? "",
      },
    });
    return {
      providerOrderId: result.id,
      providerKey: keyId,
      providerSubscriptionId: undefined,
      checkoutUrl: undefined,
      amount: result.amount,
      currency: result.currency,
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
    const event = String(payload.event ?? "");
    const payment = payload.payload?.payment?.entity || {};
    const order = payload.payload?.order?.entity || {};
    const subscription = payload.payload?.subscription?.entity || {};

    let status: OrderStatus = "PENDING";
    if (event === "payment.captured" || event === "order.paid" || event === "subscription.charged" || event === "subscription.payment_captured") {
      status = "PAID";
    } else if (event === "payment.failed" || event === "order.failed") {
      status = "FAILED";
    } else if (event === "subscription.cancelled" || event === "subscription.halted" || event === "subscription.expired" || event === "subscription.completed" || event === "order.cancelled") {
      status = "CANCELLED";
    } else if (event === "subscription.authenticated" || event === "subscription.activated" || event === "subscription.pending") {
      status = "PENDING";
    }

    return {
      orderId: subscription?.id ? undefined : order.receipt?.replace("rcpt_", "") ?? order.id ?? undefined,
      subscriptionId: subscription?.id ?? undefined,
      providerPaymentId: payment.id || subscription.id || order.id || "",
      eventId: String(payload.id ?? ""),
      status,
      amount: Number(payment.amount || subscription.amount || order.amount || 0),
      currency: (payment.currency || subscription.currency || order.currency || "USD").toUpperCase(),
    };
  },
};
