"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product } from "./data";

type CartState = {
  items: CartItem[];
  onboarded: boolean;
  lastOrder: { total: number; items: CartItem[]; orderNo: string } | null;
  add: (p: Product, qty?: number) => void;
  remove: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clear: () => void;
  setOnboarded: (v: boolean) => void;
  setLastOrder: (o: CartState["lastOrder"]) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      onboarded: false,
      lastOrder: null,
      add: (p, qty = 1) =>
        set((s) => {
          const ex = s.items.find((i) => i.id === p.id);
          if (ex) {
            return { items: s.items.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i)) };
          }
          return { items: [...s.items, { ...p, qty }] };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      updateQty: (id, qty) => set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, qty } : i)) })),
      clear: () => set({ items: [] }),
      setOnboarded: (v) => set({ onboarded: v }),
      setLastOrder: (o) => set({ lastOrder: o }),
    }),
    {
      name: "yogo-cart",
      storage: createJSONStorage(() => (typeof window !== "undefined" ? localStorage : (undefined as unknown as Storage))),
    },
  ),
);
