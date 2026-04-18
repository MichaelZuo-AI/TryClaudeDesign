"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Icon } from "@/lib/icons";
import { formatKRW } from "@/lib/data";
import { useCart } from "@/lib/store";
import { Placeholder } from "@/components/ui/placeholder";

function CheckoutInner() {
  const router = useRouter();
  const search = useSearchParams();
  const allItems = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const setLastOrder = useCart((s) => s.setLastOrder);

  const ids = useMemo(() => (search.get("items") ?? "").split(",").filter(Boolean), [search]);
  const items = useMemo(
    () => (ids.length ? allItems.filter((i) => ids.includes(i.id)) : allItems),
    [allItems, ids],
  );

  const [pay, setPay] = useState<"card" | "pay" | "bank">("card");
  const [dawn, setDawn] = useState(true);
  const coupon = 5000;

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = dawn && subtotal < 50000 ? 3000 : 0;
  const total = subtotal - coupon + shipping;

  const submit = () => {
    const orderNo = "YG-2026-" + Math.floor(100000 + Math.random() * 900000);
    setLastOrder({ total, items, orderNo });
    clear();
    router.replace("/order/complete");
  };

  return (
    <div className="flex flex-col flex-1 min-h-screen">
      <div
        className="sticky top-0 z-20 flex items-center gap-3 px-4 bg-[var(--bg)]"
        style={{ height: 48, paddingTop: "env(safe-area-inset-top)", borderBottom: "1px solid var(--line-2)" }}
      >
        <button onClick={() => router.back()} className="w-9 grid place-items-center" aria-label="Back">
          <Icon name="back" />
        </button>
        <div className="text-[17px] font-bold flex-1 text-center" style={{ letterSpacing: "-0.01em" }}>
          Checkout
        </div>
        <div style={{ width: 36 }} />
      </div>

      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: "calc(100px + env(safe-area-inset-bottom))" }}>
        <div className="p-4">
          <div className="flex items-center mb-2.5">
            <div
              className="text-[12px] font-bold uppercase flex-1"
              style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
            >
              Ship to
            </div>
            <button className="text-[12px] font-semibold" style={{ color: "var(--accent)" }}>
              Change
            </button>
          </div>
          <div className="p-3.5" style={{ background: "var(--bg-2)", borderRadius: 12 }}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[14px] font-bold">Min Park</span>
              <span className="pill-tag">HOME</span>
              <span className="text-[12px] num" style={{ color: "var(--ink-3)" }}>010-3421-7788</span>
            </div>
            <div className="text-[13px] leading-snug" style={{ color: "var(--ink-2)" }}>
              Teheran-ro 134, Gangnam-gu, Seoul 06233
              <br />
              Apt 1502 — &quot;leave at door, no ring&quot;
            </div>
          </div>
        </div>

        <div className="divider-thick" />

        <div className="p-4">
          <div
            className="text-[12px] font-bold uppercase mb-2.5"
            style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
          >
            Delivery
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { k: true, t: "✦ Dawn", s: "Sat 7 AM", p: "Free" },
              { k: false, t: "Standard", s: "Mon, Apr 21", p: "Free" },
            ].map((o) => (
              <button
                key={o.t}
                onClick={() => setDawn(o.k)}
                className="p-3 text-left"
                style={{
                  borderRadius: 12,
                  border: dawn === o.k ? "1.5px solid var(--accent)" : "1.5px solid var(--line)",
                  background: dawn === o.k ? "var(--accent-soft)" : "#fff",
                }}
              >
                <div className="text-[13px] font-bold">{o.t}</div>
                <div className="text-[11px] mt-0.5" style={{ color: "var(--ink-3)" }}>{o.s}</div>
                <div className="text-[11px] font-semibold mt-1.5">{o.p}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="divider-thick" />

        <div className="p-4">
          <div
            className="text-[12px] font-bold uppercase mb-2.5"
            style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
          >
            Order ({items.length})
          </div>
          <div className="flex flex-col gap-3">
            {items.map((it) => (
              <div key={it.id} className="flex gap-2.5">
                <div style={{ width: 56 }}>
                  <Placeholder label="" radius={6} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-bold" style={{ color: "var(--ink-3)" }}>{it.brand}</div>
                  <div
                    className="text-[12px] leading-tight"
                    style={{
                      color: "var(--ink-2)",
                      display: "-webkit-box",
                      WebkitLineClamp: 1,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {it.name}
                  </div>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="text-[11px]" style={{ color: "var(--ink-3)" }}>Qty {it.qty}</span>
                    <span className="text-[13px] font-bold num">{formatKRW(it.price * it.qty)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="divider-thick" />

        <div className="p-4 flex items-center gap-2.5">
          <Icon name="coupon" color="var(--accent)" />
          <div className="flex-1">
            <div className="text-[13px] font-bold">Coupon applied</div>
            <div className="text-[11px]" style={{ color: "var(--ink-3)" }}>3 available · 1 applied</div>
          </div>
          <span className="text-[13px] font-bold num" style={{ color: "var(--sale)" }}>
            −{formatKRW(coupon)}
          </span>
          <Icon name="chevR" size={16} color="#8E96A4" />
        </div>

        <div className="divider-thick" />

        <div className="p-4">
          <div
            className="text-[12px] font-bold uppercase mb-2.5"
            style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
          >
            Payment
          </div>
          {([
            { k: "card", t: "Credit card", s: "Visa •• 4821" },
            { k: "pay", t: "yogo.pay", s: "Balance ₩128,400" },
            { k: "bank", t: "Bank transfer", s: "Shinhan · Instant" },
          ] as const).map((o) => (
            <button
              key={o.k}
              onClick={() => setPay(o.k)}
              className="flex items-center w-full py-3.5 text-left"
              style={{ borderBottom: "1px solid var(--line-2)" }}
            >
              <div
                className="mr-3"
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  border: pay === o.k ? "6px solid var(--accent)" : "2px solid var(--line)",
                }}
              />
              <div className="flex-1">
                <div className="text-[14px] font-semibold">{o.t}</div>
                <div className="text-[11px]" style={{ color: "var(--ink-3)" }}>{o.s}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="divider-thick" />

        <div className="p-4">
          <div
            className="text-[12px] font-bold uppercase mb-2.5"
            style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
          >
            Summary
          </div>
          {([
            ["Subtotal", formatKRW(subtotal)],
            ["Coupon", "−" + formatKRW(coupon), "var(--sale)"],
            ["Shipping", shipping === 0 ? "Free" : formatKRW(shipping)],
            ["Dawn fee", "Free"],
          ] as const).map(([k, v, c]) => (
            <div
              key={k}
              className="flex justify-between py-1.5 text-[13px]"
              style={{ color: c ?? "var(--ink-2)" }}
            >
              <span>{k}</span>
              <span className="num">{v}</span>
            </div>
          ))}
          <div
            className="flex justify-between items-baseline pt-3 mt-2"
            style={{ borderTop: "1px solid var(--line-2)" }}
          >
            <span className="text-[14px] font-bold">Total</span>
            <span className="text-[22px] font-extrabold num" style={{ letterSpacing: "-0.02em" }}>
              {formatKRW(total)}
            </span>
          </div>
          <div className="text-[11px] mt-1.5" style={{ color: "var(--ink-3)" }}>
            You earn{" "}
            <span className="font-bold num" style={{ color: "var(--accent)" }}>
              {Math.floor(total * 0.01).toLocaleString()} pts
            </span>
          </div>
        </div>
      </div>

      <div
        className="fixed left-0 right-0 bottom-0 z-40 px-4 pt-3"
        style={{
          background: "#fff",
          borderTop: "1px solid var(--line-2)",
          paddingBottom: "max(14px, env(safe-area-inset-bottom))",
        }}
      >
        <button className="btn btn-primary w-full" disabled={items.length === 0} onClick={submit}>
          Pay {formatKRW(total)}
        </button>
        <div className="text-[10px] text-center mt-2" style={{ color: "var(--ink-4)" }}>
          By placing this order you agree to our purchase terms.
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutInner />
    </Suspense>
  );
}
