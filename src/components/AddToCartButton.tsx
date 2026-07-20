"use client";

import { useCart } from "@/components/CartProvider";
import { useState } from "react";

type Props = {
  className?: string;
};

export function AddToCartButton({ className = "" }: Props) {
  const { add } = useCart();
  const [amount, setAmount] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(amount);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-center ${className}`}>
      <div className="inline-flex items-center overflow-hidden rounded-full border border-tea-gold/50 bg-tea-cream-soft">
        <button
          type="button"
          className="h-11 w-11 text-lg text-tea-red transition hover:bg-tea-cream-dark/50"
          onClick={() => setAmount((v) => Math.max(1, v - 1))}
          aria-label="کاهش تعداد"
        >
          −
        </button>
        <span className="min-w-10 text-center text-sm tabular-nums text-tea-ink">
          {amount}
        </span>
        <button
          type="button"
          className="h-11 w-11 text-lg text-tea-red transition hover:bg-tea-cream-dark/50"
          onClick={() => setAmount((v) => v + 1)}
          aria-label="افزایش تعداد"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="inline-flex h-11 items-center justify-center rounded-full bg-tea-red px-7 text-sm text-tea-cream transition hover:bg-tea-red-deep"
      >
        {added ? "به سبد اضافه شد" : "افزودن به سبد"}
      </button>
    </div>
  );
}
