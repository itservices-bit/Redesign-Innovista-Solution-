import Link from "next/link";
import { Check } from "lucide-react";
import { servicePlans, planComparisonRows } from "../lib/plans";

type ServicePricingProps = { serviceSlug: string; serviceLabel: string };

export function ServicePricingSection({ serviceSlug, serviceLabel }: ServicePricingProps) {
  const plans = servicePlans[serviceSlug];
  if (!plans) return null;
  return <section className="service-pricing-section seo-pricing-section" id={`${serviceSlug.replaceAll("/", "-")}-pricing`}>
    <div className="seo-section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> TRANSPARENT PRICING</div><h2>Simple, Flexible <span className="serif-accent">Pricing Plans</span></h2></div><p>Choose the right {serviceLabel.toLowerCase()} plan for your current goals. Features are a starting point and can be confirmed with your team.</p></div>
    <div className="seo-pricing-grid">{plans.map((plan) => <article className={`seo-plan seo-plan-${plan.id}${plan.popular ? " is-featured" : ""}`} tabIndex={0} key={plan.id}>{plan.popular && <span className="seo-plan-badge">MOST POPULAR</span>}<div className="seo-plan-orb" aria-hidden="true" /><h3>{plan.name}</h3><p>{plan.description}</p><strong>${plan.price.toFixed(2)}<small>{plan.cadence === "monthly" ? "/per month" : " one-time"}</small></strong><div className="pricing-action-row"><Link className="button button-lime" href={`/checkout/${serviceSlug}/${plan.id}`}>Get Started <span>↗</span></Link>{plan.id === "enterprise" && <Link className="pricing-talk-link" href="mailto:itservices@innovistasolution.net?subject=Enterprise%20service%20enquiry">Talk to us</Link>}</div><ul>{plan.features.map((feature) => <li key={feature}><Check size={13} />{feature}</li>)}</ul></article>)}</div>

    <div className="pricing-comparison"><div className="pricing-subheading"><div><div className="eyebrow"><span className="eyebrow-line" /> COMPARE PLANS</div><h3>Choose the level of support that fits.</h3></div><p>Use this overview as a starting point. Final scope is confirmed before work begins.</p></div><div className="pricing-table-wrap"><table><thead><tr><th>Included</th>{plans.map((plan) => <th key={plan.id}>{plan.name}</th>)}</tr></thead><tbody>{planComparisonRows.map((row) => <tr key={row.label}><th>{row.label}</th>{row.values.map((value, index) => <td key={index}>{value}</td>)}</tr>)}</tbody></table></div></div>

    <div className="pricing-faq"><div className="pricing-subheading"><div><div className="eyebrow"><span className="eyebrow-line" /> PRICING FAQ</div><h3>Questions before you start?</h3></div></div><div className="pricing-faq-list"><details><summary>Can I change plans later?<span>+</span></summary><p>Yes. Contact the team and we can review the next plan around your changing goals and scope.</p></details><details><summary>What happens after I click Get Started?<span>+</span></summary><p>You will review the selected plan, enter your details, and continue to the secure Razorpay checkout when payment setup is available.</p></details><details><summary>Are these features fixed?<span>+</span></summary><p>They are a clear starting point. The final service scope is confirmed with you before work begins.</p></details></div></div>
  </section>;
}
