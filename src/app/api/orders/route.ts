import { NextRequest, NextResponse } from "next/server";
import { createOrder, getOrdersByEmail } from "@/lib/db";
import type { Order } from "@/lib/db";

// POST /api/orders — create a new order
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Basic validation
    const required = ["customer", "items", "subtotal", "total", "paymentMethod"];
    for (const field of required) {
      if (!(field in body)) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "Order must contain at least one item" },
        { status: 400 }
      );
    }

    const customerRequired = ["name", "email", "phone", "address", "city"];
    for (const field of customerRequired) {
      if (!body.customer[field]) {
        return NextResponse.json(
          { error: `Missing customer field: ${field}` },
          { status: 400 }
        );
      }
    }

    const order = await createOrder({
      status: "pending",
      customer: body.customer,
      items: body.items,
      subtotal: body.subtotal,
      shipping: body.shipping ?? 0,
      total: body.total,
      paymentMethod: body.paymentMethod,
    } as Omit<Order, "id" | "createdAt">);

    return NextResponse.json({ data: order }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/orders]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// GET /api/orders?email=xxx — fetch orders for a user
export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("email");
  if (!email) {
    return NextResponse.json({ error: "email query param required" }, { status: 400 });
  }
  try {
    const orders = await getOrdersByEmail(email);
    return NextResponse.json({ data: orders });
  } catch (err) {
    console.error("[GET /api/orders]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
