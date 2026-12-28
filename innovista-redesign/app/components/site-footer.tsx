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
        <div className="footer-col">
          <h3 className="footer-heading">Services</h3>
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
              <a href="https://www.instagram.com/innovistasol" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-social-instagram"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.071 3.252.144 4.771 1.691 4.919 4.631.071 1.497-.095 2.921-.224 4.312s-.44 2.868-.895 4.278c-.277.852-.726 1.678-1.338 2.382s-1.333 1.062-2.193 1.48c-1.136.552-2.362.886-3.79.886-3.204 0-3.584-.012-4.85-.071-3.252-.144-4.771-1.691-4.919-4.631-.071-1.497.095-2.921.224-4.312s.44-2.868.895-4.278c.277-.852.726-1.678 1.338-2.382s1.333-1.062 2.193-1.48c1.136-.552 2.362-.886 3.79-.886zm0-2.163c-3.259 0-4.876.216-5.775.612s-1.834 1.253-2.438 2.27-1.145 2.04-1.434 3.271-.367 2.739-.305 4.127c.029.641.077 1.262.145 1.853s.172 1.168.327 1.71.436 1.168.751 1.617c.327.463.736.83 1.22 1.106s1.011.437 1.617.75c.542.155 1.163.203 1.71.145 1.388.062 3.088-.087 4.127-.305 1.23-.29 2.27-.894 3.271-1.434s1.418-1.092 2.27-2.438c.396-.599.612-1.216.612-1.955-.001-1.361-.217-3.259-.612-4.738-.749-.883-1.808-1.584-2.881-2.011-1.438-.57-3.31-.533-4.605-.306-.215.036-.412.08-.595.109zM12 9.409c-1.44 0-2.612 1.172-2.612 2.612s1.172 2.612 2.612 2.612 2.612-1.172 2.612-2.612-1.172-2.612-2.612-2.612zm0 4.082c-.811 0-1.47-.66-1.47-1.47s.66-1.47 1.47-1.47 1.47.66 1.47 1.47-.659 1.47-1.47 1.47z"/></svg></a>
              <a href="https://x.com/innovistasol" target="_blank" rel="noopener noreferrer" aria-label="X" className="footer-social-x"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z"/></svg></a>
              <a href="https://www.youtube.com/@InnovistaSolution" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="footer-social-youtube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.196a3.376 3.376 0 0 0-2.054-2.868C19.506 2.337 12 2.337 12 2.337s-7.506 0-9.444 1.028a3.377 3.377 0 0 0-2.055 2.868C.382 8.312.382 14.689.382 14.689s0 6.376 2.054 8.505c1.938 2.028 9.444 2.028 9.444 2.028s7.506 0 9.444-1.028a3.376 3.376 0 0 0 2.055-2.868c2.054-2.129 2.054-8.505 2.054-8.505s.001-6.377-2.056-8.495zm-20.55 9.584V8.034l5.227 2.767z"/></svg></a>
              <a href="https://github.com/itservices-bit" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="footer-social-github"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.828c5.082 0 9.206 3.998 9.206 8.954 0 3.98-2.571 7.342-6.113 8.424-.42.117-.627-.344-.627-.835-.227-.293-.738-1.244-.738-1.244-.57-.395-1.395-.944-1.68-1.424-.237-.964-.923-1.657-1.835-1.657-1.886-.24-1.33-1.072-1.33-1.364-.002-.344.011-.779-.128-1.435-.128-.713-.019-1.293-.508-1.614-.896-.36-.223-.94-.772-.586-1.455-.292-1.49-.776-2.19-.776-2.897 0-.392-.736-1.44-.736-1.44-.392-.736-.736-1.678-.736-1.678-.628-.336-.567-1.09-.567-1.09-.392-.736-.736-1.678-.736-1.678-.628-.336-.567-1.09-.567-1.09-1.134-.063-2.266.567-2.266 1.02 0 .697.277 1.328.736 1.678.455.345 1.042.576 1.794.576 2.213 0 4.021-1.623 4.021-3.658 0-.828-.293-1.515-.736-2.072-.445-.557-1.07-.908-1.794-.908-1.177 0-2.132.953-2.132 2.132 0 .294.118.567.392.75.392.444 1.042.897 2.132 1.474.987.084 1.974.168 2.97.168 1.01 0 1.997-.084 2.97-.168 1.09-.577 1.74-1.03 2.132-1.474.274-.183.392-.456.392-.75 0-1.179-.955-2.132-2.132-2.132-.724 0-1.349.351-1.794.908-.443.557-.736 1.244-.736 2.072 0 2.035 1.808 3.658 4.021 3.658.752 0 1.339-.231 1.794-.576.459-.344.736-.981.736-1.678 0-.453-.071-.83-.118-1.02"/></svg></a>
            </div>
          </div>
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
