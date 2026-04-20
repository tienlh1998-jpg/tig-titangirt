"use client";

import { use, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, ArrowLeft, CheckCircle, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PRODUCTS, formatPrice } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import PageTransition from "@/components/ui/PageTransition";
import { trackAddToCart, trackViewItem } from "@/lib/analytics";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const found = PRODUCTS.find((p) => p.id === Number(id));
  if (!found) notFound();
  const product = found!;

  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  // Fire view_item analytics on mount
  useEffect(() => {
    trackViewItem(product);
  }, [product]);

  function handleAdd() {
    for (let i = 0; i < qty; i++) addItem(product);
    trackAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-neon-blue transition-colors mb-8 text-sm"
          >
            <ArrowLeft size={16} /> Quay lại danh sách
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image — next/image with fill */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative rounded-2xl overflow-hidden border border-white/10 h-[320px] sm:h-[420px] lg:h-[520px]"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              {product.badge && (
                <span className="absolute top-6 left-6 text-sm font-bold px-3 py-1 rounded bg-neon-red text-white z-10">
                  {product.badge}
                </span>
              )}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col justify-center"
            >
              <span className="text-xs uppercase tracking-widest text-gray-500 font-mono mb-2">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                {product.name}
              </h1>
              <p className="text-gray-400 mb-6 leading-relaxed">{product.description}</p>

              {/* Specs */}
              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-widest text-gray-500 font-mono mb-3">
                  Thông số kỹ thuật
                </h3>
                <ul className="space-y-2">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                      <CheckCircle size={14} className="text-neon-blue shrink-0" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price + Actions */}
              <div className="border-t border-white/10 pt-6">
                <div className="text-3xl font-bold mb-6" style={{ color: product.glow }}>
                  {formatPrice(product.price)}
                </div>

                <div className="flex items-center gap-4 mb-4">
                  {/* Quantity */}
                  <div className="flex items-center border border-white/20 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="px-4 py-3 text-white hover:bg-white/10 transition-colors"
                      aria-label="Giảm số lượng"
                    >
                      −
                    </button>
                    <span className="px-4 py-3 text-white font-mono min-w-[3rem] text-center">
                      {qty}
                    </span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      className="px-4 py-3 text-white hover:bg-white/10 transition-colors"
                      aria-label="Tăng số lượng"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAdd}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${
                      added
                        ? "bg-green-500 text-white"
                        : "bg-neon-red hover:bg-neon-red/80 text-white"
                    }`}
                  >
                    <ShoppingCart size={18} />
                    {added ? "Đã thêm vào giỏ!" : "Thêm vào giỏ hàng"}
                  </button>
                </div>

                <Link
                  href="/cart"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black font-bold transition-all"
                >
                  <Zap size={18} /> Mua ngay
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <section className="mt-20">
              <h2 className="text-2xl font-bold text-white mb-8">
                Sản phẩm <span className="text-neon-blue">liên quan</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    className="group flex gap-4 items-center p-4 rounded-xl border border-white/10 hover:border-white/30 transition-all bg-black"
                  >
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 font-mono">{p.category}</span>
                      <h4 className="text-white font-medium group-hover:text-neon-blue transition-colors">
                        {p.name}
                      </h4>
                      <span className="text-sm font-bold" style={{ color: p.glow }}>
                        {formatPrice(p.price)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </PageTransition>
      <Footer />
    </main>
  );
}
