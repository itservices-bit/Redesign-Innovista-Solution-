import { isValidPhone, normalizePhone } from "../../lib/phone";

const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count++;
  return true;
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown";
    if (!checkRateLimit(ip)) {
      console.error("Contact API rate limit exceeded for IP");
      return new Response(JSON.stringify({ error: "Too many requests. Please try again later." }), { status: 429 });
    }

    const body = await req.json();
    const { name, email, phone, service, message, honeypot } = body as {
      name?: string;
      email?: string;
      phone?: string;
      service?: string;
      message?: string;
      honeypot?: string;
    };

    // Honeypot: if filled, it's a bot
    if (honeypot && honeypot.trim() !== "") {
      console.error("Contact API honeypot triggered");
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }

    if (!name || !email || !phone) {
      return new Response(JSON.stringify({ error: "Name, email, and phone are required." }), { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(JSON.stringify({ error: "Please enter a valid email address." }), { status: 400 });
    }

    if (!isValidPhone(phone)) {
      return new Response(JSON.stringify({ error: "Please enter a valid phone number with country code (e.g. +91 98765 43210)." }), { status: 400 });
    }

    const subject = encodeURIComponent(`New chatbot lead: ${name}`);
    const messageBody = encodeURIComponent(
      `New enquiry from Innovista AI chatbot:\n\nName: ${name}\nEmail: ${email}\nPhone: ${normalizePhone(phone)}\nService: ${service || "Not specified"}\nMessage: ${message || "Not provided"}`
    );

    const mailto = `mailto:itservices@innovistasolution.net?subject=${subject}&body=${messageBody}`;

    return new Response(JSON.stringify({ ok: true, mailto }), { status: 200 });
  } catch (err) {
    console.error("Contact API error:", err instanceof Error ? err.message : String(err));
    return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), { status: 500 });
  }
}
