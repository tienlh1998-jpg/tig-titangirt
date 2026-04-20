"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent, useState } from "react";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS, formatPrice, type Product } from "@/lib/data";
import { useCartStore } from "@/lib/store";

const FEATURED = PRODUCTS.slice(0, 3);

function InteractiveCard({ product }: { product: Product }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <Link href={`/products/${product.id}`}>
      <motion.div
        className="group relative flex flex-col items-start justify-end overflow-hidden rounded-2xl bg-black border border-white/10 hover:border-white/30 transition-all cursor-pointer h-96 w-full"
        onMouseMove={handleMouseMove}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -5 }}
      >
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(600px circle at ${mouseX}px ${mouseY}px, ${product.glow}20, transparent 40%)
            `,
          }}
        />

        {/* next/image with fill — replaces background-image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover opacity-40 group-hover:opacity-60 mix-blend-luminosity transition-all duration-700 group-hover:scale-110"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />

        {product.badge && (
          <span className="absolute top-4 left-4 z-20 text-xs font-bold px-2 py-1 rounded bg-neon-red text-white">
            {product.badge}
          </span>
        )}

        <div className="relative z-20 w-full mt-auto p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <span className="text-xs uppercase tracking-widest text-gray-400 font-mono mb-2 block">
            {product.category}
          </span>
          <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
          <div className="flex items-center justify-between mt-4">
            <p className="text-xl font-bold" style={{ color: product.glow }}>
              {formatPrice(product.price)}
            </p>
            <button
              onClick={handleAdd}
              className={`h-10 w-10 flex items-center justify-center rounded-full transition-colors backdrop-blur-md ${
                added ? "bg-green-500 text-white" : "bg-white/10 hover:bg-white text-white hover:text-black"
              }`}
              aria-label={`Thêm ${product.name} vào giỏ hàng`}
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function FeaturedProducts() {
  return (
    <section id="sản-phẩm" className="py-24 relative bg-[#050510] z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold uppercase text-white tracking-tight mb-4"
          >
            Vũ Khí{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-blue">
              Hạng Nặng
            </span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Trang bị ngay những cỗ máy chiến đấu mạnh mẽ nhất. Được thiết kế dành riêng cho những game thủ không chấp nhận sự thỏa hiệp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED.map((product) => (
            <InteractiveCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/products"
            className="px-8 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white hover:text-black transition-all"
          >
            Xem Tất Cả Sản Phẩm
          </Link>
        </div>
      </div>
    </section>
  );
}
