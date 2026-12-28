// components/service-hero.tsx
// Reusable two-column service page hero used by content-writing and web-development.
// Page-specific content (copy, CTA, illustrations) is passed in as props.
"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./motion-effects";

type ServiceHeroProps = {
  eyebrow: string;
  headline: ReactNode;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageLight: string;
  imageDark: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
};

export function ServiceHero({
  eyebrow,
  headline,
  description,
  ctaLabel,
  ctaHref,
  imageLight,
  imageDark,
  imageAlt,
  imageWidth = 800,
  imageHeight = 600,
}: ServiceHeroProps) {
  return (
    <section className="service-hero" aria-labelledby="service-hero-heading">
      <div className="service-hero-breadcrumbs">
        <Link href="/services">Services</Link>
        <span aria-hidden="true">/</span>
        <span>{eyebrow}</span>
      </div>
      <Reveal className="service-hero-copy">
        <div className="eyebrow service-hero-eyebrow">
          <span className="eyebrow-line" />
          {eyebrow}
        </div>
        <h1 id="service-hero-heading" className="service-hero-headline">
          {headline}
        </h1>
        <p className="service-hero-description">{description}</p>
        <div className="service-hero-actions">
          <Link className="button button-lime service-hero-cta" href={ctaHref}>
            {ctaLabel} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </Reveal>
      <Reveal className="service-hero-visual" delay={0.1}>
        <div className="service-hero-image-wrap">
          <Image
            className="service-hero-image-light"
            src={imageLight}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            priority
            sizes="(max-width: 700px) 92vw, 44vw"
          />
          <Image
            className="service-hero-image-dark"
            src={imageDark}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            priority
            sizes="(max-width: 700px) 92vw, 44vw"
          />
        </div>
      </Reveal>
    </section>
  );
}
