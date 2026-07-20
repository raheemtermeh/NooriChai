import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { brandValues, heritageTimeline, rituals } from "@/lib/content";
import { brand } from "@/lib/product";

export const metadata: Metadata = {
  title: "میراث پارسی",
  description: "داستان چای نور و طعم ایران؛ از سنت پذیرایی تا فنجان امروز",
};

const chapters = [
  {
    title: "طعم ایران",
    text: "چای در فرهنگ ما فقط نوشیدنی نیست؛ دعوت است، مکث است، و زبان بی‌کلام مهمان‌نوازی. چای نور از همین سنت می‌آید و می‌خواهد آن را با بسته‌بندی و کیفیتی امروزی زنده نگه دارد. وقتی قوری روی میز می‌آید، زمان کمی کُند می‌شود — و همین کندی، بخش مهمی از هویت ماست.",
  },
  {
    title: "از تپه تا قوطی",
    text: "تصویر تپه‌های چای روی هویت بصری برند، یادآور خاستگاه برگ و صبر کشت است. ما این تصویر را به رنگ یاقوتی برند گره زدیم تا هر نگاه، بوی دم را به خاطر بیاورد. منظره فقط تزئین نیست؛ نقشهٔ احساسی برند است.",
  },
  {
    title: "امضای زعفران و گل گاوزبان",
    text: "ترکیب زعفران و گل گاوزبان، پلی میان چای سیاه کلاسیک و عطر خانه‌های ایرانی است؛ نه صرفاً افزودنی تزئینی، بلکه بخش اصلی شخصیت طعم. این دو، حافظهٔ جمعی را بیدار می‌کنند — از آشپزخانهٔ مادربزرگ تا میزهای امروز.",
  },
  {
    title: "برای امروز",
    text: "چه در صبح‌های شلوغ و چه در عصرهای طولانی مهمانی، چای نور می‌خواهد ساده دم شود و خاص به‌نظر برسد؛ لوکس، اما بی‌تکلف. زیبایی باید کاربردی باشد، و آیین باید زنده بماند — نه در ویترین، که در فنجان روزانه.",
  },
];

const quotes = [
  {
    text: "مهمان را با کلام نمی‌نشانند؛ اول با عطر چای.",
    note: "روح پذیرایی ایرانی",
  },
  {
    text: "رنگ یاقوتی در استکان، همان نوری است که خانه را جمع می‌کند.",
    note: "زیبایی‌شناسی سرو",
  },
];

export default function HeritagePage() {
  return (
    <div>
      <section className="relative min-h-[70vh] overflow-hidden">
        <div className="hero-mesh absolute inset-0" />
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "url(/images/brand-banner.png)",
            backgroundSize: "cover",
            backgroundPosition: "center 30%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tea-red-deep via-tea-red/50 to-transparent" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 md:px-6">
          <p className="font-display text-xs tracking-[0.35em] text-tea-gold">
            {brand.taglineEn.toUpperCase()}
          </p>
          <h1 className="mt-3 max-w-xl text-4xl text-tea-cream md:text-6xl">
            میراث پارسی در یک فنجان
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-8 text-tea-cream/85 md:text-base">
            {brand.nameFa} روایتی از پذیرایی ایرانی است که با چای سیاه ممتاز، زعفران
            و گل گاوزبان نوشته می‌شود — از خاطره تا میز امروز.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 md:px-6">
        <div className="space-y-12">
          {chapters.map((chapter, index) => (
            <article key={chapter.title}>
              <p className="font-display text-sm tracking-widest text-tea-gold">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 text-2xl text-tea-red">{chapter.title}</h2>
              <div className="ornament-line my-4" />
              <p className="leading-8 text-tea-muted">{chapter.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-tea-gold/25 bg-tea-cream-soft/70">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <SectionHeading
            eyebrow="خط زمان فرهنگی"
            title="از آیین تا برند"
            description="چهار ایستگاه کوتاه در مسیر فهم «طعم ایران»."
          />
          <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {heritageTimeline.map((item) => (
              <article key={item.title}>
                <p className="text-xs tracking-wide text-tea-gold">{item.era}</p>
                <h3 className="mt-2 text-lg text-tea-red">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-tea-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {quotes.map((quote) => (
            <blockquote
              key={quote.text}
              className="rounded-3xl border border-tea-gold/30 bg-tea-cream-soft p-7 md:p-8"
            >
              <p className="text-lg leading-9 text-tea-red md:text-xl">«{quote.text}»</p>
              <footer className="mt-4 text-sm text-tea-gold">{quote.note}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="bg-tea-red text-tea-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <SectionHeading
            eyebrow="ارزش‌ها"
            title="آنچه به آن پایبندیم"
            tone="dark"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {brandValues.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-tea-cream/15 bg-tea-red-deep/40 p-6"
              >
                <h3 className="text-lg text-tea-gold">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-tea-cream/85">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <SectionHeading
          eyebrow="زندگی با برند"
          title="میراث در روزمرگی"
          description="فرهنگ فقط در موزه نمی‌ماند؛ در ساعت‌های واقعی خانه زنده است."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {rituals.map((ritual) => (
            <article
              key={ritual.title}
              className="flex flex-col gap-2 rounded-2xl border border-tea-gold/25 p-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div>
                <h3 className="text-tea-red">{ritual.title}</h3>
                <p className="mt-2 text-sm leading-7 text-tea-muted">{ritual.text}</p>
              </div>
              <span className="shrink-0 text-xs text-tea-gold">{ritual.time}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-tea-cream-soft/80">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center md:px-6">
          <p className="font-script text-3xl text-tea-gold">{brand.scriptEn}</p>
          <h2 className="mt-3 text-3xl text-tea-red">ادامهٔ داستان در فنجان شماست</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-tea-muted">
            یک قوطی بردارید، قوری را گرم کنید، و بگذارید هفت تا ده دقیقه عطر ایران
            در خانه بپیچد. میراث، وقتی دم می‌کشد، کامل می‌شود.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/product"
              className="rounded-full bg-tea-red px-7 py-3 text-sm text-tea-cream hover:bg-tea-red-deep"
            >
              خرید چای نور
            </Link>
            <Link
              href="/brewing"
              className="rounded-full border border-tea-gold/50 px-7 py-3 text-sm text-tea-red hover:bg-tea-cream-dark/40"
            >
              هنر دم‌آوری
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-tea-gold/50 px-7 py-3 text-sm text-tea-red hover:bg-tea-cream-dark/40"
            >
              گفت‌وگو با ما
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
