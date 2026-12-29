import Link from "next/link";
import Logo from "./logo";
import { Mail, Phone, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col footer-brand-col">
          <Link className="brand footer-brand" href="/" aria-label="Innovista home">
            <Logo />
          </Link>
          <p className="footer-tagline">Digital marketing and creative solutions to help businesses grow online.</p>
        </div>
        <div className="footer-col footer-contact-col">
          <h3 className="footer-heading">Contact</h3>
          <ul className="footer-contact-list">
            <li>
              <span className="contact-icon" aria-hidden="true"><Mail size={20} strokeWidth={2} /></span>
              <div className="contact-text"><span className="contact-label">Email</span><a href="mailto:itservices@innovistasolution.net" className="contact-value">itservices@innovistasolution.net</a></div>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true"><Phone size={20} strokeWidth={2} /></span>
              <div className="contact-text"><span className="contact-label">Phone</span><a href="tel:+919910725743" className="contact-value">+91-9910725743</a></div>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true"><MapPin size={20} strokeWidth={2} /></span>
              <div className="contact-text"><span className="contact-label">Address</span><span className="contact-value">House No. 190, Surya Nagar, Phase II, Sector 91, Faridabad, Haryana – 121013</span></div>
            </li>
          </ul>
          <div className="footer-social">
            <span className="footer-social-label">Follow us</span>
            <div className="footer-social-links">
              <a href="https://www.linkedin.com/company/innovista-solution/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer-social-linkedin"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
              <a href="https://www.instagram.com/innovistasol" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-social-instagram"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.071 3.252.144 4.771 1.691 4.919 4.631.071 1.497-.095 2.921-.224 4.312s-.44 2.868-.895 4.278c-.277.852-.726 1.678-1.338 2.382s-1.333 1.062-2.193 1.48c-1.136.552-2.362.886-3.79.886-3.204 0-3.584-.012-4.85-.071-3.252-.144-4.771-1.691-4.919-4.631-.071-1.497.095-2.921.224-4.312s.44-2.868.895-4.278c.277-.852.726-1.678 1.338-2.382s1.333-1.062 2.193 1.48c1.136-.552 2.362-.886 3.79-.886zm0-2.163c-3.259 0-4.876.216-5.775.612s-1.834 1.253-2.438 2.27-1.145 2.04-1.434 3.271-.367 2.739-.305 4.127c.029.641.077 1.262.145 1.853s.172 1.168.327 1.71.436 1.168.751 1.617c.327.463.736.83 1.22 1.106s1.011.437 1.617.75c.542.155 1.163.203 1.71.145 1.388.062 3.088-.087 4.127-.305 1.23-.29 2.27-.894 3.271-1.434s1.418-1.092 2.27-2.438c.396-.599.612-1.216.612-1.955-.001-1.361-.217-3.259-.612-4.738-.749-.883-1.808-1.584-2.881-2.011-1.438-.57-3.31-.533-4.605-.306-.215.036-.412.08-.595.109zM12 9.409c-1.44 0-2.612 1.172-2.612 2.612s1.172 2.612 2.612 2.612 2.612-1.172 2.612-2.612-1.172-2.612-2.612-2.612zm0 4.082c-.811 0-1.47-.66-1.47-1.47s.66-1.47 1.47-1.47 1.47.66 1.47 1.47-.659 1.47-1.47 1.47z"/></svg></a>
              <a href="https://x.com/innovistasol" target="_blank" rel="noopener noreferrer" aria-label="X" className="footer-social-x"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z"/></svg></a>
              <a href="https://www.youtube.com/@InnovistaSolution" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="footer-social-youtube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.196a3.376 3.376 0 0 0-2.054-2.868C19.506 2.337 12 2.337 12 2.337s-7.506 0-9.444 1.028a3.377 3.377 0 0 0-2.055 2.868C.382 8.312.382 14.689.382 14.689s0 6.376 2.054 8.505c1.938 2.028 9.444 2.028 9.444 2.028s7.506 0 9.444-1.028a3.376 3.376 0 0 0 2.055-2.868c2.054-2.129 2.054-8.505 2.054-8.505s.001-6.377-2.056-8.495zm-20.55 9.584V8.034l5.227 2.767z"/></svg></a>
              <a href="https://github.com/itservices-bit" target="_blank" rel="noopener noreferrer" aria-label="Github" className="footer-social-pinterest"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205-.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495 .998.108-.776.417-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.048.138 3.006.404 2.293-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg></a>
            </div>
          </div>
        </div>
        <div className="footer-col">
          <h3 className="footer-heading">Our Services</h3>
          <ul className="footer-link-list">
            <li><Link href="/services/seo">SEO</Link></li>
            <li><Link href="/services/social-media-marketing">Social Media Marketing</Link></li>
            <li><Link href="/services/pay-per-click-marketing">PPC</Link></li>
            <li><Link href="/services/email-marketing">Email Marketing</Link></li>
            <li><Link href="/services/content-writing">Content Marketing</Link></li>
            <li><Link href="/services/analytics-tracking">Analytics &amp; tracking</Link></li>
            <li><Link href="/services/web-development">Web development</Link></li>
            <li><Link href="/services/website-design">Web design</Link></li>
            <li><Link href="/services/online-branding">Online branding</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3 className="footer-heading">Company</h3>
          <ul className="footer-link-list">
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/#work">Our work</Link></li>
            <li><Link href="/#process">How we work</Link></li>
            <li><Link href="/support">Support</Link></li>
            <li><Link href="/#contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copyright">&copy; 2026 Innovista Solution</span>
        <nav className="footer-policy" aria-label="Footer policy links">
          <Link href="/terms">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/refund-policy">Refund Policy</Link>
        </nav>
      </div>
    </footer>
  );
}
