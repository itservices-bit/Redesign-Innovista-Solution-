"use client";

import { useReducer, useState, useEffect, useRef } from "react";
import { Send } from "lucide-react";
import Image from "next/image";
import { ChatMessage } from "./chat-message";
import { BOT_NAME, CONTACT_DETAILS } from "./bot-knowledge";
import { servicesData, getServiceData, formatPrice, type ServiceData } from "../../lib/services-data";
import { isValidPhone, normalizePhone } from "../../lib/phone";

const QUICK_BUTTONS = [
  { label: "Services", value: "services" },
  { label: "Get a quote", value: "quote" },
  { label: "Talk to a human", value: "human" },
];

const ASSISTANT_AVATAR = "/images/innovista-ai-assistant-badge.png";

export { ASSISTANT_AVATAR };

// ── Shared Lead type ──────────────────────────────────────────────
export type Lead = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const EMPTY_LEAD: Lead = { name: "", email: "", phone: "", service: "", message: "" };

// ── Intent matching ───────────────────────────────────────────────
type Intent = {
  id: string;
  patterns: string[]; // whole words / phrases (lowercase)
  handler: (services: ServiceData[]) => string | null;
};

function normalize(text: string): string {
  return text.toLowerCase().trim().replace(/[^a-z0-9\s]/g, " ");
}

function words(text: string): string[] {
  return normalize(text).split(/\s+/).filter(Boolean);
}

function phraseMatch(text: string, phrase: string): boolean {
  const nt = normalize(text);
  const np = normalize(phrase);
  return nt.includes(np);
}

function scoreIntent(text: string, patterns: string[]): number {
  const w = words(text);
  let score = 0;
  for (const p of patterns) {
    if (phraseMatch(text, p)) score += 2;
    else {
      const pw = words(p);
      if (pw.length === 1 && w.includes(pw[0])) score += 1;
    }
  }
  return score;
}

const MIN_SCORE = 2;

const INTENTS: Intent[] = [
  {
    id: "services",
    patterns: ["services", "what services", "kya services", "aap kya karte ho", "what do you offer", "list of services"],
    handler: (services) => {
      const list = services.map((s) => `• ${s.name}`).join("\n");
      return `We offer these services:\n${list}\n\nAsk me about any one for details, price, and benefits.`;
    },
  },
  {
    id: "seo",
    patterns: ["seo", "search engine optimization", "kitna lagega", "price kya hai", "plans"],
    handler: () => serviceAnswer("seo"),
  },
  {
    id: "ppc",
    patterns: ["ppc", "pay per click", "pay-per-click", "paid media", "google ads", "facebook ads"],
    handler: () => serviceAnswer("pay-per-click-marketing"),
  },
  {
    id: "social-media",
    patterns: ["social media", "social media marketing", "smm", "instagram", "facebook", "linkedin"],
    handler: () => serviceAnswer("social-media-marketing"),
  },
  {
    id: "email",
    patterns: ["email marketing", "email", "newsletter", "email campaign"],
    handler: () => serviceAnswer("email-marketing"),
  },
  {
    id: "content",
    patterns: ["content marketing", "content writing", "content", "blog", "copywriting"],
    handler: () => serviceAnswer("content-writing"),
  },
  {
    id: "web-design",
    patterns: ["web design", "website design", "website design", "ui design", "ux design"],
    handler: () => serviceAnswer("website-design"),
  },
  {
    id: "web-dev",
    patterns: ["web development", "website development", "web dev", "build website", "coding"],
    handler: () => serviceAnswer("web-development"),
  },
  {
    id: "branding",
    patterns: ["online branding", "branding", "brand identity", "logo design", "brand strategy"],
    handler: () => serviceAnswer("online-branding"),
  },
  {
    id: "analytics",
    patterns: ["analytics", "tracking", "ga4", "gtm", "google analytics", "tag manager"],
    handler: () => serviceAnswer("analytics-tracking"),
  },
];

function serviceAnswer(slug: string): string | null {
  const svc = getServiceData(slug);
  if (!svc) return null;

  const startingPlan = svc.plans.reduce((min, p) => (p.priceUsd < min.priceUsd ? p : min), svc.plans[0]);
  const priceLine = startingPlan
    ? `Starting from ${formatPrice(startingPlan.priceUsd, startingPlan.billingType)}.`
    : "Our team will share a quote.";

  const benefitsList = svc.benefits.map((b) => `• ${b}`).join("\n");
  const processList = svc.process.map((p) => `• ${p}`).join("\n");

  return `${svc.shortDescription}\n\n${priceLine}\nFinal quote after a short consultation.\n\n✨ Benefits:\n${benefitsList}\n\n🔧 Process:\n${processList}`;
}

function matchIntent(text: string): { id: string; handler: Intent["handler"] } | null {
  let best: { id: string; score: number; handler: Intent["handler"] } | null = null;
  for (const intent of INTENTS) {
    const score = scoreIntent(text, intent.patterns);
    if (score >= MIN_SCORE && (!best || score > best.score)) {
      best = { id: intent.id, score, handler: intent.handler };
    }
  }
  return best ? { id: best.id, handler: best.handler } : null;
}

// ── Lead state machine ────────────────────────────────────────────
type LeadStep = "idle" | "name" | "email" | "phone" | "service" | "message" | "done";

type LeadState = {
  step: LeadStep;
  data: Lead;
};

type LeadAction =
  | { type: "START" }
  | { type: "SET"; field: keyof Lead; value: string }
  | { type: "NEXT" }
  | { type: "CANCEL" }
  | { type: "RESET" };

const FIELD_PROMPTS: Record<Exclude<LeadStep, "idle" | "done">, string> = {
  name: "Could you share your name? (Type 'cancel' to exit.)",
  email: "And your email address? (Type 'cancel' to exit.)",
  phone: "Your phone / WhatsApp number, please? (Type 'cancel' to exit.)",
  service: "Which service interests you? (Type 'cancel' to exit.)",
  message: "What would you like help with? (Type 'cancel' to exit.)",
};

const NEXT_STEP: Record<LeadStep, LeadStep | null> = {
  name: "email",
  email: "phone",
  phone: "service",
  service: "message",
  message: null,
  idle: null,
  done: null,
};

function leadReducer(state: LeadState, action: LeadAction): LeadState {
  switch (action.type) {
    case "START":
      return { step: "name", data: { ...EMPTY_LEAD } };
    case "SET":
      return { ...state, data: { ...state.data, [action.field]: action.value } };
    case "NEXT": {
      const next = NEXT_STEP[state.step];
      if (!next) return { ...state, step: "done" };
      return { ...state, step: next };
    }
    case "CANCEL":
    case "RESET":
      return { step: "idle", data: { ...EMPTY_LEAD } };
    default:
      return state;
  }
}

function fieldValueOrNotProvided(value: string | undefined): string {
  return value && value.trim() !== "" ? value.trim() : "Not provided";
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: `Namaste! I'm ${BOT_NAME}, your assistant at Innovista Solution. I can help you with our services, pricing, and FAQs. How can I help you today?` },
  ]);
  const [input, setInput] = useState("");
  const [lead, dispatch] = useReducer(leadReducer, { step: "idle", data: { ...EMPTY_LEAD } });
  const [pillDismissed, setPillDismissed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem("innovista_chat_pill_dismissed") === "true";
    } catch { return false; }
  });
  const [pillVisible, setPillVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isLeadActive = lead.step !== "idle" && lead.step !== "done";

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 700);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isOpen && !pillDismissed) {
      const t = setTimeout(() => setPillVisible(true), 4000);
      return () => clearTimeout(t);
    }
  }, [isOpen, pillDismissed]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, lead.step]);

  function handleQuickButton(value: string) {
    setIsOpen(true);
    if (isLeadActive) {
      dispatch({ type: "CANCEL" });
      setMessages((prev) => [...prev, { role: "assistant", content: "No problem! How else can I help you today?" }]);
    }
    handleUserInput(value);
  }

  function dismissPill() {
    setPillVisible(false);
    setPillDismissed(true);
    try { sessionStorage.setItem("innovista_chat_pill_dismissed", "true"); } catch {}
  }

  function showLeadSummary(leadData: Lead): string {
    const { name, email, phone, service, message } = leadData;
    return `Thanks! Here's what you shared:\n• Name: ${fieldValueOrNotProvided(name)}\n• Email: ${fieldValueOrNotProvided(email)}\n• Phone: ${fieldValueOrNotProvided(phone)}\n• Service: ${fieldValueOrNotProvided(service)}\n• Message: ${fieldValueOrNotProvided(message)}`;
  }

  async function submitLead(leadData: Lead) {
    const { name, email, phone, service, message } = leadData;
    if (!name || !email || !phone || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, service, message }),
      });
      const data = await res.json();

      if (data.ok) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: `${showLeadSummary(leadData)}\n\nThanks! Our team will contact you within 1 business day.` },
        ]);
        dispatch({ type: "RESET" });
      } else {
        console.error("Contact API returned non-ok:", res.status, data);
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "We couldn't send your details. Please contact us directly:\n• WhatsApp: https://wa.me/919910725743\n• Call: tel:+919910725743\n• Email: mailto:itservices@innovistasolution.net" },
        ]);
        dispatch({ type: "RESET" });
      }
    } catch (err) {
      console.error("Contact API request failed:", err instanceof Error ? err.message : String(err));
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "We couldn't send your details. Please contact us directly:\n• WhatsApp: https://wa.me/919910725743\n• Call: tel:+919910725743\n• Email: mailto:itservices@innovistasolution.net" },
      ]);
      dispatch({ type: "RESET" });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUserInput(text: string) {
    if (!text.trim()) return;
    setInput("");
    const trimmed = text.trim();
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);

    // Lead capture flow
    if (lead.step !== "idle" && lead.step !== "done") {
      if (trimmed.toLowerCase() === "cancel") {
        dispatch({ type: "CANCEL" });
        setMessages((prev) => [...prev, { role: "assistant", content: "No problem! How else can I help you today?" }]);
        return;
      }

      const fieldMap: Record<Exclude<LeadStep, "idle" | "done">, keyof Lead> = {
        name: "name",
        email: "email",
        phone: "phone",
        service: "service",
        message: "message",
      };
      const field = fieldMap[lead.step];

      if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        setMessages((prev) => [...prev, { role: "assistant", content: "Please enter a valid email address. Please try again, or type 'cancel' to exit." }]);
        return;
      }
      if (field === "phone") {
        if (!isValidPhone(trimmed)) {
          setMessages((prev) => [...prev, { role: "assistant", content: "Please enter a valid phone number with country code (e.g. +91 98765 43210). Please try again, or type 'cancel' to exit." }]);
          return;
        }
      }

      const nextStep = NEXT_STEP[lead.step];
      dispatch({ type: "SET", field, value: field === "phone" ? normalizePhone(trimmed) : trimmed });
      dispatch({ type: "NEXT" });

      if (nextStep === null) {
        const currentLead: Lead = { ...lead.data, [field]: trimmed };
        submitLead(currentLead);
      } else {
        const nextPrompt = FIELD_PROMPTS[nextStep as Exclude<LeadStep, "idle" | "done">];
        setMessages((prev) => [...prev, { role: "assistant", content: nextPrompt }]);
      }
      return;
    }

    // After lead done, reset to chat on next message
    if (lead.step === "done") {
      dispatch({ type: "RESET" });
    }

    const lower = trimmed.toLowerCase();

    // Start lead flow ONLY on explicit quote/contact/human requests
    const leadPhrases = ["get a quote", "i want a quote", "request a quote", "contact us", "talk to human", "speak to human", "call me", "whatsapp me"];
    const leadWords = ["quote", "pricing", "price"];
    const wantsLead = leadPhrases.some((t) => lower.includes(t)) || leadWords.some((w) => words(trimmed).includes(w));
    if (wantsLead) {
      dispatch({ type: "START" });
      // Pre-fill service if user was asking about one
      const matched = matchIntent(trimmed);
      if (matched) {
        const svc = getServiceData(matched.id);
        if (svc) {
          dispatch({ type: "SET", field: "service", value: svc.name });
        }
      }
      setMessages((prev) => [...prev, { role: "assistant", content: "I'd be happy to help with a quote. Let's start with your name. (Type 'cancel' to exit.)" }]);
      return;
    }

    // Human contact info
    if (lower.includes("human") || lower.includes("call") || lower.includes("whatsapp")) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `You can reach our team on WhatsApp at ${CONTACT_DETAILS.whatsapp}, call ${CONTACT_DETAILS.phone}, or email ${CONTACT_DETAILS.email}.`,
        },
      ]);
      return;
    }

    // Intent matching (local, no AI)
    const matched = matchIntent(trimmed);
    if (matched) {
      const answer = matched.handler(servicesData);
      if (answer) {
        setMessages((prev) => [...prev, { role: "assistant", content: answer }]);
        return;
      }
    }

    // Unknown -> send to AI route
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, { role: "user", content: trimmed }] }),
      });

      if (!res.ok || !res.body) throw new Error("Failed to connect");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      const chunks: string[] = [];

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const chunk = line.slice(6);
            if (chunk === "[DONE]") continue;
            chunks.push(chunk);
            const full = chunks.join("");
            setMessages((prev) =>
              prev.map((m, i) =>
                i === prev.length - 1 && m.role === "assistant" ? { ...m, content: full } : m
              )
            );
          }
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'm not sure about that. Our team can help: [Get a quote] [Talk to a human]",
        },
      ]);
    }
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    handleUserInput(input);
  };

  return (
    <>
      {!isOpen && (
        <>
          <div className="chat-launcher-wrap">
            <div className="chat-pulse-ring" aria-hidden="true" />
            <button
              className="chat-float-button"
              onClick={() => setIsOpen(true)}
              aria-label="Open chat"
            >
              <Image
                src="/images/chat-launcher.png"
                alt=""
                width={56}
                height={56}
                className="chat-launcher-img"
              />
            </button>
          </div>
          {!pillDismissed && (
            <div
              className={`chat-pill-label ${pillVisible ? "chat-pill-visible" : ""}`}
              role="status"
              aria-live="polite"
            >
              <Image src={ASSISTANT_AVATAR} alt="Innovista AI Assistant" width={20} height={20} className="chat-pill-badge" />
              <span>Chat with us</span>
              <button className="chat-pill-close" onClick={dismissPill} aria-label="Dismiss">
                ✕
              </button>
            </div>
          )}
        </>
      )}

      {isOpen && (
        <div
          className={`chat-overlay ${isMobile ? "chat-overlay-mobile" : ""}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
        >
          <div className="chat-panel">
            <div className="chat-header">
              <div className="chat-header-left">
                <Image src={ASSISTANT_AVATAR} alt="" width={36} height={36} className="chat-bot-avatar" />
                <div className="chat-header-info">
                  <div className="chat-header-title">Innovista Assistant</div>
                  <div className="chat-header-status">
                    <span className="chat-status-dot" aria-hidden="true" />
                    Online · replies instantly
                  </div>
                </div>
              </div>
              <button className="chat-close" onClick={() => setIsOpen(false)} aria-label="Close chat">
                ✕
              </button>
            </div>

            <div className="chat-messages" ref={messagesEndRef}>
              {messages.map((msg, index) => (
                <ChatMessage key={index} role={msg.role} content={msg.content} />
              ))}
              <div ref={messagesEndRef} />
            </div>

            {!isLeadActive && (
              <div className="chat-quick-actions">
                {QUICK_BUTTONS.map((btn) => (
                  <button
                    key={btn.label}
                    className="chat-quick-button"
                    onClick={() => handleQuickButton(btn.value)}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            )}

            <div className="chat-footer">Please don&apos;t share sensitive information.</div>

            <form className="chat-form" onSubmit={handleSubmit}>
              <input
                className="chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={lead.step !== "idle" && lead.step !== "done" ? "Type your response..." : "Type a message..."}
                disabled={lead.step === "done"}
                autoComplete="off"
              />
              <button type="submit" className="chat-send" disabled={!input.trim() || lead.step === "done" || isSubmitting}>
                <Send size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

