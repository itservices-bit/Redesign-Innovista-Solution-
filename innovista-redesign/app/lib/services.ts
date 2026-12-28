export type Service = {
  path: string[];
  label: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  outcomes: string[];
  process: string[];
  heroHeadline: string;
  subject: string;
  faqs: { question: string; answer: string }[];
  parent?: string;
};

export const services: Service[] = [
  {
    path: ["seo"],
    label: "SEO",
    title: "Search engine optimization",
    eyebrow: "SEO SERVICES",
    summary: "Build a stronger search presence and help the right customers discover your business.",
    description: "We improve the foundations that help search engines understand your website and help people find useful answers. Work can include technical reviews, on-page improvements, keyword research, and content recommendations, shaped around your goals.",
    outcomes: ["Technical and on-page recommendations", "Keyword and search-intent research", "Content and internal-link opportunities", "Clear reporting on agreed measures"],
    process: ["Understand your audience and current search visibility", "Prioritize improvements by impact and effort", "Implement and measure changes over time"],
    heroHeadline: "Get found when it matters",
    subject: "magnifying glass over search results with a rising arrow",
    faqs: [{ question: "How long does SEO take to show results?", answer: "SEO compounds over time. We agree practical milestones early and report on the signals that matter while visibility grows." }, { question: "Do you need access to our website?", answer: "Usually, yes. We start with a review and confirm the access needed for recommendations or implementation." }],
  },
  {
    path: ["pay-per-click-marketing"],
    label: "Pay-per-click marketing",
    title: "Pay-per-click marketing",
    eyebrow: "PAID MEDIA",
    summary: "Attract ready-to-buy visitors and protect your ad budget with data-backed paid campaigns across search, social, and video platforms.",
    description: "We engineer paid acquisition systems across Google, Bing, Meta, LinkedIn, YouTube, and Snapchat — pairing daily bid care, sharp creative testing, and transparent weekly reporting so every dollar pushes measurable growth.",
    outcomes: ["Laser-focused audience targeting", "Daily bid & budget optimization", "Full conversion & attribution tracking", "Transparent weekly performance reports"],
    process: ["Market audit, audience mapping & keyword planning", "Tracking setup, creative build & structured launch", "Daily tuning, A/B testing & weekly reporting"],
    heroHeadline: "Turn every click into measurable growth",
    subject: "cursor clicking ad card beside a target board and coins",
    faqs: [
      { question: "What ad spend budget do we need to start?", answer: "There is no rigid minimum. We recommend a practical test budget around your target cost per lead so campaigns gather clean conversion signals quickly." },
      { question: "Are ad spend and management fees separate?", answer: "Yes. Our monthly plan covers full strategy, setup, daily optimization, tracking, and weekly reporting, while ad spend is paid directly to the ad platform." },
      { question: "Can you audit and improve an existing ad account?", answer: "Yes. We review account structure, search terms, audience overlap, creative fatigue, and conversion tracking before rolling out high-impact fixes." },
      { question: "Which platforms do you manage?", answer: "We run campaigns across Google Ads, Microsoft Bing, Facebook, Instagram, YouTube & Video Ads, LinkedIn, and Snapchat." },
    ],
  },
  {
    path: ["email-marketing"],
    label: "Email marketing",
    title: "Email marketing",
    eyebrow: "EMAIL MARKETING",
    summary: "Create useful email experiences that keep your audience informed and engaged.",
    description: "From campaign planning to automation ideas, we help make email a consistent part of your customer communication. We focus on clear messages, relevant audiences, and results you can track.",
    outcomes: ["Campaign strategy and calendar", "Email copy and layout direction", "Audience segmentation ideas", "Automation and performance reviews"],
    process: ["Map audience needs and communication goals", "Plan content, segments, and sending schedule", "Measure engagement and improve future campaigns"],
    heroHeadline: "Emails people want to open",
    subject: "open envelope with message cards flying into an inbox",
    faqs: [{ question: "Can you help with email strategy and copy?", answer: "Yes. We can shape the message, content calendar, audience segments, and creative direction around your goals." }, { question: "Do you work with our existing email platform?", answer: "We can work around your current tools and document the setup or improvements your team needs." }],
  },
  {
    path: ["social-media-marketing"],
    label: "Social media marketing",
    title: "Social media marketing",
    eyebrow: "SOCIAL MEDIA",
    summary: "Build a recognizable social presence with content that fits your brand and audience.",
    description: "We help businesses plan their social media activity with a consistent voice, useful content themes, and platform-aware creative. The work can include strategy, calendars, publishing support, and performance reviews.",
    outcomes: ["Platform and audience recommendations", "Content themes and monthly calendar", "Creative and copy direction", "Engagement and performance reporting"],
    process: ["Choose the right channels and define your voice", "Plan content around audience questions and business priorities", "Review engagement and adapt the calendar"],
    heroHeadline: "Turn followers into customers",
    subject: "smartphone with floating like comment and share icons",
    faqs: [{ question: "Which social platforms should we focus on?", answer: "We recommend channels based on your audience, offer, content strengths, and the kind of action you want people to take." }, { question: "Do you create the content too?", answer: "We can provide strategy, content direction, copy, creative guidance, or a complete agreed content workflow." }],
  },
  {
    path: ["analytics-tracking"],
    label: "Analytics & tracking",
    title: "Analytics & tracking",
    eyebrow: "ANALYTICS & TRACKING",
    summary: "Understand your audience, optimize performance, and make smarter data-driven decisions.",
    description: "Without proper tracking, marketing becomes guesswork. We configure GA4, Google Tag Manager, conversion tracking, Meta Pixel, heatmaps, and custom reporting dashboards so every decision starts with verified data.",
    outcomes: [
      "Accurate data for smarter decisions",
      "Better ROI on marketing campaigns",
      "Fully optimized conversion funnels",
      "Real-time performance reporting",
    ],
    process: [
      "Audit — Identify what's working and what needs to be tracked",
      "Setup — Install GA4, GTM, pixels, and event tracking systems",
      "Testing — Verify all events properly track and record conversions",
      "Reporting — Get clean, easy-to-understand reports & insights",
    ],
    heroHeadline: "Track everything that matters",
    subject: "dashboard with line chart pie chart and connected data nodes",
    faqs: [
      { question: "What analytics and tracking platforms do you set up?", answer: "We configure Google Analytics 4 (GA4), Google Tag Manager (GTM), Google Ads conversion tracking, Meta (Facebook) Pixel & Events, Hotjar or Microsoft Clarity heatmaps, and Looker Studio dashboards." },
      { question: "Can you audit and fix our existing tracking setup?", answer: "Yes. We begin with a full audit to uncover missing conversions, duplicate tags, broken funnels, and attribution gaps, then validate every event end-to-end." },
      { question: "Will multiple tracking tags slow down our website?", answer: "No. We consolidate and manage tags inside Google Tag Manager with clean triggers and lightweight loading rules so your site stays fast." },
      { question: "How do you verify events and conversions are accurate?", answer: "Before launch, we test every form submission, button click, call, and purchase flow using GTM Preview, GA4 DebugView, and platform pixel diagnostics." },
    ],
  },
  {
    path: ["content-writing"],
    label: "Content writing",
    title: "Content writing",
    eyebrow: "CONTENT WRITING",
    summary: "Give your audience clear, useful content that sounds like your business.",
    description: "We create and improve digital content based on your audience, brand voice, and page goals. This can include website copy, service pages, campaign messages, and editorial content.",
    outcomes: ["Website and service-page copy", "Blog and editorial content", "Content outlines and briefs", "Editing for clarity, tone, and search intent"],
    process: ["Learn your offer, audience, and voice", "Plan the message and page structure", "Draft, review, and refine with your team"],
    heroHeadline: "Words that earn attention",
    subject: "laptop with document pen and idea bulb",
    faqs: [{ question: "Can you write in our existing brand voice?", answer: "Yes. We learn your tone, audience, and offer before drafting, and use feedback to make the writing feel like your business." }, { question: "What types of content can you create?", answer: "Website pages, service pages, campaign copy, articles, briefs, and other digital content agreed in your scope." }],
  },
  {
    path: ["website-design"],
    label: "Website design",
    title: "Website design",
    eyebrow: "WEBSITE DESIGN",
    summary: "Design a clear, distinctive website that helps visitors understand what you offer.",
    description: "We shape website experiences around your brand, your content, and the actions visitors need to take. From wireframes to responsive visual design, each page is planned to feel coherent on mobile and desktop.",
    outcomes: ["Sitemap and page planning", "Responsive wireframes and visual design", "Design system and reusable page sections", "Conversion-focused content hierarchy"],
    process: ["Agree goals, audience, and site structure", "Create and review responsive design concepts", "Prepare approved designs for development"],
    heroHeadline: "Design that feels effortless",
    subject: "desktop and mobile wireframes with design tools",
    faqs: [{ question: "Do you design for mobile as well as desktop?", answer: "Yes. Responsive behavior is planned from the start so the experience stays clear across screen sizes." }, { question: "Can you work with an existing brand?", answer: "Yes. We can extend an existing identity or help establish a practical visual direction for the website." }],
  },
  {
    path: ["web-development"],
    label: "Web development",
    title: "Web development",
    eyebrow: "WEB DEVELOPMENT",
    summary: "Build fast, responsive web experiences using a maintainable modern frontend.",
    description: "We turn approved designs into accessible, responsive websites and connect the pieces needed for your business workflow. The implementation is planned around the content, integrations, and technical requirements agreed for the project.",
    outcomes: ["Responsive frontend implementation", "Reusable page and interface components", "Content and form integrations", "Deployment and handover support"],
    process: ["Confirm technical requirements and content model", "Build and review the experience in staging", "Prepare the site for launch and handover"],
    heroHeadline: "Built fast, built to last",
    subject: "laptop with abstract code blocks gears and server",
    faqs: [{ question: "What technologies do you use?", answer: "We choose a maintainable modern stack around the project requirements, content needs, and future handover plan." }, { question: "Do you support launch and handover?", answer: "Yes. Launch preparation, documentation, and a clear handover are included when agreed in the project scope." }],
  },
  {
    path: ["online-branding"],
    label: "Online branding",
    title: "Online branding",
    eyebrow: "ONLINE BRANDING",
    summary: "Make your brand more consistent and recognizable across digital touchpoints.",
    description: "We help align your online presence with what makes your business distinctive. This can include brand messaging, visual direction, social profiles, and practical guidance for communicating consistently across channels.",
    outcomes: ["Brand and audience discovery", "Digital messaging and tone guidance", "Visual consistency recommendations", "Channel and profile improvements"],
    process: ["Understand your positioning and audience", "Define a consistent message and visual direction", "Apply the direction across agreed channels"],
    heroHeadline: "A brand people remember",
    subject: "colour swatches abstract emblem and megaphone",
    faqs: [{ question: "Can you refresh an existing online brand?", answer: "Yes. We can clarify what is already working and create a more consistent direction for the places customers meet you online." }, { question: "Does online branding include a new logo?", answer: "It can, if that is the right need. The scope is agreed around the brand assets and touchpoints that matter most." }],
  },
  {
    path: ["website-design", "ecommerce-website-design"],
    label: "E-commerce website design",
    title: "E-commerce website design",
    eyebrow: "WEBSITE DESIGN / E-COMMERCE",
    summary: "Help shoppers browse products, understand the offer, and move through checkout with confidence.",
    description: "We design online storefronts with clear product discovery, useful product details, and a straightforward purchase journey. The design scope depends on your catalog, platform, shipping, and payment requirements.",
    outcomes: ["Store and product-category structure", "Product detail page layouts", "Cart and checkout experience planning", "Responsive shopping experience"],
    process: ["Map the catalog and customer shopping journey", "Design key storefront and product screens", "Review checkout requirements with your platform team"],
    heroHeadline: "Stores built to sell",
    subject: "online store screen with shopping cart and parcels",
    faqs: [{ question: "Can you design around our e-commerce platform?", answer: "Yes. We plan the experience around your catalog, platform constraints, payments, shipping, and customer journey." }, { question: "Do you design the checkout too?", answer: "Yes. Cart and checkout are considered as part of the wider shopping experience." }],
    parent: "Website design",
  },
  {
    path: ["website-design", "dynamic-website-design"],
    label: "Dynamic website design",
    title: "Dynamic website design",
    eyebrow: "WEBSITE DESIGN / DYNAMIC WEBSITES",
    summary: "Plan flexible website experiences that can support changing content and visitor needs.",
    description: "Dynamic websites can connect page experiences to frequently updated content, forms, or other business systems. We plan the page patterns and interactive states first, then align the design with the data and integration requirements.",
    outcomes: ["Flexible page and content patterns", "Interactive page-state designs", "Forms and data-flow planning", "Responsive layouts for evolving content"],
    process: ["Identify which content or interactions need to change", "Map states, data, and user journeys", "Design and review the responsive experience"],
    heroHeadline: "Websites that update with you",
    subject: "browser window linked to a database with moving modules",
    faqs: [{ question: "What makes a website dynamic?", answer: "Dynamic experiences connect page patterns to changing content, forms, data, or business systems instead of relying only on fixed pages." }, { question: "Can you design the states and interactions?", answer: "Yes. We map the content, user journeys, and interactive states before designing the responsive experience." }],
    parent: "Website design",
  },
];

export const primaryServices = services.filter((service) => service.path.length === 1);

export function serviceHref(service: Service) {
  return `/services/${service.path.join("/")}`;
}

export function findService(path: string[]) {
  return services.find(
    (service) =>
      service.path.length === path.length &&
      service.path.every((segment, index) => segment === path[index]),
  );
}
