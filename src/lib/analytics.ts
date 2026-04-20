/**
 * Analytics helpers — GA4 + Facebook Pixel
 *
 * Setup:
 *   1. Add to .env.local:
 *        NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
 *        NEXT_PUBLIC_FB_PIXEL_ID=XXXXXXXXXXXXXXX
 *   2. The <Analytics /> component in layout.tsx loads the scripts.
 *   3. Call track* functions from client components for conversion events.
 */

// ─── GA4 ─────────────────────────────────────────────────────

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID ?? "";

/** Fire a GA4 page_view event (called automatically by the Script tag) */
export function gaPageView(url: string) {
  if (!GA_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("config", GA_ID, { page_path: url });
}

/** Fire a custom GA4 event */
export function gaEvent(
  action: string,
  params?: Record<string, string | number | boolean>
) {
  if (!GA_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", action, params);
}

// ─── Facebook Pixel ──────────────────────────────────────────

export function fbEvent(
  event: string,
  params?: Record<string, string | number | boolean>
) {
  if (!FB_PIXEL_ID || typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", event, params);
}

// ─── Convenience wrappers ────────────────────────────────────

/** Track add-to-cart for both GA4 and FB Pixel */
export function trackAddToCart(product: {
  id: number;
  name: string;
  price: number;
  category: string;
}) {
  gaEvent("add_to_cart", {
    currency: "VND",
    value: product.price,
    items: JSON.stringify([
      {
        item_id: String(product.id),
        item_name: product.name,
        item_category: product.category,
        price: product.price,
        quantity: 1,
      },
    ]),
  });

  fbEvent("AddToCart", {
    content_ids: String(product.id),
    content_name: product.name,
    content_type: "product",
    value: product.price,
    currency: "VND",
  });
}

/** Track purchase completion */
export function trackPurchase(order: {
  id: string;
  total: number;
  items: Array<{ productId: number; name: string; price: number; quantity: number }>;
}) {
  gaEvent("purchase", {
    transaction_id: order.id,
    currency: "VND",
    value: order.total,
  });

  fbEvent("Purchase", {
    value: order.total,
    currency: "VND",
    content_type: "product",
  });
}

/** Track product detail view */
export function trackViewItem(product: {
  id: number;
  name: string;
  price: number;
  category: string;
}) {
  gaEvent("view_item", {
    currency: "VND",
    value: product.price,
    item_id: String(product.id),
    item_name: product.name,
    item_category: product.category,
  });

  fbEvent("ViewContent", {
    content_ids: String(product.id),
    content_name: product.name,
    content_type: "product",
    value: product.price,
    currency: "VND",
  });
}

/** Track search */
export function trackSearch(query: string) {
  gaEvent("search", { search_term: query });
  fbEvent("Search", { search_string: query });
}

/** Track begin checkout */
export function trackBeginCheckout(total: number) {
  gaEvent("begin_checkout", { currency: "VND", value: total });
  fbEvent("InitiateCheckout", { value: total, currency: "VND" });
}
