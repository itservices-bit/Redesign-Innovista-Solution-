import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "../components/motion-effects";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: "About Us | Innovista Solution",
  description:
    "Learn about Innovista Solution, our mission, vision, and values, and how we help businesses grow through digital marketing.",
};

const foundation = [
  {
    number: "01",
    title: "Our Mission",
    copy: "Our mission is to deliver impactful digital marketing services that support measurable growth. We bring together creativity, data-informed strategies, and a focus on client satisfaction to help businesses reach the right audience and build sustainable success.",
    symbol: "↗",
  },
  {
    number: "02",
    title: "Our Vision",
    copy: "We aim to empower businesses with innovative, results-driven digital marketing. Through creativity, thoughtful use of technology, and strategic work, we help brands grow, stand out, and work toward long-term success.",
    symbol: "◎",
  },
  {
    number: "03",
    title: "Our Values",
    copy: "Integrity, innovation, excellence, and collaboration guide our work. We value transparency, creative thinking, client success, continuous learning, and reliable delivery in every partnership.",
    symbol: "✳",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <div className="announcement">
        <span className="announcement-dot" />
        Thoughtful digital growth starts with a clear purpose
        <Link href="/#contact">Let&apos;s talk <span aria-hidden="true">↗</span></Link>
      </div>

      <SiteHeader active="about" />

      <section className="about-hero">
        <Reveal className="about-hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> ABOUT INNOVISTA SOLUTION</div>
          <h1>Marketing solutions<br />for your <span className="serif-accent">company.</span></h1>
          <p>We are a results-driven digital solutions agency helping businesses grow with modern, thoughtful, and high-performing strategies.</p>
          <Link className="button button-lime" href="/#services">Explore what we do <span aria-hidden="true">↗</span></Link>
        </Reveal>
        <Reveal className="about-orbit-art about-office-art" delay={0.12}>
          <Image src="/images/pic5.png" alt="Innovista team collaborating in a bright, modern office" width={1200} height={896} className="about-office-image" priority sizes="(max-width: 700px) 90vw, 42vw" />
        </Reveal>
      </section>

      <Reveal className="homepage-section-reveal"><section className="about-story">
        <div className="about-story-heading">
          <div className="eyebrow"><span className="eyebrow-line" /> WHO WE ARE</div>
          <h2>Creativity, technology<br />and data—with <span className="serif-accent">purpose.</span></h2>
        </div>
        <div className="about-story-copy">
          <p>We combine creativity, technology, and data to deliver digital solutions that make a meaningful impact. From PPC and digital marketing to building an online brand, our focus is helping each client make measurable progress.</p>
          <p>We believe strong partnerships grow through transparency, quality, and consistent work. Our team takes time to understand your goals, shape a practical strategy, and keep improving it with you.</p>
          <Reveal className="about-global-visual" delay={0.1}>
            <Image src="/images/pic1.png" alt="A glowing digital network connecting people and businesses around the world" width={1456} height={816} sizes="(max-width: 700px) 90vw, 42vw" />
          </Reveal>
        </div>
      </section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="about-foundation">
        <div className="about-foundation-heading">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> WHAT GUIDES US</div>
          <h2>Our <span className="serif-accent">foundation.</span></h2>
          <p>Discover the principles that guide our work and shape the partnerships we build.</p>
        </div>
        <div className="foundation-grid">
          {foundation.map((item, index) => (
            <Reveal className="foundation-card-wrap" delay={index * 0.08} key={item.number}>
              <article className="foundation-card">
                <div className="foundation-card-top"><span>{item.number} / 03</span><span className="foundation-symbol" aria-hidden="true">{item.symbol}</span></div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="about-belief">
        <span className="about-belief-mark" aria-hidden="true">✳</span>
        <p>Every project starts with listening.<br /><span className="serif-accent">Lasting growth comes from working together.</span></p>
        <Link className="button button-dark" href="/#contact">Start a conversation <span aria-hidden="true">↗</span></Link>
      </section></Reveal>

      <SiteFooter />
    </main>
  );
}
