import { NextResponse } from "next/server";
import { findService } from "../../../lib/services";
import { isPlanId, getPlan } from "../../../lib/plans";
import { isValidPhone } from "../../../lib/phone";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const planId = body?.planId as string;
  const serviceSlug = body?.serviceSlug as string;
  const oneTime = body?.oneTime === true;
  const customer = body?.customer;
  let websiteIsValid = !customer?.website;
  try { const website = customer?.website?.match(/^https?:\/\//i) ? customer.website : `https://${customer?.website}`; if (customer?.website) websiteIsValid = /^https?:$/.test(new URL(website).protocol); } catch { websiteIsValid = false; }
  const phoneIsValid = !customer?.phone || (typeof customer?.phone === "string" && isValidPhone(customer.phone));
  const emailIsValid = typeof customer?.email === "string" && /^\S+@\S+\.\S+$/.test(customer.email);
  if (!serviceSlug || !findService(serviceSlug.split("/")) || !planId || !isPlanId(serviceSlug, planId) || typeof customer?.name !== "string" || customer.name.trim().length < 2 || !emailIsValid || !phoneIsValid || !websiteIsValid) return NextResponse.json({ error: "Please provide valid checkout details." }, { status: 400 });
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !secret) return NextResponse.json({ error: "Razorpay test mode is not configured yet." }, { status: 503 });
  const plan = getPlan(serviceSlug, planId);
  if (!plan) return NextResponse.json({ error: "Plan not found." }, { status: 404 });
  const amount = Math.round(plan.price * 100);
  const auth = Buffer.from(`${keyId}:${secret}`).toString("base64");
  if (oneTime) {
    const upstream = await fetch("https://api.razorpay.com/v1/orders", { method: "POST", headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" }, body: JSON.stringify({ amount, currency: "USD", receipt: `rcpt_${Date.now()}`, notes: { serviceSlug, planId, name: customer.name, email: customer.email, phone: customer.phone, website: customer.website } }) });
    const result = await upstream.json().catch(() => null);
    if (!upstream.ok) return NextResponse.json({ error: result?.error?.description || "Razorpay could not create the order." }, { status: 502 });
    return NextResponse.json({ orderId: result.id, keyId, currency: "USD", amount: plan.price });
  }
  const planEnv: Record<string, string | undefined> = { starter: process.env.RAZORPAY_PLAN_STARTER_ID, professional: process.env.RAZORPAY_PLAN_PROFESSIONAL_ID, enterprise: process.env.RAZORPAY_PLAN_ENTERPRISE_ID, premium: process.env.RAZORPAY_PLAN_PREMIUM_ID };
  if (!planEnv[planId]) return NextResponse.json({ error: "Razorpay test mode is not configured yet." }, { status: 503 });
  const upstream = await fetch("https://api.razorpay.com/v1/subscriptions", { method: "POST", headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" }, body: JSON.stringify({ plan_id: planEnv[planId], total_count: Number(process.env.RAZORPAY_TOTAL_COUNT || 12), customer_notify: 1, notes: { serviceSlug, planId, name: customer.name, email: customer.email, phone: customer.phone, website: customer.website } }) });
  const result = await upstream.json().catch(() => null);
  if (!upstream.ok) return NextResponse.json({ error: result?.error?.description || "Razorpay could not create the subscription." }, { status: 502 });
  return NextResponse.json({ subscriptionId: result.id, keyId, currency: "USD", amount: plan.price });
}
