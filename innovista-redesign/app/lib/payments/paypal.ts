import type { PaymentProvider, PaymentProviderName } from "./types";

export const PAYPAL_PROVIDER_ID: PaymentProviderName = "paypal";

// TODO: Implement PayPal adapter.
// Required env vars: PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, PAYPAL_WEBHOOK_ID
// See https://developer.paypal.com/docs for API reference.

export const paypalProvider: PaymentProvider = {
  id: PAYPAL_PROVIDER_ID,
  supports: () => false,
  createPayment: async () => {
    throw new Error("PayPal adapter is not implemented yet. Add PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET to .env.local and implement the adapter.");
  },
  handleWebhook: async () => {
    throw new Error("PayPal webhook handler is not implemented yet.");
  },
};
