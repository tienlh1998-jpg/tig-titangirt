"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/lib/useI18n";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer
      id="liên-hệ"
      aria-label="Site footer"
      className="bg-[#010103] pt-20 pb-10 border-t border-white/10 text-gray-400"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" aria-label="TIG TitanGirt — Trang chủ">
              <h2 className="text-2xl font-bold tracking-tighter text-glow-blue uppercase italic mb-6">
                TIG Titan<span className="text-glow-red text-neon-red">Girt</span>
              </h2>
            </Link>
            <p className="text-sm mb-6 leading-relaxed">{t("footer.tagline")}</p>

            {/* Social links */}
            <div className="flex space-x-3" role="list" aria-label="Mạng xã hội">
              <a
                href="https://facebook.com/tigtitangirt"
                target="_blank"
                rel="noopener noreferrer"
                role="listitem"
                aria-label="TIG TitanGirt trên Facebook"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors font-bold text-sm"
              >
                f
              </a>
              <a
                href="https://instagram.com/tigtitangirt"
                target="_blank"
                rel="noopener noreferrer"
                role="listitem"
                aria-label="TIG TitanGirt trên Instagram"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#E1306C] hover:text-white transition-colors font-bold text-sm"
              >
                ig
              </a>
              <a
                href="https://youtube.com/@tigtitangirt"
                target="_blank"
                rel="noopener noreferrer"
                role="listitem"
                aria-label="TIG TitanGirt trên YouTube"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FF0000] hover:text-white transition-colors font-bold text-sm"
              >
                yt
              </a>
            </div>
          </div>

          {/* Products */}
          <nav aria-label="Danh mục sản phẩm">
            <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">
              {t("footer.products")}
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Laptop Gaming", href: "/products?category=Gaming+Laptop" },
                { label: "PC TIG Build Sẵn", href: "/products?category=Custom+PC" },
                { label: "Linh Kiện Khủng", href: "/build-pc" },
                { label: "Bàn Phím & Chuột", href: "/products?category=Accessories" },
                { label: "Màn Hình Gaming", href: "/products?category=Monitor" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-neon-blue transition-colors focus-visible:outline-none focus-visible:text-neon-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Hỗ trợ khách hàng">
            <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">
              {t("footer.support")}
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: t("footer.warranty"), href: "/warranty" },
                { label: t("footer.installment"), href: "/contact" },
                { label: t("footer.shipping"), href: "/contact" },
                { label: t("footer.guide"), href: "/blog" },
                { label: t("footer.tech"), href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-neon-purple transition-colors focus-visible:outline-none focus-visible:text-neon-purple"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <address aria-label="Thông tin liên hệ" className="not-italic">
            <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">
              {t("footer.contact")}
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-neon-red shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="https://maps.google.com/?q=123+Quang+Trung+Go+Vap+HCMC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  123 Quang Trung, Phường 10, Quận Gò Vấp, TP.HCM
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-neon-red shrink-0" aria-hidden="true" />
                <a href="tel:19006969" className="hover:text-white transition-colors">
                  1900 6969 <span className="text-gray-600">(Bán hàng)</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-neon-red shrink-0" aria-hidden="true" />
                <a
                  href="mailto:support@tigtitangirt.vn"
                  className="hover:text-white transition-colors"
                >
                  support@tigtitangirt.vn
                </a>
              </li>
            </ul>
          </address>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>{t("footer.copyright")}</p>

          {/* Payment logos — next/image */}
          <div className="flex items-center gap-4" aria-label="Phương thức thanh toán được chấp nhận">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
              alt="Visa"
              width={48}
              height={16}
              className="h-5 w-auto opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all"
            />
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
              alt="PayPal"
              width={64}
              height={16}
              className="h-5 w-auto opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
