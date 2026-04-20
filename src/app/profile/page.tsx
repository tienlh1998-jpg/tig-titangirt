"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Package, LogOut, Settings, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/ui/PageTransition";
import { formatPrice } from "@/lib/data";

const MOCK_ORDERS = [
  { id: "TIG-2026-001", date: "12/04/2026", status: "Đã giao", statusColor: "text-green-400", total: 125_000_000, items: ["TIG-Xtreme RTX 4090"] },
  { id: "TIG-2026-002", date: "08/04/2026", status: "Đang giao", statusColor: "text-neon-blue", total: 3_490_000, items: ["TIG Titan Keyboard Pro"] },
];

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"orders" | "settings">("orders");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  if (status === "loading") {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-neon-blue border-t-transparent rounded-full" />
      </main>
    );
  }
  if (!session) return null;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-6 mb-10 p-6 rounded-2xl border border-white/10 bg-black/40">
            <div className="w-16 h-16 rounded-full bg-neon-blue/20 border border-neon-blue/50 flex items-center justify-center">
              <User size={32} className="text-neon-blue" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white">{session.user?.name ?? "Người dùng"}</h1>
              <p className="text-gray-400 text-sm">{session.user?.email}</p>
            </div>
            <button onClick={() => signOut({ callbackUrl: "/" })}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/20 text-gray-400 hover:text-neon-red hover:border-neon-red transition-all text-sm">
              <LogOut size={16} /> Đăng xuất
            </button>
          </motion.div>

          <div className="flex gap-2 mb-8 border-b border-white/10">
            {([
              { key: "orders", label: "Lịch sử đơn hàng", icon: Package },
              { key: "settings", label: "Cài đặt tài khoản", icon: Settings },
            ] as const).map(({ key, label, icon: Icon }) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all -mb-px ${
                  activeTab === key ? "border-neon-blue text-neon-blue" : "border-transparent text-gray-400 hover:text-white"
                }`}>
                <Icon size={16} />{label}
              </button>
            ))}
          </div>

          {activeTab === "orders" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {MOCK_ORDERS.length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
                  <p>Bạn chưa có đơn hàng nào.</p>
                  <Link href="/products" className="mt-4 inline-block text-neon-blue hover:underline">Mua sắm ngay</Link>
                </div>
              ) : MOCK_ORDERS.map((order) => (
                <div key={order.id} className="p-5 rounded-xl border border-white/10 bg-black/40 flex flex-wrap gap-4 items-center justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-white font-mono font-bold">#{order.id}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-white/5 ${order.statusColor}`}>{order.status}</span>
                    </div>
                    <p className="text-gray-500 text-sm">{order.date}</p>
                    <p className="text-gray-400 text-sm mt-1">{order.items.join(", ")}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-neon-red font-bold text-lg">{formatPrice(order.total)}</p>
                    <button className="text-xs text-gray-500 hover:text-neon-blue transition-colors mt-1">Xem chi tiết →</button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-lg space-y-5">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Họ và tên</label>
                <input defaultValue={session.user?.name ?? ""}
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Email</label>
                <input defaultValue={session.user?.email ?? ""} disabled
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Số điện thoại</label>
                <input placeholder="Chưa cập nhật"
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue" />
              </div>
              <button className="px-6 py-3 bg-neon-blue text-black font-bold rounded-lg hover:bg-neon-blue/80 transition-all">
                Lưu thay đổi
              </button>
            </motion.div>
          )}
        </div>
      </PageTransition>
      <Footer />
    </main>
  );
}
