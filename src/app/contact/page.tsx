"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/ui/PageTransition";

const CONTACT_INFO = [
  { icon: MapPin, label: "Địa chỉ", value: "123 Quang Trung, P.10, Q. Gò Vấp, TP.HCM", href: "https://maps.google.com" },
  { icon: Phone, label: "Hotline bán hàng", value: "1900 6969", href: "tel:19006969" },
  { icon: Mail, label: "Email hỗ trợ", value: "support@tigtitangirt.vn", href: "mailto:support@tigtitangirt.vn" },
  { icon: Clock, label: "Giờ làm việc", value: "8:00 – 21:00 (Thứ 2 – Chủ nhật)", href: null },
];

const TOPICS = [
  "Tư vấn mua hàng",
  "Hỗ trợ kỹ thuật",
  "Bảo hành / Sửa chữa",
  "Khiếu nại đơn hàng",
  "Hợp tác kinh doanh",
  "Khác",
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Gửi thất bại");
      }
      setSubmitted(true);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Có lỗi xảy ra. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        {/* Header */}
        <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Liên{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
                Hệ
              </span>
            </h1>
            <p className="text-gray-400 max-w-xl">
              Đội ngũ TIG TitanGirt luôn sẵn sàng hỗ trợ bạn. Hãy để lại tin nhắn — chúng tôi sẽ phản hồi trong vòng 30 phút.
            </p>
          </motion.div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              {CONTACT_INFO.map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-5 rounded-xl border border-white/10 bg-black/40"
                >
                  <div className="w-10 h-10 rounded-lg bg-neon-blue/10 flex items-center justify-center text-neon-blue shrink-0">
                    <info.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-1">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-white hover:text-neon-blue transition-colors font-medium">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-white font-medium">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Map embed placeholder */}
              <div className="rounded-xl overflow-hidden border border-white/10 h-48 bg-white/5 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin size={32} className="mx-auto mb-2" />
                  <p className="text-sm">123 Quang Trung, Gò Vấp</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-neon-blue hover:underline mt-1 block"
                  >
                    Xem trên Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full py-20 text-center"
                >
                  <CheckCircle size={64} className="text-green-400 mb-6" />
                  <h3 className="text-2xl font-bold text-white mb-3">Gửi thành công!</h3>
                  <p className="text-gray-400 max-w-sm">
                    Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi qua email trong vòng 30 phút.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", topic: "", message: "" }); }}
                    className="mt-8 px-6 py-3 border border-white/20 text-white rounded-lg hover:bg-white/10 transition-all"
                  >
                    Gửi tin nhắn khác
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 p-8 rounded-2xl border border-white/10 bg-black/40"
                >
                  <h2 className="text-xl font-bold text-white mb-6">Gửi tin nhắn</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">Họ và tên *</label>
                      <input required name="name" value={form.name} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue"
                        placeholder="Nguyễn Văn A" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">Số điện thoại</label>
                      <input name="phone" value={form.phone} onChange={handleChange}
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
                    <label className="block text-xs text-gray-400 mb-1">Chủ đề *</label>
                    <select required name="topic" value={form.topic} onChange={handleChange}
                      className="w-full bg-[#0a0a1a] border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue">
                      <option value="">Chọn chủ đề</option>
                      {TOPICS.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Nội dung *</label>
                    <textarea required name="message" value={form.message} onChange={handleChange} rows={5}
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue resize-none"
                      placeholder="Mô tả chi tiết vấn đề hoặc câu hỏi của bạn..." />
                  </div>

                  <button type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-neon-red hover:bg-neon-red/80 text-white font-bold rounded-lg transition-all disabled:opacity-60">
                    {loading ? (
                      <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                    ) : (
                      <><Send size={18} /> Gửi tin nhắn</>
                    )}
                  </button>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </PageTransition>
      <Footer />
    </main>
  );
}
