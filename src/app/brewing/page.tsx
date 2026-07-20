import type { Metadata } from "next";
import Link from "next/link";
import { BrewingTimer } from "@/components/BrewingTimer";
import { SectionHeading } from "@/components/SectionHeading";
import { brewMistakes, brewStrength, pairings, rituals } from "@/lib/content";
import { product } from "@/lib/product";

export const metadata: Metadata = {
  title: "هنر دم‌آوری",
  description: "راهنمای دم کردن چای نور در ۷ تا ۱۰ دقیقه با تایمر تعاملی",
};

const steps = [
  {
    title: "گرم کردن قوری",
    text: "قوری را با آب داغ آبکشی کنید تا دمای دم ثابت بماند و عطر زودتر آزاد شود.",
  },
  {
    title: "اندازه‌گیری",
    text: product.brewing.amount,
  },
  {
    title: "افزودن آب",
    text: `${product.brewing.water}. آب تازه طعم تمیزتری می‌سازد.`,
  },
  {
    title: "زمان دم",
    text: `${product.brewing.time} صبر کنید. برای طعم قوی‌تر به ۱۰ دقیقه نزدیک شوید.`,
  },
  {
    title: "سرو",
    text: "در استکان کمر باریک سرو کنید؛ با نبات یا عسل، نه شکر زیاد.",
  },
];

const waterTips = [
  {
    title: "آب تازه",
    text: "آبی که تازه به جوش آمده، اکسیژن بیشتری دارد و عطر را بهتر آزاد می‌کند.",
  },
  {
    title: "کمی خنک‌شده",
    text: "چند ثانیه صبر بعد از جوش، از سوختن ظرافت زعفران جلوگیری می‌کند.",
  },
  {
    title: "نسبت درست",
    text: "یک قاشق برای هر نفر؛ اگر قوری بزرگ است، همان نسبت را حفظ کنید.",
  },
];

export default function BrewingPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-tea-gold/20">
        <div className="absolute inset-0 bg-gradient-to-l from-tea-cream via-tea-cream-soft to-tea-cream-dark/40" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
          <p className="text-sm text-tea-gold">The Art of Brewing</p>
          <h1 className="mt-3 max-w-2xl text-4xl text-tea-red md:text-5xl">
            هنر دم‌آوری چای نور
          </h1>
          <p className="mt-4 max-w-2xl leading-8 text-tea-muted">
            دستور روی قوطی ساده است؛ همین سادگی اگر دقیق اجرا شود، رنگ، عطر و طعم را
            سر جایش می‌نشاند. این صفحه راهنمای کامل، تایمر، و اشتباهات رایج را یک‌جا
            دارد.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="گام‌به‌گام"
              title="پنج حرکت تا فنجان کامل"
            />
            <ol className="space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tea-red font-display text-tea-cream">
                    {(index + 1).toLocaleString("fa-IR")}
                  </span>
                  <div>
                    <h2 className="text-lg text-tea-red">{step.title}</h2>
                    <p className="mt-1 text-sm leading-7 text-tea-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="relative mx-auto mb-4 h-2 w-24 steam-dot" />
            <BrewingTimer />
            <p className="mt-4 text-center text-xs text-tea-muted">
              تایمر فقط راهنماست؛ سلیقهٔ خودتان را هم در زمان دم دخیل کنید.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-tea-gold/25 bg-tea-cream-soft/70">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <SectionHeading
            eyebrow="شدت طعم"
            title="ملایم، متعادل یا قوی؟"
            description="با تغییر زمان دم، شخصیت فنجان عوض می‌شود — بدون تغییر دستور پایه."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {brewStrength.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-tea-gold/30 bg-tea-cream p-6 text-center"
              >
                <h3 className="text-xl text-tea-red">{item.label}</h3>
                <p className="mt-2 font-display text-2xl text-tea-gold">{item.time}</p>
                <p className="mt-3 text-sm leading-7 text-tea-muted">{item.for}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
        <SectionHeading
          eyebrow="آب و نسبت"
          title="جزئیاتی که طعم را جابه‌جا می‌کنند"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {waterTips.map((tip) => (
            <div key={tip.title} className="border-r-2 border-tea-gold pr-4">
              <h3 className="text-tea-red">{tip.title}</h3>
              <p className="mt-2 text-sm leading-7 text-tea-muted">{tip.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="اشتباهات رایج"
            title="این کارها را نکنید"
            description="بیشتر نارضایتی‌ها از چای، از همین چهار نقطه می‌آید."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {brewMistakes.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-tea-gold/25 bg-tea-cream-soft p-5"
              >
                <h3 className="text-tea-red">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-tea-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-tea-red text-tea-cream">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
          <SectionHeading
            eyebrow="زمان‌بندی زندگی"
            title="کِی چه جور دم کنید؟"
            tone="dark"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rituals.map((ritual) => (
              <article
                key={ritual.title}
                className="rounded-2xl border border-tea-cream/15 bg-tea-red-deep/35 p-5"
              >
                <p className="text-xs text-tea-gold">{ritual.time}</p>
                <h3 className="mt-2 text-tea-cream">{ritual.title}</h3>
                <p className="mt-2 text-sm leading-7 text-tea-cream/80">{ritual.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
        <SectionHeading
          eyebrow="سرو"
          title="کنار چه چیزی بنوشید؟"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pairings.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-tea-gold/25 p-5"
            >
              <h3 className="text-sm font-medium text-tea-red">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-tea-muted">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-tea-gold/30 bg-tea-cream-soft p-6 md:p-8">
          <h2 className="text-xl text-tea-red">نکته‌های کوچک، تفاوت بزرگ</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {product.brewing.tips.map((tip) => (
              <li key={tip} className="text-sm leading-7 text-tea-muted">
                <span className="ml-2 text-tea-gold">✦</span>
                {tip}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-tea-muted">نگهداری: {product.storage}</p>
          <Link
            href="/product"
            className="mt-5 inline-flex rounded-full bg-tea-red px-6 py-2.5 text-sm text-tea-cream hover:bg-tea-red-deep"
          >
            تهیه چای نور
          </Link>
        </div>
      </section>
    </div>
  );
}
