"use client";

import Script from "next/script";
import Link from "next/link";
import React, { useState, useMemo, useCallback } from "react";
import { Check, Crown, Lock, RefreshCw, Mail, Building, MapPin, ChevronRight } from "lucide-react";
import PhoneField from "./phone-field";
import BillingCountrySelect from "./billing-country-select";
import { isValidPhone } from "../lib/phone";
import {
  getCountryLocationData,
  getPostalPlaceholder,
  getPostalPattern,
} from "../lib/location-data";
import type { ServicePlan } from "../lib/plans";

declare global { interface Window { Razorpay?: new (options: Record<string, unknown>) => { open: () => void; }; } }

type Fields = {
  name: string;
  email: string;
  phone: string;
  website: string;
  terms: boolean;
  company: string;
  billingCountry: string;
  billingAddress: string;
  billingCity: string;
  billingState: string;
  billingZip: string;
  gstin: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

type PaymentLogoConfig = {
  id: string;
  src: string;
  alt: string;
};

const PAYMENT_LOGOS: PaymentLogoConfig[] = [
  { id: "razorpay", src: "/razorpay (1).svg", alt: "Razorpay" },
  { id: "paypal", src: "/paypal (1).svg", alt: "PayPal" },
];

const TAX_RATES: Record<string, number> = { IN: 0.18 };

function calculateTax(amount: number, countryCode: string): number {
  const rate = TAX_RATES[countryCode] ?? 0;
  return Math.round(amount * rate * 100) / 100;
}

export function CheckoutForm({ serviceSlug, serviceLabel, plan, enabledProviders = ["razorpay"] }: { serviceSlug: string; serviceLabel: string; plan: ServicePlan; enabledProviders?: string[] }) {
  const [form, setForm] = useState<Fields>({
    name: "", email: "", phone: "", website: "", terms: false,
    company: "", billingCountry: "IN", billingAddress: "", billingCity: "", billingState: "", billingZip: "", gstin: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [checkoutStarted, setCheckoutStarted] = useState(false);
  const [availableCities, setAvailableCities] = useState<{ code: string; name: string }[]>([]);
  const update = (key: keyof Fields, value: string | boolean) => setForm((current) => ({ ...current, [key]: value }));

  const isPremium = plan.id === "premium" || plan.name.toLowerCase() === "premium";
  const isMonthly = plan.cadence === "monthly";
  const priceLabel = isMonthly ? "/month" : " one-time";

  const countryData = useMemo(() => getCountryLocationData(form.billingCountry), [form.billingCountry]);
  const showGstin = form.billingCountry === "IN";
  const availableStates = useMemo(() => countryData?.states.map((s) => ({ code: s.code, name: s.name })) ?? [], [countryData]);
  const hasStates = availableStates.length > 0;
  const postalPlaceholder = getPostalPlaceholder(form.billingCountry);
  const postalPattern = getPostalPattern(form.billingCountry);

  const taxAmount = useMemo(() => calculateTax(plan.price, form.billingCountry), [plan.price, form.billingCountry]);
  const totalDue = plan.price + taxAmount;

  const handleCountryChange = useCallback((next: string) => {
    setForm((current) => ({ ...current, billingCountry: next, billingState: "", billingCity: "", billingZip: "" }));
    setAvailableCities([]);
  }, []);

  const handleStateChange = useCallback((next: string) => {
    setForm((current) => ({ ...current, billingState: next, billingCity: "", billingZip: "" }));
    setAvailableCities([]);
    if (!next) return;
    const state = countryData?.states.find((s) => s.code === next);
    const cities = state?.cities.map((c) => ({ code: c.code, name: c.name })) ?? [];
    setAvailableCities(cities);
  }, [countryData]);

  function validate() {
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Please enter a valid email address.";
    if (form.phone.trim() && !isValidPhone(form.phone)) next.phone = "Please enter a valid phone number.";
    if (form.company.trim().length < 2) next.company = "Please enter your company name.";
    if (!form.billingCountry) next.billingCountry = "Please select a billing country.";
    if (form.billingAddress.trim().length < 2) next.billingAddress = "Please enter your billing address.";
    if (form.billingCity.trim().length < 2) next.billingCity = "Please enter your city.";
    if (form.billingState.trim().length < 2) next.billingState = "Please enter your state.";
    if (form.billingZip.trim().length < 2) next.billingZip = "Please enter your postal code.";
    else if (postalPattern && !postalPattern.test(form.billingZip.trim())) {
      next.billingZip = `Please enter a valid postal code for ${countryData?.name || "this country"}.`;
    }
    if (form.website.trim()) {
      try {
        const value = form.website.match(/^https?:\/\//i) ? form.website : `https://${form.website}`;
        if (!/^https?:$/.test(new URL(value).protocol)) throw new Error();
      } catch { next.website = "Enter a valid website, such as example.com."; }
    }
    if (showGstin && form.gstin.trim()) {
      if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(form.gstin.trim().toUpperCase())) {
        next.gstin = "Enter a valid GSTIN.";
      }
    }
    if (!form.terms) next.terms = "Please accept the Terms and Refund Policy to continue.";
    setErrors(next); return Object.keys(next).length === 0;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus(""); setPaymentError(null); if (!validate()) return;
    setProcessing(true); setStatus("Processing...");
    try {
      const website = form.website.trim() ? (form.website.match(/^https?:\/\//i) ? form.website : `https://${form.website}`) : "";
      const isOneTime = plan.cadence === "one-time";
      const response = await fetch("/api/razorpay/subscription", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ serviceSlug, planId: plan.id, customer: { ...form, website }, oneTime: isOneTime }) });
      const data = await response.json();
      if (!response.ok) { setPaymentError(data.error ?? "Unable to start checkout."); setProcessing(false); setStatus(""); return; }
      if (!window.Razorpay) { setErrors({ name: "Payment checkout is loading. Please try again." }); setProcessing(false); setStatus(""); return; }
      const razorpayOptions: Record<string, unknown> = {
        key: data.keyId,
        name: "Innovista Solution",
        description: `${serviceLabel} — ${plan.name}`,
        amount: data.amount,
        currency: data.currency,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        notes: { serviceSlug, planId: plan.id, website, company: form.company },
        theme: { color: "#38bdf8" },
        handler: async (payment: Record<string, string>) => {
          const verifyBody = { razorpay_payment_id: payment.razorpay_payment_id, razorpay_subscription_id: payment.razorpay_subscription_id, razorpay_order_id: payment.razorpay_order_id, razorpay_signature: payment.razorpay_signature, serviceSlug, planId: plan.id, customer: form };
          const verified = await fetch("/api/razorpay/verify", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(verifyBody) });
          const verdict = await verified.json().catch(() => ({}));
          window.location.href = verified.ok && verdict.verified ? `/checkout/result?orderId=${encodeURIComponent(verdict.orderId ?? "")}&service=${encodeURIComponent(serviceSlug)}&plan=${encodeURIComponent(plan.id)}` : `/checkout/failure?reason=verification`;
        },
        modal: { ondismiss: () => { window.location.href = `/checkout/cancelled?service=${encodeURIComponent(serviceSlug)}&plan=${encodeURIComponent(plan.id)}`; } },
      };
      if (isOneTime) { razorpayOptions.order_id = data.orderId; } else { razorpayOptions.subscription_id = data.subscriptionId; }
      if (checkoutStarted) { setProcessing(false); setStatus(""); return; }
      setCheckoutStarted(true);
      const razorpay = new window.Razorpay(razorpayOptions);
      setStatus(""); razorpay.open();
    } catch { setErrors({ name: "Something went wrong. Please try again." }); setProcessing(false); setStatus(""); }
  }

  const sectionIcon = (icon: React.ElementType) => <div className="section-icon">{React.createElement(icon, { size: 16 })}</div>;

  return (
    <div className="premium-checkout">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <div className="checkout-columns">
        {/* Left: Order Summary */}
        <div className="order-summary-card">
          <div className="summary-header">
            <span className="summary-eyebrow">ORDER SUMMARY</span>
            {isPremium && (
              <span className="premium-badge">
                <Crown size={14} className="premium-crown" />
                Premium Plan
              </span>
            )}
          </div>
          <div className="plan-info">
            <span className="plan-service">{serviceLabel}</span>
            <span className="plan-name">{plan.name}</span>
          </div>
          <div className="price-section">
            <span className="price">${plan.price.toFixed(2)}</span>
            <span className="price-label">{priceLabel}</span>
          </div>
          <div className="benefits-section">
            <span className="benefits-title">What&apos;s included</span>
            <ul className="benefits-list">
              {plan.features.map((feature, i) => (
                <li key={i} className="benefit-item">
                  <Check size={14} className="benefit-check" />
                  <span className="benefit-text">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-totals">
            <div className="total-row">
              <span className="total-label">Subtotal</span>
              <span className="total-value">${plan.price.toFixed(2)}</span>
            </div>
            {taxAmount > 0 && (
              <div className="total-row total-row--tax">
                <span className="total-label">Taxes ({Math.round(TAX_RATES[form.billingCountry] * 100)}%)</span>
                <span className="total-value">${taxAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="total-row total-row--grand">
              <span className="total-label">Total due today</span>
              <span className="total-value">${totalDue.toFixed(2)}</span>
            </div>
          </div>
          <div className="billing-info">
            <span className="billing-frequency">{isMonthly ? "Recurring monthly billing" : "One-time payment"}</span>
            <span className="billing-note">Taxes calculated based on billing country</span>
          </div>
          <Link className="back-link" href={`/services/${serviceSlug}`}>
            <span>&larr; Back to {serviceLabel}</span>
          </Link>
        </div>

        {/* Right: Customer Details */}
        <div className="customer-form-card">
          <div className="form-header">
            <h2 className="form-title">Checkout</h2>
            <p className="form-subtitle">Complete your subscription for {serviceLabel} &mdash; {plan.name}.</p>
          </div>

          <form className="checkout-form" onSubmit={submit} noValidate>

            {/* Contact Information */}
            <div className="form-section">
              <div className="form-section-header">
                {sectionIcon(Mail)}
                <span className="form-section-title">Contact Information</span>
              </div>
              <p className="form-section-desc">We&apos;ll use this to set up your account and send receipts.</p>

              <div className="form-group">
                <label className="form-label">Full name <span className="required">*</span></label>
                <input required value={form.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" placeholder="John Doe" aria-invalid={!!errors.name} />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Business email <span className="required">*</span></label>
                <input required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" placeholder="name@company.com" aria-invalid={!!errors.email} />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <PhoneField
                  id="checkout-phone"
                  label="Phone number"
                  required={false}
                  value={form.phone}
                  onChange={(value) => update("phone", value)}
                  error={errors.phone}
                  placeholder="+1 555 000 0000 or +91 98765 43210"
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="section-divider"></div>

            {/* Business Information */}
            <div className="form-section">
              <div className="form-section-header">
                {sectionIcon(Building)}
                <span className="form-section-title">Business Information</span>
              </div>
              <p className="form-section-desc">Tell us about your company so we can tailor the setup.</p>

              <div className="form-group">
                <label className="form-label">Company / Business Name <span className="required">*</span></label>
                <input required value={form.company} onChange={(event) => update("company", event.target.value)} autoComplete="organization" placeholder="Acme Corp" aria-invalid={!!errors.company} />
                {errors.company && <span className="field-error">{errors.company}</span>}
              </div>

              <div className="form-group">
                <div className="form-label-row">
                  <label className="form-label">Website URL</label>
                  <span className="optional-tag">Optional</span>
                </div>
                <input type="text" placeholder="example.com" value={form.website} onChange={(event) => update("website", event.target.value)} aria-invalid={!!errors.website} />
                {errors.website && <span className="field-error">{errors.website}</span>}
              </div>
            </div>

            <div className="section-divider"></div>

            {/* Billing Information */}
            <div className="form-section">
              <div className="form-section-header">
                {sectionIcon(MapPin)}
                <span className="form-section-title">Billing Information</span>
              </div>
              <p className="form-section-desc">Taxes are calculated based on your billing country.</p>

              <div className="form-group">
                <label className="form-label">Billing Country <span className="required">*</span></label>
                <BillingCountrySelect
                  value={form.billingCountry}
                  onChange={handleCountryChange}
                  error={errors.billingCountry}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Billing Address <span className="required">*</span></label>
                <input required value={form.billingAddress} onChange={(event) => update("billingAddress", event.target.value)} autoComplete="street-address" placeholder="123 Main Street" aria-invalid={!!errors.billingAddress} />
                {errors.billingAddress && <span className="field-error">{errors.billingAddress}</span>}
              </div>

              {/* State / Province */}
              <div className="form-group">
                <label className="form-label">
                  State / Province <span className="required">*</span>
                </label>
                {hasStates && countryData ? (
                  <select
                    required
                    disabled={availableStates.length === 0}
                    value={form.billingState}
                    onChange={(event) => handleStateChange(event.target.value)}
                    aria-invalid={!!errors.billingState}
                  >
                    <option value="">Select state / province</option>
                    {availableStates.length > 0 ? (
                      availableStates.map((s) => (
                        <option key={s.code} value={s.code}>
                          {s.name}
                        </option>
                      ))
                    ) : (
                      <option disabled>No states available</option>
                    )}
                  </select>
                ) : (
                  <input
                    required
                    value={form.billingState}
                    onChange={(event) => update("billingState", event.target.value)}
                    autoComplete="address-level1"
                    placeholder="State / Province"
                    aria-invalid={!!errors.billingState}
                  />
                )}
                {errors.billingState && <span className="field-error">{errors.billingState}</span>}
              </div>

              {/* City */}
              <div className="form-group">
                <label className="form-label">
                  City <span className="required">*</span>
                </label>
                {availableCities.length > 0 ? (
                  <select
                    required
                    value={form.billingCity}
                    onChange={(event) => update("billingCity", event.target.value)}
                    aria-invalid={!!errors.billingCity}
                  >
                    <option value="">Select city</option>
                    {availableCities.map((c) => (
                      <option key={c.code} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    required
                    value={form.billingCity}
                    onChange={(event) => update("billingCity", event.target.value)}
                    autoComplete="address-level2"
                    placeholder="City"
                    aria-invalid={!!errors.billingCity}
                  />
                )}
                {errors.billingCity && <span className="field-error">{errors.billingCity}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Postal Code <span className="required">*</span></label>
                <input
                  required
                  value={form.billingZip}
                  onChange={(event) => update("billingZip", event.target.value)}
                  autoComplete="postal-code"
                  placeholder={postalPlaceholder}
                  aria-invalid={!!errors.billingZip}
                />
                {errors.billingZip && <span className="field-error">{errors.billingZip}</span>}
              </div>

              {showGstin && (
                <div className="form-group">
                  <label className="form-label">GSTIN / Tax ID <span className="optional-tag">Optional</span></label>
                  <input value={form.gstin} onChange={(event) => update("gstin", event.target.value)} autoComplete="off" placeholder="27AAAAA0000A1Z5" aria-invalid={!!errors.gstin} />
                  {errors.gstin && <span className="field-error">{errors.gstin}</span>}
                </div>
              )}
            </div>

            <div className="section-divider"></div>

            {/* Terms */}
            <div className="form-group terms-group">
              <label className="terms-label">
                <input type="checkbox" checked={form.terms} onChange={(event) => update("terms", event.target.checked)} />
                I agree to the <a href="/terms">Terms</a> and <a href="/refund-policy">Refund Policy</a>.
                {errors.terms && <span className="field-error">{errors.terms}</span>}
              </label>
            </div>

            {status && <div className="form-status" role="status">{status}</div>}
            {paymentError && <div className="field-error payment-error">{paymentError}</div>}
            <button className="checkout-button" type="submit" disabled={processing}>
              {processing ? (
                <>
                  <RefreshCw size={16} className="spinner" />
                  Processing...
                </>
              ) : (
                <>
                  Continue to secure checkout <ChevronRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="payment-section">
            <div className="payment-header">
              <Lock size={16} className="lock-icon" />
              <span>Secure payment</span>
            </div>
            <div className="payment-logos-list">
              {PAYMENT_LOGOS.map((logo) => {
                const enabled = enabledProviders.includes(logo.id);
                return (
                  <div key={logo.id} className="payment-logo-wrapper">
                    <div className={`payment-chip${enabled ? "" : " payment-chip-disabled"}`}>
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        style={{ height: 24, width: "auto", maxWidth: "100%", objectFit: "contain" }}
                        className="payment-logo"
                      />
                    </div>
                    <span className="coming-soon">{enabled ? "" : "Coming soon"}</span>
                  </div>
                );
              })}
            </div>
            <div className="recurring-info">
              {isMonthly ? `You'll be billed $${plan.price.toFixed(2)}${priceLabel}` : `One-time charge of $${plan.price.toFixed(2)}`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
