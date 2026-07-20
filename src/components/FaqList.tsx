"use client";

import { useState } from "react";

type FaqItem = {
  q: string;
  a: string;
};

export function FaqList({ items }: { items: readonly FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-tea-gold/25 overflow-hidden rounded-2xl border border-tea-gold/30 bg-tea-cream-soft">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right transition hover:bg-tea-cream/80 md:px-6"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
            >
              <span className="text-sm font-medium text-tea-red md:text-base">{item.q}</span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-tea-gold/40 text-tea-gold transition ${
                  isOpen ? "rotate-45 bg-tea-red text-tea-cream border-tea-red" : ""
                }`}
                aria-hidden
              >
                +
              </span>
            </button>
            {isOpen ? (
              <div className="px-5 pb-5 text-sm leading-8 text-tea-muted md:px-6">
                {item.a}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
