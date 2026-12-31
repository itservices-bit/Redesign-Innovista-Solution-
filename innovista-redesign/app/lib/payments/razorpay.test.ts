import crypto from "node:crypto";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import {
  getRazorpayPlanExpectation,
  listRazorpayPlanExpectations,
  verifyRazorpayPayment,
  createRazorpaySubscription,
  razorpayProvider,
} from "./razorpay";
import { servicesData } from "../services-data";

const originalFetch = globalThis.fetch;
let fetchMock: ReturnType<typeof vi.fn>;

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

beforeEach(() => {
  fetchMock = vi.fn();
  globalThis.fetch = fetchMock as unknown as typeof fetch;
  process.env.RAZORPAY_MODE = "test";
  process.env.RAZORPAY_TEST_KEY_ID = "rzp_test_mock_key";
  process.env.RAZORPAY_TEST_KEY_SECRET = "mock_secret";
  process.env.RAZORPAY_PLAN_SEO_STARTER_ID = "plan_mock_seo_starter";
  process.env.RAZORPAY_PLAN_SEO_PROFESSIONAL_ID = "plan_mock_seo_professional";
  process.env.RAZORPAY_PLAN_SEO_PREMIUM_ID = "plan_mock_seo_premium";
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  vi.restoreAllMocks();
  delete process.env.RAZORPAY_MODE;
  delete process.env.RAZORPAY_TEST_KEY_ID;
  delete process.env.RAZORPAY_TEST_KEY_SECRET;
  delete process.env.RAZORPAY_PLAN_SEO_STARTER_ID;
  delete process.env.RAZORPAY_PLAN_SEO_PROFESSIONAL_ID;
  delete process.env.RAZORPAY_PLAN_SEO_PREMIUM_ID;
});

describe("getRazorpayPlanExpectation / listRazorpayPlanExpectations", () => {
  it("covers every service and plan with USD pricing from services-data", () => {
    const expectations = listRazorpayPlanExpectations();
    let count = 0;
    for (const service of servicesData) {
      for (const plan of service.plans) {
        count += 1;
        const expectation = getRazorpayPlanExpectation(service.slug, plan.id);
        expect(expectation).toBeTruthy();
        expect(expectation!.currency).toBe("USD");
        expect(expectation!.amountCents).toBe(Math.round(plan.priceUsd * 100));
        expect(expectation!.interval).toBe(plan.billingType);
        const slug = service.slug.toUpperCase().replace(/[^A-Z0-9]/g, "_");
        const planUpper = plan.id.toUpperCase().replace(/[^A-Z0-9]/g, "_");
        expect(expectation!.testPlanEnv).toBe(`RAZORPAY_PLAN_${slug}_${planUpper}_ID`);
        expect(expectation!.livePlanEnv).toBe(`RAZORPAY_PLAN_${slug}_${planUpper}_LIVE_ID`);
      }
    }
    expect(expectations.length).toBe(count);
    expect(count).toBeGreaterThan(0);
  });

  it("returns undefined for unknown service or plan", () => {
    expect(getRazorpayPlanExpectation("nope", "starter")).toBeUndefined();
    expect(getRazorpayPlanExpectation("seo", "nope")).toBeUndefined();
  });
});

describe("verifyRazorpayPayment", () => {
  it("validates Razorpay subscription signatures", async () => {
    const secret = "mock_secret";
    const paymentId = "pay_mock";
    const subscriptionId = "sub_mock";
    const expected = crypto.createHmac("sha256", secret).update(`${paymentId}|${subscriptionId}`).digest("hex");
    expect(await verifyRazorpayPayment({ paymentId, subscriptionId, signature: expected })).toBe(true);
    expect(await verifyRazorpayPayment({ paymentId, subscriptionId, signature: "tampered_signature" })).toBe(false);
    expect(await verifyRazorpayPayment({ paymentId, signature: expected })).toBe(false);
  });
});

describe("createRazorpaySubscription", () => {
  it("creates a subscription and validates the Razorpay plan currency/amount first", async () => {
    fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
      const u = String(input);
      if (u.includes("/v1/plans/")) {
        return jsonResponse({ id: "plan_mock_seo_starter", currency: "USD", item: { name: "SEO Starter", amount: 9900, currency: "USD", active: true }, period: "monthly", interval: 1 });
      }
      return jsonResponse({ id: "sub_mock_seo_starter", currency: "USD", amount: 9900 });
    });

    const result = await createRazorpaySubscription({
      planId: "plan_mock_seo_starter",
      expectCurrency: "USD",
      expectAmountCents: 9900,
    });
    expect(result.id).toBe("sub_mock_seo_starter");
    expect(result.currency).toBe("USD");
    expect(result.amount).toBe(9900);
    const createCall = fetchMock.mock.calls.find((c) => String(c[0]).includes("/v1/subscriptions"));
    expect(createCall).toBeTruthy();
    const body = JSON.parse(String((createCall as [unknown, { body?: string }])[1]?.body));
    expect(body.plan_id).toBe("plan_mock_seo_starter");
  });

  it("throws when the Razorpay plan currency does not match the expected USD price", async () => {
    fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
      if (String(input).includes("/v1/plans/")) {
        return jsonResponse({ id: "plan_mock_seo_starter", currency: "INR", item: { name: "SEO Starter", amount: 9900, currency: "INR", active: true }, period: "monthly", interval: 1 });
      }
      return jsonResponse({});
    });
    await expect(createRazorpaySubscription({
      planId: "plan_mock_seo_starter",
      expectCurrency: "USD",
      expectAmountCents: 9900,
    })).rejects.toThrow(/INR/);
  });

  it("throws when the Razorpay plan amount does not match", async () => {
    fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
      if (String(input).includes("/v1/plans/")) {
        return jsonResponse({ id: "plan_mock_seo_starter", currency: "USD", item: { name: "SEO Starter", amount: 53800, currency: "USD", active: true }, period: "monthly", interval: 1 });
      }
      return jsonResponse({});
    });
    await expect(createRazorpaySubscription({
      planId: "plan_mock_seo_starter",
      expectCurrency: "USD",
      expectAmountCents: 9900,
    })).rejects.toThrow();
  });

  it("throws when Razorpay is not configured", async () => {
    delete process.env.RAZORPAY_TEST_KEY_ID;
    delete process.env.RAZORPAY_TEST_KEY_SECRET;
    await expect(createRazorpaySubscription({
      planId: "plan_mock_seo_starter",
      expectCurrency: "USD",
      expectAmountCents: 9900,
    })).rejects.toThrow("not configured");
  });
});

describe("razorpayProvider webhook mapping", () => {
  it("maps subscription events to order statuses and exposes the webhook event id", async () => {
    const secret = "mock_secret";
    const raw = JSON.stringify({
      id: "evt_mock_123",
      event: "subscription.charged",
      payload: { subscription: { entity: { id: "sub_mock", amount: 9900, currency: "USD" } }, payment: { entity: { id: "pay_mock" } } },
    });
    const sig = crypto.createHmac("sha256", secret).update(raw).digest("hex");
    const headers = new Headers({ "x-razorpay-signature": sig });
    const event = await razorpayProvider.handleWebhook(raw, headers);
    expect(event.status).toBe("PAID");
    expect(event.eventId).toBe("evt_mock_123");
    expect(event.subscriptionId).toBe("sub_mock");
    expect(event.amount).toBe(9900);
    expect(event.currency).toBe("USD");
  });

  it("rejects invalid webhook signatures", async () => {
    const raw = JSON.stringify({ id: "evt_x", event: "subscription.charged", payload: {} });
    const headers = new Headers({ "x-razorpay-signature": "bad_signature" });
    await expect(razorpayProvider.handleWebhook(raw, headers)).rejects.toThrow("Invalid Razorpay webhook signature.");
  });
});
