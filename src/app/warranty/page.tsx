"use client";

import { motion } from "framer-motion";
import { Shield, CheckCircle, XCircle, Clock, Phone, AlertTriangle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/ui/PageTransition";

const WARRANTY_TIERS = [
  {
    category: "PC TIG Build Sẵn",
    duration: "36 tháng",
    color: "neon-blue",
    highlights: ["Bảo hành tại nhà trong 12 tháng đầu", "Lỗi 1 đổi 1 trong 30 ngày", "Hỗ trợ kỹ thuật 24/7"],
  },
  {
    category: "Laptop Gaming",
    duration: "24 tháng",
    color: "neon-purple",
    highlights: ["Bảo hành chính hãng theo hãng", "Hỗ trợ gửi bảo hành miễn phí", "Cho mượn máy trong thời gian sửa"],
  },
  {
    category: "Linh kiện rời",
    duration: "12–36 tháng",
    color: "neon-red",
    highlights: ["Theo chính sách từng hãng", "Đổi mới trong 7 ngày nếu lỗi kỹ thuật", "Kiểm tra miễn phí tại cửa hàng"],
  },
  {
    category: "Phụ kiện & Ngoại vi",
    duration: "12 tháng",
    color: "neon-blue",
    highlights: ["Bảo hành 1 đổi 1 trong 30 ngày", "Sửa chữa miễn phí trong thời hạn", "Hỗ trợ online qua Zalo/Facebook"],
  },
];

const COVERED = [
  "Lỗi phần cứng do nhà sản xuất",
  "Hỏng hóc trong điều kiện sử dụng bình thường",
  "Lỗi màn hình (dead pixel vượt ngưỡng cho phép)",
  "Lỗi pin (dung lượng giảm dưới 80% trong thời hạn)",
  "Lỗi kết nối, cổng giao tiếp",
];

const NOT_COVERED = [
  "Hư hỏng do va đập, rơi vỡ, ngập nước",
  "Tự ý tháo lắp, sửa chữa ngoài trung tâm",
  "Hư hỏng do điện áp bất thường, sét đánh",
  "Trầy xước bề mặt thông thường",
  "Hết hạn bảo hành",
];

const PROCESS = [
  { step: "01", title: "Liên hệ TIG", desc: "Gọi hotline 1900 6969 hoặc mang sản phẩm đến cửa hàng. Mô tả lỗi để được tư vấn nhanh nhất." },
  { step: "02", title: "Kiểm tra & xác nhận", desc: "Kỹ thuật viên kiểm tra, xác nhận lỗi và phạm vi bảo hành trong vòng 30 phút." },
  { step: "03", title: "Sửa chữa / Đổi mới", desc: "Tiến hành sửa chữa hoặc đổi mới theo chính sách. Thời gian xử lý 1–5 ngày làm việc." },
  { step: "04", title: "Bàn giao & kiểm tra", desc: "Bàn giao sản phẩm sau khi test kỹ lưỡng. Ký biên bản bàn giao đầy đủ." },
];

export default function WarrantyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        {/* Header */}
        <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="w-16 h-16 rounded-2xl bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center text-neon-blue mx-auto mb-6">
              <Shield size={32} />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Chính Sách{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
                Bảo Hành
              </span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              TIG TitanGirt cam kết bảo hành minh bạch, nhanh chóng và tận tâm. Mua hàng an tâm — chúng tôi lo phần còn lại.
            </p>
          </motion.div>
        </section>

        {/* Warranty tiers */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WARRANTY_TIERS.map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-white/10 bg-black/40 hover:border-white/20 transition-all"
              >
                <div className={`text-3xl font-extrabold mb-1 text-${tier.color}`}>
                  {tier.duration}
                </div>
                <h3 className="text-white font-bold mb-4 text-sm">{tier.category}</h3>
                <ul className="space-y-2">
                  {tier.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-gray-400 text-xs">
                      <CheckCircle size={12} className="text-green-400 shrink-0 mt-0.5" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Covered / Not covered */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl border border-green-500/20 bg-green-500/5">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <CheckCircle size={18} className="text-green-400" /> Được bảo hành
              </h3>
              <ul className="space-y-3">
                {COVERED.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                    <CheckCircle size={14} className="text-green-400 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <XCircle size={18} className="text-red-400" /> Không được bảo hành
              </h3>
              <ul className="space-y-3">
                {NOT_COVERED.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                    <XCircle size={14} className="text-red-400 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
          <h2 className="text-3xl font-extrabold text-white mb-12 text-center">
            Quy trình <span className="text-neon-blue">bảo hành</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="text-5xl font-extrabold text-white/5 mb-2">{p.step}</div>
                <h3 className="text-white font-bold mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center">
          <div className="p-8 rounded-2xl border border-neon-blue/20 bg-neon-blue/5">
            <AlertTriangle size={32} className="text-neon-blue mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">Cần hỗ trợ bảo hành?</h3>
            <p className="text-gray-400 mb-6">Liên hệ ngay để được xử lý nhanh nhất.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="tel:19006969" className="flex items-center gap-2 px-6 py-3 bg-neon-blue text-black font-bold rounded-lg hover:bg-neon-blue/80 transition-all">
                <Phone size={18} /> 1900 6969
              </a>
              <a href="mailto:warranty@tigtitangirt.vn" className="flex items-center gap-2 px-6 py-3 border border-white/20 text-white rounded-lg hover:bg-white/10 transition-all">
                <Clock size={18} /> Gửi yêu cầu online
              </a>
            </div>
          </div>
        </section>
      </PageTransition>
      <Footer />
    </main>
  );
}
