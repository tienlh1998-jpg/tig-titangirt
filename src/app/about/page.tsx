"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Users, Award, MapPin } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/ui/PageTransition";
import { useI18n } from "@/lib/useI18n";

const STATS = [
  { value: "2018", label: "Năm thành lập" },
  { value: "50.000+", label: "Khách hàng tin tưởng" },
  { value: "99.2%", label: "Tỷ lệ hài lòng" },
  { value: "36 tháng", label: "Bảo hành tối đa" },
];

const VALUES = [
  { icon: Shield, title: "Chính hãng 100%", desc: "Toàn bộ linh kiện và sản phẩm đều có nguồn gốc rõ ràng, tem chính hãng, hóa đơn VAT đầy đủ." },
  { icon: Zap, title: "Hiệu năng tối đa", desc: "Chúng tôi chỉ chọn những linh kiện tốt nhất, test kỹ lưỡng trước khi đến tay khách hàng." },
  { icon: Users, title: "Đội ngũ chuyên gia", desc: "Hơn 50 kỹ thuật viên được đào tạo bài bản, sẵn sàng tư vấn và hỗ trợ 24/7." },
  { icon: Award, title: "Giải thưởng uy tín", desc: "Top 3 nhà phân phối PC gaming uy tín nhất TP.HCM 2024 theo bình chọn của GamersVN." },
];

const TEAM = [
  { name: "Nguyễn Minh Khoa", role: "CEO & Founder", avatar: "NK" },
  { name: "Trần Thị Lan Anh", role: "Head of Sales", avatar: "LA" },
  { name: "Lê Văn Đức", role: "Lead Engineer", avatar: "LD" },
  { name: "Phạm Quốc Huy", role: "Customer Success", avatar: "QH" },
];

export default function AboutPage() {
  const { t } = useI18n();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        {/* Hero */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <span className="text-xs uppercase tracking-widest text-neon-blue font-mono border border-neon-blue/30 px-3 py-1 rounded bg-neon-blue/10 inline-block mb-6">
                {t("about.badge")}
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                {t("about.title").split("—")[0]}—{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-neon-purple">
                  {t("about.title").split("—")[1]?.trim()}
                </span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">{t("about.p1")}</p>
              <p className="text-gray-400 leading-relaxed">{t("about.p2")}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative h-80 lg:h-96 rounded-2xl overflow-hidden border border-white/10"
            >
              <Image
                src="https://images.unsplash.com/photo-1593640408182-31c228b2b7e8?auto=format&fit=crop&q=80&w=1200"
                alt="TIG TitanGirt showroom — 123 Quang Trung, Gò Vấp, TP.HCM"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" aria-hidden="true" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-bold text-xl">TIG TitanGirt HQ</p>
                <p className="text-gray-400 text-sm flex items-center gap-1 mt-1">
                  <MapPin size={14} aria-hidden="true" />
                  <span>123 Quang Trung, Gò Vấp, TP.HCM</span>
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 border-y border-white/10 bg-black/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Giá trị <span className="text-neon-blue">cốt lõi</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Những nguyên tắc định hướng mọi quyết định của chúng tôi.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-white/10 bg-black/40 hover:border-neon-blue/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center text-neon-blue mb-4">
                  <v.icon size={24} />
                </div>
                <h3 className="text-white font-bold mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Đội ngũ <span className="text-neon-red">TIG</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl border border-white/10 bg-black/40 hover:border-white/20 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neon-blue/30 to-neon-purple/30 border border-white/20 flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="text-white font-bold text-sm">{member.name}</h3>
                <p className="text-gray-500 text-xs mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </PageTransition>
      <Footer />
    </main>
  );
}
