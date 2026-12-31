import { Prisma } from "@prisma/client";
import { prisma } from "./prisma";

export type OrderStatus = "CREATED" | "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "REFUNDED";

export type Order = {
  id: string;
  service: string;
  plan: string;
  amountCents: number;
  currency: string;
  status: OrderStatus;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  website?: string;
  provider: string;
  providerOrderId?: string;
  providerPaymentId?: string;
  subscriptionId?: string;
  createdAt: string;
  updatedAt: string;
};

export type WebhookEvent = {
  id: string;
  provider: string;
  eventId: string;
  processedAt: string;
};

const STATUS_RANK: Record<OrderStatus, number> = {
  CREATED: 0,
  PENDING: 1,
  PAID: 2,
  FAILED: 3,
  CANCELLED: 3,
  REFUNDED: 4,
};

function toOrder(record: {
  id: string;
  service: string;
  plan: string;
  amountCents: number;
  currency: string;
  status: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  website: string | null;
  provider: string;
  providerOrderId: string | null;
  providerPaymentId: string | null;
  subscriptionId: string | null;
  createdAt: Date;
  updatedAt: Date;
}): Order {
  return {
    id: record.id,
    service: record.service,
    plan: record.plan,
    amountCents: record.amountCents,
    currency: record.currency,
    status: record.status as OrderStatus,
    customerName: record.customerName,
    customerEmail: record.customerEmail,
    customerPhone: record.customerPhone,
    website: record.website ?? undefined,
    provider: record.provider,
    providerOrderId: record.providerOrderId ?? undefined,
    providerPaymentId: record.providerPaymentId ?? undefined,
    subscriptionId: record.subscriptionId ?? undefined,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}

export async function createOrder(order: Omit<Order, "id" | "createdAt" | "updatedAt"> & { id?: string }): Promise<Order> {
  const id = order.id || `order_${Date.now()}`;
  const now = new Date();
  const record = await prisma.order.create({
    data: {
      id,
      service: order.service,
      plan: order.plan,
      amountCents: order.amountCents,
      currency: order.currency,
      status: order.status,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      website: order.website ?? null,
      provider: order.provider,
      providerOrderId: order.providerOrderId ?? null,
      providerPaymentId: order.providerPaymentId ?? null,
      subscriptionId: order.subscriptionId ?? null,
      createdAt: now,
      updatedAt: now,
    },
  });
  return toOrder(record);
}

export async function getOrder(id: string): Promise<Order | undefined> {
  const record = await prisma.order.findUnique({ where: { id } });
  if (!record) return undefined;
  return toOrder(record);
}

export async function findOrderBySubscriptionId(subscriptionId: string): Promise<Order | undefined> {
  const record = await prisma.order.findUnique({ where: { subscriptionId } });
  if (!record) return undefined;
  return toOrder(record);
}

export async function findOrderByCustomerServicePlan(service: string, plan: string, customerEmail: string): Promise<Order | undefined> {
  const record = await prisma.order.findFirst({
    where: {
      service,
      plan,
      customerEmail,
      status: { in: ["CREATED", "PENDING", "PAID"] },
    },
    orderBy: { createdAt: "desc" },
  });
  if (!record) return undefined;
  return toOrder(record);
}

export async function updateOrder(id: string, updates: Partial<Order>): Promise<Order | undefined> {
  const existing = await prisma.order.findUnique({ where: { id } });
  if (!existing) return undefined;

  const currentRank = STATUS_RANK[existing.status as OrderStatus];

  if (updates.status !== undefined) {
    const newRank = STATUS_RANK[updates.status];
    if (newRank < currentRank) {
      return toOrder(existing);
    }
  }

  const record = await prisma.order.update({
    where: { id },
    data: {
      ...(updates.service !== undefined && { service: updates.service }),
      ...(updates.plan !== undefined && { plan: updates.plan }),
      ...(updates.amountCents !== undefined && { amountCents: updates.amountCents }),
      ...(updates.currency !== undefined && { currency: updates.currency }),
      ...(updates.status !== undefined && { status: updates.status }),
      ...(updates.customerName !== undefined && { customerName: updates.customerName }),
      ...(updates.customerEmail !== undefined && { customerEmail: updates.customerEmail }),
      ...(updates.customerPhone !== undefined && { customerPhone: updates.customerPhone }),
      ...(updates.website !== undefined && { website: updates.website ?? null }),
      ...(updates.provider !== undefined && { provider: updates.provider }),
      ...(updates.providerOrderId !== undefined && { providerOrderId: updates.providerOrderId ?? null }),
      ...(updates.providerPaymentId !== undefined && { providerPaymentId: updates.providerPaymentId ?? null }),
      ...(updates.subscriptionId !== undefined && { subscriptionId: updates.subscriptionId ?? null }),
    },
  });
  return toOrder(record);
}

export async function isWebhookEventProcessed(provider: string, eventId: string): Promise<boolean> {
  const count = await prisma.webhookEvent.count({ where: { provider, eventId } });
  return count > 0;
}

export async function markWebhookEventProcessed(provider: string, eventId: string): Promise<void> {
  try {
    await prisma.webhookEvent.create({
      data: {
        provider,
        eventId,
        processedAt: new Date(),
      },
    });
  } catch (error) {
    const prismaError = error as Prisma.PrismaClientKnownRequestError;
    if (prismaError.code !== "P2002") {
      throw error;
    }
  }
}

export async function listOrders(): Promise<Order[]> {
  const records = await prisma.order.findMany();
  return records.map((record) => toOrder(record));
}
