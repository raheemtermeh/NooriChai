"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-tea-gold/30 bg-tea-cream-soft p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-tea-muted">نام</span>
          <input
            required
            name="name"
            className="mt-2 w-full rounded-xl border border-tea-gold/30 bg-tea-cream px-4 py-3 outline-none transition focus:border-tea-red"
          />
        </label>
        <label className="block text-sm">
          <span className="text-tea-muted">شماره تماس</span>
          <input
            required
            name="phone"
            inputMode="tel"
            className="mt-2 w-full rounded-xl border border-tea-gold/30 bg-tea-cream px-4 py-3 outline-none transition focus:border-tea-red"
          />
        </label>
      </div>

      <label className="mt-5 block text-sm">
        <span className="text-tea-muted">ایمیل (اختیاری)</span>
        <input
          type="email"
          name="email"
          className="mt-2 w-full rounded-xl border border-tea-gold/30 bg-tea-cream px-4 py-3 outline-none transition focus:border-tea-red"
        />
      </label>

      <label className="mt-5 block text-sm">
        <span className="text-tea-muted">پیام شما</span>
        <textarea
          required
          name="message"
          rows={5}
          className="mt-2 w-full resize-y rounded-xl border border-tea-gold/30 bg-tea-cream px-4 py-3 outline-none transition focus:border-tea-red"
        />
      </label>

      <button
        type="submit"
        className="mt-6 rounded-full bg-tea-red px-7 py-3 text-sm text-tea-cream transition hover:bg-tea-red-deep"
      >
        ارسال پیام
      </button>

      {sent ? (
        <p className="mt-4 text-sm text-tea-red">
          پیام شما ثبت شد. به‌زودی پاسخ می‌دهیم.
        </p>
      ) : null}
    </form>
  );
}
