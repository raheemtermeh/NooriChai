import Link from "next/link";
import { Logo } from "@/components/Logo";
import { brand } from "@/lib/product";

const footerLinks = [
  { href: "/product", label: "خرید چای نور" },
  { href: "/ingredients", label: "مواد اولیه" },
  { href: "/brewing", label: "راهنمای دم‌آوری" },
  { href: "/heritage", label: "داستان برند" },
  { href: "/contact", label: "تماس با ما" },
];

export function Footer() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@chainoor.ir";
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "۰۲۱-۹۱۰۰۰۰۰۰";

  return (
    <footer className="mt-auto bg-tea-red text-tea-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-6">
        <div>
          <Logo variant="light" size="lg" showText />
          <p className="mt-4 max-w-sm text-sm leading-7 text-tea-cream/85">
            {brand.taglineFa} — چای سیاه ممتاز با عطر زعفران و گل گاوزبان؛ برای
            لحظه‌هایی که طعم باید خاطره‌ساز باشد.
          </p>
          <p className="mt-4 font-display text-xs tracking-[0.25em] text-tea-gold">
            {brand.taglineEn.toUpperCase()}
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-medium text-tea-gold">دسترسی سریع</h2>
          <ul className="space-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-tea-cream/85 transition hover:text-tea-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-medium text-tea-gold">ارتباط</h2>
          <ul className="space-y-2 text-sm text-tea-cream/85">
            <li>
              <a href={`mailto:${email}`} className="hover:text-tea-gold">
                {email}
              </a>
            </li>
            <li>
              <a href={`tel:${phone.replace(/\D/g, "")}`} className="hover:text-tea-gold">
                {phone}
              </a>
            </li>
            <li>تهران · ارسال به سراسر ایران</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-tea-cream/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-tea-cream/65 md:flex-row md:items-center md:justify-between md:px-6">
          <span>© {new Date().getFullYear()} {brand.nameFa}. همه حقوق محفوظ است.</span>
          <span className="font-display tracking-widest">PREMIUM BLACK TEA</span>
        </div>
      </div>
    </footer>
  );
}
