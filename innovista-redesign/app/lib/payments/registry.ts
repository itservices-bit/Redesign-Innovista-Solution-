import type { PaymentProvider, PaymentProviderName, EnabledProvider } from "./types";

const ALL_PROVIDERS: PaymentProviderName[] = ["razorpay", "cashfree", "paypal", "stripe"];

export function parseEnabledProviders(envValue?: string): EnabledProvider[] {
  const raw = envValue ?? process.env.PAYMENT_PROVIDERS ?? "razorpay";
  const requested = raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  return ALL_PROVIDERS.map((name) => ({
    name,
    enabled: requested.includes(name),
  }));
}

export function getEnabledProviderNames(): PaymentProviderName[] {
  return parseEnabledProviders().filter((p) => p.enabled).map((p) => p.name);
}

export function isProviderEnabled(name: PaymentProviderName): boolean {
  return getEnabledProviderNames().includes(name);
}

export type ProviderRegistryEntry = {
  provider: PaymentProvider;
  enabled: boolean;
};

export type PaymentProviderRegistry = Map<PaymentProviderName, PaymentProvider>;

export function createRegistry(adapters: Partial<Record<PaymentProviderName, PaymentProvider>>): PaymentProviderRegistry {
  const registry = new Map<PaymentProviderName, PaymentProvider>();
  ALL_PROVIDERS.forEach((name) => {
    if (adapters[name]) {
      registry.set(name, adapters[name]);
    }
  });
  return registry;
}

export function getAdapter(registry: PaymentProviderRegistry, name: PaymentProviderName): PaymentProvider | undefined {
  return registry.get(name);
}
