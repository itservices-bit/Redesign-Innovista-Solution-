import type { PaymentProvider, PaymentProviderName } from "./types";

export const CASHFREE_PROVIDER_ID: PaymentProviderName = "cashfree";

// TODO: Implement Cashfree adapter.
// Required env vars: CASHFREE_APP_ID, CASHFREE_SECRET_KEY, CASHFREE_WEBHOOK_SECRET
// See https://developers.cashfree.com/docs for API reference.

export const cashfreeProvider: PaymentProvider = {
  id: CASHFREE_PROVIDER_ID,
  supports: () => false,
  createPayment: async () => {
    throw new Error("Cashfree adapter is not implemented yet. Add CASHFREE_APP_ID and CASHFREE_SECRET_KEY to .env.local and implement the adapter.");
  },
  handleWebhook: async () => {
    throw new Error("Cashfree webhook handler is not implemented yet.");
  },
};
