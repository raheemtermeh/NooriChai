"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { IconCart, IconClose, IconMenu } from "@/components/Icons";
import { useCart } from "@/components/CartProvider";

const links = [
  { href: "/", label: "خانه" },
  { href: "/product", label: "محصول" },
  { href: "/ingredients", label: "مواد اولیه" },
  { href: "/brewing", label: "هنر دم‌آوری" },
  { href: "/heritage", label: "میراث پارسی" },
  { href: "/contact", label: "تماس" },
];

export function Header() {
  const pathname = usePathname();
  const { quantity } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-tea-gold/25 bg-tea-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Logo size="md" />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="منوی اصلی">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-sm px-3 py-2 text-sm transition-colors ${
                  active
                    ? "text-tea-red"
                    : "text-tea-muted hover:text-tea-red"
                }`}
              >
                {link.label}
                {active ? (
                  <span className="mt-1 block h-px w-full bg-tea-gold" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-tea-gold/40 text-tea-red transition hover:bg-tea-cream-dark/60"
            aria-label="سبد خرید"
          >
            <IconCart />
            {quantity > 0 ? (
              <span className="absolute -top-1 -left-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-tea-red px-1 text-[11px] text-tea-cream">
                {quantity}
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-tea-gold/40 text-tea-red lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            aria-expanded={open}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="border-t border-tea-gold/20 bg-tea-cream px-4 py-4 lg:hidden"
          aria-label="منوی موبایل"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-3 text-base ${
                    pathname === link.href
                      ? "bg-tea-red text-tea-cream"
                      : "text-tea-ink hover:bg-tea-cream-dark/70"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
