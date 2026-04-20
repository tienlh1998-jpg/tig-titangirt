import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const category = searchParams.get("category") ?? undefined;
  const search = searchParams.get("search") ?? undefined;
  const sortByRaw = searchParams.get("sortBy");
  const sortBy =
    sortByRaw === "price-asc" || sortByRaw === "price-desc"
      ? sortByRaw
      : "default";

  try {
    const products = await getProducts({ category, search, sortBy });
    return NextResponse.json({ data: products, total: products.length });
  } catch (err) {
    console.error("[GET /api/products]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
