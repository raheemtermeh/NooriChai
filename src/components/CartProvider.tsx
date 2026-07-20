"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { product } from "@/lib/product";

type CartItem = {
  productId: string;
  quantity: number;
};

type CartContextValue = {
  quantity: number;
  add: (amount?: number) => void;
  setQuantity: (quantity: number) => void;
  clear: () => void;
  totalPrice: number;
};

const STORAGE_KEY = "chainoor-cart";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantity, setQuantityState] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem;
        if (parsed.productId === product.id) {
          setQuantityState(Math.max(0, Number(parsed.quantity) || 0));
        }
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const payload: CartItem = { productId: product.id, quantity };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [quantity, ready]);

  const add = useCallback((amount = 1) => {
    setQuantityState((prev) => prev + amount);
  }, []);

  const setQuantity = useCallback((next: number) => {
    setQuantityState(Math.max(0, next));
  }, []);

  const clear = useCallback(() => setQuantityState(0), []);

  const value = useMemo(
    () => ({
      quantity,
      add,
      setQuantity,
      clear,
      totalPrice: quantity * product.price,
    }),
    [quantity, add, setQuantity, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
