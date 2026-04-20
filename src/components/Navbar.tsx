"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart, User, LogOut, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useCartStore } from "@/lib/store";
import { useI18n } from "@/lib/useI18n";
import LangSwitcher from "@/components/ui/LangSwitcher";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();
  const totalItems = useCartStore((s) => s.totalItems());
  const userMenuRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  const NAV_LINKS = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.products"), href: "/products" },
    { label: t("nav.buildpc"), href: "/build-pc" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") { setIsOpen(false); setUserMenuOpen(false); }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className={`fixed w-full z-50 top-0 transition-all duration-300 border-b border-white/10 ${
        scrolled ? "bg-background/95 backdrop-blur-xl h-16" : "bg-background/80 backdrop-blur-md h-20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">

          {/* Logo */}
          <Link href="/" aria-label="TIG TitanGirt — Trang chủ" className="flex-shrink-0">
            <span className="text-2xl font-bold tracking-tighter text-glow-blue uppercase italic" aria-hidden="true">
              TIG Titan<span className="text-glow-red text-neon-red">Girt</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-baseline space-x-1" role="list">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="listitem"
                className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider transition-colors duration-200 hover:text-neon-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-2 text-gray-300">
            {/* Language switcher */}
            <LangSwitcher variant="pill" />

            {/* User dropdown */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                aria-label={session ? t("nav.profile") : t("nav.login")}
                className="flex items-center gap-1.5 hover:text-neon-blue transition-colors px-2 py-1 rounded-lg hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue"
              >
                <User size={18} aria-hidden="true" />
                {session?.user?.name && (
                  <span className="text-xs text-gray-400 max-w-[72px] truncate hidden lg:block">
                    {session.user.name.split(" ").pop()}
                  </span>
                )}
                <ChevronDown
                  size={12}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${userMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    role="menu"
                    aria-label="User menu"
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-12 w-52 bg-[#0a0a1a] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
                  >
                    {session ? (
                      <>
                        <div className="px-4 py-3 border-b border-white/10 bg-white/5">
                          <p className="text-white text-sm font-medium truncate">{session.user?.name}</p>
                          <p className="text-gray-500 text-xs truncate">{session.user?.email}</p>
                        </div>
                        <Link
                          href="/profile"
                          role="menuitem"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors focus-visible:outline-none focus-visible:bg-white/5"
                        >
                          <User size={14} aria-hidden="true" /> {t("nav.profile")}
                        </Link>
                        <button
                          role="menuitem"
                          onClick={() => { setUserMenuOpen(false); signOut({ callbackUrl: "/" }); }}
                          className="w-full flex items-center gap-2 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-neon-red transition-colors border-t border-white/10 focus-visible:outline-none focus-visible:bg-white/5"
                        >
                          <LogOut size={14} aria-hidden="true" /> {t("nav.logout")}
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          href="/login"
                          role="menuitem"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors focus-visible:outline-none focus-visible:bg-white/5"
                        >
                          {t("nav.login")}
                        </Link>
                        <Link
                          href="/login"
                          role="menuitem"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-3 text-sm text-neon-blue hover:bg-neon-blue/10 transition-colors border-t border-white/10 font-medium focus-visible:outline-none focus-visible:bg-neon-blue/10"
                        >
                          {t("nav.register")}
                        </Link>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart */}
            <Link
              href="/cart"
              aria-label={t("nav.cart.items", { n: String(totalItems) })}
              className="relative p-2 rounded-lg hover:bg-white/5 hover:text-neon-red transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue"
            >
              <ShoppingCart size={18} aria-hidden="true" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 bg-neon-red text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center"
                  >
                    {totalItems > 9 ? "9+" : totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="flex md:hidden items-center gap-1">
            <Link
              href="/cart"
              aria-label={t("nav.cart.items", { n: String(totalItems) })}
              className="relative p-2 text-gray-300 hover:text-neon-red transition-colors"
            >
              <ShoppingCart size={20} aria-hidden="true" />
              {totalItems > 0 && (
                <span aria-hidden="true" className="absolute -top-1 -right-1 bg-neon-red text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? t("nav.close_menu") : t("nav.open_menu")}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue"
            >
              {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#07071a] border-b border-white/10 overflow-hidden"
          >
            <nav className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 text-sm font-medium uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue"
                >
                  {item.label}
                </Link>
              ))}

              <div className="border-t border-white/10 pt-3 mt-3 flex gap-3 items-center">
                <Link
                  href={session ? "/profile" : "/login"}
                  onClick={() => setIsOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/20 text-gray-300 hover:text-white hover:border-white/40 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue"
                >
                  <User size={16} aria-hidden="true" />
                  {session ? t("nav.profile") : t("nav.login")}
                </Link>
                {session && (
                  <button
                    onClick={() => { setIsOpen(false); signOut({ callbackUrl: "/" }); }}
                    aria-label={t("nav.logout")}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-gray-400 hover:text-neon-red hover:border-neon-red text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-red"
                  >
                    <LogOut size={16} aria-hidden="true" />
                  </button>
                )}
                <LangSwitcher variant="pill" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
