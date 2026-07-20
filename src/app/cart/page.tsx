import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "سبد خرید چای نور",
};

export default function CartPage() {
  return <CartView />;
}
