"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PRODUCTS, CATEGORIES, formatPrice } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import PageTransition from "@/components/ui/PageTransition";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Tất Cả");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");
  const [search, setSearch] = useState("");
  const [loading] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (activeCategory !== "Tất Cả") list = list.filter((p) => p.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, sortBy, search]);

  function handleAdd(product: (typeof PRODUCTS)[0]) {
    addItem(product);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        {/* Header */}
        <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold uppercase text-white mb-4"
          >
            Tất Cả{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
              Sản Phẩm
            </span>
          </motion.h1>
          <p className="text-gray-400 max-w-xl">
            Khám phá toàn bộ dòng sản phẩm gaming cao cấp của TIG TitanGirt.
          </p>
        </section>

        {/* Sticky filters */}
        <section className="sticky top-16 md:top-20 z-30 bg-background/90 backdrop-blur-md border-b border-white/10 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-3 items-center justify-between">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                    activeCategory === cat
                      ? "bg-neon-blue text-black border-neon-blue"
                      : "border-white/20 text-gray-300 hover:border-neon-blue hover:text-neon-blue"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search + Sort */}
            <div className="flex gap-3 items-center">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-white/5 border border-white/20 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue w-40 sm:w-48"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <SlidersHorizontal size={14} />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-[#0a0a1a] border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-neon-blue"
                >
                  <option value="default">Mặc định</option>
                  <option value="price-asc">Giá tăng dần</option>
                  <option value="price-desc">Giá giảm dần</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Product grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24 text-gray-500">
              Không tìm thấy sản phẩm phù hợp.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative flex flex-col rounded-2xl bg-black border border-white/10 overflow-hidden hover:border-white/30 transition-all hover:-translate-y-1 duration-300"
                >
                  {product.badge && (
                    <span className="absolute top-4 left-4 z-10 text-xs font-bold px-2 py-1 rounded bg-neon-red text-white">
                      {product.badge}
                    </span>
                  )}

                  {/* next/image */}
                  <Link href={`/products/${product.id}`} className="block overflow-hidden h-56 relative">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-xs uppercase tracking-widest text-gray-500 font-mono mb-1">
                      {product.category}
                    </span>
                    <Link href={`/products/${product.id}`}>
                      <h3 className="text-lg font-bold text-white mb-2 hover:text-neon-blue transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-1">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xl font-bold" style={{ color: product.glow }}>
                        {formatPrice(product.price)}
                      </span>
                      <button
                        onClick={() => handleAdd(product)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          added === product.id
                            ? "bg-green-500 text-white"
                            : "bg-white/10 hover:bg-neon-red text-white"
                        }`}
                      >
                        <ShoppingCart size={16} />
                        <span className="hidden sm:inline">
                          {added === product.id ? "Đã thêm!" : "Thêm vào giỏ"}
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </PageTransition>
      <Footer />
    </main>
  );
}
