import { notFound } from "next/navigation";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { CheckoutForm } from "../../components/checkout-form";
import { getEnabledProviderNames } from "../../lib/payments/registry";
import { getPlan } from "../../lib/plans";
import { findService } from "../../lib/services";

export default async function CheckoutPage({ params }: { params: Promise<{ segments: string[] }> }) {
  const segments = (await params).segments;
  const planId = segments.at(-1) ?? "";
  const serviceSlug = segments.slice(0, -1).join("/");
  const plan = getPlan(serviceSlug, planId);
  const service = findService(segments.slice(0, -1));
  if (!plan || !service) notFound();
  const enabledProviders = getEnabledProviderNames();
  return <main className="checkout-page"><SiteHeader /><section className="checkout-layout"><CheckoutForm serviceSlug={serviceSlug} serviceLabel={service.label} plan={plan} enabledProviders={enabledProviders} /></section><SiteFooter /></main>;
}
