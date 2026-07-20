import Image from "next/image";
import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { brand } from "@/lib/product";

export function HomeHero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="hero-mesh absolute inset-0" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="animate-hero-ken absolute inset-[-8%]">
          <Image
            src="/images/brand-banner.png"
            alt=""
            fill
            priority
            className="object-cover object-center opacity-30"
            sizes="100vw"
          />
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-l from-tea-red-deep/90 via-tea-red/55 to-tea-red/25" />
      <div className="hero-vignette absolute inset-0" />
      <div className="hero-arch absolute inset-0" />

      <div
        className="animate-hero-glow pointer-events-none absolute -top-24 left-1/2 h-72 w-[min(90vw,42rem)] -translate-x-1/2 rounded-full bg-tea-gold/20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-4 pb-24 pt-10 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:px-6 md:pb-20 md:pt-6">
        <div className="text-tea-cream">
          <div className="animate-fade-up mb-6 flex items-center gap-3">
            <span className="relative h-14 w-14 overflow-hidden rounded-full border border-tea-gold/50 bg-white shadow-[0_0_30px_-8px_rgba(197,160,89,0.7)] md:h-16 md:w-16">
              <Image
                src="/images/logo.jpg"
                alt="لوگوی چای نور"
                width={64}
                height={64}
                className="h-full w-full object-cover"
                priority
              />
            </span>
            <span className="ornament-line hidden w-24 sm:block" />
          </div>

          <p className="animate-fade-up font-display text-[0.7rem] tracking-[0.42em] text-tea-gold md:text-xs">
            {brand.categoryEn.toUpperCase()}
          </p>

          <h1 className="animate-fade-up-delay mt-4 font-display text-[3.25rem] leading-[0.92] tracking-[0.14em] md:text-7xl lg:text-8xl">
            <span className="gold-text">{brand.nameEn}</span>
          </h1>

          <p className="animate-fade-up-delay mt-3 font-script text-3xl text-tea-gold md:text-5xl">
            {brand.scriptEn}
          </p>

          <div className="animate-fade-up-delay-2 my-6 flex items-center gap-3">
            <span className="h-px w-10 bg-tea-gold/70" />
            <span className="font-display text-sm tracking-[0.28em] text-tea-cream/80">
              {brand.taglineEn.toUpperCase()}
            </span>
            <span className="h-px flex-1 max-w-[6rem] bg-gradient-to-l from-transparent to-tea-gold/70" />
          </div>

          <p className="animate-fade-up-delay-2 max-w-md text-base leading-8 text-tea-cream/90 md:text-lg">
            {brand.taglineFa} — چای سیاه ممتاز با زعفران و گل گاوزبان؛ برای
            فنجان‌هایی که باید خاطره‌ساز باشند.
          </p>

          <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap gap-3">
            <Link
              href="/product"
              className="rounded-full bg-tea-cream px-8 py-3.5 text-sm text-tea-red shadow-[0_12px_40px_-16px_rgba(244,231,211,0.9)] transition hover:-translate-y-0.5 hover:bg-white"
            >
              خرید چای نور
            </Link>
            <Link
              href="/heritage"
              className="rounded-full border border-tea-gold/45 px-8 py-3.5 text-sm text-tea-cream transition hover:-translate-y-0.5 hover:border-tea-gold hover:bg-tea-cream/10 hover:text-tea-gold"
            >
              داستان برند
            </Link>
          </div>
        </div>

        <div className="animate-fade-up-delay relative mx-auto w-full max-w-lg">
          <div
            className="animate-hero-ring pointer-events-none absolute -inset-3 rounded-[2rem] border border-tea-gold/35 md:-inset-5 md:rounded-[2.5rem]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -inset-8 rounded-[45%] border border-tea-gold/15 md:-inset-12"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-8 -bottom-6 h-16 rounded-full bg-tea-gold/25 blur-2xl md:inset-x-12"
            aria-hidden
          />
          <ProductVisual priority float className="relative z-10" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-tea-cream/70">
        <span className="font-display text-[0.65rem] tracking-[0.35em]">SCROLL</span>
        <span className="animate-scroll-nudge h-8 w-px bg-gradient-to-b from-tea-gold to-transparent" />
      </div>
    </section>
  );
}
