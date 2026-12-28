"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { primaryServices, serviceHref } from "../lib/services";
import Logo from "./logo";
import { ThemeToggle } from "./theme-toggle";

type SiteHeaderProps = { active?: "about" | "services" };

export function SiteHeader({ active }: SiteHeaderProps) {
  const pathname = usePathname();
  useEffect(() => {
    document.querySelectorAll<HTMLDetailsElement>("details.services-nav").forEach((menu) => { menu.open = false; });
  }, [pathname]);

  const closeServicesMenu = () => {
    document.querySelectorAll<HTMLDetailsElement>("details.services-nav").forEach((menu) => { menu.open = false; });
  };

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

      <details className="mobile-menu">
        <summary aria-label="Open navigation"><span /><span /></summary>
        <nav aria-label="Mobile navigation">
          <Link href="/services">All services</Link>
          <details className="mobile-services-group">
            <summary>Marketing services <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" /></summary>
            {primaryServices.filter((service) => service.path[0] !== "website-design").map((service) => (
              <Link href={serviceHref(service)} key={service.path[0]}>{service.label}</Link>
            ))}
          </details>
          <details className="mobile-services-group">
            <summary>Website design <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" /></summary>
            <Link href={serviceHref(websiteDesign!)}>Website design overview</Link>
            {websiteDesignChildren.map((child) => <Link href={child.href} key={child.href}>{child.label}</Link>)}
          </details>
          <Link href="/#work">Our work</Link>
          <Link href="/about">About us</Link>
          <Link href="/#process">How we work</Link>
          <Link href="/support">Support</Link>
          <Link href="/#contact">Let&apos;s talk</Link>
        </nav>
      </details>
    </header>
  );
}
