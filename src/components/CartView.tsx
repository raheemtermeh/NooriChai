"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { ProductVisual } from "@/components/ProductVisual";
import { formatPrice, product } from "@/lib/product";

export function CartView() {
  const { quantity, setQuantity, clear, totalPrice } = useCart();

  if (quantity === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center md:px-6">
        <h1 className="text-3xl text-tea-red">سبد خرید خالی است</h1>
        <p className="mt-3 text-tea-muted">هنوز قوطی چای نوری انتخاب نکرده‌اید.</p>
        <Link
          href="/product"
          className="mt-8 inline-flex rounded-full bg-tea-red px-7 py-3 text-sm text-tea-cream hover:bg-tea-red-deep"
        >
          رفتن به صفحه محصول
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
      <h1 className="text-3xl text-tea-red md:text-4xl">سبد خرید</h1>
      <p className="mt-2 text-sm text-tea-muted">
        خرید فعلاً محلی است؛ در مرحله بک‌اند به درگاه پرداخت وصل می‌شود.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col gap-6 rounded-3xl border border-tea-gold/30 bg-tea-cream-soft p-5 sm:flex-row sm:p-6">
          <div className="mx-auto w-full max-w-[200px] shrink-0">
            <ProductVisual />
          </div>
          <div className="flex flex-1 flex-col">
            <h2 className="text-xl text-tea-red">{product.nameFa}</h2>
            <p className="mt-1 text-sm text-tea-muted">{product.subtitle}</p>
            <p className="mt-3 text-sm text-tea-muted">وزن: {product.netWeight}</p>
            <p className="mt-4 text-lg text-tea-red">
              {formatPrice(product.price)} {product.currency}
            </p>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
              <div className="inline-flex items-center overflow-hidden rounded-full border border-tea-gold/50 bg-tea-cream">
                <button
                  type="button"
                  className="h-10 w-10 text-tea-red"
                  onClick={() => setQuantity(quantity - 1)}
                  aria-label="کاهش"
                >
                  −
                </button>
                <span className="min-w-8 text-center text-sm">{quantity}</span>
                <button
                  type="button"
                  className="h-10 w-10 text-tea-red"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="افزایش"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={clear}
                className="text-sm text-tea-muted underline-offset-4 hover:text-tea-red hover:underline"
              >
                حذف از سبد
              </button>
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-3xl bg-tea-red p-6 text-tea-cream md:p-7">
          <h2 className="text-lg text-tea-gold">خلاصه سفارش</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span>تعداد</span>
              <span>{quantity.toLocaleString("fa-IR")} عدد</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>جمع جزء</span>
              <span>
                {formatPrice(totalPrice)} {product.currency}
              </span>
            </div>
            <div className="ornament-line my-2" />
            <div className="flex items-center justify-between gap-4 text-base">
              <span>مبلغ قابل پرداخت</span>
              <span className="text-tea-gold">
                {formatPrice(totalPrice)} {product.currency}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="mt-7 w-full rounded-full bg-tea-cream py-3 text-sm text-tea-red transition hover:bg-white"
            onClick={() =>
              alert("پرداخت در مرحله بک‌اند فعال می‌شود. فعلاً سبد محلی است.")
            }
          >
            ادامه خرید (به‌زودی)
          </button>
          <Link
            href="/product"
            className="mt-3 block text-center text-sm text-tea-cream/80 hover:text-tea-gold"
          >
            بازگشت به محصول
          </Link>
        </aside>
      </div>
    </div>
  );
}
