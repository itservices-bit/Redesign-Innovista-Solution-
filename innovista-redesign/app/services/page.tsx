import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BarChart3, ChartNoAxesCombined, Code2, FileText, Globe2, Mail, Megaphone, MousePointer2, Palette, Search, Share2, Smartphone, type LucideIcon } from "lucide-react";
import { Reveal } from "../components/motion-effects";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { primaryServices, serviceHref } from "../lib/services";

export const metadata: Metadata = {
  title: "Digital Marketing Services |  Solution",
  description:
    "Explore SEO, PPC, email marketing, social media, analytics, content, website design, development, and online branding services.",
};

const serviceCardIcons: Record<string, [LucideIcon, LucideIcon, LucideIcon]> = {
  seo: [Search, BarChart3, ChartNoAxesCombined], "pay-per-click-marketing": [MousePointer2, BarChart3, ChartNoAxesCombined], "email-marketing": [Mail, FileText, Share2], "social-media-marketing": [Smartphone, Share2, Megaphone], "analytics-tracking": [ChartNoAxesCombined, BarChart3, Search], "content-writing": [FileText, Palette, Megaphone], "website-design": [Globe2, Palette, Smartphone], "web-development": [Code2, Globe2, ChartNoAxesCombined], "online-branding": [Palette, Megaphone, Share2],
};

function ServiceCardVisual({ serviceKey, subject }: { serviceKey: string; subject: string }) {
  const icons = serviceCardIcons[serviceKey] ?? [Globe2, Palette, Search];
  return <div className={`service-card-visual service-card-visual-${serviceKey}`} role="img" aria-label={subject}><div className="service-card-visual-glow" />{icons.map((Icon, index) => <span className={`service-card-object service-card-object-${index + 1}`} key={index}><Icon size={index === 0 ? 28 : 17} strokeWidth={1.5} /></span>)}<i className="service-card-visual-line service-card-visual-line-one" /><i className="service-card-visual-line service-card-visual-line-two" /></div>;
}

export default function ServicesPage() {
  return (
    <main className="services-page">
      <div className="announcement"><span className="announcement-dot" /> A thoughtful approach for every growth goal <Link href="/#contact">Let&apos;s talk <span aria-hidden="true">↗</span></Link></div>
      <SiteHeader active="services" />

      <section className="services-hero">
        <div className="services-hero-layout">
          <Reveal className="services-hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> OUR SERVICES</div>
            <h1>The right work<br />for what&apos;s <span className="serif-accent">next.</span></h1>
            <p>Explore digital marketing and web solutions designed around your audience, your goals, and the stage your business is at.</p>
            <Link className="button button-lime" href="/#contact">Tell us what you need <span aria-hidden="true">&#8599;</span></Link>
          </Reveal>
          <Reveal className="services-hero-art" delay={0.12}>
            <Image src="/images/services-hero.svg" alt="Digital marketing services illustration" width={1159} height={771} priority sizes="(max-width: 700px) 90vw, 42vw" />
          </Reveal>
        </div>
      </section>

      <Reveal className="homepage-section-reveal"><section className="services-list-section">
        <div className="services-list-heading">
          <div className="eyebrow"><span className="eyebrow-line" /> HOW WE CAN HELP</div>
          <p>Choose a service to learn more about the approach and the work it can include.</p>
        </div>
        <div className="services-page-grid">
          {primaryServices.map((service, index) => (
            <Reveal className="services-page-card-wrap" delay={index * 0.04} key={service.path[0]}>
              <Link className="services-page-card" href={serviceHref(service)}>
                <div className="services-page-card-top"><span>{String(index + 1).padStart(2, "0")} / {String(primaryServices.length).padStart(2, "0")}</span><span aria-hidden="true">↗</span></div>
                <ServiceCardVisual serviceKey={service.path[0]} subject={service.subject} />
                <h2>{service.title}</h2>
                <strong className="services-page-card-headline">{service.heroHeadline}</strong>
                <p>{service.summary}</p>
                <span className="services-page-card-cta">Explore service <span aria-hidden="true">→</span></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="services-page-cta">
        <div><div className="eyebrow"><span className="eyebrow-line" /> NOT SURE WHERE TO START?</div><h2>Let&apos;s figure out<br /><span className="serif-accent">the right next step.</span></h2></div>
        <Link className="button button-dark" href="/#contact">Talk with our team <span aria-hidden="true">↗</span></Link>
      </section></Reveal>

      <SiteFooter />
    </main>
  );
}
