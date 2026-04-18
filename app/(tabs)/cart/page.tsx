"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/lib/icons";
import { PRODUCTS, formatKRW } from "@/lib/data";
import { useCart } from "@/lib/store";
import { Checkbox } from "@/components/ui/checkbox";
import { Stepper } from "@/components/ui/stepper";
import { Badge } from "@/components/ui/badge";
import { Placeholder } from "@/components/ui/placeholder";
import { ProductCard } from "@/components/ui/product-card";

export default function CartPage() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const removeItem = useCart((s) => s.remove);
  const updateQtyStore = useCart((s) => s.updateQty);

  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted) return;
    setSelected((prev) => {
      const next = new Set(prev);
      items.forEach((i) => next.add(i.id));
      // drop removed
      Array.from(next).forEach((id) => {
        if (!items.find((i) => i.id === id)) next.delete(id);
      });
      return next;
    });
  }, [items, mounted]);

  const toggle = (id: string) =>
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const allOn = selected.size === items.length && items.length > 0;
  const toggleAll = () =>
    setSelected(allOn ? new Set() : new Set(items.map((i) => i.id)));

  const selectedItems = items.filter((i) => selected.has(i.id));
  const subtotal = selectedItems.reduce((s, i) => s + i.price * i.qty, 0);
  const wasTotal = selectedItems.reduce((s, i) => s + i.was * i.qty, 0);
  const discount = wasTotal - subtotal;
  const shipping = subtotal > 50000 ? 0 : 3000;
  const total = subtotal + shipping;

  // Avoid hydration mismatch from persisted state
  if (!mounted) {
    return (
      <div className="flex-1 flex items-center justify-center text-sm" style={{ color: "var(--ink-3)" }}>
        Loading cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <div
          className="sticky top-0 z-20 flex items-center gap-3 px-4 bg-[var(--bg)]"
          style={{ height: 48, paddingTop: "env(safe-area-inset-top)", borderBottom: "1px solid var(--line-2)" }}
        >
          <div className="text-[17px] font-bold flex-1 text-center" style={{ letterSpacing: "-0.01em" }}>Cart</div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
          <div
            className="grid place-items-center rounded-full"
            style={{ width: 80, height: 80, background: "var(--bg-2)" }}
          >
            <Icon name="cart" size={32} color="#8E96A4" />
          </div>
          <div className="text-[16px] font-bold">Your cart is empty</div>
          <div className="text-[13px] text-center" style={{ color: "var(--ink-3)" }}>
            Browse products and add your favorites.
            <br />
            Order by midnight for dawn delivery.
          </div>
          <Link href="/home" className="btn btn-primary mt-2" style={{ width: 200 }}>
            Start shopping
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <div
        className="sticky top-0 z-20 flex items-center gap-3 px-4 bg-[var(--bg)]"
        style={{ height: 48, paddingTop: "env(safe-area-inset-top)", borderBottom: "1px solid var(--line-2)" }}
      >
        <div className="text-[17px] font-bold flex-1" style={{ letterSpacing: "-0.01em" }}>
          Cart{" "}
          <span className="num font-semibold" style={{ color: "var(--ink-3)" }}>
            {items.length}
          </span>
        </div>
        <button className="text-[13px] px-2" style={{ color: "var(--ink-3)" }}>Edit</button>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: "220px" }}>
        <div
          className="flex items-center gap-2.5 px-4 py-3"
          style={{ borderBottom: "1px solid var(--line-2)" }}
        >
          <Checkbox checked={allOn} onChange={toggleAll} square />
          <span className="text-[13px] font-semibold">
            Select all{" "}
            <span className="num font-medium" style={{ color: "var(--ink-3)" }}>
              ({selected.size}/{items.length})
            </span>
          </span>
          <div className="flex-1" />
          <button className="text-[12px]" style={{ color: "var(--ink-3)" }}>
            Remove selected
          </button>
        </div>

        <div
          className="mx-4 my-3 flex items-center gap-2.5"
          style={{
            padding: "10px 12px",
            background: "#E9F7F5",
            borderRadius: 10,
            border: "1px solid rgba(11,165,106,0.15)",
          }}
        >
          <Icon name="dawn" size={18} color="var(--dawn)" />
          <div className="text-[12px] flex-1">
            <span className="font-bold" style={{ color: "var(--dawn)" }}>Dawn delivery</span>
            <span style={{ color: "var(--ink-2)" }}> — order in </span>
            <span className="font-bold num" style={{ color: "var(--ink-1)" }}>5h 23m</span>
            <span style={{ color: "var(--ink-2)" }}> for Sat 7 AM arrival</span>
          </div>
        </div>

        <div>
          {items.map((it) => (
            <div key={it.id} className="flex gap-3 p-4" style={{ borderBottom: "1px solid var(--line-2)" }}>
              <Checkbox checked={selected.has(it.id)} onChange={() => toggle(it.id)} square />
              <Link href={`/product/${it.id}`} style={{ width: 72, flexShrink: 0 }}>
                <Placeholder label="" radius={8} />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="prod-brand" style={{ fontSize: 10 }}>{it.brand}</div>
                <div
                  className="text-[12px] leading-snug"
                  style={{
                    color: "var(--ink-2)",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {it.name}
                </div>
                {it.dawn && (
                  <div className="mt-1.5">
                    <Badge kind="dawn">✦ Dawn</Badge>
                  </div>
                )}
                <div className="flex items-baseline gap-1.5 mt-1.5">
                  <span className="text-[15px] font-extrabold num">{formatKRW(it.price)}</span>
                  <span className="text-[10px] line-through num" style={{ color: "var(--ink-4)" }}>
                    {formatKRW(it.was)}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2.5">
                  <Stepper value={it.qty} onChange={(q) => updateQtyStore(it.id, q)} />
                  <button
                    onClick={() => removeItem(it.id)}
                    className="w-8 h-8 grid place-items-center"
                    style={{ color: "var(--ink-3)" }}
                    aria-label="Remove"
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="divider-thick" />
        <div className="p-4">
          <div className="text-[15px] font-extrabold mb-3">Frequently bought together</div>
          <div className="no-scrollbar overflow-x-auto -mx-4 px-4">
            <div className="flex gap-2.5 pb-1">
              {PRODUCTS.slice(4).map((p) => (
                <div key={p.id} style={{ width: 130, flexShrink: 0 }}>
                  <ProductCard p={p} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="fixed left-0 right-0 z-40 backdrop-blur px-4 pt-3"
        style={{
          bottom: "calc(64px + env(safe-area-inset-bottom))",
          paddingBottom: 14,
          background: "rgba(255,255,255,0.96)",
          borderTop: "1px solid var(--line-2)",
        }}
      >
        <div className="flex justify-between text-[11px]" style={{ color: "var(--ink-3)" }}>
          <span>Items ({selectedItems.length})</span>
          <span className="num">{formatKRW(subtotal + discount)}</span>
        </div>
        <div className="flex justify-between text-[11px] mt-0.5" style={{ color: "var(--sale)" }}>
          <span>Discount</span>
          <span className="num">−{formatKRW(discount)}</span>
        </div>
        <div className="flex items-baseline justify-between mt-2 mb-2.5">
          <span className="text-[13px] font-bold">Total</span>
          <span className="text-[22px] font-extrabold num" style={{ letterSpacing: "-0.02em" }}>
            {formatKRW(total)}
          </span>
        </div>
        <button
          className="btn btn-primary w-full"
          disabled={selectedItems.length === 0}
          onClick={() => {
            const ids = selectedItems.map((i) => i.id).join(",");
            router.push(`/checkout?items=${ids}`);
          }}
        >
          Checkout · {selectedItems.length} item{selectedItems.length !== 1 ? "s" : ""}
        </button>
      </div>
    </>
  );
}
