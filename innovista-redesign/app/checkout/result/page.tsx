"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type OrderStatus = {
  orderId: string;
  status: string;
  amount: number;
  currency: string;
  service: string;
  plan: string;
  customerEmail: string;
  createdAt: string;
  updatedAt: string;
};

export default function CheckoutResult({ searchParams }: { searchParams: { orderId?: string } }) {
  const [order, setOrder] = useState<OrderStatus | null>(null);
  const [pollCount, setPollCount] = useState(0);
  const MAX_POLLS = 40; // 40 * 3s = 120s = 2 minutes

  useEffect(() => {
    if (!searchParams.orderId) return;

    const orderId = searchParams.orderId;
    if (!orderId) return;

    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`);
        if (res.ok) {
          const data = await res.json();
          setOrder(data);
        }
      } catch {
        // Silent retry
      }
    };

    fetchOrder();

    const interval = setInterval(() => {
      setPollCount((c) => c + 1);
      if (pollCount >= MAX_POLLS) {
        clearInterval(interval);
        return;
      }
      fetchOrder();
    }, 3000);

    return () => clearInterval(interval);
  }, [searchParams.orderId, pollCount]);

  const isPaid = order?.status === "PAID";
  const isFailed = order?.status === "FAILED" || order?.status === "CANCELLED" || pollCount >= MAX_POLLS;

  if (!order) {
    return (
      <main className="checkout-page">
        <section className="checkout-result">
          <div className="eyebrow">LOADING</div>
          <h1>Checking your <span className="serif-accent">payment status.</span></h1>
          <p>Please wait while we verify your payment.</p>
        </section>
      </main>
    );
  }

  if (isPaid) {
    return (
      <main className="checkout-page">
        <section className="checkout-result">
          <div className="eyebrow">PAYMENT RECEIVED</div>
          <h1>You’re <span className="serif-accent">all set.</span></h1>
          <p>Your payment of {order.currency} {order.amount} was verified successfully. The Innovista team will follow up using the details you provided.</p>
          <Link className="button button-lime" href="/services">Explore services <span>↗</span></Link>
        </section>
      </main>
    );
  }

  if (isFailed) {
    return (
      <main className="checkout-page">
        <section className="checkout-result">
          <div className="eyebrow">{pollCount >= MAX_POLLS ? "PAYMENT STILL PROCESSING" : "PAYMENT NOT VERIFIED"}</div>
          <h1>
            {pollCount >= MAX_POLLS ? (
              <>We’re still <span className="serif-accent">verifying.</span></>
            ) : (
              <>Let’s try <span className="serif-accent">again.</span></>
            )}
          </h1>
          <p>
            {pollCount >= MAX_POLLS
              ? "Your payment is still being verified. The Innovista team will follow up using the details you provided."
              : "We could not verify this payment. No plan access was confirmed. Please return to your service page and retry."}
          </p>
          <Link className="button button-lime" href={`/services/${order.service.toLowerCase().replace(/\s+/g, "-")}`}>
            Return to {order.service} <span>↗</span>
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <section className="checkout-result">
        <div className="eyebrow">PROCESSING</div>
        <h1>Your payment is <span className="serif-accent">being processed.</span></h1>
        <p>Please wait while we verify your payment of {order.currency} {order.amount}.</p>
      </section>
    </main>
  );
}
