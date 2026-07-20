import type { Metadata } from "next";
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { FaqList } from "@/components/FaqList";
import { ProductFacts } from "@/components/ProductFacts";
import { ProductVisual } from "@/components/ProductVisual";
import { SectionHeading } from "@/components/SectionHeading";
import {
  faqs,
  occasions,
  pairings,
  productJourney,
  tastingNotes,
} from "@/lib/content";
import { brand, formatPrice, product } from "@/lib/product";

export const metadata: Metadata = {
  title: "محصول",
  description: product.description,
};

export default function ProductPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <ProductVisual priority />

          <div>
            <p className="text-sm text-tea-gold">{brand.categoryFa}</p>
            <h1 className="mt-2 text-4xl text-tea-red md:text-5xl">{product.nameFa}</h1>
            <p className="mt-2 font-display text-xl tracking-wide text-tea-muted">
              {product.nameEn}
            </p>
            <p className="mt-5 leading-8 text-tea-muted">{product.description}</p>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="text-4xl text-tea-red">{formatPrice(product.price)}</span>
              <span className="pb-1 text-sm text-tea-muted">{product.currency}</span>
              <span className="pb-1 text-sm text-tea-muted line-through">
                {formatPrice(product.compareAtPrice)} {product.currency}
              </span>
            </div>

            <p className="mt-3 text-sm text-tea-gold">{product.stockLabel}</p>
            <p className="mt-1 text-sm text-tea-muted">
              وزن خالص: {product.netWeight} ({product.netWeightNote})
            </p>

            <AddToCartButton className="mt-7" />

            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <Link href="/cart" className="text-tea-red underline-offset-4 hover:underline">
                مشاهده سبد خرید
              </Link>
              <Link href="/brewing" className="text-tea-muted underline-offset-4 hover:underline">
                چطور دم کنم؟
              </Link>
            </div>
          </div>
        </div>

        <section className="mt-16 border-t border-tea-gold/30 pt-12">
          <SectionHeading
            eyebrow="روایت محصول"
            title="درباره این چای"
            description={product.longDescription}
          />
          <p className="max-w-3xl text-sm leading-8 text-tea-muted md:text-base">
            چای نور برای کسی ساخته شده که طعم را جدی می‌گیرد اما تشریفات پیچیده
            نمی‌خواهد: یک قاشق، آب تازه، ۷ تا ۱۰ دقیقه صبر — و فنجانی که هم رنگ دارد،
            هم عطر، هم خاطره.
          </p>
        </section>

        <section className="mt-14">
          <SectionHeading
            eyebrow="پروفایل طعم"
            title="از نگاه حواس"
            description="اگر بخواهید چای را مثل یک تجربهٔ حسی بخوانید، این نقشه است."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tastingNotes.map((note) => (
              <div
                key={note.title}
                className="border-r-2 border-tea-gold pr-4"
              >
                <h3 className="text-tea-red">{note.title}</h3>
                <p className="mt-2 text-sm leading-7 text-tea-muted">{note.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-tea-gold/30 bg-tea-cream-soft/80 p-6 md:p-10">
          <h2 className="mb-8 text-2xl text-tea-red">اطلاعات محصول</h2>
          <ProductFacts withLinks />
        </section>
      </div>

      <section className="border-y border-tea-gold/25 bg-tea-cream-soft/70">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <SectionHeading
            eyebrow="مسیر ساخت"
            title="از برگ تا قوطی"
            description="چهار مرحلهٔ ساده که شخصیت نهایی فنجان را می‌سازند."
          />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {productJourney.map((item, index) => (
              <li key={item.step} className="relative">
                <span className="font-display text-3xl text-tea-gold/50">
                  {(index + 1).toLocaleString("fa-IR")}
                </span>
                <h3 className="mt-2 text-lg text-tea-red">{item.step}</h3>
                <p className="mt-2 text-sm leading-7 text-tea-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="مناسبت‌ها"
              title="برای چه لحظه‌هایی؟"
            />
            <ul className="space-y-5">
              {occasions.map((item) => (
                <li key={item.title}>
                  <h3 className="text-tea-red">{item.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-tea-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading
              eyebrow="همراهی‌ها"
              title="کنار چه چیزهایی بدرخشد؟"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {pairings.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-tea-gold/25 bg-tea-cream-soft p-5"
                >
                  <h3 className="text-sm font-medium text-tea-red">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-tea-muted">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14">
          <SectionHeading
            eyebrow="نکات برجسته"
            title="چرا همین قوطی؟"
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {product.highlights.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-tea-gold/20 bg-tea-cream-soft/60 px-4 py-3 text-sm leading-7 text-tea-muted"
              >
                <span className="ml-2 text-tea-gold">✦</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <SectionHeading
            eyebrow="سوالات"
            title="پیش از افزودن به سبد"
            align="center"
          />
          <FaqList items={faqs} />
        </div>

        <div className="mt-14 rounded-3xl bg-tea-red px-6 py-10 text-center text-tea-cream md:px-10">
          <h2 className="text-2xl md:text-3xl">آمادهٔ اولین دم؟</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-tea-cream/85">
            قوطی را باز کنید، قوری را گرم کنید، و بگذارید عطر ایران خانه را پر کند.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/brewing"
              className="rounded-full bg-tea-cream px-6 py-2.5 text-sm text-tea-red hover:bg-white"
            >
              راهنمای دم‌آوری
            </Link>
            <Link
              href="/ingredients"
              className="rounded-full border border-tea-cream/35 px-6 py-2.5 text-sm hover:border-tea-gold hover:text-tea-gold"
            >
              مواد اولیه
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
