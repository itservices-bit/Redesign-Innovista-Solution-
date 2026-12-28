"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  BarChart3,
  Check,
  CheckCircle2,
  Code2,
  Flame,
  Layers,
  MousePointerClick,
  PieChart,
  Play,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

type FunnelScenarioKey = "lead-gen" | "ecommerce" | "paid-ads";

type FunnelStage = {
  stage: string;
  beforePct: number;
  afterPct: number;
  note: string;
};

type FunnelScenario = {
  id: FunnelScenarioKey;
  label: string;
  headline: string;
  beforeConv: string;
  afterConv: string;
  liftLabel: string;
  stages: FunnelStage[];
};

const funnelScenarios: FunnelScenario[] = [
  {
    id: "lead-gen",
    label: "Lead Generation",
    headline: "Spot where qualified prospects hesitate before submitting a form.",
    beforeConv: "2.1%",
    afterConv: "3.4%",
    liftLabel: "+54% Conversion Rate",
    stages: [
      { stage: "Landing Page Visit", beforePct: 100, afterPct: 100, note: "UTM & source/medium tagged cleanly" },
      { stage: "Engaged Scroll (75%)", beforePct: 48, afterPct: 68, note: "Heatmap scroll friction removed" },
      { stage: "CTA & Form Start", beforePct: 19, afterPct: 34, note: "High-intent button click tracked" },
      { stage: "Verified Lead / Call", beforePct: 2.1, afterPct: 3.4, note: "GA4 + Ads conversion verified" },
    ],
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    headline: "Track every product view, add-to-cart, checkout step, and completed order.",
    beforeConv: "1.8%",
    afterConv: "3.1%",
    liftLabel: "+127% Avg ROI",
    stages: [
      { stage: "Product Impression", beforePct: 100, afterPct: 100, note: "view_item event firing on SKU" },
      { stage: "Add to Cart", beforePct: 24, afterPct: 37, note: "Meta Pixel + GA4 value passed" },
      { stage: "Begin Checkout", beforePct: 11, afterPct: 21, note: "Drop-off exit step isolated" },
      { stage: "Purchase Complete", beforePct: 1.8, afterPct: 3.1, note: "Deduplicated transaction ID" },
    ],
  },
  {
    id: "paid-ads",
    label: "Paid Ads",
    headline: "Cut wasted ad spend by feeding clean conversion signals back to ad platforms.",
    beforeConv: "2.4x",
    afterConv: "4.2x",
    liftLabel: "+73% Ad Efficiency",
    stages: [
      { stage: "Ad Click Arrival", beforePct: 100, afterPct: 100, note: "GCLID & fbclid preserved" },
      { stage: "Key Page Engagement", beforePct: 44, afterPct: 64, note: "Bot & bounce traffic filtered" },
      { stage: "Retargeting Audience", beforePct: 26, afterPct: 49, note: "Custom intent segments synced" },
      { stage: "Attributed ROAS", beforePct: 2.4, afterPct: 4.2, note: "Bid optimization on real revenue" },
    ],
  },
];

type SimulatedEvent = {
  id: number;
  time: string;
  action: string;
  ga4Event: string;
  pixelEvent: string;
  payload: string;
};

const eventTriggers = [
  {
    action: "Page View",
    ga4Event: "page_view",
    pixelEvent: "PageView",
    payload: '{ page: "/services", utm_source: "google" }',
  },
  {
    action: "Scroll 75%",
    ga4Event: "scroll_depth",
    pixelEvent: "EngagedReader",
    payload: '{ percent_scrolled: 75, section: "pricing" }',
  },
  {
    action: "CTA Click",
    ga4Event: "cta_click",
    pixelEvent: "ViewContent",
    payload: '{ button: "Get Free Audit", location: "hero" }',
  },
  {
    action: "Submit Lead",
    ga4Event: "generate_lead",
    pixelEvent: "Lead",
    payload: '{ form: "contact_journey", status: "verified" }',
  },
  {
    action: "Phone Call",
    ga4Event: "click_to_call",
    pixelEvent: "Contact",
    payload: '{ channel: "tel", conversion_value: 150 }',
  },
] as const;

const initialEvents: SimulatedEvent[] = [
  {
    id: 1,
    time: "00:01",
    action: "Page View",
    ga4Event: "page_view",
    pixelEvent: "PageView",
    payload: '{ page: "/services/analytics-tracking", gtm: "active" }',
  },
  {
    id: 2,
    time: "00:04",
    action: "Scroll 75%",
    ga4Event: "scroll_depth",
    pixelEvent: "EngagedReader",
    payload: '{ percent_scrolled: 75, clarity_session: "recorded" }',
  },
];

export function AnalyticsFunnelLab() {
  const [scenarioId, setScenarioId] = useState<FunnelScenarioKey>("lead-gen");
  const [mode, setMode] = useState<"before" | "after">("after");
  const [events, setEvents] = useState<SimulatedEvent[]>(initialEvents);
  const [stepCount, setStepCount] = useState(2);

  const scenario = funnelScenarios.find((item) => item.id === scenarioId) ?? funnelScenarios[0];

  function handleTriggerEvent(trigger: (typeof eventTriggers)[number]) {
    const nextCount = stepCount + 1;
    const secs = String((nextCount * 3) % 60).padStart(2, "0");
    const mins = String(Math.floor((nextCount * 3) / 60)).padStart(2, "0");

    setStepCount(nextCount);
    setEvents((prev) => [
      {
        id: nextCount,
        time: `${mins}:${secs}`,
        action: trigger.action,
        ga4Event: trigger.ga4Event,
        pixelEvent: trigger.pixelEvent,
        payload: trigger.payload,
      },
      ...prev.slice(0, 4),
    ]);
  }

  return (
    <section className="analytics-lab-section" id="analytics-live-lab">
      <div className="analytics-section-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" /> INTERACTIVE TELEMETRY LAB
          </div>
          <h2>
            See your funnel &amp; events <span className="serif-accent">in real time.</span>
          </h2>
        </div>
        <p>
          Test how clean GA4, Google Tag Manager, and Meta Pixel tracking uncovers drop-off points and turns raw clicks into clear conversion signals.
        </p>
      </div>

      <div className="analytics-lab-grid">
        <div className="analytics-lab-panel">
          <div className="analytics-lab-toolbar">
            <div className="analytics-tab-group" role="tablist" aria-label="Funnel scenario">
              {funnelScenarios.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={scenarioId === item.id}
                  className={`analytics-tab-btn${scenarioId === item.id ? " is-active" : ""}`}
                  onClick={() => setScenarioId(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="analytics-mode-switch" role="group" aria-label="Tracking state comparison">
              <button
                type="button"
                className={mode === "before" ? "is-active" : ""}
                aria-pressed={mode === "before"}
                onClick={() => setMode("before")}
              >
                Before Audit
              </button>
              <button
                type="button"
                className={mode === "after" ? "is-active" : ""}
                aria-pressed={mode === "after"}
                onClick={() => setMode("after")}
              >
                After Tracking
              </button>
            </div>
          </div>

          <div className="analytics-funnel-header">
            <p>{scenario.headline}</p>
            <div className="analytics-funnel-kpi">
              <span>{mode === "after" ? "Optimized Result" : "Baseline (Unoptimized)"}</span>
              <strong>{mode === "after" ? scenario.afterConv : scenario.beforeConv}</strong>
              <small>{scenario.liftLabel}</small>
            </div>
          </div>

          <div className="analytics-funnel-bars">
            {scenario.stages.map((item, idx) => {
              const value = mode === "after" ? item.afterPct : item.beforePct;
              const widthPct = Math.max(value, idx === 3 ? 12 : 16);
              return (
                <div className="analytics-funnel-row" key={item.stage}>
                  <div className="analytics-funnel-meta">
                    <span>
                      <b>0{idx + 1}</b> {item.stage}
                    </span>
                    <strong>{value}%</strong>
                  </div>
                  <div className="analytics-bar-track" aria-hidden="true">
                    <div
                      className={`analytics-bar-fill${mode === "after" ? " is-optimized" : ""}`}
                      style={{ width: `${Math.min(widthPct, 100)}%` }}
                    />
                  </div>
                  <small>{item.note}</small>
                </div>
              );
            })}
          </div>
        </div>

        <div className="analytics-console-panel">
          <div className="analytics-console-top">
            <div>
              <span className="analytics-live-badge">
                <i aria-hidden="true" /> GTM &amp; GA4 DEBUGGER
              </span>
              <h3>Simulate Visitor Actions</h3>
            </div>
            <button
              type="button"
              className="analytics-reset-btn"
              onClick={() => {
                setEvents(initialEvents);
                setStepCount(2);
              }}
              aria-label="Reset simulated event stream"
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          <p className="analytics-console-hint">
            Click an action below to fire a live simulated event across GA4, GTM, and Meta Pixel:
          </p>

          <div className="analytics-trigger-row">
            {eventTriggers.map((trigger) => (
              <button
                key={trigger.action}
                type="button"
                className="analytics-trigger-btn"
                onClick={() => handleTriggerEvent(trigger)}
              >
                <Play size={11} aria-hidden="true" />
                {trigger.action}
              </button>
            ))}
          </div>

          <div className="analytics-event-feed" aria-live="polite">
            {events.map((ev) => (
              <div className="analytics-event-item" key={ev.id}>
                <div className="analytics-event-head">
                  <span className="analytics-event-time">{ev.time}</span>
                  <strong>{ev.ga4Event}</strong>
                  <span className="analytics-event-pixel">Meta: {ev.pixelEvent}</span>
                  <span className="analytics-event-ok">200 OK</span>
                </div>
                <code>{ev.payload}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type ServiceStackItem = {
  id: string;
  number: string;
  title: string;
  summary: string;
  tags: string[];
  iconKey: "ga4" | "conversion" | "meta" | "gtm" | "heatmap" | "dashboard";
};

const coreServices: ServiceStackItem[] = [
  {
    id: "ga4",
    number: "01",
    title: "Google Analytics 4 (GA4) Setup",
    summary:
      "We configure GA4 to track user activity, events, conversions, pages, scroll depth, outbound clicks, and more — giving you complete visibility of your website performance.",
    tags: ["Custom events", "Scroll depth", "Outbound clicks", "Conversion goals"],
    iconKey: "ga4",
  },
  {
    id: "conversion",
    number: "02",
    title: "Conversion Tracking (Leads, Sales, Calls)",
    summary:
      "We set up accurate tracking for form submissions, button clicks, phone calls, purchases, and custom funnels across your website.",
    tags: ["Form submissions", "Phone call clicks", "Sales & revenue", "Custom funnels"],
    iconKey: "conversion",
  },
  {
    id: "meta-pixel",
    number: "03",
    title: "Facebook Pixel & Events Setup",
    summary:
      "Track user behavior from Facebook & Instagram, create retargeting audiences, and measure ad performance with full event tracking.",
    tags: ["Meta Pixel", "Retargeting audiences", "Standard & custom events", "Ad attribution"],
    iconKey: "meta",
  },
  {
    id: "gtm",
    number: "04",
    title: "Google Tag Manager (GTM) Setup",
    summary:
      "Implement and manage all your tracking tags in a single place without slowing down your website.",
    tags: ["Centralized container", "Clean data layer", "Lightweight firing rules", "Zero code clutter"],
    iconKey: "gtm",
  },
  {
    id: "heatmaps",
    number: "05",
    title: "Heatmaps & User Behavior Tracking",
    summary:
      "See where users click, scroll, and spend most of their time on your site using visual heatmap reports.",
    tags: ["Click heatmaps", "Scroll maps", "Session recordings", "UX drop-off clues"],
    iconKey: "heatmap",
  },
  {
    id: "dashboards",
    number: "06",
    title: "Advanced Tracking Dashboards",
    summary:
      "Custom dashboards for real-time analytics so you can see exactly what is happening across campaigns.",
    tags: ["Looker Studio", "Real-time KPIs", "Multi-channel blend", "Executive views"],
    iconKey: "dashboard",
  },
];

function ServiceCardIcon({ iconKey }: { iconKey: ServiceStackItem["iconKey"] }) {
  switch (iconKey) {
    case "ga4":
      return <BarChart3 size={23} strokeWidth={1.6} />;
    case "conversion":
      return <Target size={23} strokeWidth={1.6} />;
    case "meta":
      return <Share2 size={23} strokeWidth={1.6} />;
    case "gtm":
      return <Code2 size={23} strokeWidth={1.6} />;
    case "heatmap":
      return <Flame size={23} strokeWidth={1.6} />;
    case "dashboard":
      return <PieChart size={23} strokeWidth={1.6} />;
  }
}

export function AnalyticsServiceStackBuilder() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["ga4", "conversion", "gtm"]);

  function toggleService(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  const selectedServices = coreServices.filter((item) => selectedIds.includes(item.id));
  const selectedNames = selectedServices.map((item) => item.title).join(", ");
  const mailtoHref = `mailto:itservices@innovistasolution.net?subject=${encodeURIComponent(
    selectedServices.length > 0
      ? `Analytics & Tracking Enquiry (${selectedServices.length} modules)`
      : "Analytics & Tracking Enquiry",
  )}&body=${encodeURIComponent(
    selectedServices.length > 0
      ? `Hi Innovista Solution team,\n\nI would like to set up the following analytics & tracking services:\n- ${selectedServices
          .map((item) => item.title)
          .join("\n- ")}\n\nWebsite URL: `
      : "Hi Innovista Solution team,\n\nI would like help setting up analytics & tracking for my website.",
  )}`;

  return (
    <section className="analytics-services-section" id="analytics-services">
      <div className="analytics-section-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" /> CORE ANALYTICS &amp; TRACKING SERVICES
          </div>
          <h2>
            Build the exact tracking stack <span className="serif-accent">your site needs.</span>
          </h2>
        </div>
        <p>
          Click any service card to add or remove it from your custom measurement blueprint, then send your selected scope straight to our team.
        </p>
      </div>

      <div className="analytics-services-grid">
        {coreServices.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          return (
            <button
              type="button"
              key={item.id}
              aria-pressed={isSelected}
              onClick={() => toggleService(item.id)}
              className={`analytics-service-card${isSelected ? " is-selected" : ""}`}
            >
              <div className="analytics-service-top">
                <span>{item.number}</span>
                <span className="analytics-select-pill">
                  {isSelected ? (
                    <>
                      <Check size={12} strokeWidth={2.5} /> Included
                    </>
                  ) : (
                    <>
                      <Plus size={12} strokeWidth={2.2} /> Add module
                    </>
                  )}
                </span>
              </div>

              <div className="analytics-service-icon">
                <ServiceCardIcon iconKey={item.iconKey} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.summary}</p>

              <div className="analytics-service-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      <div className="analytics-stack-bar" role="region" aria-label="Selected tracking stack">
        <div className="analytics-stack-info">
          <span className="analytics-stack-count">
            <Layers size={15} /> {selectedServices.length} of {coreServices.length} modules selected
          </span>
          <p>
            {selectedServices.length > 0
              ? selectedNames
              : "Select one or more modules above to customize your tracking plan."}
          </p>
        </div>
        <div className="analytics-stack-actions">
          {selectedServices.length < coreServices.length && (
            <button
              type="button"
              className="analytics-text-action"
              onClick={() => setSelectedIds(coreServices.map((item) => item.id))}
            >
              Select all 6
            </button>
          )}
          <Link className="button button-lime" href={mailtoHref}>
            Request this setup <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

const processStages = [
  {
    number: "01",
    title: "Audit",
    subtitle: "Identify what's working and what needs to be tracked.",
    details:
      "We inspect your existing GA4 property, GTM container, ad pixels, UTM hygiene, and funnel pages to uncover broken events, double-counting, and blind spots.",
    checks: ["Existing tag & pixel health scan", "Funnel & KPI gap mapping", "Data layer readiness check"],
    deliverable: "Prioritized Measurement Audit & Blueprint",
  },
  {
    number: "02",
    title: "Setup",
    subtitle: "Install GA4, GTM, pixels, and event tracking systems.",
    details:
      "We deploy clean, organized tracking architecture inside Google Tag Manager—configuring GA4 events, Meta Pixel, Google Ads conversions, and heatmap tools without slowing down your pages.",
    checks: ["GA4 & GTM container setup", "Lead, sale, and call event triggers", "Meta Pixel & heatmap installation"],
    deliverable: "Production-Ready Tracking Container",
  },
  {
    number: "03",
    title: "Testing",
    subtitle: "Verify all events properly track and record conversions.",
    details:
      "Every single button click, form submission, phone link, and checkout milestone is tested in real time across GTM Preview, GA4 DebugView, and ad platform diagnostics.",
    checks: ["GA4 DebugView payload verification", "Cross-device & browser QA", "Zero duplicate conversion checks"],
    deliverable: "Signed-Off QA Validation Checklist",
  },
  {
    number: "04",
    title: "Reporting",
    subtitle: "Get clean, easy-to-understand reports & insights.",
    details:
      "We transform complex raw metrics into live, readable Looker Studio dashboards tailored to your leadership and marketing teams so next steps are always obvious.",
    checks: ["Custom Looker Studio dashboard", "Channel ROI & funnel clarity", "Actionable monthly insight reviews"],
    deliverable: "Real-Time Performance Dashboard",
  },
] as const;

const toolPlatforms = [
  {
    name: "Google Analytics 4",
    role: "Core behavioral & conversion analytics",
    focus: "Tracks sessions, scroll depth, outbound clicks, engagement time, and custom conversion events across web and app.",
  },
  {
    name: "Google Tag Manager",
    role: "Centralized tag & trigger orchestration",
    focus: "Deploys and updates marketing pixels and event rules cleanly in one container without bloating site code.",
  },
  {
    name: "Google Ads",
    role: "Paid search & ROAS conversion sync",
    focus: "Feeds verified lead, purchase, and call conversions back to Google Ads for smarter bidding and lower wasted spend.",
  },
  {
    name: "Meta Pixel",
    role: "Facebook & Instagram campaign tracking",
    focus: "Captures upper- and lower-funnel actions to build high-intent retargeting audiences and measure ad ROI.",
  },
  {
    name: "Hotjar / Microsoft Clarity",
    role: "Heatmaps & session behavior insights",
    focus: "Visualizes clicks, scroll reach, dead clicks, and hesitation zones so landing pages convert more visitors.",
  },
  {
    name: "Data Studio / Looker Studio",
    role: "Unified real-time reporting dashboards",
    focus: "Blends GA4, Google Ads, and Meta campaign numbers into clean executive dashboards updated automatically.",
  },
] as const;

export function AnalyticsProcessAndTools() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [activeToolIdx, setActiveToolIdx] = useState(0);

  const activeStep = processStages[activeStepIdx];
  const activeTool = toolPlatforms[activeToolIdx];

  return (
    <>
      <section className="analytics-process-section">
        <div className="analytics-section-heading">
          <div>
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-line" /> OUR PROCESS
            </div>
            <h2>
              Four steps from blind spots <span className="serif-accent">to clarity.</span>
            </h2>
          </div>
          <p>Select any stage to explore how we audit, build, verify, and report your analytics foundation.</p>
        </div>

        <div className="analytics-process-layout">
          <div className="analytics-process-tabs" role="tablist" aria-label="Analytics process steps">
            {processStages.map((stage, idx) => (
              <button
                type="button"
                key={stage.number}
                role="tab"
                aria-selected={activeStepIdx === idx}
                className={`analytics-process-tab${activeStepIdx === idx ? " is-active" : ""}`}
                onClick={() => setActiveStepIdx(idx)}
              >
                <span>{stage.number}</span>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.subtitle}</p>
                </div>
                <b aria-hidden="true">→</b>
              </button>
            ))}
          </div>

          <div className="analytics-process-detail" role="tabpanel">
            <div className="analytics-process-badge">
              <ShieldCheck size={15} /> STEP {activeStep.number} · {activeStep.title.toUpperCase()}
            </div>
            <h3>{activeStep.subtitle}</h3>
            <p>{activeStep.details}</p>

            <ul className="analytics-process-checks">
              {activeStep.checks.map((check) => (
                <li key={check}>
                  <CheckCircle2 size={15} />
                  <span>{check}</span>
                </li>
              ))}
            </ul>

            <div className="analytics-deliverable-box">
              <small>KEY DELIVERABLE</small>
              <strong>{activeStep.deliverable}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="analytics-tools-section">
        <div className="analytics-tools-head">
          <div className="eyebrow">
            <span className="eyebrow-line" /> TOOLS &amp; PLATFORMS WE WORK WITH
          </div>
          <h2>
            Industry-leading analytics &amp; <span className="serif-accent">tracking solutions.</span>
          </h2>
          <p>Select a platform to see how we integrate it into your measurement workflow.</p>
        </div>

        <div className="analytics-tools-pills" role="tablist" aria-label="Analytics tools and platforms">
          {toolPlatforms.map((tool, idx) => (
            <button
              type="button"
              key={tool.name}
              role="tab"
              aria-selected={activeToolIdx === idx}
              className={`analytics-tool-pill${activeToolIdx === idx ? " is-active" : ""}`}
              onClick={() => setActiveToolIdx(idx)}
            >
              {tool.name}
            </button>
          ))}
        </div>

        <div className="analytics-tool-spotlight" role="tabpanel">
          <div>
            <span className="analytics-tool-role">
              <Sparkles size={13} /> {activeTool.role}
            </span>
            <h3>{activeTool.name}</h3>
          </div>
          <p>{activeTool.focus}</p>
        </div>
      </section>
    </>
  );
}

export const analyticsIcons = {
  Activity,
  MousePointerClick,
  TrendingUp,
};
