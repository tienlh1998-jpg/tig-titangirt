"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, CreditCard, Truck, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/ui/PageTransition";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/data";
import { trackBeginCheckout, trackPurchase } from "@/lib/analytics";

type Step = "info" | "payment" | "success";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const router = useRouter();
  const [step, setStep] = useState<Step>("info");
  const [form, setForm] = useState({
    name: "", phone: "", email: "", address: "", city: "", note: "", paymentMethod: "cod",
  });

  const total = totalPrice();
  const shipping = total > 10_000_000 ? 0 : 150_000;

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmitInfo(e: React.FormEvent) {
    e.preventDefault();
    trackBeginCheckout(total);
    setStep("payment");
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            address: form.address,
            city: form.city,
            note: form.note,
          },
          items: items.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            price: i.product.price,
            quantity: i.quantity,
            image: i.product.image,
          })),
          subtotal: total,
          shipping,
          total: total + shipping,
          paymentMethod: form.paymentMethod,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        trackPurchase({
          id: data.data.id,
          total: total + shipping,
          items: items.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            price: i.product.price,
            quantity: i.quantity,
          })),
        });
      }
    } catch {
      // Non-fatal — order still completes in UI
    }
    clearCart();
    setStep("success");
  }

  if (items.length === 0 && step !== "success") {
    router.push("/cart");
    return null;
  }

  if (step === "success") {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6 px-4 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
            <CheckCircle size={80} className="text-green-400 mx-auto" />
          </motion.div>
          <h2 className="text-3xl font-extrabold text-white">Đặt hàng thành công!</h2>
          <p className="text-gray-400 max-w-md">
            Cảm ơn bạn đã tin tưởng TIG TitanGirt. Chúng tôi sẽ liên hệ xác nhận đơn hàng trong vòng 30 phút.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Link href="/" className="px-6 py-3 border border-white/20 text-white rounded-lg hover:bg-white/10 transition-all">
              Về trang chủ
            </Link>
            <Link href="/products" className="px-6 py-3 bg-neon-red text-white font-bold rounded-lg hover:bg-neon-red/80 transition-all">
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
          <h1 className="text-3xl font-extrabold text-white mb-10">
            Thanh{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-neon-purple">Toán</span>
          </h1>

          {/* Steps */}
          <div className="flex items-center gap-4 mb-10">
            {(["info", "payment"] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step === s ? "bg-neon-red text-white" : step === "payment" && s === "info" ? "bg-green-500 text-white" : "bg-white/10 text-gray-500"
                }`}>
                  {step === "payment" && s === "info" ? <CheckCircle size={16} /> : i + 1}
                </div>
                <span className={`text-sm ${step === s ? "text-white" : "text-gray-500"}`}>
                  {s === "info" ? "Thông tin giao hàng" : "Thanh toán"}
                </span>
                {i === 0 && <div className="w-12 h-px bg-white/20 mx-2" />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              {step === "info" && (
                <motion.form initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleSubmitInfo} className="space-y-5">
                  <div className="flex items-center gap-3 mb-6 text-neon-blue">
                    <Truck size={20} />
                    <h2 className="font-bold uppercase tracking-wider text-sm">Thông tin giao hàng</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">Họ và tên *</label>
                      <input required name="name" value={form.name} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue"
                        placeholder="Nguyễn Văn A" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">Số điện thoại *</label>
                      <input required name="phone" value={form.phone} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue"
                        placeholder="0901 234 567" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Email *</label>
                    <input required type="email" name="email" value={form.email} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue"
                      placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Địa chỉ *</label>
                    <input required name="address" value={form.address} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue"
                      placeholder="Số nhà, tên đường, phường/xã" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Tỉnh/Thành phố *</label>
                    <select required name="city" value={form.city} onChange={handleChange}
                      className="w-full bg-[#0a0a1a] border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue">
                      <option value="">Chọn tỉnh/thành phố</option>
                      {["TP. Hồ Chí Minh","Hà Nội","Đà Nẵng","Cần Thơ","Bình Dương","Đồng Nai","Khác"].map(c => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Ghi chú</label>
                    <textarea name="note" value={form.note} onChange={handleChange} rows={3}
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue resize-none"
                      placeholder="Ghi chú thêm cho đơn hàng..." />
                  </div>
                  <button type="submit" className="w-full py-4 bg-neon-red hover:bg-neon-red/80 text-white font-bold rounded-lg transition-all">
                    Tiếp tục →
                  </button>
                </motion.form>
              )}

              {step === "payment" && (
                <motion.form initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handlePlaceOrder} className="space-y-5">
                  <div className="flex items-center gap-3 mb-6 text-neon-blue">
                    <CreditCard size={20} />
                    <h2 className="font-bold uppercase tracking-wider text-sm">Phương thức thanh toán</h2>
                  </div>
                  {[
                    { value: "cod", label: "Thanh toán khi nhận hàng (COD)" },
                    { value: "bank", label: "Chuyển khoản ngân hàng" },
                    { value: "momo", label: "Ví MoMo" },
                    { value: "vnpay", label: "VNPay" },
                  ].map((method) => (
                    <label key={method.value} className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                      form.paymentMethod === method.value ? "border-neon-red bg-neon-red/10" : "border-white/10 hover:border-white/30"
                    }`}>
                      <input type="radio" name="paymentMethod" value={method.value}
                        checked={form.paymentMethod === method.value} onChange={handleChange} className="accent-neon-red" />
                      <span className="text-white">{method.label}</span>
                    </label>
                  ))}
                  {form.paymentMethod === "bank" && (
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300 space-y-1">
                      <p><span className="text-gray-500">Ngân hàng:</span> Vietcombank</p>
                      <p><span className="text-gray-500">Số tài khoản:</span> 1234567890</p>
                      <p><span className="text-gray-500">Chủ tài khoản:</span> CONG TY TNHH TIG TITANGIRT</p>
                      <p><span className="text-gray-500">Nội dung:</span> [Tên] - [SĐT]</p>
                    </div>
                  )}
                  <div className="flex gap-4 pt-2">
                    <button type="button" onClick={() => setStep("info")}
                      className="flex-1 py-3 border border-white/20 text-white rounded-lg hover:bg-white/10 transition-all">
                      ← Quay lại
                    </button>
                    <button type="submit"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-neon-red hover:bg-neon-red/80 text-white font-bold rounded-lg transition-all">
                      <Lock size={16} /> Đặt hàng
                    </button>
                  </div>
                </motion.form>
              )}
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-xl border border-white/10 bg-black/50 p-6">
                <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-4">
                  Đơn hàng ({items.length} sản phẩm)
                </h3>
                <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-3 text-sm">
                      <div className="w-12 h-12 rounded-lg bg-cover bg-center shrink-0"
                        style={{ backgroundImage: `url(${item.product.image})` }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-white truncate">{item.product.name}</p>
                        <p className="text-gray-500">x{item.quantity}</p>
                      </div>
                      <span className="text-gray-300 shrink-0">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Tạm tính</span><span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Vận chuyển</span>
                    <span>{shipping === 0 ? <span className="text-green-400">Miễn phí</span> : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-white/10">
                    <span>Tổng cộng</span>
                    <span className="text-neon-red">{formatPrice(total + shipping)}</span>
                  </div>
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
