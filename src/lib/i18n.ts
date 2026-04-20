/**
 * Lightweight i18n — no external library needed for two languages.
 *
 * Usage in a client component:
 *   const { t, lang, setLang } = useI18n();
 *   <h1>{t("hero.title")}</h1>
 *
 * Usage in a server component / static data:
 *   import { getT } from "@/lib/i18n";
 *   const t = getT("vi");
 */

export type Lang = "vi" | "en";

export const SUPPORTED_LANGS: Lang[] = ["vi", "en"];

export const LANG_LABELS: Record<Lang, string> = {
  vi: "Tiếng Việt",
  en: "English",
};

// ─── Translation dictionary ───────────────────────────────────

const translations = {
  vi: {
    // ── Nav ──────────────────────────────────────────────────
    "nav.home": "Trang Chủ",
    "nav.products": "Sản Phẩm",
    "nav.buildpc": "Build PC",
    "nav.about": "Giới Thiệu",
    "nav.contact": "Liên Hệ",
    "nav.login": "Đăng nhập",
    "nav.register": "Đăng ký tài khoản",
    "nav.profile": "Tài khoản của tôi",
    "nav.logout": "Đăng xuất",
    "nav.cart": "Giỏ hàng",
    "nav.cart.items": "{n} sản phẩm",
    "nav.open_menu": "Mở menu",
    "nav.close_menu": "Đóng menu",

    // ── Hero ─────────────────────────────────────────────────
    "hero.tagline": "Welcome to the Next Level",
    "hero.subtitle": "Titan Power — Gaming Without Limits",
    "hero.cta.buy": "Mua Ngay",
    "hero.cta.build": "Build Your PC",
    "hero.scroll": "Scroll",
    "hero.rotate_hint": "↺ Kéo để xoay mô hình 3D",

    // ── Products ─────────────────────────────────────────────
    "products.title": "Tất Cả Sản Phẩm",
    "products.subtitle": "Khám phá toàn bộ dòng sản phẩm gaming cao cấp của TIG TitanGirt.",
    "products.filter.all": "Tất Cả",
    "products.filter.search": "Tìm kiếm...",
    "products.sort.default": "Mặc định",
    "products.sort.price_asc": "Giá tăng dần",
    "products.sort.price_desc": "Giá giảm dần",
    "products.add_to_cart": "Thêm vào giỏ",
    "products.added": "Đã thêm!",
    "products.empty": "Không tìm thấy sản phẩm phù hợp.",
    "products.view_all": "Xem Tất Cả Sản Phẩm",
    "products.related": "Sản phẩm liên quan",
    "products.specs": "Thông số kỹ thuật",
    "products.buy_now": "Mua ngay",
    "products.qty": "Số lượng",
    "products.back": "Quay lại danh sách",

    // ── Cart ─────────────────────────────────────────────────
    "cart.title": "Giỏ Hàng",
    "cart.empty": "Giỏ hàng trống",
    "cart.empty.desc": "Hãy thêm sản phẩm vào giỏ hàng của bạn.",
    "cart.explore": "Khám phá sản phẩm",
    "cart.clear": "Xóa tất cả",
    "cart.subtotal": "Tạm tính",
    "cart.shipping": "Phí vận chuyển",
    "cart.shipping.free": "Miễn phí",
    "cart.shipping.hint": "Mua thêm {amount} để được freeship.",
    "cart.total": "Tổng cộng",
    "cart.checkout": "Tiến hành thanh toán",
    "cart.continue": "Tiếp tục mua sắm",
    "cart.summary": "Tóm tắt đơn hàng",

    // ── Checkout ─────────────────────────────────────────────
    "checkout.title": "Thanh Toán",
    "checkout.step.info": "Thông tin giao hàng",
    "checkout.step.payment": "Thanh toán",
    "checkout.success.title": "Đặt hàng thành công!",
    "checkout.success.desc": "Cảm ơn bạn đã tin tưởng TIG TitanGirt. Chúng tôi sẽ liên hệ xác nhận đơn hàng trong vòng 30 phút.",
    "checkout.home": "Về trang chủ",
    "checkout.continue": "Tiếp tục mua sắm",
    "checkout.place_order": "Đặt hàng",
    "checkout.back": "Quay lại",
    "checkout.next": "Tiếp tục →",

    // ── Auth ─────────────────────────────────────────────────
    "auth.login": "Đăng nhập",
    "auth.register": "Đăng ký",
    "auth.email": "Email",
    "auth.password": "Mật khẩu",
    "auth.name": "Họ và tên",
    "auth.back_home": "← Về trang chủ",
    "auth.demo_hint": "Demo: demo@tigtitangirt.vn / demo123",

    // ── Footer ───────────────────────────────────────────────
    "footer.tagline": "Thương hiệu phân phối máy tính chơi game và linh kiện hi-end hàng đầu tại TP.HCM. Titan Power — Gaming Without Limits.",
    "footer.products": "Sản Phẩm",
    "footer.support": "Hỗ Trợ",
    "footer.contact": "Liên Hệ",
    "footer.copyright": "© 2026 TIG TitanGirt. All rights reserved.",
    "footer.warranty": "Chính Sách Bảo Hành",
    "footer.installment": "Chính Sách Trả Góp",
    "footer.shipping": "Giao Hàng & Nhận Hàng",
    "footer.guide": "Hướng Dẫn Lắp Đặt",
    "footer.tech": "Liên Hệ Kỹ Thuật",

    // ── About ────────────────────────────────────────────────
    "about.badge": "Về chúng tôi",
    "about.title": "Titan Power — Gaming Without Limits",
    "about.p1": "TIG TitanGirt được thành lập năm 2018 với sứ mệnh mang đến những trải nghiệm gaming đỉnh cao nhất cho cộng đồng game thủ Việt Nam. Từ một cửa hàng nhỏ tại Gò Vấp, chúng tôi đã phát triển thành thương hiệu PC gaming hàng đầu TP.HCM.",
    "about.p2": "Chúng tôi không chỉ bán sản phẩm — chúng tôi xây dựng những cỗ máy chiến đấu, những người bạn đồng hành trong từng trận đấu, từng giờ làm việc sáng tạo.",

    // ── Contact ──────────────────────────────────────────────
    "contact.title": "Liên Hệ",
    "contact.subtitle": "Đội ngũ TIG TitanGirt luôn sẵn sàng hỗ trợ bạn. Hãy để lại tin nhắn — chúng tôi sẽ phản hồi trong vòng 30 phút.",
    "contact.send": "Gửi tin nhắn",
    "contact.success.title": "Gửi thành công!",
    "contact.success.desc": "Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi qua email trong vòng 30 phút.",
    "contact.send_another": "Gửi tin nhắn khác",

    // ── Blog ─────────────────────────────────────────────────
    "blog.title": "TIG Blog",
    "blog.subtitle": "Review, hướng dẫn build PC, và tin tức công nghệ gaming mới nhất từ đội ngũ TIG TitanGirt.",
    "blog.read": "Đọc",
    "blog.featured": "FEATURED",
    "blog.empty": "Không tìm thấy bài viết phù hợp.",
    "blog.search": "Tìm bài viết...",

    // ── Build PC ─────────────────────────────────────────────
    "build.title": "PC Builder",
    "build.subtitle": "Tùy chọn từng linh kiện, kiểm tra tương thích tự động và tính tổng giá real-time.",
    "build.summary": "Tổng cấu hình",
    "build.compat": "Kiểm tra tương thích",
    "build.compat.ok": "Tất cả linh kiện tương thích!",
    "build.compat.hint": "Hãy chọn linh kiện để kiểm tra.",
    "build.add_cart": "Thêm vào giỏ hàng",
    "build.added": "Đã thêm!",
    "build.not_selected": "Chưa chọn",
    "build.deselect": "✕ Bỏ chọn",
    "build.total": "Tổng tiền",

    // ── Warranty ─────────────────────────────────────────────
    "warranty.title": "Chính Sách Bảo Hành",
    "warranty.subtitle": "TIG TitanGirt cam kết bảo hành minh bạch, nhanh chóng và tận tâm.",

    // ── Common ───────────────────────────────────────────────
    "common.loading": "Đang tải...",
    "common.error": "Có lỗi xảy ra. Vui lòng thử lại.",
    "common.save": "Lưu thay đổi",
    "common.cancel": "Hủy",
    "common.close": "Đóng",
    "common.required": "Bắt buộc",
  },

  en: {
    // ── Nav ──────────────────────────────────────────────────
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.buildpc": "Build PC",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.login": "Sign in",
    "nav.register": "Create account",
    "nav.profile": "My account",
    "nav.logout": "Sign out",
    "nav.cart": "Cart",
    "nav.cart.items": "{n} items",
    "nav.open_menu": "Open menu",
    "nav.close_menu": "Close menu",

    // ── Hero ─────────────────────────────────────────────────
    "hero.tagline": "Welcome to the Next Level",
    "hero.subtitle": "Titan Power — Gaming Without Limits",
    "hero.cta.buy": "Shop Now",
    "hero.cta.build": "Build Your PC",
    "hero.scroll": "Scroll",
    "hero.rotate_hint": "↺ Drag to rotate 3D model",

    // ── Products ─────────────────────────────────────────────
    "products.title": "All Products",
    "products.subtitle": "Explore TIG TitanGirt's full range of premium gaming products.",
    "products.filter.all": "All",
    "products.filter.search": "Search...",
    "products.sort.default": "Default",
    "products.sort.price_asc": "Price: Low to High",
    "products.sort.price_desc": "Price: High to Low",
    "products.add_to_cart": "Add to cart",
    "products.added": "Added!",
    "products.empty": "No products found.",
    "products.view_all": "View All Products",
    "products.related": "Related products",
    "products.specs": "Specifications",
    "products.buy_now": "Buy now",
    "products.qty": "Quantity",
    "products.back": "Back to listing",

    // ── Cart ─────────────────────────────────────────────────
    "cart.title": "Shopping Cart",
    "cart.empty": "Your cart is empty",
    "cart.empty.desc": "Add some products to get started.",
    "cart.explore": "Explore products",
    "cart.clear": "Clear all",
    "cart.subtotal": "Subtotal",
    "cart.shipping": "Shipping",
    "cart.shipping.free": "Free",
    "cart.shipping.hint": "Add {amount} more for free shipping.",
    "cart.total": "Total",
    "cart.checkout": "Proceed to checkout",
    "cart.continue": "Continue shopping",
    "cart.summary": "Order summary",

    // ── Checkout ─────────────────────────────────────────────
    "checkout.title": "Checkout",
    "checkout.step.info": "Shipping information",
    "checkout.step.payment": "Payment",
    "checkout.success.title": "Order placed!",
    "checkout.success.desc": "Thank you for trusting TIG TitanGirt. We'll confirm your order within 30 minutes.",
    "checkout.home": "Back to home",
    "checkout.continue": "Continue shopping",
    "checkout.place_order": "Place order",
    "checkout.back": "Back",
    "checkout.next": "Continue →",

    // ── Auth ─────────────────────────────────────────────────
    "auth.login": "Sign in",
    "auth.register": "Create account",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.name": "Full name",
    "auth.back_home": "← Back to home",
    "auth.demo_hint": "Demo: demo@tigtitangirt.vn / demo123",

    // ── Footer ───────────────────────────────────────────────
    "footer.tagline": "Vietnam's leading distributor of gaming PCs and hi-end components. Titan Power — Gaming Without Limits.",
    "footer.products": "Products",
    "footer.support": "Support",
    "footer.contact": "Contact",
    "footer.copyright": "© 2026 TIG TitanGirt. All rights reserved.",
    "footer.warranty": "Warranty Policy",
    "footer.installment": "Installment Plans",
    "footer.shipping": "Shipping & Delivery",
    "footer.guide": "Assembly Guide",
    "footer.tech": "Technical Support",

    // ── About ────────────────────────────────────────────────
    "about.badge": "About us",
    "about.title": "Titan Power — Gaming Without Limits",
    "about.p1": "TIG TitanGirt was founded in 2018 with a mission to deliver the ultimate gaming experience to Vietnam's gaming community. From a small shop in Gò Vấp, we've grown into Ho Chi Minh City's leading PC gaming brand.",
    "about.p2": "We don't just sell products — we build battle machines, companions for every match and every creative hour.",

    // ── Contact ──────────────────────────────────────────────
    "contact.title": "Contact",
    "contact.subtitle": "The TIG TitanGirt team is always ready to help. Leave a message — we'll respond within 30 minutes.",
    "contact.send": "Send message",
    "contact.success.title": "Message sent!",
    "contact.success.desc": "Thank you for reaching out. We'll reply by email within 30 minutes.",
    "contact.send_another": "Send another message",

    // ── Blog ─────────────────────────────────────────────────
    "blog.title": "TIG Blog",
    "blog.subtitle": "Reviews, PC build guides, and the latest gaming tech news from the TIG TitanGirt team.",
    "blog.read": "Read",
    "blog.featured": "FEATURED",
    "blog.empty": "No posts found.",
    "blog.search": "Search posts...",

    // ── Build PC ─────────────────────────────────────────────
    "build.title": "PC Builder",
    "build.subtitle": "Pick your components, get automatic compatibility checks, and see real-time pricing.",
    "build.summary": "Build summary",
    "build.compat": "Compatibility check",
    "build.compat.ok": "All components are compatible!",
    "build.compat.hint": "Select components to check compatibility.",
    "build.add_cart": "Add to cart",
    "build.added": "Added!",
    "build.not_selected": "Not selected",
    "build.deselect": "✕ Remove",
    "build.total": "Total",

    // ── Warranty ─────────────────────────────────────────────
    "warranty.title": "Warranty Policy",
    "warranty.subtitle": "TIG TitanGirt is committed to transparent, fast, and dedicated warranty service.",

    // ── Common ───────────────────────────────────────────────
    "common.loading": "Loading...",
    "common.error": "Something went wrong. Please try again.",
    "common.save": "Save changes",
    "common.cancel": "Cancel",
    "common.close": "Close",
    "common.required": "Required",
  },
} as const;

export type TranslationKey = keyof typeof translations.vi;

// ─── Core helpers ─────────────────────────────────────────────

export function getT(lang: Lang) {
  return function t(key: TranslationKey, vars?: Record<string, string>): string {
    const dict = translations[lang] as Record<string, string>;
    let str = dict[key] ?? translations.vi[key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(`{${k}}`, v);
      }
    }
    return str;
  };
}

// ─── React hook ───────────────────────────────────────────────

// Stored in localStorage so it persists across pages without a provider
const STORAGE_KEY = "tig-lang";

export function getStoredLang(): Lang {
  if (typeof window === "undefined") return "vi";
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "vi" || stored === "en") return stored;
  // Auto-detect from browser
  const browser = navigator.language.slice(0, 2);
  return browser === "en" ? "en" : "vi";
}

export function setStoredLang(lang: Lang) {
  if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, lang);
}
