"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu, Server, HardDrive, Zap, Box, Wind, Monitor, MemoryStick,
  ShoppingCart, AlertTriangle, CheckCircle, XCircle, ChevronDown, ChevronUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/ui/PageTransition";
import {
  PC_COMPONENTS, COMPONENT_CATEGORIES, checkCompatibility, formatPrice,
  type ComponentCategory, type PCComponent,
} from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/data";

const CATEGORY_ICONS: Record<ComponentCategory, React.ComponentType<{ size?: number }>> = {
  CPU: Cpu, Mainboard: Server, GPU: Monitor, RAM: MemoryStick,
  Storage: HardDrive, PSU: Zap, Case: Box, Cooling: Wind,
};

const CATEGORY_LABELS: Record<ComponentCategory, string> = {
  CPU: "Bộ xử lý (CPU)", Mainboard: "Bo mạch chủ", GPU: "Card đồ họa (GPU)",
  RAM: "Bộ nhớ RAM", Storage: "Ổ cứng", PSU: "Nguồn điện (PSU)",
  Case: "Vỏ case", Cooling: "Tản nhiệt",
};

function ComponentSelector({
  category, selected, onSelect,
}: {
  category: ComponentCategory;
  selected: PCComponent | undefined;
  onSelect: (c: PCComponent | undefined) => void;
}) {
  const [open, setOpen] = useState(false);
  const options = PC_COMPONENTS.filter((c) => c.category === category);
  const Icon = CATEGORY_ICONS[category];

  return (
    <div className="border border-white/10 rounded-xl overflow-hidden bg-black/30">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-colors"
      >
        <div className="w-10 h-10 rounded-lg bg-neon-red/10 flex items-center justify-center text-neon-red shrink-0">
          <Icon size={20} />
        </div>
        <div className="flex-1 text-left min-w-0">
          <div className="text-xs text-gray-500 font-mono uppercase tracking-wider">
            {CATEGORY_LABELS[category]}
          </div>
          {selected ? (
            <div className="text-white font-medium truncate">{selected.name}</div>
          ) : (
            <div className="text-gray-500 italic text-sm">Chưa chọn</div>
          )}
        </div>
        {selected && (
          <span className="text-neon-red font-mono text-sm mr-2 shrink-0">
            {formatPrice(selected.price)}
          </span>
        )}
        {open ? (
          <ChevronUp size={16} className="text-gray-400 shrink-0" />
        ) : (
          <ChevronDown size={16} className="text-gray-400 shrink-0" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10"
          >
            <div className="p-2 space-y-1 max-h-64 overflow-y-auto">
              {selected && (
                <button
                  onClick={() => { onSelect(undefined); setOpen(false); }}
                  className="w-full text-left px-4 py-2 rounded-lg text-sm text-gray-500 hover:bg-white/5 hover:text-white transition-colors"
                >
                  ✕ Bỏ chọn
                </button>
              )}
              {options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => { onSelect(opt); setOpen(false); }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-colors ${
                    selected?.id === opt.id
                      ? "bg-neon-red/20 border border-neon-red/50 text-white"
                      : "hover:bg-white/5 text-gray-300"
                  }`}
                >
                  <span className="text-left">{opt.name}</span>
                  <span className="text-neon-red font-mono ml-4 shrink-0">
                    {formatPrice(opt.price)}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BuildPCPage() {
  const [selected, setSelected] = useState<Partial<Record<ComponentCategory, PCComponent>>>({});
  const addItem = useCartStore((s) => s.addItem);
  const [saved, setSaved] = useState(false);

  const issues = useMemo(() => checkCompatibility(selected), [selected]);
  const hasErrors = issues.some((i) => i.severity === "error");
  const totalPrice = useMemo(
    () => Object.values(selected).reduce((sum, c) => sum + (c?.price ?? 0), 0),
    [selected]
  );
  const selectedCount = Object.values(selected).filter(Boolean).length;

  function handleSelect(cat: ComponentCategory, comp: PCComponent | undefined) {
    setSelected((prev) => {
      const next = { ...prev };
      if (comp) next[cat] = comp;
      else delete next[cat];
      return next;
    });
  }

  function handleAddToCart() {
    const customProduct = {
      ...PRODUCTS[0],
      id: Date.now(),
      name: "Custom PC Build",
      price: totalPrice,
      category: "Custom PC",
      description: Object.values(selected).map((c) => c?.name).filter(Boolean).join(", "),
    };
    addItem(customProduct);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold uppercase text-white mb-4">
              PC{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-neon-purple">
                Builder
              </span>
            </h1>
            <p className="text-gray-400 max-w-xl">
              Tùy chọn từng linh kiện, kiểm tra tương thích tự động và tính tổng giá real-time.
            </p>
          </motion.div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Selectors */}
            <div className="lg:col-span-2 space-y-3">
              {COMPONENT_CATEGORIES.map((cat) => (
                <ComponentSelector
                  key={cat}
                  category={cat}
                  selected={selected[cat]}
                  onSelect={(c) => handleSelect(cat, c)}
                />
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <div className="rounded-xl border border-white/10 bg-black/50 p-6">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-white font-bold uppercase tracking-wider text-sm">
                      Tổng cấu hình
                    </h3>
                    <span className="text-xs text-gray-500 font-mono">
                      {selectedCount}/{COMPONENT_CATEGORIES.length}
                    </span>
                  </div>

                  <div className="w-full h-1 bg-white/10 rounded-full mb-6 mt-3">
                    <div
                      className="h-1 bg-neon-red rounded-full transition-all duration-300"
                      style={{ width: `${(selectedCount / COMPONENT_CATEGORIES.length) * 100}%` }}
                    />
                  </div>

                  <div className="space-y-2 mb-6">
                    {COMPONENT_CATEGORIES.map((cat) => {
                      const comp = selected[cat];
                      const Icon = CATEGORY_ICONS[cat];
                      return (
                        <div key={cat} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2 text-gray-500">
                            <Icon size={12} />
                            <span className="font-mono text-xs">{cat}</span>
                          </div>
                          {comp ? (
                            <span className="text-gray-300 text-xs truncate max-w-[140px]">
                              {comp.name.split(" ").slice(0, 3).join(" ")}
                            </span>
                          ) : (
                            <span className="text-gray-600 text-xs italic">Chưa chọn</span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-400">Tổng tiền</span>
                      <span className="text-2xl font-bold text-neon-red">
                        {formatPrice(totalPrice)}
                      </span>
                    </div>
                    <button
                      onClick={handleAddToCart}
                      disabled={selectedCount === 0 || hasErrors}
                      className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${
                        saved
                          ? "bg-green-500 text-white"
                          : selectedCount === 0 || hasErrors
                          ? "bg-white/10 text-gray-500 cursor-not-allowed"
                          : "bg-neon-red hover:bg-neon-red/80 text-white"
                      }`}
                    >
                      <ShoppingCart size={18} />
                      {saved ? "Đã thêm!" : "Thêm vào giỏ hàng"}
                    </button>
                  </div>
                </div>

                {/* Compatibility */}
                <div className="rounded-xl border border-white/10 bg-black/50 p-6">
                  <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-4">
                    Kiểm tra tương thích
                  </h3>
                  {issues.length === 0 ? (
                    <div className="flex items-center gap-2 text-green-400 text-sm">
                      <CheckCircle size={16} />
                      {selectedCount > 0 ? "Tất cả linh kiện tương thích!" : "Hãy chọn linh kiện để kiểm tra."}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {issues.map((issue, i) => (
                        <div
                          key={i}
                          className={`flex items-start gap-2 text-sm p-3 rounded-lg ${
                            issue.severity === "error"
                              ? "bg-red-500/10 text-red-400 border border-red-500/20"
                              : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                          }`}
                        >
                          {issue.severity === "error" ? (
                            <XCircle size={16} className="shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                          )}
                          {issue.message}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
      <Footer />
    </main>
  );
}
