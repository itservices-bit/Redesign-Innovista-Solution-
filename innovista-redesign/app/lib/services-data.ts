export type BillingType = "monthly" | "one-time";

export type Plan = {
  id: string;
  name: string;
  priceUsd: number;
  billingType: BillingType;
  features: string[];
  demoPrice?: boolean;
};

export type ServiceData = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  benefits: string[];
  process: string[];
  billingType: BillingType;
  plans: Plan[];
};

export const servicesData: ServiceData[] = [
  {
    id: "seo",
    name: "SEO",
    slug: "seo",
    shortDescription:
      "Build a stronger search presence and help the right customers discover your business.",
    benefits: [
      "Higher rankings on Google for your target keywords",
      "More organic traffic without paying per click",
      "Long-term, compounding visibility",
      "Better trust and credibility with customers",
    ],
    process: [
      "Understand your audience and current search visibility",
      "Prioritize improvements by impact and effort",
      "Implement and measure changes over time",
    ],
    billingType: "monthly",
    plans: [
      {
        id: "starter",
        name: "Starter",
        priceUsd: 99,
        billingType: "monthly",
        features: [
          "Initial strategy review",
          "Core setup recommendations",
          "Monthly progress summary",
          "Email support",
        ],
      },
      {
        id: "professional",
        name: "Professional",
        priceUsd: 199,
        billingType: "monthly",
        features: [
          "Growth strategy and priorities",
          "Ongoing optimization",
          "Monthly performance review",
          "Content and campaign guidance",
          "Priority email support",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        priceUsd: 538,
        billingType: "monthly",
        features: [
          "Tailored growth strategy",
          "Advanced implementation support",
          "Detailed performance reporting",
          "Cross-channel recommendations",
          "Dedicated communication",
        ],
      },
    ],
  },
  {
    id: "pay-per-click-marketing",
    name: "Pay-Per-Click",
    slug: "pay-per-click-marketing",
    shortDescription:
      "Attract ready-to-buy visitors and protect your ad budget with data-backed paid campaigns across search, social, and video platforms.",
    benefits: [
      "Instant visibility on Google and social platforms",
      "Pay only when someone clicks your ad",
      "Full control over daily budget and audience",
      "Measurable ROI with conversion tracking",
    ],
    process: [
      "Market audit, audience mapping & keyword planning",
      "Tracking setup, creative build & structured launch",
      "Daily tuning, A/B testing & weekly reporting",
    ],
    billingType: "monthly",
    plans: [
      {
        id: "google-ads",
        name: "Google Ads",
        priceUsd: 129,
        billingType: "monthly",
        features: [
          "Search campaign setup",
          "Keyword research and bidding",
          "Weekly performance reports",
          "Email support",
        ],
      },
      {
        id: "facebook-ads",
        name: "Facebook Ads",
        priceUsd: 99,
        billingType: "monthly",
        features: [
          "Feed and story campaigns",
          "Audience targeting",
          "Weekly performance reports",
          "Email support",
        ],
      },
      {
        id: "instagram-ads",
        name: "Instagram Ads",
        priceUsd: 99,
        billingType: "monthly",
        features: [
          "Reels and stories campaigns",
          "Visual creative direction",
          "Weekly performance reports",
          "Email support",
        ],
      },
      {
        id: "video-ads",
        name: "Video Ads",
        priceUsd: 149,
        billingType: "monthly",
        features: [
          "YouTube video campaigns",
          "Creative testing",
          "Monthly performance review",
          "Priority email support",
        ],
      },
      {
        id: "linkedin-ads",
        name: "LinkedIn Ads",
        priceUsd: 179,
        billingType: "monthly",
        features: [
          "LinkedIn campaign setup",
          "Role and industry targeting",
          "Weekly performance reports",
          "Email support",
        ],
      },
      {
        id: "snapchat-ads",
        name: "Snapchat Ads",
        priceUsd: 69,
        billingType: "monthly",
        features: [
          "Snapchat campaign setup",
          "Mobile-first creative",
          "Weekly performance reports",
          "Email support",
        ],
      },
    ],
  },
  {
    id: "email-marketing",
    name: "Email Marketing",
    slug: "email-marketing",
    shortDescription:
      "Create useful email experiences that keep your audience informed and engaged.",
    benefits: [
      "Direct communication with your audience",
      "High ROI compared to other channels",
      "Automated campaigns save time",
      "Builds customer loyalty and repeat sales",
    ],
    process: [
      "Map audience needs and communication goals",
      "Plan content, segments, and sending schedule",
      "Measure engagement and improve future campaigns",
    ],
    billingType: "monthly",
    plans: [
      {
        id: "starter",
        name: "Starter",
        priceUsd: 99,
        billingType: "monthly",
        features: [
          "Campaign strategy and calendar",
          "Email copy and layout direction",
          "Monthly performance summary",
          "Email support",
        ],
        demoPrice: true,
      },
      {
        id: "professional",
        name: "Professional",
        priceUsd: 199,
        billingType: "monthly",
        features: [
          "Audience segmentation ideas",
          "Automation and performance reviews",
          "Monthly performance review",
          "Content and campaign guidance",
          "Priority email support",
        ],
        demoPrice: true,
      },
      {
        id: "premium",
        name: "Premium",
        priceUsd: 538,
        billingType: "monthly",
        features: [
          "Tailored email strategy",
          "Advanced automation setup",
          "Detailed performance reporting",
          "Cross-channel recommendations",
          "Dedicated communication",
        ],
        demoPrice: true,
      },
    ],
  },
  {
    id: "social-media-marketing",
    name: "Social Media Marketing",
    slug: "social-media-marketing",
    shortDescription:
      "Build a recognizable social presence with content that fits your brand and audience.",
    benefits: [
      "Build brand awareness on Facebook, Instagram, LinkedIn",
      "Engage directly with your customers",
      "Showcase your products and services visually",
      "Drive traffic to your website",
    ],
    process: [
      "Choose the right channels and define your voice",
      "Plan content around audience questions and business priorities",
      "Review engagement and adapt the calendar",
    ],
    billingType: "monthly",
    plans: [
      {
        id: "starter",
        name: "Starter",
        priceUsd: 299,
        billingType: "monthly",
        features: [
          "Platform and audience recommendations",
          "Monthly content calendar",
          "Post copy and creative direction",
          "Email support",
        ],
      },
      {
        id: "professional",
        name: "Professional",
        priceUsd: 599,
        billingType: "monthly",
        features: [
          "Two platforms covered",
          "Weekly content calendar",
          "Community engagement support",
          "Monthly performance review",
          "Priority email support",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        priceUsd: 999,
        billingType: "monthly",
        features: [
          "Three platforms covered",
          "Twice-weekly content calendar",
          "Creative and copy direction",
          "Detailed performance reporting",
          "Dedicated communication",
        ],
      },
    ],
  },
  {
    id: "analytics-tracking",
    name: "Analytics & Tracking",
    slug: "analytics-tracking",
    shortDescription:
      "Understand your audience, optimize performance, and make smarter data-driven decisions.",
    benefits: [
      "Know exactly where your visitors come from",
      "Track conversions and sales accurately",
      "Identify which marketing channels work best",
      "Make data-driven decisions, not guesses",
    ],
    process: [
      "Audit — Identify what's working and what needs to be tracked",
      "Setup — Install GA4, GTM, pixels, and event tracking systems",
      "Testing — Verify all events properly track and record conversions",
      "Reporting — Get clean, easy-to-understand reports & insights",
    ],
    billingType: "monthly",
    plans: [
      {
        id: "starter",
        name: "Starter",
        priceUsd: 99,
        billingType: "monthly",
        features: [
          "GA4 setup",
          "GTM container setup",
          "Conversion tracking basics",
          "Email support",
        ],
      },
      {
        id: "professional",
        name: "Professional",
        priceUsd: 199,
        billingType: "monthly",
        features: [
          "GA4 and GTM configuration",
          "Meta Pixel setup",
          "Monthly performance review",
          "Custom reporting dashboard",
          "Priority email support",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        priceUsd: 538,
        billingType: "monthly",
        features: [
          "Tailored tracking strategy",
          "Advanced event tracking",
          "Detailed performance reporting",
          "Cross-platform attribution",
          "Dedicated communication",
        ],
      },
    ],
  },
  {
    id: "content-writing",
    name: "Content Marketing",
    slug: "content-writing",
    shortDescription:
      "Give your audience clear, useful content that sounds like your business.",
    benefits: [
      "Content that speaks your brand voice",
      "Better engagement and time on site",
      "Improved SEO through quality content",
      "Establishes you as an industry expert",
    ],
    process: [
      "Learn your offer, audience, and voice",
      "Plan the message and page structure",
      "Draft, review, and refine with your team",
    ],
    billingType: "monthly",
    plans: [
      {
        id: "starter",
        name: "Starter",
        priceUsd: 99,
        billingType: "monthly",
        features: [
          "Website and service-page copy",
          "Monthly blog post",
          "Content outline and brief",
          "Email support",
        ],
        demoPrice: true,
      },
      {
        id: "professional",
        name: "Professional",
        priceUsd: 199,
        billingType: "monthly",
        features: [
          "Website and service-page copy",
          "Two blog posts per month",
          "Content calendar planning",
          "Editing for clarity and tone",
          "Priority email support",
        ],
        demoPrice: true,
      },
      {
        id: "premium",
        name: "Premium",
        priceUsd: 399,
        billingType: "monthly",
        features: [
          "Four blog posts per month",
          "Campaign copy and messaging",
          "Content strategy and audits",
          "Detailed performance reporting",
          "Dedicated communication",
        ],
        demoPrice: true,
      },
    ],
  },
  {
    id: "website-design",
    name: "Web Design",
    slug: "website-design",
    shortDescription:
      "Design a clear, distinctive website that helps visitors understand what you offer.",
    benefits: [
      "Professional first impression on visitors",
      "Mobile-responsive design for all devices",
      "Clear navigation and user experience",
      "Built to convert visitors into leads",
    ],
    process: [
      "Agree goals, audience, and site structure",
      "Create and review responsive design concepts",
      "Prepare approved designs for development",
    ],
    billingType: "one-time",
    plans: [
      {
        id: "starter",
        name: "Starter",
        priceUsd: 499,
        billingType: "one-time",
        features: [
          "Sitemap and page planning",
          "Up to 5 page designs",
          "Responsive wireframes",
          "Email support",
        ],
        demoPrice: true,
      },
      {
        id: "professional",
        name: "Professional",
        priceUsd: 999,
        billingType: "one-time",
        features: [
          "Sitemap and page planning",
          "Up to 10 page designs",
          "Design system and reusable sections",
          "Conversion-focused content hierarchy",
          "Priority email support",
        ],
        demoPrice: true,
      },
      {
        id: "premium",
        name: "Premium",
        priceUsd: 1999,
        billingType: "one-time",
        features: [
          "Sitemap and page planning",
          "Up to 20 page designs",
          "Custom design system",
          "Interactive page-state designs",
          "Dedicated communication",
        ],
        demoPrice: true,
      },
    ],
  },
  {
    id: "web-development",
    name: "Web Development",
    slug: "web-development",
    shortDescription:
      "Build fast, responsive web experiences using a maintainable modern frontend.",
    benefits: [
      "Fast, secure, and scalable website",
      "Custom features built for your business",
      "Easy to maintain and update",
      "Integrated with your existing tools",
    ],
    process: [
      "Confirm technical requirements and content model",
      "Build and review the experience in staging",
      "Prepare the site for launch and handover",
    ],
    billingType: "one-time",
    plans: [
      {
        id: "starter",
        name: "Starter",
        priceUsd: 999,
        billingType: "one-time",
        features: [
          "Responsive frontend implementation",
          "Up to 5 pages",
          "Content and form integrations",
          "Email support",
        ],
        demoPrice: true,
      },
      {
        id: "professional",
        name: "Professional",
        priceUsd: 2499,
        billingType: "one-time",
        features: [
          "Responsive frontend implementation",
          "Up to 10 pages",
          "Reusable page components",
          "Content and form integrations",
          "Priority email support",
        ],
        demoPrice: true,
      },
      {
        id: "premium",
        name: "Premium",
        priceUsd: 4999,
        billingType: "one-time",
        features: [
          "Responsive frontend implementation",
          "Up to 20 pages",
          "Custom components and integrations",
          "Deployment and handover support",
          "Dedicated communication",
        ],
        demoPrice: true,
      },
    ],
  },
  {
    id: "online-branding",
    name: "Online Branding",
    slug: "online-branding",
    shortDescription:
      "Make your brand more consistent and recognizable across digital touchpoints.",
    benefits: [
      "Consistent brand look across all platforms",
      "Clear brand message that customers remember",
      "Professional logo and visual identity",
      "Stand out from competitors",
    ],
    process: [
      "Understand your positioning and audience",
      "Define a consistent message and visual direction",
      "Apply the direction across agreed channels",
    ],
    billingType: "one-time",
    plans: [
      {
        id: "starter",
        name: "Starter",
        priceUsd: 299,
        billingType: "one-time",
        features: [
          "Brand and audience discovery",
          "Digital messaging guidance",
          "Visual consistency recommendations",
          "Email support",
        ],
        demoPrice: true,
      },
      {
        id: "professional",
        name: "Professional",
        priceUsd: 699,
        billingType: "one-time",
        features: [
          "Brand and audience discovery",
          "Digital messaging and tone guidance",
          "Visual consistency recommendations",
          "Channel and profile improvements",
          "Priority email support",
        ],
        demoPrice: true,
      },
      {
        id: "premium",
        name: "Premium",
        priceUsd: 1499,
        billingType: "one-time",
        features: [
          "Brand and audience discovery",
          "Digital messaging and tone guidance",
          "Visual consistency recommendations",
          "Full channel application",
          "Dedicated communication",
        ],
        demoPrice: true,
      },
    ],
  },
];

export function getServiceData(slug: string): ServiceData | undefined {
  return servicesData.find((s) => s.slug === slug);
}

export function formatPrice(priceUsd: number, billingType: BillingType): string {
  const unit = billingType === "monthly" ? "/month" : " one-time";
  return `$${priceUsd}${unit}`;
}

export function formatPlanLine(plan: Plan): string {
  const demo = plan.demoPrice ? " // DEMO PRICE - confirm with owner" : "";
  return `${plan.name}: ${formatPrice(plan.priceUsd, plan.billingType)}${demo}`;
}

export function getPlan(serviceSlug: string, planId: string): Plan | undefined {
  return servicesData.find((s) => s.slug === serviceSlug)?.plans.find((p) => p.id === planId);
}

