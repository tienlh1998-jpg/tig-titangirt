"use client";

import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/ui/PageTransition";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/data";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore();
  const total = totalPrice();
  const shipping = total > 10_000_000 ? 0 : 150_000;

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6 px-4 text-center">
          <ShoppingBag size={64} className="text-gray-600" />
          <h2 className="text-2xl font-bold text-white">Giỏ hàng trống</h2>
          <p className="text-gray-400">Hãy thêm sản phẩm vào giỏ hàng của bạn.</p>
          <Link
            href="/products"
            className="px-8 py-3 bg-neon-red text-white font-bold rounded-lg hover:bg-neon-red/80 transition-all"
          >
            Khám phá sản phẩm
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
          <div className="flex items-center justify-between mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white">
              Giỏ{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-neon-purple">
                Hàng
              </span>
            </h1>
            <button
              onClick={clearCart}
              className="text-sm text-gray-500 hover:text-neon-red transition-colors flex items-center gap-1"
            >
              <Trash2 size={14} /> Xóa tất cả
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-4 p-4 rounded-xl border border-white/10 bg-black/40"
                >
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-cover bg-center shrink-0"
                    style={{ backgroundImage: `url(${item.product.image})` }}
                    role="img"
                    aria-label={item.product.name}
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs text-gray-500 font-mono">{item.product.category}</span>
                    <h3 className="text-white font-medium truncate">{item.product.name}</h3>
                    <span className="text-sm font-bold" style={{ color: item.product.glow }}>
                      {formatPrice(item.product.price)}
                    </span>
                  </div>
                  <div className="flex flex-col items-end justify-between shrink-0">
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-gray-600 hover:text-neon-red transition-colors"
                      aria-label="Xóa sản phẩm"
                    >
                      <Trash2 size={16} />
                    </button>
                    <div className="flex items-center border border-white/20 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-3 py-2 text-white hover:bg-white/10 transition-colors"
                        aria-label="Giảm số lượng"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 py-2 text-white font-mono text-sm min-w-[2.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-3 py-2 text-white hover:bg-white/10 transition-colors"
                        aria-label="Tăng số lượng"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-xl border border-white/10 bg-black/50 p-6">
                <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-6">
                  Tóm tắt đơn hàng
                </h3>
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Tạm tính</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Phí vận chuyển</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="text-green-400">Miễn phí</span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-gray-600">
                      Mua thêm{" "}
                      <span className="text-neon-blue">{formatPrice(10_000_000 - total)}</span>{" "}
                      để được freeship.
                    </p>
                  )}
                </div>
                <div className="border-t border-white/10 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">Tổng cộng</span>
                    <span className="text-2xl font-bold text-neon-red">
                      {formatPrice(total + shipping)}
                    </span>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-neon-red hover:bg-neon-red/80 text-white font-bold rounded-lg transition-all"
                >
                  Tiến hành thanh toán <ArrowRight size={18} />
                </Link>
                <Link
                  href="/products"
                  className="flex items-center justify-center mt-3 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Tiếp tục mua sắm
                </Link>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
      <Footer />
    </main>
  );
}
