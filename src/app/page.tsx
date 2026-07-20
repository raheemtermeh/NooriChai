import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { HomeHero } from "@/components/HomeHero";
import { ProductFacts } from "@/components/ProductFacts";
import { ProductVisual } from "@/components/ProductVisual";
import { SectionHeading } from "@/components/SectionHeading";
import {
  exploreLinks,
  faqs,
  rituals,
  tastingNotes,
} from "@/lib/content";
import { brand, formatPrice, product } from "@/lib/product";

const pillars = [
  {
    title: "عطر ایرانی",
    text: "زعفران و گل گاوزبان، هویت چای نور را از یک چای معمولی جدا می‌کنند.",
  },
  {
    title: "دم‌آوری دقیق",
    text: "دستور ۷ تا ۱۰ دقیقه‌ای برای رنگی یاقوتی و طعمی متعادل در هر فنجان.",
  },
  {
    title: "بسته‌بندی ماندگار",
    text: "قوطی ۴۵۰ گرمی برای نگهداری خشک و حفظ عطر تا آخرین قاشق.",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="محصول ویژه"
          title={product.nameFa}
          description={product.subtitle}
          align="center"
        />

        <div className="mt-4 grid items-center gap-10 md:grid-cols-2">
          <ProductVisual />
          <div>
            <p className="leading-8 text-tea-muted">{product.description}</p>
            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="text-3xl text-tea-red">{formatPrice(product.price)}</span>
              <span className="text-sm text-tea-muted">{product.currency}</span>
              <span className="text-sm text-tea-muted line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-tea-muted">
              {product.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-tea-gold">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/product"
              className="mt-8 inline-flex rounded-full bg-tea-red px-7 py-3 text-sm text-tea-cream transition hover:bg-tea-red-deep"
            >
              مشاهده جزئیات و خرید
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-tea-gold/25 bg-tea-cream-soft/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-3 md:px-6 md:py-16">
          {pillars.map((pillar) => (
            <div key={pillar.title}>
              <h3 className="text-lg text-tea-red">{pillar.title}</h3>
              <div className="ornament-line my-3 w-16" />
              <p className="text-sm leading-7 text-tea-muted">{pillar.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="چشیدن"
          title="نقشهٔ حس‌ها در یک فنجان"
          description="قبل از خرید، بدانید چه رنگی، چه عطری و چه طعمی در انتظار شماست."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tastingNotes.map((note) => (
            <article
              key={note.title}
              className="rounded-2xl border border-tea-gold/25 bg-tea-cream-soft/80 p-5"
            >
              <h3 className="font-display text-xl tracking-wide text-tea-red">
                {note.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-tea-muted">{note.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-tea-red text-tea-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <SectionHeading
            eyebrow="آیین‌های روزانه"
            title="چای نور در لحظه‌های واقعی"
            description="از صبح آرام تا میز مهمانی؛ هر زمان شخصیت خودش را دارد."
            tone="dark"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {rituals.map((ritual) => (
              <article
                key={ritual.title}
                className="rounded-2xl border border-tea-cream/15 bg-tea-red-deep/40 p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg text-tea-cream">{ritual.title}</h3>
                  <span className="text-xs text-tea-gold">{ritual.time}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-tea-cream/80">{ritual.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="از برچسب تا فنجان"
          title="آنچه روی قوطی نوشته‌ایم"
          action={
            <Link
              href="/brewing"
              className="text-sm text-tea-red underline-offset-4 hover:underline"
            >
              هنر دم‌آوری
            </Link>
          }
        />
        <ProductFacts withLinks />
      </section>

      <section className="border-y border-tea-gold/25 bg-tea-cream-soft/60">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <SectionHeading
            eyebrow="کاوش"
            title="از کجا شروع کنید؟"
            description="هر صفحه یک لایه از داستان چای نور را باز می‌کند."
            align="center"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {exploreLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-2xl border border-tea-gold/30 bg-tea-cream p-5 transition hover:border-tea-red hover:bg-tea-cream-soft"
              >
                <h3 className="text-lg text-tea-red group-hover:text-tea-red-deep">
                  {link.label}
                </h3>
                <p className="mt-2 text-sm leading-7 text-tea-muted">{link.desc}</p>
                <span className="mt-4 inline-block text-xs text-tea-gold">ادامه ←</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="سوالات پرتکرار"
          title="قبل از اولین قوری"
          align="center"
        />
        <FaqList items={faqs.slice(0, 4)} />
      </section>

      <section className="relative overflow-hidden">
        <div className="hero-mesh absolute inset-0" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center text-tea-cream md:px-6">
          <p className="font-script text-3xl text-tea-gold">{brand.taglineEn}</p>
          <h2 className="mt-4 text-3xl md:text-4xl">میراثی که در هر دم زنده می‌شود</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-tea-cream/85">
            از تپه‌های چای تا میز پذیرایی ایرانی؛ چای نور پلی است میان سنت و سلیقهٔ
            امروز. داستان ما را بخوانید و بعد یک قوری برای خودتان دم کنید.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/heritage"
              className="rounded-full bg-tea-cream px-7 py-3 text-sm text-tea-red transition hover:bg-white"
            >
              میراث پارسی
            </Link>
            <Link
              href="/ingredients"
              className="rounded-full border border-tea-cream/40 px-7 py-3 text-sm transition hover:border-tea-gold hover:text-tea-gold"
            >
              مواد اولیه
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
