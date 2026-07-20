import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FaqList } from "@/components/FaqList";
import { SectionHeading } from "@/components/SectionHeading";
import { contactTopics, faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "راه‌های ارتباط با چای نور برای سفارش و همکاری",
};

const expectations = [
  {
    title: "پاسخ انسانی",
    text: "پیام‌ها در ساعات کاری بررسی می‌شوند؛ جواب کلیشه‌ای اتوماتیک نمی‌دهیم.",
  },
  {
    title: "شفافیت سفارش",
    text: "درباره موجودی، زمان ارسال و شرایط عمده واضح صحبت می‌کنیم.",
  },
  {
    title: "همراهی بعد از خرید",
    text: "اگر در دم‌آوری سوال داشتید، راهنمایی می‌کنیم تا فنجان سر جایش بنشیند.",
  },
];

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@chainoor.ir";
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "۰۲۱-۹۱۰۰۰۰۰۰";

  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
        <div className="max-w-2xl">
          <p className="text-sm text-tea-gold">Contact</p>
          <h1 className="mt-3 text-4xl text-tea-red md:text-5xl">تماس با چای نور</h1>
          <p className="mt-4 leading-8 text-tea-muted">
            برای سفارش عمده، همکاری فروشگاهی یا سوال درباره محصول پیام بگذارید. فعلاً
            فرم در فرانت‌اند ثبت می‌شود و در مرحلهٔ بعد به بک‌اند وصل خواهد شد.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {contactTopics.map((topic) => (
            <article
              key={topic.title}
              className="rounded-2xl border border-tea-gold/30 bg-tea-cream-soft p-5"
            >
              <h2 className="text-tea-red">{topic.title}</h2>
              <p className="mt-2 text-sm leading-7 text-tea-muted">{topic.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-6 rounded-3xl bg-tea-red p-7 text-tea-cream md:p-8">
            <div>
              <h2 className="text-sm text-tea-gold">ایمیل</h2>
              <a href={`mailto:${email}`} className="mt-2 block text-lg hover:text-tea-gold">
                {email}
              </a>
            </div>
            <div>
              <h2 className="text-sm text-tea-gold">تلفن</h2>
              <p className="mt-2 text-lg">{phone}</p>
            </div>
            <div>
              <h2 className="text-sm text-tea-gold">ساعات پاسخ‌گویی</h2>
              <p className="mt-2 text-sm leading-7 text-tea-cream/85">
                شنبه تا چهارشنبه · ۱۰ تا ۱۸
                <br />
                پنجشنبه · ۱۰ تا ۱۴
              </p>
            </div>
            <div className="ornament-line" />
            <p className="text-sm leading-7 text-tea-cream/80">
              ارسال به سراسر ایران · بسته‌بندی محافظ عطر برای مسیرهای طولانی
            </p>
            <Link
              href="/product"
              className="inline-flex rounded-full bg-tea-cream px-5 py-2.5 text-sm text-tea-red hover:bg-white"
            >
              مشاهده محصول
            </Link>
          </aside>

          <ContactForm />
        </div>
      </div>

      <section className="border-y border-tea-gold/25 bg-tea-cream-soft/70">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <SectionHeading
            eyebrow="قول ما"
            title="بعد از ارسال پیام چه می‌شود؟"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {expectations.map((item) => (
              <div key={item.title}>
                <h3 className="text-lg text-tea-red">{item.title}</h3>
                <div className="ornament-line my-3 w-12" />
                <p className="text-sm leading-7 text-tea-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-16">
        <SectionHeading
          eyebrow="پاسخ سریع"
          title="شاید جوابتان همین‌جاست"
          align="center"
        />
        <FaqList items={faqs} />
        <p className="mt-8 text-center text-sm text-tea-muted">
          هنوز سوال دارید؟{" "}
          <a href={`mailto:${email}`} className="text-tea-red underline-offset-4 hover:underline">
            مستقیم ایمیل بزنید
          </a>
          {" "}یا از فرم بالا استفاده کنید.
        </p>
      </section>
    </div>
  );
}
