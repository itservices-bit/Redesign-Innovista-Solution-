"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useCallback, useRef } from "react";
import { ChevronDown, X } from "lucide-react";
import { primaryServices, serviceHref } from "../lib/services";
import Logo from "./logo";
import { ThemeToggle } from "./theme-toggle";

type SiteHeaderProps = { active?: "about" | "services" };

export function SiteHeader({ active }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    document.querySelectorAll<HTMLDetailsElement>("details.services-nav").forEach((menu) => { menu.open = false; });
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function onKeydown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeydown);
    return () => window.removeEventListener("keydown", onKeydown);
  }, []);

  const closeServicesMenu = () => {
    document.querySelectorAll<HTMLDetailsElement>("details.services-nav").forEach((menu) => { menu.open = false; });
    setServicesOpen(false);
  };

  const handleOverlayClick = () => setMobileOpen(false);

  const websiteDesign = primaryServices.find((service) => service.path[0] === "website-design");
  const websiteDesignChildren = [
    { label: "E-commerce website design", href: "/services/website-design/ecommerce-website-design" },
    { label: "Dynamic website design", href: "/services/website-design/dynamic-website-design" },
  ];

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Innovista Solution home">
        <Logo priority />
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        <details className={`services-nav${active === "services" ? " is-active" : ""}`}>
          <summary>Services <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" /></summary>
          <div className="services-dropdown">
            <Link className="services-dropdown-all" href="/services">Explore all services <span aria-hidden="true">↗</span></Link>
            <div className="services-dropdown-grid">
              {primaryServices.map((service) => (
                <div className="services-dropdown-item" key={service.path[0]}>
                  <Link href={serviceHref(service)} onClick={closeServicesMenu}>{service.label}</Link>
                  {service.path[0] === websiteDesign?.path[0] && (
                    <div className="services-dropdown-children">
                      {websiteDesignChildren.map((child) => <Link href={child.href} onClick={closeServicesMenu} key={child.href}>{child.label}</Link>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </details>
        <Link href="/#work">Our work</Link>
        <Link className={active === "about" ? "nav-active" : undefined} href="/about">About us</Link>
        <Link href="/#process">How we work</Link>
        <Link href="/support">Support</Link>
      </nav>

      <div className="header-actions">
        <ThemeToggle />
        <Link className="button button-dark header-cta" href="/#contact">Let&apos;s talk <span aria-hidden="true">↗</span></Link>
      </div>

      <button
        type="button"
        className="mobile-menu-toggle"
        aria-expanded={mobileOpen}
        aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMobileOpen((prev) => !prev)}
      >
        <span /><span /><span />
      </button>

      {mobileOpen && (
        <>
          <div className="mobile-drawer-overlay" ref={overlayRef} onClick={handleOverlayClick} />
          <div className="mobile-drawer" ref={drawerRef}>
            <button type="button" className="mobile-drawer-close" aria-label="Close navigation" onClick={closeMenu}>
              <X size={20} strokeWidth={2} aria-hidden="true" />
            </button>
            <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
              <details className="mobile-services-accordion" open={servicesOpen} onToggle={() => setServicesOpen((prev) => !prev)}>
                <summary className="mobile-services-accordion-summary">
                  Services <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" />
                </summary>
                <ul className="mobile-services-list">
                  {primaryServices.map((service) => (
                    <li key={service.path[0]}>
                      <Link href={serviceHref(service)} onClick={closeMenu} className="mobile-service-link">
                        {service.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <details className="mobile-website-design-children">
                      <summary className="mobile-service-link mobile-service-child-summary">
                        Website design <ChevronDown size={12} strokeWidth={1.8} aria-hidden="true" />
                      </summary>
                      <ul className="mobile-children-list">
                        {websiteDesignChildren.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={closeMenu} className="mobile-child-link">{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                </ul>
              </details>
              <Link href="/#work" onClick={closeMenu} className="mobile-nav-link">Our work</Link>
              <Link href="/about" onClick={closeMenu} className={`mobile-nav-link${active === "about" ? " mobile-nav-active" : ""}`}>About us</Link>
              <Link href="/#process" onClick={closeMenu} className="mobile-nav-link">How we work</Link>
              <Link href="/support" onClick={closeMenu} className="mobile-nav-link">Support</Link>
              <Link href="/#contact" onClick={closeMenu} className="mobile-nav-link mobile-nav-cta">Let&apos;s talk <span aria-hidden="true">↗</span></Link>
            </nav>
            <div className="mobile-drawer-bottom">
              <ThemeToggle />
            </div>
          </div>
        </>
      )}
    </header>
  );
}
