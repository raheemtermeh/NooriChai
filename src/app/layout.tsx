import localFont from "next/font/local";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";
import type { Metadata } from "next";
import { CartProvider } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { brand } from "@/lib/product";
import "./globals.css";
import "./local-fonts.css";

const iranSans = localFont({
  src: [
    {
      path: "../../public/fonts/AIranianSans.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/AIranianSans.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/AIranianSans.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-iran-sans",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${brand.nameFa} | ${brand.taglineFa}`,
    template: `%s | ${brand.nameFa}`,
  },
  description:
    "چای نور؛ چای سیاه ممتاز با زعفران، گل گاوزبان و طعم اصیل ایرانی. قوطی ۴۵۰ گرمی برای لحظه‌های خاص.",
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  openGraph: {
    title: `${brand.nameFa} | ${brand.taglineFa}`,
    description: "Premium Black Tea — Taste of Persia",
    locale: "fa_IR",
    type: "website",
    images: [{ url: "/images/logo.jpg", alt: "لوگوی چای نور" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${iranSans.variable} ${cormorant.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="cream-texture flex min-h-full flex-col font-sans text-tea-ink">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
