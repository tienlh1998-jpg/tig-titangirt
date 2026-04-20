/**
 * Lightweight file-based data layer.
 *
 * Architecture:
 *   - In development / serverless: data lives in src/lib/data.ts (static)
 *   - API routes call these helpers so pages never import data directly
 *   - To swap in a real DB (Prisma + PostgreSQL, MongoDB, etc.) replace only
 *     the functions below — zero changes needed in pages or API routes.
 *
 * Migration path:
 *   1. npm install prisma @prisma/client
 *   2. npx prisma init
 *   3. Replace each function body with a prisma.xxx.findMany() call
 */

import {
  PRODUCTS,
  PC_COMPONENTS,
  type Product,
  type PCComponent,
  type ComponentCategory,
} from "./data";

// ─── Types ───────────────────────────────────────────────────

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type OrderItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    note?: string;
  };
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: string;
};

export type ContactMessage = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
  read: boolean;
};

// ─── Products ────────────────────────────────────────────────

export async function getProducts(filters?: {
  category?: string;
  search?: string;
  sortBy?: "price-asc" | "price-desc" | "default";
}): Promise<Product[]> {
  // TODO: replace with DB query
  let list = [...PRODUCTS];

  if (filters?.category && filters.category !== "Tất Cả") {
    list = list.filter((p) => p.category === filters.category);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }
  if (filters?.sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  if (filters?.sortBy === "price-desc") list.sort((a, b) => b.price - a.price);

  return list;
}

export async function getProductById(id: number): Promise<Product | null> {
  // TODO: replace with DB query
  return PRODUCTS.find((p) => p.id === id) ?? null;
}

// ─── PC Components ───────────────────────────────────────────

export async function getPCComponents(
  category?: ComponentCategory
): Promise<PCComponent[]> {
  // TODO: replace with DB query
  if (category) return PC_COMPONENTS.filter((c) => c.category === category);
  return PC_COMPONENTS;
}

// ─── Orders ──────────────────────────────────────────────────

// In-memory store for demo — replace with DB in production
const _orders: Order[] = [];

export async function createOrder(
  data: Omit<Order, "id" | "createdAt">
): Promise<Order> {
  const order: Order = {
    ...data,
    id: `TIG-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  _orders.push(order);
  // TODO: await prisma.order.create({ data: order })
  return order;
}

export async function getOrdersByEmail(email: string): Promise<Order[]> {
  // TODO: replace with DB query
  return _orders.filter((o) => o.customer.email === email);
}

export async function getOrderById(id: string): Promise<Order | null> {
  // TODO: replace with DB query
  return _orders.find((o) => o.id === id) ?? null;
}

// ─── Contact messages ────────────────────────────────────────

const _messages: ContactMessage[] = [];

export async function createContactMessage(
  data: Omit<ContactMessage, "id" | "createdAt" | "read">
): Promise<ContactMessage> {
  const msg: ContactMessage = {
    ...data,
    id: `MSG-${Date.now()}`,
    createdAt: new Date().toISOString(),
    read: false,
  };
  _messages.push(msg);
  // TODO: await prisma.contactMessage.create({ data: msg })
  return msg;
}
