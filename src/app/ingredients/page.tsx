import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ingredientStories, pairings } from "@/lib/content";
import { product } from "@/lib/product";

export const metadata: Metadata = {
  title: "مواد اولیه",
  description: "زعفران، گل گاوزبان، گیاهان آسیایی و میوه گرمسیری در چای نور",
};

const benefits = [
  {
    title: "تعادل عطر و رنگ",
    text: "زعفران رنگ یاقوتی می‌سازد و گیاهان آسیایی عمق عطر را نگه می‌دارند.",
  },
  {
    title: "طعم چندلایه",
    text: "از تلخی ملایم چای سیاه تا نسیم میوه‌ای؛ هر جرعه لایه‌ای تازه دارد.",
  },
  {
    title: "هویت ایرانی",
    text: "گل گاوزبان و زعفران، امضای فرهنگی چای نور روی میز پذیرایی هستند.",
  },
];

const blendLogic = [
  {
    title: "پایه",
    text: "چای سیاه بدنه و کافئین ملایم را می‌سازد؛ بدون آن، ترکیب فقط دمنوش می‌شود.",
  },
  {
    title: "امضا",
    text: "زعفران و گل گاوزبان هویت ایرانی را می‌نویسند؛ عطر و نرمی را همزمان.",
  },
  {
    title: "عمق",
    text: "گیاهان آسیایی ماندگاری بو را زیاد می‌کنند تا فضای خانه بعد از سرو هم معطر بماند.",
  },
  {
    title: "درخشش",
    text: "میوهٔ گرمسیری پایان فنجان را روشن می‌کند و تلخی را جمع می‌نماید.",
  },
];

export default function IngredientsPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="hero-mesh absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-tea-cream md:px-6 md:py-20">
          <p className="text-sm text-tea-gold">Inside the Tin</p>
          <h1 className="mt-3 text-4xl md:text-5xl">مواد اولیه چای نور</h1>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-tea-cream/85 md:text-base">
            ترکیب روی برچسب ساده است، اما هر جزء نقش مشخصی در عطر، رنگ و حس فنجان
            دارد. اینجا دقیق‌تر می‌گوییم چرا این چهار عنصر کنار هم آمده‌اند — و چطور
            در دهان حس می‌شوند.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
        <SectionHeading
          eyebrow="منطق ترکیب"
          title="چرا این چهار عضو؟"
          description="هر لایه یک کار مشخص دارد؛ هیچ‌چیز تصادفی نیست."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {blendLogic.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-tea-gold/30 bg-tea-cream-soft p-5"
            >
              <h3 className="text-tea-red">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-tea-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-tea-gold/25 bg-tea-cream-soft/50">
        <div className="mx-auto max-w-6xl space-y-10 px-4 py-16 md:px-6">
          <SectionHeading
            eyebrow="داستان هر ماده"
            title="چهار روایت کوتاه"
            description="از روی برچسب تا حس واقعی در فنجان."
          />
          {product.ingredients.map((item, index) => {
            const story = ingredientStories.find((s) => s.id === item.id);
            return (
              <article
                key={item.id}
                className="grid gap-6 rounded-3xl border border-tea-gold/30 bg-tea-cream p-6 md:grid-cols-[0.35fr_1fr] md:p-8"
              >
                <div>
                  <span className="font-display text-5xl text-tea-gold/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 text-2xl text-tea-red md:text-3xl">{item.name}</h2>
                  <p className="mt-1 text-sm text-tea-gold">{item.short}</p>
                  {story ? (
                    <p className="mt-3 text-xs leading-6 text-tea-muted">{story.origin}</p>
                  ) : null}
                </div>
                <div>
                  <p className="text-sm leading-8 text-tea-muted md:text-base">
                    {story?.body ?? item.detail}
                  </p>
                  {story ? (
                    <>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {story.sensory.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-tea-gold/40 px-3 py-1 text-xs text-tea-red"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="mt-4 rounded-xl bg-tea-cream-soft px-4 py-3 text-sm leading-7 text-tea-muted">
                        <span className="text-tea-gold">نکتهٔ چشیدن: </span>
                        {story.tip}
                      </p>
                    </>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <SectionHeading
          eyebrow="هم‌آفرینی"
          title="وقتی کنار هم می‌نشینند"
          description="نتیجهٔ ترکیب، چیزی بیشتر از جمع اجزاست."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title}>
              <h3 className="text-lg text-tea-red">{b.title}</h3>
              <div className="ornament-line my-3 w-14" />
              <p className="text-sm leading-7 text-tea-muted">{b.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="روی میز"
            title="چه خوراکی‌هایی این ترکیب را زنده می‌کنند؟"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pairings.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-tea-gold/25 bg-tea-cream-soft/80 p-5"
              >
                <h3 className="text-sm font-medium text-tea-red">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-tea-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-tea-red">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center text-tea-cream md:px-6">
          <h2 className="text-2xl md:text-3xl">آمادهٔ چشیدن ترکیب کامل؟</h2>
          <p className="mt-3 text-sm leading-7 text-tea-cream/85">
            قوطی ۴۵۰ گرمی چای نور، همه این مواد را در نسبتی متعادل کنار هم دارد.
            بعد از خرید، با راهنمای دم‌آوری دقیق‌ترین فنجان را بسازید.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/product"
              className="rounded-full bg-tea-cream px-7 py-3 text-sm text-tea-red hover:bg-white"
            >
              خرید محصول
            </Link>
            <Link
              href="/brewing"
              className="rounded-full border border-tea-cream/40 px-7 py-3 text-sm hover:border-tea-gold hover:text-tea-gold"
            >
              راهنمای دم‌آوری
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
