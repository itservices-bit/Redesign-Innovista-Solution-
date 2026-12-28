import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "../components/motion-effects";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: "Support | Innovista Solution",
  description:
    "Contact Innovista Solution for help with your project or digital marketing enquiry.",
};

const faqs = [
  {
    question: "How do I get help with an ongoing project?",
    answer:
      "Email itservices@innovistasolution.net with your name, company, and a short description of what you need. Include the project or campaign name if you have it.",
  },
  {
    question: "I am interested in your services. Where should I start?",
    answer:
      "Send us a short note about your business, the services you are considering, and your goals. Our team can discuss a suitable next step with you.",
  },
  {
    question: "What information should I include in my message?",
    answer:
      "Please include your name, business name, preferred contact details, and a clear description of your question. Do not send passwords or payment card details by email.",
  },
  {
    question: "Can I speak to someone by phone?",
    answer:
      "You can call the company at +91 99107 25743. If the team is unavailable, email your question and ask for a callback.",
  },
];

export default function SupportPage() {
  return (
    <main className="support-page">
      <div className="announcement">
        <span className="announcement-dot" />
        Here to help you move forward
        <Link href="/#top">Back to home <span aria-hidden="true">↗</span></Link>
      </div>
      <SiteHeader />

      <section className="support-hero">
        <Reveal className="support-hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> INNOVISTA SOLUTION SUPPORT</div>
          <h1>How can we<br />help you <span className="serif-accent">move forward?</span></h1>
          <p>Tell us what you need help with. Our team is ready to point you in the right direction.</p>
          <div className="support-actions">
            <Link className="button button-lime" href="itservices@innovistasolution.net?subject=Support%20request">Email our team <span aria-hidden="true">↗</span></Link>
            <a className="text-link" href="tel:+919910725743">Call +91 99107 25743</a>
          </div>
        </Reveal>
        <Reveal className="support-contact-card" delay={0.12}>
          <span className="support-card-icon" aria-hidden="true">✳</span>
          <span className="support-card-label">CONTACT THE TEAM</span>
          <a href="mailto:itservices@innovistasolution.net">itservices@innovistasolution.net</a>
          <a href="tel:+919910725743">+91 99107 25743</a>
          <span className="support-card-note">Share your name, company, and a short description so we can direct your request.</span>
        </Reveal>
      </section>

      <Reveal className="homepage-section-reveal"><section className="support-options section">
        <div className="eyebrow"><span className="eyebrow-line" /> START HERE</div>
        <h2>What do you<br /><span className="serif-accent">need help with?</span></h2>
        <div className="support-option-grid">
          <Link className="support-option" href="mailto:itservices@innovistasolution.net?subject=Existing%20project%20support">
            <span>01 / EXISTING CLIENT</span><h3>Project or campaign support</h3><p>Ask a question about an ongoing project, campaign, or deliverable.</p><b aria-hidden="true">↗</b>
          </Link>
          <Link className="support-option" href="mailto:itservices@innovistasolution.net?subject=New%20business%20enquiry">
            <span>02 / NEW ENQUIRY</span><h3>Explore our services</h3><p>Tell us about your business goals and the kind of help you are looking for.</p><b aria-hidden="true">↗</b>
          </Link>
          <Link className="support-option" href="tel:+919910725743">
            <span>03 / SPEAK TO US</span><h3>Call the team</h3><p>Prefer to talk? Call us directly or email to request a callback.</p><b aria-hidden="true">↗</b>
          </Link>
        </div>
      </section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="support-faq">
        <div className="support-faq-heading">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> QUICK ANSWERS</div>
          <h2>Before you<br /><span className="serif-accent">get in touch.</span></h2>
          <p>For anything specific to your project, send us a message and include the details that will help us understand your request.</p>
        </div>
        <div className="support-faq-list">
          {faqs.map((faq) => (
            <details className="support-faq-item" key={faq.question}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section></Reveal>

      <Reveal className="homepage-section-reveal"><section className="support-bottom-cta">
        <div><div className="eyebrow"><span className="eyebrow-line" /> STILL HAVE A QUESTION?</div><h2>We are one<br /><span className="serif-accent">message away.</span></h2></div>
        <Link className="button button-dark" href="mailto:itservices@innovistasolution.net?subject=Support%20request">Contact Innovista Solution <span aria-hidden="true">↗</span></Link>
      </section></Reveal>

      <SiteFooter />
    </main>
  );
}
