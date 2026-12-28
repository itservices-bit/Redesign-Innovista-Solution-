import type { PaymentProvider, PaymentProviderName } from "./types";

export const STRIPE_PROVIDER_ID: PaymentProviderName = "stripe";

// TODO: Implement Stripe adapter.
// Required env vars: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET
// See https://docs.stripe.com for API reference.

export const stripeProvider: PaymentProvider = {
  id: STRIPE_PROVIDER_ID,
  supports: () => false,
  createPayment: async () => {
    throw new Error("Stripe adapter is not implemented yet. Add STRIPE_SECRET_KEY to .env.local and implement the adapter.");
  },
  handleWebhook: async () => {
    throw new Error("Stripe webhook handler is not implemented yet.");
  },
};
