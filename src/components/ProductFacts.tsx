import Link from "next/link";
import {
  IconJar,
  IconLeaf,
  IconScale,
  IconTeapot,
} from "@/components/Icons";
import { product } from "@/lib/product";

const facts = [
  {
    title: "مواد تشکیل‌دهنده",
    value: product.ingredients.map((i) => i.name).join("، "),
    icon: IconLeaf,
  },
  {
    title: "وزن خالص",
    value: `${product.netWeight} ${product.netWeightNote}`,
    icon: IconScale,
  },
  {
    title: "روش دم‌آوری",
    value: `${product.brewing.time} · ${product.brewing.amount}`,
    icon: IconTeapot,
  },
  {
    title: "نگهداری",
    value: product.storage,
    icon: IconJar,
  },
];

export function ProductFacts({ withLinks = false }: { withLinks?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {facts.map((fact) => {
        const Icon = fact.icon;
        return (
          <div key={fact.title} className="flex gap-4">
            <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-tea-gold/45 text-tea-gold">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-medium text-tea-red">{fact.title}</h3>
              <p className="mt-1 text-sm leading-7 text-tea-muted">{fact.value}</p>
            </div>
          </div>
        );
      })}
      {withLinks ? (
        <div className="sm:col-span-2">
          <div className="ornament-line mb-4" />
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/ingredients" className="text-tea-red underline-offset-4 hover:underline">
              جزئیات مواد اولیه
            </Link>
            <span className="text-tea-gold">·</span>
            <Link href="/brewing" className="text-tea-red underline-offset-4 hover:underline">
              راهنمای کامل دم‌آوری
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
