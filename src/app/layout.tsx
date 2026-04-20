import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";
import Analytics from "@/components/Analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TIG TitanGirt – PC Gaming Cao Cấp",
  description:
    "TIG TitanGirt – Chuyên cung cấp PC gaming cao cấp, linh kiện chính hãng và dịch vụ tư vấn build PC chuyên nghiệp tại Việt Nam.",
  keywords: ["PC gaming", "TIG TitanGirt", "build PC", "linh kiện máy tính", "PC cao cấp"],
  openGraph: {
    title: "TIG TitanGirt – PC Gaming Cao Cấp",
    description:
      "Chuyên cung cấp PC gaming cao cấp, linh kiện chính hãng và dịch vụ tư vấn build PC chuyên nghiệp tại Việt Nam.",
    url: "https://tigtitangirt.com",
    siteName: "TIG TitanGirt",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TIG TitanGirt – PC Gaming Cao Cấp",
    description:
      "Chuyên cung cấp PC gaming cao cấp, linh kiện chính hãng và dịch vụ tư vấn build PC chuyên nghiệp tại Việt Nam.",
  },
  metadataBase: new URL("https://tigtitangirt.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Analytics />
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
