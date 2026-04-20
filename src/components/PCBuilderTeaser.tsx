"use client";

import { motion } from "framer-motion";
import { Cpu, Server, HardDrive, ShieldCheck, Truck, Wrench } from "lucide-react";
import Link from "next/link";

export default function PCBuilderTeaser() {
  return (
    <section id="build-pc" className="py-24 relative overflow-hidden bg-[#020205] border-t border-white/5">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[500px] bg-neon-red/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold uppercase text-white mb-6 leading-tight">
              Xây Dựng Cấu Hình <br/>
              <span className="text-glow-red text-neon-red">PC Của Riêng Bạn</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Tùy biến cỗ máy của bạn với hàng ngàn linh kiện chính hãng. Trình giả lập 3D của chúng tôi giúp bạn hình dung chính xác hệ thống tương lai trước khi đặt hàng. Không còn lo lỗi tương thích.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                { icon: Cpu, text: "Tương thích thông minh 100%" },
                { icon: Server, text: "Cập nhật giá Real-time" },
                { icon: HardDrive, text: "Lưu & Chia sẻ cấu hình" }
              ].map((item, i) => (
                <li key={i} className="flex items-center text-gray-300">
                  <div className="w-8 h-8 rounded bg-neon-red/20 flex items-center justify-center mr-4 text-neon-red">
                    <item.icon size={16} />
                  </div>
                  {item.text}
                </li>
              ))}
            </ul>

            <Link href="/build-pc" className="inline-block bg-neon-red text-white px-8 py-4 font-bold uppercase tracking-wider rounded border border-neon-red hover:bg-transparent hover:text-neon-red transition-all duration-300 shadow-[0_0_20px_rgba(255,0,60,0.4)] hover:shadow-none">
              Bắt Đầu Build PC &rarr;
            </Link>
          </motion.div>

          {/* Abstract Interface Graphic - Right Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-xl border border-white/10 bg-black/50 backdrop-blur-sm p-6 overflow-hidden box-glow-red"
          >
            {/* Fake UI */}
            <div className="flex border-b border-white/10 pb-4 mb-6">
              <div className="text-white font-mono text-sm tracking-widest">TIG_BUILDER_OS // V1.4</div>
              <div className="ml-auto flex gap-2">
                <div className="w-3 h-3 rounded-full bg-neon-red" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
            </div>

            <div className="space-y-6">
              {[
                { label: "CPU", name: "Intel Core i9-14900K", price: "15.500.000đ" },
                { label: "GPU", name: "RTX 4090 Suprim X", price: "55.000.000đ" },
                { label: "RAM", name: "64GB DDR5 6000MHz", price: "8.200.000đ" }
              ].map((comp, i) => (
                <div key={i} className="group flex justify-between items-center p-4 rounded bg-white/5 border border-transparent hover:border-neon-red/50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded bg-black flex items-center justify-center">
                      <Cpu size={24} className="text-gray-500 group-hover:text-neon-red transition-colors" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-mono mb-1">{comp.label}</div>
                      <div className="text-white font-medium">{comp.name}</div>
                    </div>
                  </div>
                  <div className="text-neon-red font-mono">{comp.price}</div>
                </div>
              ))}
            </div>

            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#020205] to-transparent z-10" />
          </motion.div>
        </div>
      </div>

      {/* Why Choose Us features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 border-t border-white/10">
          {[
            { icon: ShieldCheck, title: "Bảo Hành 36 Tháng", desc: "Bảo hành tận nơi, lỗi 1 đổi 1 trong 30 ngày đầu tiên." },
            { icon: Truck, title: "Giao Hàng Miễn Phí", desc: "Freeship siêu tốc 2H toàn TP.HCM, an toàn tuyệt đối." },
            { icon: Wrench, title: "Lắp Ráp Chuyên Nghiệp", desc: "Đi dây giấu kín, test nhiệt 24h trước khi giao." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-6 text-neon-blue">
                <feature.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
