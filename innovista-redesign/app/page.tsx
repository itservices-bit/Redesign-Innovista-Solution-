import Link from "next/link";
import Image from "next/image";
import { Reveal } from "./components/motion-effects";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { ContactJourneyForm } from "./components/contact-journey-form";

const services = [
  { number: "01", title: "Search engine optimization", copy: "Be easier to find. Build lasting visibility that brings the right people to your business.", icon: "↗", href: "/services/seo" },
  { number: "02", title: "Paid media & PPC", copy: "Turn intent into action with focused campaigns, clear measurement, and better use of every click.", icon: "◉", href: "/services/pay-per-click-marketing" },
  { number: "03", title: "Social media marketing", copy: "Create a consistent, memorable presence where your audience already spends its time.", icon: "◎", href: "/services/social-media-marketing" },
  { number: "04", title: "Content that connects", copy: "Make every page, post, and campaign useful to real people and easy to discover.", icon: "✳", href: "/services/content-writing" },
];

const steps = [
  ["01", "Get to know your business", "We start with your goals, audience, and what success should look like."],
  ["02", "Build a clear strategy", "A focused plan connects the right channels to the outcomes that matter."],
  ["03", "Create and launch", "We build the agreed experience and get it ready for real customers."],
  ["04", "Measure and refine", "We review performance together and improve the work over time."],
];

export default function Home() {
  return (
    <main>
      <div className="announcement"><span className="announcement-dot" /> Growth starts with a better digital strategy <Link href="#contact">Let’s talk <span aria-hidden="true">↗</span></Link></div>
      <SiteHeader />

      <Reveal className="homepage-section-reveal"><section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Make your<br />next move <span className="serif-accent">matter.</span></h1>
          <p className="hero-description">Digital marketing for ambitious businesses ready to grow with purpose. Strategy first. Meaningful results always.</p>
          <div className="hero-actions"><Link className="button button-lime" href="#contact">Let’s grow together <span aria-hidden="true">↗</span></Link><Link className="text-link" href="#work"><span className="play-icon">▶</span> See how we work</Link></div>
          <div className="hero-proof"><div className="avatar-stack" aria-hidden="true"><span>i</span><span>✳</span><span>◒</span></div><p><strong>A team in your corner.</strong><br />Real people. Thoughtful work.</p><div className="proof-divider" /><div><strong className="proof-star">★★★★★</strong><p>Built around your goals</p></div></div>
        </div>
        <Reveal className="hero-art-reveal" delay={0.16}>
        <div className="hero-art">
          <Image className="hero-illustration hero-illustration-light" src="/hero-visual-light.svg" alt="Digital marketing analytics illustration with a rising growth chart" width={726} height={606} priority sizes="(max-width: 650px) 100vw, 45vw" />
          <Image className="hero-illustration hero-illustration-dark" src="/hero-visual-dark.svg" alt="Digital marketing analytics illustration with a rising growth chart" width={726} height={606} priority sizes="(max-width: 650px) 100vw, 45vw" />
          <div className="hero-art-generated" aria-hidden="true">
          <div className="art-blob blob-one" /><div className="art-blob blob-two" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="orbit-node node-one">↗</div><div className="orbit-node node-two">✳</div>
          <div className="growth-card"><div className="growth-top"><span>YOUR MOMENTUM</span></div><div className="growth-number">Growing <span>with purpose.</span></div><div className="chart-wrap"><div className="chart-labels"><span>MORE VISIBILITY</span><span>MORE MOMENTUM</span></div><svg viewBox="0 0 440 155" role="presentation" aria-hidden="true" className="growth-chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#c5f469" stopOpacity=".32"/><stop offset="100%" stopColor="#c5f469" stopOpacity="0"/></linearGradient></defs><path d="M0 132 C32 126 41 104 72 112 S116 118 142 94 S183 104 210 79 S246 92 270 58 S315 81 341 45 S384 57 405 25 S426 22 440 8 L440 155 L0 155Z" fill="url(#chartFill)"/><path d="M0 132 C32 126 41 104 72 112 S116 118 142 94 S183 104 210 79 S246 92 270 58 S315 81 341 45 S384 57 405 25 S426 22 440 8" fill="none" stroke="#c5f469" strokeWidth="3" strokeLinecap="round"/><circle cx="440" cy="8" r="5" fill="#c5f469"/></svg><div className="chart-months"><span>START</span><span>STRATEGY</span><span>GROWTH</span><span>WHAT’S NEXT</span></div></div></div>
          <div className="floating-note"><span className="note-spark">✳</span><div><strong>Focused work moves you forward</strong><br /><span>when we work together.</span></div></div>
          <div className="art-caption">A LITTLE MORE CLARITY.<br /><span>A LOT MORE POSSIBILITY.</span></div>
          </div>
        </div>
        </Reveal>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 / 04</span></div>
      </section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="trust-strip" aria-label="Our approach"><span>CLEAR STRATEGY, MEANINGFUL GROWTH</span><div><i>✳</i> Thoughtful by design</div><div><i>↗</i> Focused on growth</div><div><i>◎</i> People come first</div></section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="section services-section" id="services"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE DO</div><h2>Business goals need<br />a <span className="serif-accent">clear strategy.</span></h2></div><div className="section-intro"><p>No guesswork. No one-size-fits-all packages. Just the right mix of digital marketing, built around where you want to go.</p><Link className="text-link underline-link" href="/services">Explore all services <span>↗</span></Link></div></div>
        <div className="service-grid">{services.map((service, index) => <Reveal className="service-card-reveal" delay={index * 0.08} key={service.number}><Link className="service-card" href={service.href}><div className="service-card-top"><span>{service.number} / 04</span><span className="service-icon">{service.icon}</span></div><h3>{service.title}</h3><p>{service.copy}</p><span className="card-arrow" aria-hidden="true">↗</span></Link></Reveal>)}</div>
      </section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="work-section" id="work"><div className="work-grid"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> OUR APPROACH</div><h2>Focused work.<br /><span className="serif-accent">Real progress.</span></h2><p className="work-copy">The best results come from understanding the business behind the brief. We bring clarity, curiosity, and a bit of creative spark to every partnership.</p><Link className="button button-lime" href="#contact">Let’s make it happen <span>↗</span></Link></div><Reveal className="work-visual" delay={0.12}><Image src="/images/pic2.png" alt="Three-dimensional digital marketing dashboard with analytics panels and growth bars" width={800} height={800} className="work-dashboard-image" sizes="(max-width: 650px) 90vw, 40vw" /></Reveal></div></section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="section process-section" id="process"><Reveal className="process-heading"><div className="eyebrow"><span className="eyebrow-line" /> HOW WE WORK</div><h2>Four steps.<br /><span className="serif-accent">Clear direction.</span></h2><p>Clear steps, collaborative work, and a team that cares about where you’re going.</p></Reveal><div className="steps">{steps.map(([number, title, copy], index) => <Reveal delay={index * 0.08} key={number}><article className="step"><span className="step-number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div><span className="step-arrow">↗</span></article></Reveal>)}</div></section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="contact-section" id="contact"><div className="contact-content"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> START A CONVERSATION</div><h2>Tell us what<br /><span className="serif-accent">you need.</span></h2><p>Choose a service, share a budget range if you have one, and tell us what you want to achieve.</p><ul className="contact-list"><li><span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#14265B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span><span className="contact-label">Email</span><a href="mailto:itservices@innovistasolution.net" className="contact-value">itservices@innovistasolution.net</a></li><li><span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#14265B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span><span className="contact-label">Phone</span><a href="tel:+919910725743" className="contact-value">+91-9910725743</a></li><li><span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#14265B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span><span className="contact-label">Address</span><span className="contact-value">House No. 190, Surya Nagar, Phase II, Sector 91, Faridabad, Haryana – 121013</span></li></ul></div><ContactJourneyForm /></section></Reveal>

      <div className="campaign-cta"><span className="campaign-cta-label">Start your campaign today</span><Link className="campaign-cta-link" href="#contact">Get started <span aria-hidden="true">↗</span></Link></div>

      <SiteFooter />
    </main>
  );
}
