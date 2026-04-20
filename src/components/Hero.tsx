"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ChevronDown, Zap, Monitor } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/useI18n";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-background" aria-hidden="true">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px]" />
    </div>
  ),
});

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

export default function Hero() {
  const isMobile = useIsMobile();
  const { t } = useI18n();

  return (
    <section
      id="trang-chủ"
      aria-label="Hero — TIG TitanGirt"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Decorative background glows — hidden from AT */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[100px]" />
      </div>

      {/* 3D Canvas — decorative, hidden from screen readers */}
      <div className="absolute inset-0 z-10" aria-hidden="true">
        <HeroCanvas isMobile={isMobile} />
      </div>

      {/* Main content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="md:w-1/2 mt-20 md:mt-0"
          >
            <p className="text-neon-blue font-mono tracking-widest uppercase mb-4 text-sm md:text-base border border-neon-blue/30 inline-block px-3 py-1 rounded bg-neon-blue/10">
              {t("hero.tagline")}
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple leading-tight mb-4 drop-shadow-lg">
              TIG TITAN
              <br />
              <span className="text-neon-red text-glow-red">GIRT</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light mb-8 max-w-lg">
              {t("hero.subtitle")}
            </p>

            <div className="flex flex-wrap gap-4 pointer-events-auto">
              <Link
                href="/products"
                className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-md border border-neon-red border-glow-red transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,0,60,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-red"
              >
                <div className="absolute inset-0 w-0 bg-neon-red transition-all duration-[250ms] ease-out group-hover:w-full" aria-hidden="true" />
                <span className="relative z-10 flex items-center font-bold text-white group-hover:text-black">
                  <Zap className="mr-2" size={20} aria-hidden="true" /> {t("hero.cta.buy")}
                </span>
              </Link>

              <Link
                href="/build-pc"
                className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-md border border-neon-blue border-glow-blue transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,243,255,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue"
              >
                <div className="absolute inset-0 w-0 bg-neon-blue transition-all duration-[250ms] ease-out group-hover:w-full" aria-hidden="true" />
                <span className="relative z-10 flex items-center font-bold text-white group-hover:text-black">
                  <Monitor className="mr-2" size={20} aria-hidden="true" /> {t("hero.cta.build")}
                </span>
              </Link>
            </div>

            {isMobile && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                aria-hidden="true"
                className="mt-6 text-xs text-gray-600 font-mono pointer-events-none"
              >
                {t("hero.rotate_hint")}
              </motion.p>
            )}
          </motion.div>

          <div className="md:w-1/2 h-[50vh] md:h-[80vh] w-full" aria-hidden="true" />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-neon-blue pointer-events-auto cursor-pointer"
      >
        <a
          href="#sản-phẩm"
          aria-label="Cuộn xuống xem sản phẩm"
          className="flex flex-col items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue rounded"
        >
          <span className="uppercase text-xs tracking-widest mb-2 font-mono" aria-hidden="true">
            {t("hero.scroll")}
          </span>
          <ChevronDown size={30} aria-hidden="true" className="drop-shadow-[0_0_8px_rgba(0,243,255,0.8)]" />
        </a>
      </motion.div>
    </section>
  );
}
