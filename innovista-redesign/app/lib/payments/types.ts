export type OrderStatus = "CREATED" | "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "REFUNDED";

export type PaymentProviderName = "razorpay" | "cashfree" | "paypal" | "stripe";

export type NormalizedPaymentEvent = {
  orderId?: string;
  subscriptionId?: string;
  providerPaymentId: string;
  eventId: string;
  status: OrderStatus;
  amount: number; // integer minor units (cents for USD)
  currency: string;
};

export type CreatePaymentInput = {
  orderId: string;
  amountCents: number;
  currency: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  website?: string;
  serviceSlug: string;
  planId: string;
  isSubscription?: boolean;
  billingCountry?: string;
  metadata?: Record<string, string>;
};

export type CreatePaymentResult = {
  providerOrderId?: string;
  providerKey?: string;
  providerSubscriptionId?: string;
  checkoutUrl?: string;
  amount: number;
  currency: string;
};

export type PaymentProvider = {
  id: PaymentProviderName;
  supports: (currency: string, country?: string) => boolean;
  createPayment: (input: CreatePaymentInput) => Promise<CreatePaymentResult>;
  handleWebhook: (rawBody: string, headers: Headers) => Promise<NormalizedPaymentEvent>;
};

export type EnabledProvider = {
  name: PaymentProviderName;
  enabled: boolean;
};
