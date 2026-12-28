import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Activity, BarChart3, Bell, ChartNoAxesCombined, Check, CircleDollarSign, Code2, Compass, Database, Eye, FileText, Filter, Gauge, Globe2, Layers, Lightbulb, Link2, Mail, MapPin, Megaphone, MousePointer2, Package, Palette, PenTool, PieChart, Search, Server, Share2, ShieldCheck, ShoppingCart, Smartphone, Sparkles, Target, TrendingUp, Users, Wrench } from "lucide-react";
import { AnalyticsFunnelLab, AnalyticsProcessAndTools, AnalyticsServiceStackBuilder } from "../../components/analytics-interactive";
import { Reveal } from "../../components/motion-effects";
import { ServiceHero } from "../../components/service-hero";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import { ServicePricingSection } from "../../components/service-pricing";
import { findService, services, serviceHref } from "../../lib/services";

type ServiceRouteProps = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() { return services.map((service) => ({ slug: service.path })); }

export async function generateMetadata({ params }: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return { title: "Service not found | Innovista Solution" };
  return { title: `${service.title} | Innovista Solution`, description: service.summary };
}

export default function ServiceDetailPage({ params }: ServiceRouteProps) {
  return <main className="service-detail-page"><div className="announcement"><span className="announcement-dot" /> Digital solutions shaped around your goals <Link href="/#contact">Let&apos;s talk <span aria-hidden="true">↗</span></Link></div><SiteHeader active="services" /><Suspense fallback={<ServiceDetailFallback />}><ServiceDetailContent params={params} /></Suspense><SiteFooter /></main>;
}

async function ServiceDetailContent({ params }: ServiceRouteProps) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();
  const childServices = services.filter((item) => item.parent === service.title);
  const parentService = service.parent ? services.find((item) => item.title === service.parent) : undefined;

  if (service.path[0] === "seo") {
    return <SeoServiceDetail />;
  }
  if (service.path[0] === "email-marketing") {
    return <EmailMarketingDetail />;
  }
  if (service.path[0] === "analytics-tracking") {
    return <AnalyticsTrackingDetail faqs={service.faqs} />;
  }
  if (service.path[0] === "content-writing") {
    return <ContentWritingDetail />;
  }
  if (service.path[0] === "web-development") {
    return <WebDevelopmentDetail />;
  }
  if (service.path[0] === "social-media-marketing") {
    return <SocialMediaMarketingDetail />;
  }
  if (service.path[0] === "online-branding") {
    return <OnlineBrandingDetail />;
  }
  if (service.path.length === 1 && service.path[0] === "website-design") {
    return <WebDesignDetail />;
  }
  if (service.path.join("/") === "website-design/ecommerce-website-design") {
    return <EcommerceWebsiteDesignDetail />;
  }
  if (service.path.join("/") === "website-design/dynamic-website-design") {
    return <DynamicWebsiteDesignDetail />;
  }
  if (service.path[0] === "pay-per-click-marketing") {
    return <PayPerClickDetail faqs={service.faqs} />;
  }

  return <>
    <section className="service-detail-hero"><div className="service-breadcrumbs"><Link href="/services">Services</Link><span>/</span>{parentService && <><Link href={serviceHref(parentService)}>{parentService.label}</Link><span>/</span></>}<span>{service.label}</span></div><Reveal className="service-detail-hero-content"><div className="eyebrow"><span className="eyebrow-line" /> {service.eyebrow}</div><h1>{service.heroHeadline}</h1><p>{service.summary}</p><Link className="button button-lime" href="/#contact">Discuss this service <span aria-hidden="true">↗</span></Link></Reveal><SubjectIllustration serviceKey={service.path.at(-1) ?? service.path[0]} subject={service.subject} /></section>

    <Reveal className="homepage-section-reveal"><section className="service-detail-benefits"><div className="eyebrow"><span className="eyebrow-line" /> KYA MILEGA</div><h2>Useful work.<br /><span className="serif-accent">Clear outcomes.</span></h2><p className="service-benefits-intro">{service.description}</p><div className="service-benefits-grid">{service.outcomes.slice(0, 3).map((outcome, index) => <Reveal className="service-benefit-card" delay={index * 0.06} key={outcome}><span className="service-benefit-number">0{index + 1}</span><h3>{outcome}</h3><p>{index === 0 ? "A focused foundation shaped around your goals and audience." : index === 1 ? "Practical direction your team can understand and use." : "Simple measures that show what to improve next."}</p><b aria-hidden="true">↗</b></Reveal>)}</div></section></Reveal>

    {childServices.length > 0 && <Reveal className="homepage-section-reveal"><section className="service-subservices"><div className="eyebrow"><span className="eyebrow-line" /> WEBSITE DESIGN OPTIONS</div><h2>Choose the experience<br /><span className="serif-accent">you need.</span></h2><div className="service-subservice-grid">{childServices.map((child) => <Link className="service-subservice-card" href={serviceHref(child)} key={child.path.join("/")}><span>{child.label}</span><p>{child.summary}</p><b aria-hidden="true">↗</b></Link>)}</div></section></Reveal>}

    <Reveal className="homepage-section-reveal"><section className="service-detail-process"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PROCESS</div><h2>Clear steps.<br /><span className="serif-accent">Thoughtful progress.</span></h2><p>We keep the work collaborative, focused, and easy to understand.</p></div><div className="service-process-list">{service.process.map((step, index) => <article className="service-process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p><span aria-hidden="true">↗</span></article>)}</div></section></Reveal>

    <ServicePricingSection serviceSlug={service.path.join("/")} serviceLabel={service.label} />
    <Reveal className="homepage-section-reveal"><section className="service-detail-faq"><div className="service-faq-heading"><div className="eyebrow"><span className="eyebrow-line" /> FAQ</div><h2>Questions,<br /><span className="serif-accent">answered.</span></h2><p>Still deciding? Here are a few useful starting points.</p></div><div className="service-faq-list">{service.faqs.map((faq) => <details className="service-faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section></Reveal>

    <Reveal className="homepage-section-reveal"><section className="service-detail-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> READY TO TALK?</div><h2>Let&apos;s make a plan<br /><span className="serif-accent">that fits.</span></h2></div><Link className="button button-dark" href="/#contact">Ask about {service.label} <span aria-hidden="true">↗</span></Link></section></Reveal>
  </>;
}

const seoReasons = [
  ["Higher Search Engine Rankings", "Climb to the top of Google search results and get discovered by more potential customers.", TrendingUp],
  ["More Organic Traffic", "Attract quality visitors to your website without spending on paid advertising.", Users],
  ["Improved Brand Visibility & Credibility", "Build trust and authority in your industry with consistent top rankings.", BadgeIcon],
  ["Better User Experience", "Optimized websites that are fast, mobile-friendly, and easy to navigate.", Gauge],
  ["Long-term Results", "Sustainable growth that compounds over time, unlike paid ads that stop when you stop paying.", Link2],
  ["Consistent Online Success", "Build a solid foundation for continuous growth and market leadership.", Target],
] as const;

const seoServices = [
  ["On-Page SEO Optimization", "We optimize the structure, content, and keywords of your website to make sure Google understands and ranks your pages accordingly.", ["Keyword optimization", "Title & meta description optimization", "URL optimization", "Image alt tags", "Schema markup", "Internal linking"]],
  ["Technical SEO", "We make sure that your website is fast, responsive, and technically sound, improving user experience and search engine performance.", ["Website speed optimization", "Mobile-friendly optimization", "Fix crawl & index issues", "XML sitemap setup", "Robots.txt optimization"]],
  ["Off-Page SEO / Link Building", "Improve your domain authority by building high-quality backlinks and brand mentions.", ["Guest blogging", "High-authority backlinks", "Directory submissions", "Local citations"]],
  ["Content Strategy & Creation", "SEO-friendly content created to engage your target audience while improving rankings.", ["Creating blog content", "Service page content", "Keyword-rich website copy", "Landing page content"]],
  ["Local SEO", "Ideal for local businesses looking to show up on Google Maps and local search results.", ["Google Business Profile optimization", "Local keyword targeting", "NAP consistency", "Local link building"]],
  ["SEO Analytics & Reporting", "Track your progress with detailed insights and transparent reporting.", ["Performance tracking", "Competitor analysis", "Monthly reports", "ROI measurement"]],
] as const;

const seoServiceIcons = [Search, Gauge, Link2, FileText, MapPin, ChartNoAxesCombined] as const;

const seoProcess = [["01", "Website & Competitor Analysis", "Comprehensive audit to understand strengths and gaps."], ["02", "Strategy Planning", "Custom SEO plan built for your business goals."], ["03", "Execution & Optimization", "On-page, technical, and off-page SEO implementation."], ["04", "Monitoring & Reporting", "Monthly performance reports with insights and improvements."]];
const seoWhyUs = [["Results-Oriented SEO Strategies", "We focus on delivering measurable outcomes that directly impact your bottom line."], ["Transparent and Regular Reporting", "Stay informed with detailed monthly reports showing exactly what we're doing and the results we're achieving."], ["Tailor-Made Plans", "Custom strategies designed for businesses of all sizes, from startups to enterprises."], ["Latest Tools & Techniques", "We use cutting-edge SEO tools and proven techniques to stay ahead of the competition."], ["Dedicated SEO Professionals", "Our experienced team is committed to your success and available to support you every step of the way."]];

function BadgeIcon({ size, strokeWidth }: { size?: number; strokeWidth?: number }) { return <span className="seo-badge-icon" style={{ width: size, height: size, borderWidth: strokeWidth }} />; }

const emailOffers = [
  ["Campaign direction", "Plan timely campaigns around launches, offers, education, and customer moments.", Mail],
  ["Responsive templates", "Create clean, on-brand layouts that stay readable across inboxes and screens.", FileText],
  ["Lifecycle automation", "Map welcome, nurture, re-engagement, and post-purchase journeys around real needs.", Bell],
  ["Audience segments", "Use interests, behavior, and lifecycle stage to make each message more relevant.", Users],
  ["Conversion copy", "Shape subject lines, body copy, and calls to action that make the next step clear.", PenTool],
  ["Testing and reporting", "Compare ideas and turn engagement data into practical improvements for the next send.", ChartNoAxesCombined],
] as const;
const emailProcess = [["01", "Audience and goals", "Understand who you want to reach, what they need, and which action matters."], ["02", "Content system", "Plan themes, messages, templates, and segments that make communication consistent."], ["03", "Automation setup", "Build considered journeys that support people through key moments in their relationship with your brand."], ["04", "Quality check and launch", "Review content, links, responsive behavior, and sending details before launch."], ["05", "Learn and improve", "Use campaign signals to refine future messages, segments, and customer journeys."]];
const emailTools = ["Mailchimp", "Klaviyo", "HubSpot", "ActiveCampaign", "ConvertKit", "MailerLite"];

function EmailMarketingDetail() {
  return <div className="email-landing">
    <section className="email-hero"><div className="email-hero-copy"><div className="eyebrow"><span className="eyebrow-line" /> EMAIL MARKETING</div><h1>Make every message <span className="serif-accent">move the relationship forward.</span></h1><p>Build thoughtful email journeys that keep your audience close, support decisions, and create more opportunities to grow.</p><div className="email-actions"><Link className="button button-lime" href="/#contact">Plan your email strategy <span>↗</span></Link><Link className="text-link" href="#email-offer">Explore the approach <span>↘</span></Link></div></div><div className="email-hero-image"><Image src="/images/email-marketing-hero-transparent.png" alt="Email marketing illustration showing a person working with campaign messages and envelopes" width={736} height={1104} priority sizes="(max-width: 700px) 86vw, 38vw" /></div></section>

    <section className="email-intro"><div><div className="eyebrow"><span className="eyebrow-line" /> EMAIL THAT EARNS ATTENTION</div><h2>Useful communication.<br /><span className="serif-accent">Better customer moments.</span></h2></div><p>Email should feel like a helpful part of the customer experience—not noise in an inbox. We bring strategy, copy, design, segmentation, and measurement together so each campaign has a clear reason to exist.</p></section>

    <section className="email-offer" id="email-offer"><div className="email-section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE CAN BUILD</div><h2>A practical system for <span className="serif-accent">consistent growth.</span></h2></div><p>Choose the pieces that fit your audience, team, platform, and current stage of growth.</p></div><div className="email-offer-grid">{emailOffers.map(([title, text, Icon], index) => <article key={title}><span className="email-card-number">0{index + 1}</span><span className="email-icon"><Icon size={22} strokeWidth={1.5} /></span><h3>{title}</h3><p>{text}</p><span className="email-card-arrow">↗</span></article>)}</div></section>

    <section className="email-why"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> WHY EMAIL MARKETING</div><h2>Turn attention into <span className="serif-accent">ongoing value.</span></h2></div><div className="email-why-list"><p><strong>More relevant conversations</strong> — Give different audiences a reason to keep listening.</p><p><strong>More repeat opportunities</strong> — Stay useful between the moments when customers buy.</p><p><strong>More clarity for your team</strong> — See which topics, offers, and journeys are earning a response.</p><p><strong>A stronger owned channel</strong> — Build a direct relationship that does not depend on one platform.</p></div></section>

    <section className="email-tools"><div className="eyebrow"><span className="eyebrow-line" /> TOOLS WE CAN WORK WITH</div><h2>Designed around your <span className="serif-accent">stack.</span></h2><div>{emailTools.map((tool) => <span key={tool}>{tool}</span>)}</div></section>

    <section className="email-process"><div><div className="eyebrow"><span className="eyebrow-line" /> OUR PROCESS</div><h2>From first idea<br /><span className="serif-accent">to smarter sends.</span></h2><p>A focused workflow keeps the strategy clear and the execution dependable.</p></div><div className="email-process-list">{emailProcess.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><b>↗</b></article>)}</div></section>

    <ServicePricingSection serviceSlug="email-marketing" serviceLabel="Email marketing" />
    <section className="email-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> READY TO SEND BETTER</div><h2>Let&apos;s make your inbox a <span className="serif-accent">growth channel.</span></h2></div><Link className="button button-dark" href="/#contact">Speak with an expert <span>↗</span></Link></section>
  </div>;
}

const analyticsPillars = [
  ["Data-Driven Insights", "Make decisions based on real numbers, not guesswork.", TrendingUp],
  ["User Behavior", "Understand exactly how visitors interact with your site.", Eye],
  ["Conversion Funnel", "Identify drop-off points and optimize your sales process.", Filter],
] as const;

const analyticsStats = [
  ["+127%", "Average ROI Increase", "Consistent Growth"],
  ["+89%", "Campaign Performance", "Multi-channel lift"],
  ["+54%", "Conversion Rate", "Funnel optimization"],
  ["+73%", "Ad Spend Efficiency", "Less wasted budget"],
] as const;

const analyticsDeliverables = [
  "Accurate data for smarter decisions",
  "Better ROI on marketing campaigns",
  "Fully optimized conversion funnels",
  "Real-time performance reporting",
  "A complete understanding of user behavior",
  "Reduced ad waste",
  "Improved targeting & retargeting",
] as const;

function AnalyticsTrackingDetail({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="analytics-landing">
      <section className="analytics-hero">
        <div className="service-breadcrumbs">
          <Link href="/services">Services</Link>
          <span>/</span>
          <span>Analytics &amp; tracking</span>
        </div>

        <Reveal className="analytics-hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> ADVANCED ANALYTICS &amp; TRACKING SERVICES
          </div>
          <h1>
            Track Everything That <span className="serif-accent">Matters Most.</span>
          </h1>
          <p>
            Understand your audience, optimize performance, and make smarter data-driven decisions. We help businesses track user behavior, measure results, and uncover insights that fuel powerful marketing growth.
          </p>
          <div className="analytics-actions">
            <Link className="button button-lime" href="/#contact">
              Contact us <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-dark" href="/#work">
              View Works <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="#analytics-live-lab">
              Try live simulator <span aria-hidden="true">↘</span>
            </Link>
          </div>

          <div className="analytics-hero-trust" aria-label="Tracking reliability highlights">
            <div>
              <strong>500+</strong>
              <span>Clients</span>
            </div>
            <div>
              <strong>99.9%</strong>
              <span>Accuracy</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Tracking</span>
            </div>
          </div>
        </Reveal>

        <Reveal className="analytics-hero-visual" delay={0.14}>
          <div className="service-analytics-image analytics-hero-frame">
            <Image
              src="/images/pic4.png"
              alt="Real-time analytics and conversion tracking dashboard with funnel charts and traffic telemetry"
              width={1200}
              height={675}
              priority
              sizes="(max-width: 900px) 92vw, 44vw"
            />
          </div>
          <div className="analytics-floating-chip">
            <Activity size={16} />
            <div>
              <strong>GA4 · GTM · Meta Pixel</strong>
              <span>Real-time event verification active</span>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal className="homepage-section-reveal">
        <section className="analytics-stats-band" aria-label="Analytics impact benchmarks">
          {analyticsStats.map(([metric, label, sub]) => (
            <div className="analytics-stat-item" key={label}>
              <strong>{metric}</strong>
              <span>{label}</span>
              <small>{sub}</small>
            </div>
          ))}
        </section>
      </Reveal>

      <Reveal className="homepage-section-reveal">
        <section className="analytics-essential-section">
          <div className="analytics-essential-head">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> WHY ANALYTICS &amp; TRACKING IS ESSENTIAL
              </div>
              <h2>
                Without proper tracking, marketing becomes <span className="serif-accent">guesswork.</span>
              </h2>
            </div>
            <p>
              Our analytics solutions give you a clear picture of how your audience behaves, what drives conversions, and where your campaigns need improvement. With accurate data, your business makes smarter, faster, and more profitable decisions.
            </p>
          </div>

          <div className="analytics-pillars-grid">
            {analyticsPillars.map(([title, text, Icon], index) => (
              <article className="analytics-pillar-card" key={title}>
                <div className="analytics-pillar-top">
                  <span>0{index + 1}</span>
                  <span className="analytics-pillar-icon">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <AnalyticsFunnelLab />

      <AnalyticsServiceStackBuilder />

      <AnalyticsProcessAndTools />

      <Reveal className="homepage-section-reveal">
        <section className="analytics-outcomes-section">
          <div className="analytics-outcomes-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> WHAT YOU GET WITH OUR ANALYTICS SOLUTIONS
            </div>
            <h2>
              Cleaner signals.<br />
              <span className="serif-accent">Stronger growth.</span>
            </h2>
            <p>
              Every setup is built to eliminate blind spots across paid ads, organic search, and landing page funnels so your team spends budget where it actually converts.
            </p>
          </div>
          <ul className="analytics-outcomes-list">
            {analyticsDeliverables.map((item) => (
              <li key={item}>
                <span className="analytics-check-badge" aria-hidden="true">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <ServicePricingSection serviceSlug="analytics-tracking" serviceLabel="Analytics & tracking" />

      <Reveal className="homepage-section-reveal">
        <section className="service-detail-faq">
          <div className="service-faq-heading">
            <div className="eyebrow">
              <span className="eyebrow-line" /> FAQ
            </div>
            <h2>
              Questions,<br />
              <span className="serif-accent">answered.</span>
            </h2>
            <p>Everything you need to know before setting up or auditing your analytics stack.</p>
          </div>
          <div className="service-faq-list">
            {faqs.map((faq) => (
              <details className="service-faq-item" key={faq.question}>
                <summary>
                  {faq.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal className="homepage-section-reveal">
        <section className="analytics-cta">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> READY TO TRACK EVERYTHING THAT MATTERS?
            </div>
            <h2>
              Let us help you unlock the insights that grow your business <span className="serif-accent">faster.</span>
            </h2>
          </div>
          <div className="analytics-cta-actions">
            <Link className="button button-dark" href="/#contact">
              Contact us <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-lime" href="/#work">
              View Works <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

function SeoServiceDetail() {
  return <div className="seo-landing">
    <section className="seo-landing-hero"><div className="seo-landing-hero-copy"><div className="eyebrow"><span className="eyebrow-line" /> SEARCH ENGINE OPTIMIZATION</div><h1>SEO Solutions Designed to <span className="serif-accent">Grow Your Business</span></h1><p>Get higher rankings, quality leads, and consistent online success with our result-focused SEO solutions.</p><div className="seo-landing-actions"><Link className="button button-lime" href="/#contact">Get Started Today <span>↗</span></Link><Link className="text-link" href="#seo-services">View Our Services <span>↗</span></Link></div></div><div className="seo-hero-image"><Image src="/images/seo-illustration-adaptive.svg" alt="SEO illustration showing search insights and growth figures" width={726} height={606} priority sizes="(max-width: 700px) 86vw, 42vw" /></div></section>

    <section className="seo-intro-section"><div><div className="eyebrow"><span className="eyebrow-line" /> SEO THAT MOVES BUSINESS FORWARD</div><h2>Drive Organic Traffic and Boost Visibility with <span className="serif-accent">Expert SEO Solutions</span></h2></div><div className="seo-intro-copy"><p>At Innovistasol, we offer powerful, data-driven SEO strategies that will improve your search engine rankings, increase your website traffic, and generate high-quality leads.</p><p>Whether you&apos;re a startup, small business, or enterprise, our SEO services help you build long-term online visibility and sustainable growth.</p></div><div className="seo-team-image"><Image src="/images/seo-team-collaboration.png" alt="SEO strategy team collaborating around analytics and growth charts" width={1128} height={752} sizes="(max-width: 700px) 86vw, 28vw" /></div></section>

    <section className="seo-reasons-section"><div className="seo-section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> WHY SEO MATTERS</div><h2>Why SEO Matters for <span className="serif-accent">Your Business</span></h2></div><p>SEO is one of the most effective ways to grow your business online. When your website appears near the top of Google search results, you attract potential customers organically — without buying ads.</p></div><div className="seo-reasons-grid">{seoReasons.map(([title, text, Icon]) => <article className="seo-reason-card" key={title}><span className="seo-icon-wrap"><Icon size={22} strokeWidth={1.5} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></section>

    <section className="seo-stats-band"><div><strong>11<span>+</span></strong><small>Digital Services</small></div><div><strong>6</strong><small>SEO Disciplines</small></div><div><strong>4</strong><small>Step SEO Process</small></div></section>

    <section className="seo-benefits-section"><div className="seo-benefits-copy"><div className="eyebrow"><span className="eyebrow-line" /> THE SEO ADVANTAGE</div><h2>Built for sustainable <span className="serif-accent">growth.</span></h2><p>With the right SEO strategy, your business builds long-term trust, credibility, and authority in your industry. It improves the overall user experience, increases website traffic, and ensures your brand stays competitive in today&apos;s digital marketplace.</p><p>In short, SEO is not just a marketing option — it is a long-term investment that drives consistent, sustainable business growth.</p></div><div className="seo-benefit-list"><h3>Key Benefits of SEO</h3>{["Higher search engine rankings", "More organic, free traffic", "Improved brand visibility & credibility", "Enhanced user experience", "Long-term, consistent results", "Better ROI than paid advertising"].map((benefit) => <div key={benefit}><Check size={16} /><span>{benefit}</span></div>)}</div></section>

    <section className="seo-services-section" id="seo-services"><div className="seo-section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE DO</div><h2>Our SEO <span className="serif-accent">Services</span></h2></div><p>Comprehensive solutions for every aspect of SEO.</p></div><div className="seo-services-grid">{seoServices.map(([title, text, items], index) => { const Icon = seoServiceIcons[index]; return <article className="seo-service-card" tabIndex={0} key={title}><div className="seo-service-card-top"><span>0{index + 1}</span><span className="seo-service-card-arrow">↗</span></div><div className="seo-service-icon"><Icon size={25} strokeWidth={1.55} /></div><h3>{title}</h3><p>{text}</p><div className="seo-service-includes-label">INCLUDED IN THIS SERVICE</div><ul>{items.map((item) => <li key={item}><Check size={13} />{item}</li>)}</ul></article>; })}</div></section>

    <section className="seo-process-section"><div className="seo-section-heading"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> HOW WE WORK</div><h2>Our SEO <span className="serif-accent">Process</span></h2></div><p>A systematic approach to delivering measurable SEO results.</p></div><div className="seo-process-grid">{seoProcess.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>

    <section className="seo-why-section"><div className="seo-section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> WHY INNOVISTASOL</div><h2>Your trusted partner for <span className="serif-accent">sustainable online growth</span></h2></div></div><div className="seo-why-grid">{seoWhyUs.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>

    <ServicePricingSection serviceSlug="seo" serviceLabel="SEO" />
    <section className="seo-legacy-pricing-section"><div className="seo-section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> TRANSPARENT PRICING</div><h2>Simple, Flexible <span className="serif-accent">Pricing Plans</span></h2></div><p>Choose the perfect SEO plan for your business needs. All plans include our proven SEO methodology.</p></div><div className="seo-pricing-grid"><SeoPlan title="Starter" description="Perfect for small businesses just starting their SEO journey" price="$499" items={["Basic keyword research", "On-page optimization (10 pages)", "Monthly performance report", "Technical SEO audit", "Local SEO setup", "Email support"]} /><SeoPlan title="Professional" description="Ideal for growing businesses wanting competitive advantage" price="$999" featured items={["Advanced keyword research", "On-page optimization (50+ pages)", "Weekly performance updates", "Technical & site speed optimization", "Backlink building strategy", "Content creation (4 posts/month)", "Phone & email support", "Competitor analysis"]} /><SeoPlan title="Enterprise" description="For large organizations with complex SEO needs" price="Custom" items={["Custom SEO strategy", "Unlimited page optimization", "Real-time analytics dashboard", "Full technical SEO suite", "Aggressive link building", "Content creation (unlimited)", "Dedicated account manager", "24/7 priority support"]} /></div></section>

    <section className="seo-audit-cta" id="seo-contact"><div><div className="eyebrow"><span className="eyebrow-line" /> NEED HELP CHOOSING?</div><h2>Not sure which plan is <span className="serif-accent">right for you?</span></h2><p>Let our experts review your website and recommend a custom plan tailored to your goals.</p></div><Link className="button button-dark" href="/#contact">Get Free SEO Audit <span>↗</span></Link></section>
  </div>;
}

function SeoPlan({ title, description, price, items, featured = false }: { title: string; description: string; price: string; items: readonly string[]; featured?: boolean }) {
  return <article className={`seo-plan seo-plan-${title.toLowerCase()}${featured ? " is-featured" : ""}`} tabIndex={0}>{featured && <span className="seo-plan-badge">MOST POPULAR</span>}<div className="seo-plan-orb" aria-hidden="true" /><h3>{title}</h3><p>{description}</p><strong>{price}<small>{price === "Custom" ? "/ tailored pricing" : "/per month"}</small></strong><Link className="button button-lime" href="#seo-contact">Get Started <span>↗</span></Link><ul>{items.map((item) => <li key={item}><Check size={13} />{item}</li>)}</ul></article>;
}

const ppcAdvantages = [
  ["Laser-Focused Audience Reach", "Connect directly with high-intent buyers based on search signals, interests, and location.", Target],
  ["Active Daily Account Care", "We check pacing, bids, and search terms every day so your ads stay sharp and efficient.", Activity],
  ["Qualified Traffic Flow", "Bring visitors who are genuinely ready to compare, inquire, or purchase from your brand.", MousePointer2],
  ["Search & Rival Intelligence", "Monitor shifts in competitor messaging and auction trends to stay one step ahead.", Search],
  ["Disciplined Budget Control", "Direct spend toward top-performing segments while cutting wasted clicks quickly.", CircleDollarSign],
  ["Faster Momentum", "Launch structured tests that surface winning audiences and copy without months of guesswork.", TrendingUp],
  ["Open, Honest Reporting", "Clear weekly summaries showing clicks, conversions, and exact cost per lead or sale.", BarChart3],
  ["Revenue-First Planning", "Every campaign decision ties back to real pipeline, margin, and measurable ROI.", ShieldCheck],
] as const;

const ppcOfferings = [
  ["Search Ads Management", "End-to-end Google Search and Shopping setup, bid tuning, and ongoing care built for steady conversions.", Search, ["Account & campaign architecture", "Smart bidding & budget pacing", "Negative keyword hygiene"]],
  ["Intent & Keyword Architecture", "Deep query mapping to capture commercial demand while filtering out low-value clicks.", Compass, ["High-intent term discovery", "Match-type structuring", "Competitor gap analysis"]],
  ["Conversion Rate Optimization", "Continuous split testing on headlines, visuals, and landing cues to bring down acquisition cost.", Sparkles, ["A/B ad copy & creative tests", "Audience refinement loops", "Funnel drop-off fixes"]],
  ["Cross-Channel Paid Media", "Extend your reach seamlessly across Google, Microsoft Bing, Meta, LinkedIn, YouTube, and Snapchat.", Layers, ["Platform-specific messaging", "Retargeting audience sync", "Unified cross-channel tracking"]],
] as const;

const ppcHowItWorks = [
  ["01", "Discover Demand", "We map the exact queries, interests, and triggers your ideal customers respond to."],
  ["02", "Craft Persuasive Ads", "Sharp copy and scroll-stopping creative designed to win attention and qualified clicks."],
  ["03", "Manage Bids & Budgets", "Balanced bidding strategies that protect your ad spend while maximizing visible reach."],
  ["04", "Test, Refine & Scale", "Ongoing experiments and data-backed tweaks that steadily lift return on ad spend."],
] as const;

const ppcPlanFeatures = [
  "Live performance tracking",
  "Daily bid & budget tuning",
  "Structured A/B ad testing",
  "Full conversion tracking",
  "Clear weekly reports",
  "Precision audience targeting",
  "Spend pacing & guardrails",
  "24/7 dedicated support",
] as const;

const ppcPricingPlans = [
  { id: "google-ads", name: "Google Ads", price: "$129", cadence: "/month", blurb: "Capture active buyers searching right now on Google Search and Display." },
  { id: "facebook-ads", name: "Facebook Ads", price: "$99", cadence: "/month", blurb: "Reach targeted local and global audiences across Facebook feeds and stories." },
  { id: "instagram-ads", name: "Instagram Ads", price: "$99", cadence: "/month", blurb: "Visual campaigns tailored for Reels, Stories, and high-engagement discovery." },
  { id: "video-ads", name: "Video Ads", price: "$149", cadence: "/month", blurb: "High-impact YouTube and social video placements built for brand lift and action.", popular: true },
  { id: "linkedin-ads", name: "LinkedIn Ads", price: "$179", cadence: "/month", blurb: "B2B lead generation aimed at decision-makers by role, industry, and company size." },
  { id: "snapchat-ads", name: "Snapchat Ads", price: "$69", cadence: "/month", blurb: "Fast, mobile-first ad formats ideal for younger demographics and local promos." },
] as const;

const ppcBlueprint = [
  ["01", "Market & Competitor Audit", "Benchmark your industry, rival ad angles, and realistic cost-per-click ranges."],
  ["02", "Audience Segmentation", "Group buyers by intent, demographics, and lifecycle stage for sharper relevance."],
  ["03", "Keyword & Query Mapping", "Prioritize high-converting search terms while blocking irrelevant traffic early."],
  ["04", "Tracking & Attribution Setup", "Verify pixels, tags, calls, and form events so every conversion counts accurately."],
  ["05", "Ad Copy & Creative Build", "Produce clear messaging and visual assets aligned with each platform's format."],
  ["06", "Structured Launch", "Roll out campaigns cleanly with tight naming, pacing limits, and QA checks."],
  ["07", "Daily Performance Tuning", "Prune underperforming ads, refine bids, and shift spend to proven winners."],
  ["08", "Weekly Insights & Next Steps", "Share crisp summaries highlighting wins, learnings, and upcoming optimizations."],
] as const;

function PayPerClickDetail({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="ppc-landing">
      <section className="ppc-hero">
        <div className="service-breadcrumbs">
          <Link href="/services">Services</Link>
          <span>/</span>
          <span>Pay-per-click marketing</span>
        </div>

        <Reveal className="ppc-hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> PAY-PER-CLICK MANAGEMENT
          </div>
          <h1>
            Turn every click into <span className="serif-accent">measurable growth.</span>
          </h1>
          <p>
            Attract ready-to-buy visitors and protect your ad budget with data-backed paid campaigns across search, social, and video platforms.
          </p>
          <div className="ppc-hero-actions">
            <Link className="button button-lime" href="/#contact">
              Launch your campaign <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="#ppc-pricing">
              Explore monthly plans <span aria-hidden="true">↘</span>
            </Link>
          </div>
          <div className="ppc-hero-metrics" aria-label="PPC management highlights">
            <div>
              <strong>6</strong>
              <span>Ad Platforms</span>
            </div>
            <div>
              <strong>Daily</strong>
              <span>Optimization</span>
            </div>
            <div>
              <strong>Weekly</strong>
              <span>Live Reports</span>
            </div>
          </div>
        </Reveal>

        <Reveal className="ppc-hero-visual" delay={0.12}>
          <Image className="ppc-visual-light" src="/ppc-visual-light.svg" alt="Pay per click marketing illustration light" width={640} height={480} priority sizes="(max-width: 700px) 90vw, 42vw" />
          <Image className="ppc-visual-dark" src="/ppc-visual-dark.svg" alt="Pay per click marketing illustration dark" width={640} height={480} priority sizes="(max-width: 700px) 90vw, 42vw" />
        </Reveal>
      </section>

      <Reveal className="homepage-section-reveal">
        <section className="ppc-why-section">
          <div className="ppc-section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> WHY PARTNER WITH US
              </div>
              <h2>
                Built as a revenue engine, <span className="serif-accent">not just ad clicks.</span>
              </h2>
            </div>
            <p>
              We look past vanity impressions to engineer paid acquisition systems that steadily generate qualified leads, sales, and healthy return on spend.
            </p>
          </div>
          <div className="ppc-advantages-grid">
            {ppcAdvantages.map(([title, text, Icon], index) => (
              <article className="ppc-advantage-card" key={title}>
                <div className="ppc-card-top">
                  <span className="ppc-card-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="ppc-icon-badge" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal className="homepage-section-reveal">
        <section className="ppc-services-section" id="ppc-services">
          <div className="ppc-section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> CORE CAPABILITIES
              </div>
              <h2>
                Paid media services tailored <span className="serif-accent">to your goals.</span>
              </h2>
            </div>
            <p>
              From initial keyword strategy to cross-channel scaling, choose the focused support your account needs most.
            </p>
          </div>
          <div className="ppc-services-grid">
            {ppcOfferings.map(([title, text, Icon, items], index) => (
              <article className="ppc-service-card" tabIndex={0} key={title}>
                <div className="ppc-service-card-head">
                  <span className="ppc-icon-badge" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <span className="ppc-card-index">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul>
                  {items.map((item) => (
                    <li key={item}>
                      <Check size={13} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal className="homepage-section-reveal">
        <section className="ppc-how-section">
          <div className="ppc-section-heading">
            <div>
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-line" /> HOW PPC WORKS
              </div>
              <h2>
                A clear framework for <span className="serif-accent">smarter ad spend.</span>
              </h2>
            </div>
            <p>
              Knowing how each stage connects helps you invest confidently and spot growth opportunities faster.
            </p>
          </div>
          <div className="ppc-how-grid">
            {ppcHowItWorks.map(([step, title, text]) => (
              <article className="ppc-how-card" key={step}>
                <span className="ppc-how-step">{step}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal className="homepage-section-reveal">
        <section className="ppc-pricing-section" id="ppc-pricing">
          <div className="ppc-section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> STRAIGHTFORWARD PRICING
              </div>
              <h2>
                Pick the channel plan that <span className="serif-accent">fits your stage.</span>
              </h2>
            </div>
            <p>
              Every monthly management plan includes daily monitoring, creative testing, accurate conversion tracking, and weekly reporting.
            </p>
          </div>

          <div className="ppc-pricing-grid">
            {ppcPricingPlans.map((plan, index) => (
              <article
                className={`ppc-plan-card${"popular" in plan && plan.popular ? " is-popular" : ""}`}
                tabIndex={0}
                key={plan.id}
              >
                {"popular" in plan && plan.popular && (
                  <span className="ppc-plan-badge">MOST POPULAR</span>
                )}
                <div className="ppc-plan-head">
                  <span className="ppc-card-index">0{index + 1}</span>
                  <h3>{plan.name}</h3>
                </div>
                <p className="ppc-plan-blurb">{plan.blurb}</p>
                <div className="ppc-plan-price">
                  <strong>{plan.price}</strong>
                  <span>{plan.cadence}</span>
                </div>
                <Link
                  className="button button-lime ppc-plan-btn"
                  href={`/checkout/pay-per-click-marketing/${plan.id}`}
                >
                  Get Started <span aria-hidden="true">↗</span>
                </Link>
                <ul className="ppc-plan-features">
                  {ppcPlanFeatures.map((feature) => (
                    <li key={feature}>
                      <Check size={13} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="ppc-consult-strip">
            <div>
              <h3>Ready to scale your paid campaigns?</h3>
              <p>
                Not sure which ad network matches your audience? Book a quick strategy call and we&apos;ll map the ideal mix for your budget.
              </p>
            </div>
            <Link className="button button-dark" href="/#contact">
              Schedule Free Consultation <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal className="homepage-section-reveal">
        <section className="ppc-blueprint-section">
          <div className="ppc-section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> OUR 8-STEP WORKFLOW
              </div>
              <h2>
                How we build <span className="serif-accent">high-converting campaigns.</span>
              </h2>
            </div>
            <p>
              From deep market audits to weekly performance tuning, our structured process keeps every detail accountable.
            </p>
          </div>
          <div className="ppc-blueprint-grid">
            {ppcBlueprint.map(([num, title, text]) => (
              <article className="ppc-blueprint-step" key={num}>
                <span>{num}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal className="homepage-section-reveal">
        <section className="service-detail-faq">
          <div className="service-faq-heading">
            <div className="eyebrow">
              <span className="eyebrow-line" /> FAQ
            </div>
            <h2>
              Questions,<br />
              <span className="serif-accent">answered.</span>
            </h2>
            <p>Quick answers before launching or upgrading your paid advertising accounts.</p>
          </div>
          <div className="service-faq-list">
            {faqs.map((faq) => (
              <details className="service-faq-item" key={faq.question}>
                <summary>
                  {faq.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal className="homepage-section-reveal">
        <section className="ppc-cta">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> START YOUR CAMPAIGN TODAY
            </div>
            <h2>
              Our 8-step workflow handles every detail from research to <span className="serif-accent">consistent ROI.</span>
            </h2>
          </div>
          <div className="ppc-cta-actions">
            <Link className="button button-dark" href="/#contact">
              Get Started Today <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-lime" href="/#contact">
              Email our team <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

function ContentWritingDetail() {
  return (
    <div className="content-writing-landing">
      <ServiceHero
        eyebrow="CONTENT WRITING"
        headline={<>Words that earn <span className="serif-accent">attention.</span></>}
        description="We create and improve digital content based on your audience, brand voice, and page goals. This can include website copy, service pages, campaign messages, and editorial content."
        ctaLabel="Discuss your content needs"
        ctaHref="/#contact"
        imageLight="/content-writing-light.svg"
        imageDark="/content-writing-dark.svg"
        imageAlt="Content writing illustration showing documents, pen and idea bulb"
        imageWidth={726}
        imageHeight={606}
      />
      <Reveal className="homepage-section-reveal"><section className="service-detail-benefits"><div className="eyebrow"><span className="eyebrow-line" /> KYA MILEGA</div><h2>Useful work.<br /><span className="serif-accent">Clear outcomes.</span></h2><p className="service-benefits-intro">We create and improve digital content based on your audience, brand voice, and page goals. This can include website copy, service pages, campaign messages, and editorial content.</p><div className="service-benefits-grid">{["Website and service-page copy", "Blog and editorial content", "Content outlines and briefs"].map((outcome, index) => <Reveal className="service-benefit-card" delay={index * 0.06} key={outcome}><span className="service-benefit-number">0{index + 1}</span><h3>{outcome}</h3><p>A focused foundation shaped around your goals and audience.</p><b aria-hidden="true">↗</b></Reveal>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-process"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PROCESS</div><h2>Clear steps.<br /><span className="serif-accent">Thoughtful progress.</span></h2><p>We keep the work collaborative, focused, and easy to understand.</p></div><div className="service-process-list">{["Learn your offer, audience, and voice", "Plan the message and page structure", "Draft, review, and refine with your team"].map((step, index) => <article className="service-process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p><span aria-hidden="true">↗</span></article>)}</div></section></Reveal>
      <ServicePricingSection serviceSlug="content-writing" serviceLabel="Content writing" />
      <Reveal className="homepage-section-reveal"><section className="service-detail-faq"><div className="service-faq-heading"><div className="eyebrow"><span className="eyebrow-line" /> FAQ</div><h2>Questions,<br /><span className="serif-accent">answered.</span></h2><p>Still deciding? Here are a few useful starting points.</p></div><div className="service-faq-list">{[{ question: "Can you write in our existing brand voice?", answer: "Yes. We learn your tone, audience, and offer before drafting, and use feedback to make the writing feel like your business." }, { question: "What types of content can you create?", answer: "Website pages, service pages, campaign copy, articles, briefs, and other digital content agreed in your scope." }].map((faq) => <details className="service-faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> READY TO TALK?</div><h2>Let&apos;s make a plan<br /><span className="serif-accent">that fits.</span></h2></div><Link className="button button-dark" href="/#contact">Ask about Content writing <span aria-hidden="true">↗</span></Link></section></Reveal>
    </div>
  );
}

function WebDevelopmentDetail() {
  return (
    <div className="web-development-landing">
      <ServiceHero
        eyebrow="WEB DEVELOPMENT"
        headline={<>Built fast, built to <span className="serif-accent">last.</span></>}
        description="We turn approved designs into accessible, responsive websites and connect the pieces needed for your business workflow. The implementation is planned around the content, integrations, and technical requirements agreed for the project."
        ctaLabel="Discuss your development needs"
        ctaHref="/#contact"
        imageLight="/web-development-light.svg"
        imageDark="/web-development-dark.svg"
        imageAlt="Web development illustration showing laptop, code blocks and server"
        imageWidth={726}
        imageHeight={606}
      />
      <Reveal className="homepage-section-reveal"><section className="service-detail-benefits"><div className="eyebrow"><span className="eyebrow-line" /> KYA MILEGA</div><h2>Useful work.<br /><span className="serif-accent">Clear outcomes.</span></h2><p className="service-benefits-intro">We turn approved designs into accessible, responsive websites and connect the pieces needed for your business workflow.</p><div className="service-benefits-grid">{["Responsive frontend implementation", "Reusable page and interface components", "Content and form integrations"].map((outcome, index) => <Reveal className="service-benefit-card" delay={index * 0.06} key={outcome}><span className="service-benefit-number">0{index + 1}</span><h3>{outcome}</h3><p>A focused foundation shaped around your goals and audience.</p><b aria-hidden="true">↗</b></Reveal>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-process"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PROCESS</div><h2>Clear steps.<br /><span className="serif-accent">Thoughtful progress.</span></h2><p>We keep the work collaborative, focused, and easy to understand.</p></div><div className="service-process-list">{["Confirm technical requirements and content model", "Build and review the experience in staging", "Prepare the site for launch and handover"].map((step, index) => <article className="service-process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p><span aria-hidden="true">↗</span></article>)}</div></section></Reveal>
      <ServicePricingSection serviceSlug="web-development" serviceLabel="Web development" />
      <Reveal className="homepage-section-reveal"><section className="service-detail-faq"><div className="service-faq-heading"><div className="eyebrow"><span className="eyebrow-line" /> FAQ</div><h2>Questions,<br /><span className="serif-accent">answered.</span></h2><p>Still deciding? Here are a few useful starting points.</p></div><div className="service-faq-list">{[{ question: "What technologies do you use?", answer: "We choose a maintainable modern stack around the project requirements, content needs, and future handover plan." }, { question: "Do you support launch and handover?", answer: "Yes. Launch preparation, documentation, and a clear handover are included when agreed in the project scope." }].map((faq) => <details className="service-faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> READY TO TALK?</div><h2>Let&apos;s make a plan<br /><span className="serif-accent">that fits.</span></h2></div><Link className="button button-dark" href="/#contact">Ask about Web development <span aria-hidden="true">↗</span></Link></section></Reveal>
    </div>
  );
}

function SocialMediaMarketingDetail() {
  return (
    <div className="social-media-marketing-landing">
      <ServiceHero
        eyebrow="SOCIAL MEDIA"
        headline={<>Turn followers into <span className="serif-accent">customers.</span></>}
        description="Build a recognizable social presence with content that fits your brand and audience. We help plan your social media activity with a consistent voice, useful content themes, and platform-aware creative."
        ctaLabel="Discuss your social strategy"
        ctaHref="/#contact"
        imageLight="/social-media-marketing-light.svg"
        imageDark="/social-media-marketing-dark.svg"
        imageAlt="Social media marketing illustration showing smartphone with like comment and share icons"
        imageWidth={726}
        imageHeight={606}
      />
      <Reveal className="homepage-section-reveal"><section className="service-detail-benefits"><div className="eyebrow"><span className="eyebrow-line" /> KYA MILEGA</div><h2>Useful work.<br /><span className="serif-accent">Clear outcomes.</span></h2><p className="service-benefits-intro">Build a recognizable social presence with content that fits your brand and audience.</p><div className="service-benefits-grid">{["Platform and audience recommendations", "Content themes and monthly calendar", "Creative and copy direction", "Engagement and performance reporting"].map((outcome, index) => <Reveal className="service-benefit-card" delay={index * 0.06} key={outcome}><span className="service-benefit-number">0{index + 1}</span><h3>{outcome}</h3><p>A focused foundation shaped around your goals and audience.</p><b aria-hidden="true">↗</b></Reveal>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-process"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PROCESS</div><h2>Clear steps.<br /><span className="serif-accent">Thoughtful progress.</span></h2><p>We keep the work collaborative, focused, and easy to understand.</p></div><div className="service-process-list">{["Choose the right channels and define your voice", "Plan content around audience questions and business priorities", "Review engagement and adapt the calendar"].map((step, index) => <article className="service-process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p><span aria-hidden="true">↗</span></article>)}</div></section></Reveal>
      <ServicePricingSection serviceSlug="social-media-marketing" serviceLabel="Social media marketing" />
      <Reveal className="homepage-section-reveal"><section className="service-detail-faq"><div className="service-faq-heading"><div className="eyebrow"><span className="eyebrow-line" /> FAQ</div><h2>Questions,<br /><span className="serif-accent">answered.</span></h2><p>Still deciding? Here are a few useful starting points.</p></div><div className="service-faq-list">{[{ question: "Which social platforms should we focus on?", answer: "We recommend channels based on your audience, offer, content strengths, and the kind of action you want people to take." }, { question: "Do you create the content too?", answer: "We can provide strategy, content direction, copy, creative guidance, or a complete agreed content workflow." }].map((faq) => <details className="service-faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> READY TO TALK?</div><h2>Let&apos;s make a plan<br /><span className="serif-accent">that fits.</span></h2></div><Link className="button button-dark" href="/#contact">Ask about Social media marketing <span aria-hidden="true">↗</span></Link></section></Reveal>
    </div>
  );
}

function OnlineBrandingDetail() {
  return (
    <div className="online-branding-landing">
      <ServiceHero
        eyebrow="ONLINE BRANDING"
        headline={<>A brand people <span className="serif-accent">remember.</span></>}
        description="Make your brand more consistent and recognizable across digital touchpoints. We help align your online presence with what makes your business distinctive, including brand messaging, visual direction, social profiles, and practical guidance for communicating consistently across channels."
        ctaLabel="Discuss your brand direction"
        ctaHref="/#contact"
        imageLight="/online-branding-light.svg"
        imageDark="/online-branding-dark.svg"
        imageAlt="Online branding illustration showing colour swatches abstract emblem and megaphone"
        imageWidth={726}
        imageHeight={606}
      />
      <Reveal className="homepage-section-reveal"><section className="service-detail-benefits"><div className="eyebrow"><span className="eyebrow-line" /> KYA MILEGA</div><h2>Useful work.<br /><span className="serif-accent">Clear outcomes.</span></h2><p className="service-benefits-intro">Make your brand more consistent and recognizable across digital touchpoints.</p><div className="service-benefits-grid">{["Brand and audience discovery", "Digital messaging and tone guidance", "Visual consistency recommendations", "Channel and profile improvements"].map((outcome, index) => <Reveal className="service-benefit-card" delay={index * 0.06} key={outcome}><span className="service-benefit-number">0{index + 1}</span><h3>{outcome}</h3><p>A focused foundation shaped around your goals and audience.</p><b aria-hidden="true">↗</b></Reveal>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-process"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PROCESS</div><h2>Clear steps.<br /><span className="serif-accent">Thoughtful progress.</span></h2><p>We keep the work collaborative, focused, and easy to understand.</p></div><div className="service-process-list">{["Understand your positioning and audience", "Define a consistent message and visual direction", "Apply the direction across agreed channels"].map((step, index) => <article className="service-process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p><span aria-hidden="true">↗</span></article>)}</div></section></Reveal>
      <ServicePricingSection serviceSlug="online-branding" serviceLabel="Online branding" />
      <Reveal className="homepage-section-reveal"><section className="service-detail-faq"><div className="service-faq-heading"><div className="eyebrow"><span className="eyebrow-line" /> FAQ</div><h2>Questions,<br /><span className="serif-accent">answered.</span></h2><p>Still deciding? Here are a few useful starting points.</p></div><div className="service-faq-list">{[{ question: "Can you refresh an existing online brand?", answer: "Yes. We can clarify what is already working and create a more consistent direction for the places customers meet you online." }, { question: "Does online branding include a new logo?", answer: "It can, if that is the right need. The scope is agreed around the brand assets and touchpoints that matter most." }].map((faq) => <details className="service-faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> READY TO TALK?</div><h2>Let&apos;s make a plan<br /><span className="serif-accent">that fits.</span></h2></div><Link className="button button-dark" href="/#contact">Ask about Online branding <span aria-hidden="true">↗</span></Link></section></Reveal>
    </div>
  );
}

function WebDesignDetail() {
  return (
    <div className="web-design-landing">
      <ServiceHero
        eyebrow="WEBSITE DESIGN"
        headline={<>Design that feels <span className="serif-accent">effortless.</span></>}
        description="We shape website experiences around your brand, your content, and the actions visitors need to take. From wireframes to responsive visual design, each page is planned to feel coherent on mobile and desktop."
        ctaLabel="Discuss your website design"
        ctaHref="/#contact"
        imageLight="/web-design-light.svg"
        imageDark="/web-design-dark.svg"
        imageAlt="Website design illustration showing desktop and mobile wireframes with design tools"
        imageWidth={726}
        imageHeight={606}
      />
      <Reveal className="homepage-section-reveal"><section className="service-detail-benefits"><div className="eyebrow"><span className="eyebrow-line" /> KYA MILEGA</div><h2>Useful work.<br /><span className="serif-accent">Clear outcomes.</span></h2><p className="service-benefits-intro">We shape website experiences around your brand, your content, and the actions visitors need to take.</p><div className="service-benefits-grid">{["Sitemap and page planning", "Responsive wireframes and visual design", "Design system and reusable page sections", "Conversion-focused content hierarchy"].map((outcome, index) => <Reveal className="service-benefit-card" delay={index * 0.06} key={outcome}><span className="service-benefit-number">0{index + 1}</span><h3>{outcome}</h3><p>A focused foundation shaped around your goals and audience.</p><b aria-hidden="true">↗</b></Reveal>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-process"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PROCESS</div><h2>Clear steps.<br /><span className="serif-accent">Thoughtful progress.</span></h2><p>We keep the work collaborative, focused, and easy to understand.</p></div><div className="service-process-list">{["Agree goals, audience, and site structure", "Create and review responsive design concepts", "Prepare approved designs for development"].map((step, index) => <article className="service-process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p><span aria-hidden="true">↗</span></article>)}</div></section></Reveal>
      <ServicePricingSection serviceSlug="website-design" serviceLabel="Website design" />
      <Reveal className="homepage-section-reveal"><section className="service-detail-faq"><div className="service-faq-heading"><div className="eyebrow"><span className="eyebrow-line" /> FAQ</div><h2>Questions,<br /><span className="serif-accent">answered.</span></h2><p>Still deciding? Here are a few useful starting points.</p></div><div className="service-faq-list">{[{ question: "Do you design for mobile as well as desktop?", answer: "Yes. Responsive behavior is planned from the start so the experience stays clear across screen sizes." }, { question: "Can you work with an existing brand?", answer: "Yes. We can extend an existing identity or help establish a practical visual direction for the website." }].map((faq) => <details className="service-faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> READY TO TALK?</div><h2>Let&apos;s make a plan<br /><span className="serif-accent">that fits.</span></h2></div><Link className="button button-dark" href="/#contact">Ask about Website design <span aria-hidden="true">↗</span></Link></section></Reveal>
    </div>
  );
}

function EcommerceWebsiteDesignDetail() {
  return (
    <div className="ecommerce-website-design-landing">
      <ServiceHero
        eyebrow="WEBSITE DESIGN / E-COMMERCE"
        headline={<>Stores built to <span className="serif-accent">sell.</span></>}
        description="Help shoppers browse products, understand the offer, and move through checkout with confidence. We design online storefronts with clear product discovery, useful product details, and a straightforward purchase journey."
        ctaLabel="Discuss your store design"
        ctaHref="/#contact"
        imageLight="/ecommerce-website-design.svg"
        imageDark="/ecommerce-website-design.svg"
        imageAlt="E-commerce website design illustration showing online store screen with shopping cart and parcels"
        imageWidth={726}
        imageHeight={606}
      />
      <Reveal className="homepage-section-reveal"><section className="service-detail-benefits"><div className="eyebrow"><span className="eyebrow-line" /> KYA MILEGA</div><h2>Useful work.<br /><span className="serif-accent">Clear outcomes.</span></h2><p className="service-benefits-intro">Help shoppers browse products, understand the offer, and move through checkout with confidence.</p><div className="service-benefits-grid">{["Store and product-category structure", "Product detail page layouts", "Cart and checkout experience planning", "Responsive shopping experience"].map((outcome, index) => <Reveal className="service-benefit-card" delay={index * 0.06} key={outcome}><span className="service-benefit-number">0{index + 1}</span><h3>{outcome}</h3><p>A focused foundation shaped around your goals and audience.</p><b aria-hidden="true">↗</b></Reveal>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-process"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PROCESS</div><h2>Clear steps.<br /><span className="serif-accent">Thoughtful progress.</span></h2><p>We keep the work collaborative, focused, and easy to understand.</p></div><div className="service-process-list">{["Map the catalog and customer shopping journey", "Design key storefront and product screens", "Review checkout requirements with your platform team"].map((step, index) => <article className="service-process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p><span aria-hidden="true">↗</span></article>)}</div></section></Reveal>
      <ServicePricingSection serviceSlug="website-design/ecommerce-website-design" serviceLabel="E-commerce website design" />
      <Reveal className="homepage-section-reveal"><section className="service-detail-faq"><div className="service-faq-heading"><div className="eyebrow"><span className="eyebrow-line" /> FAQ</div><h2>Questions,<br /><span className="serif-accent">answered.</span></h2><p>Still deciding? Here are a few useful starting points.</p></div><div className="service-faq-list">{[{ question: "Can you design around our e-commerce platform?", answer: "Yes. We plan the experience around your catalog, platform constraints, payments, shipping, and customer journey." }, { question: "Do you design the checkout too?", answer: "Yes. Cart and checkout are considered as part of the wider shopping experience." }].map((faq) => <details className="service-faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> READY TO TALK?</div><h2>Let&apos;s make a plan<br /><span className="serif-accent">that fits.</span></h2></div><Link className="button button-dark" href="/#contact">Ask about E-commerce website design <span aria-hidden="true">↗</span></Link></section></Reveal>
    </div>
  );
}

function DynamicWebsiteDesignDetail() {
  return (
    <div className="dynamic-website-design-landing">
      <ServiceHero
        eyebrow="WEBSITE DESIGN / DYNAMIC WEBSITES"
        headline={<>Websites that update <span className="serif-accent">with you.</span></>}
        description="Plan flexible website experiences that can support changing content and visitor needs. Dynamic websites can connect page experiences to frequently updated content, forms, or other business systems."
        ctaLabel="Discuss your dynamic website"
        ctaHref="/#contact"
        imageLight="/dynamic-website-design.svg"
        imageDark="/dynamic-website-design.svg"
        imageAlt="Dynamic website design illustration showing browser window linked to a database with moving modules"
        imageWidth={726}
        imageHeight={606}
      />
      <Reveal className="homepage-section-reveal"><section className="service-detail-benefits"><div className="eyebrow"><span className="eyebrow-line" /> KYA MILEGA</div><h2>Useful work.<br /><span className="serif-accent">Clear outcomes.</span></h2><p className="service-benefits-intro">Plan flexible website experiences that can support changing content and visitor needs.</p><div className="service-benefits-grid">{["Flexible page and content patterns", "Interactive page-state designs", "Forms and data-flow planning", "Responsive layouts for evolving content"].map((outcome, index) => <Reveal className="service-benefit-card" delay={index * 0.06} key={outcome}><span className="service-benefit-number">0{index + 1}</span><h3>{outcome}</h3><p>A focused foundation shaped around your goals and audience.</p><b aria-hidden="true">↗</b></Reveal>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-process"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PROCESS</div><h2>Clear steps.<br /><span className="serif-accent">Thoughtful progress.</span></h2><p>We keep the work collaborative, focused, and easy to understand.</p></div><div className="service-process-list">{["Identify which content or interactions need to change", "Map states, data, and user journeys", "Design and review the responsive experience"].map((step, index) => <article className="service-process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p><span aria-hidden="true">↗</span></article>)}</div></section></Reveal>
      <ServicePricingSection serviceSlug="website-design/dynamic-website-design" serviceLabel="Dynamic website design" />
      <Reveal className="homepage-section-reveal"><section className="service-detail-faq"><div className="service-faq-heading"><div className="eyebrow"><span className="eyebrow-line" /> FAQ</div><h2>Questions,<br /><span className="serif-accent">answered.</span></h2><p>Still deciding? Here are a few useful starting points.</p></div><div className="service-faq-list">{[{ question: "What makes a website dynamic?", answer: "Dynamic experiences connect page patterns to changing content, forms, data, or business systems instead of relying only on fixed pages." }, { question: "Can you design the states and interactions?", answer: "Yes. We map the content, user journeys, and interactive states before designing the responsive experience." }].map((faq) => <details className="service-faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section></Reveal>
      <Reveal className="homepage-section-reveal"><section className="service-detail-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> READY TO TALK?</div><h2>Let&apos;s make a plan<br /><span className="serif-accent">that fits.</span></h2></div><Link className="button button-dark" href="/#contact">Ask about Dynamic website design <span aria-hidden="true">↗</span></Link></section></Reveal>
    </div>
  );
}

const illustrationIcons = { seo: [Search, BarChart3, Target], "pay-per-click-marketing": [MousePointer2, Target, CircleDollarSign], "email-marketing": [Mail, FileText, Bell], "social-media-marketing": [Smartphone, Share2, Users], "analytics-tracking": [ChartNoAxesCombined, PieChart, Database], "content-writing": [FileText, PenTool, Lightbulb], "website-design": [Globe2, Palette, Smartphone], "ecommerce-website-design": [ShoppingCart, Package, CircleDollarSign], "dynamic-website-design": [Globe2, Database, Wrench], "online-branding": [Palette, Megaphone, Target], "web-development": [Code2, Server, Wrench] } as const;

function SubjectIllustration({ serviceKey, subject }: { serviceKey: string; subject: string }) { const icons = illustrationIcons[serviceKey as keyof typeof illustrationIcons] ?? [Globe2, Target, Gauge]; return <div className={`subject-illustration subject-${serviceKey}`} role="img" aria-label={subject}><div className="subject-glow" /><div className="subject-platform"><span /><span /><span /></div><div className="subject-orbit subject-orbit-a" /><div className="subject-orbit subject-orbit-b" />{icons.map((Icon, index) => <div className={`subject-object subject-object-${index + 1}`} key={index}><Icon size={index === 0 ? 56 : 30} strokeWidth={1.35} /><i /></div>)}</div>; }

function ServiceDetailFallback() { return <section className="service-detail-hero service-detail-fallback" aria-label="Loading service details"><div className="service-detail-hero-content"><div className="service-fallback-line" /><div className="service-fallback-title" /><div className="service-fallback-copy" /><div className="service-fallback-button" /></div><div className="service-detail-art" aria-hidden="true" /></section>; }
