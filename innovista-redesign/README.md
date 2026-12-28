# Innovista Solution website

An original, responsive digital marketing website built with Next.js App Router, React, TypeScript, Tailwind CSS, and Motion for React. The current homepage is a visual prototype: its layout, copy, interactions, and responsive styles are in the app source.

## Frontend stack

| Area | Technology |
| --- | --- |
| Frontend framework | Next.js App Router + React + TypeScript |
| Styling | Tailwind CSS + custom responsive CSS |
| Animation | Framer Motion (now Motion for React; installed as `motion`, imported from `motion/react`) |

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project map

- `ARCHITECTURE.md` — app structure, payment journey, routes, and security requirements
- `app/page.tsx` — homepage sections and content
- `app/services/page.tsx` — services overview page
- `app/services/[...slug]/page.tsx` — statically generated service detail pages
- `app/lib/services.ts` — service page content and URL definitions
- `app/components/site-header.tsx` — shared desktop and mobile services navigation
- `app/components/site-footer.tsx` — shared footer used on every page
- `app/components/contact-journey-form.tsx` — three-step enquiry flow (currently prepares an email draft)
- `app/about/page.tsx` — company story, mission, vision, and values
- `app/support/page.tsx` — support contact options and FAQs
- `app/components/motion-effects.tsx` — scroll reveals and scroll progress animation
- `app/globals.css` — design system, responsive layout, animations, and reduced-motion support
- `app/layout.tsx` — root document and SEO metadata
- `public/` — local images, icons, and other static assets

## Before launch

- Confirm the copy, brand direction, contact details, service list, and any proof points with the company owner.
- Replace prototype sections with approved case studies, testimonials, and photography.
- Build and connect the remaining pages, then complete content, accessibility, SEO migration, and deployment work.
- Keep credentials in deployment environment variables; never commit secrets.
