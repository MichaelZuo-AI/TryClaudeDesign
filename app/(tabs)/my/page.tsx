"use client";

import { Icon, type IconName } from "@/lib/icons";
import { PRODUCTS } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/ui/product-card";

const STATS = [
  { k: "To pay", v: 0 },
  { k: "Preparing", v: 1 },
  { k: "Shipping", v: 0 },
  { k: "Delivered", v: 12 },
];

const QUICK: { i: IconName; l: string; v: string }[] = [
  { i: "coupon", l: "Coupons", v: "3" },
  { i: "point", l: "Points", v: "12,480" },
  { i: "heart", l: "Wishlist", v: "27" },
  { i: "ticket", l: "Vouchers", v: "1" },
];

const SETTINGS: { i: IconName; l: string; s?: string }[] = [
  { i: "map", l: "Shipping addresses", s: "3 saved" },
  { i: "cart", l: "Payment methods", s: "Visa •• 4821 · yogo.pay" },
  { i: "truck", l: "Delivery preferences", s: "Dawn by default" },
  { i: "mail", l: "Notifications", s: "Orders, drops, deals" },
  { i: "lock", l: "Privacy & security" },
  { i: "phone", l: "Customer support" },
];

export default function MyPage() {
  return (
    <>
      <div
        className="sticky top-0 z-20 flex items-center gap-3 px-4 bg-[var(--bg)]"
        style={{ height: 48, paddingTop: "env(safe-area-inset-top)", borderBottom: "1px solid var(--line-2)" }}
      >
        <div className="text-[17px] font-bold flex-1" style={{ letterSpacing: "-0.01em" }}>My</div>
        <button className="w-9 h-9 grid place-items-center" aria-label="Notifications">
          <Icon name="bell" />
        </button>
        <button className="w-9 h-9 grid place-items-center" aria-label="Menu">
          <Icon name="menu" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <div className="flex items-center gap-3.5">
            <div
              className="rounded-full"
              style={{ width: 56, height: 56, background: "linear-gradient(135deg, #7FA5FF, #1E4BFF)" }}
            />
            <div className="flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[17px] font-extrabold">Min Park</span>
                <Badge kind="member">GOLD</Badge>
              </div>
              <div className="text-[12px] mt-0.5" style={{ color: "var(--ink-3)" }}>
                <span className="font-bold num" style={{ color: "var(--accent)" }}>12,480</span> pts · Next tier 520 pts away
              </div>
            </div>
            <Icon name="chevR" size={18} color="#8E96A4" />
          </div>
          <div
            className="mt-3.5 rounded-full overflow-hidden"
            style={{ height: 5, background: "var(--bg-2)" }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: "72%", background: "linear-gradient(90deg, #7FA5FF, var(--accent))" }}
            />
          </div>
        </div>

        <div className="divider-thick" />

        <div className="p-4">
          <div className="flex justify-between items-baseline mb-3">
            <span className="text-[15px] font-extrabold">My orders</span>
            <button className="text-[12px]" style={{ color: "var(--ink-3)" }}>See all ›</button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {STATS.map((s) => (
              <div
                key={s.k}
                className="text-center"
                style={{ padding: "14px 4px", background: "var(--bg-2)", borderRadius: 10 }}
              >
                <div className="text-[22px] font-extrabold num" style={{ letterSpacing: "-0.02em" }}>
                  {s.v}
                </div>
                <div className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--ink-3)" }}>
                  {s.k}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="divider-thick" />

        <div className="p-4 grid grid-cols-4 gap-3.5">
          {QUICK.map((a) => (
            <div key={a.l} className="text-center">
              <div
                className="mx-auto grid place-items-center"
                style={{ width: 48, height: 48, borderRadius: 14, background: "var(--bg-2)" }}
              >
                <Icon name={a.i} color="var(--ink-1)" />
              </div>
              <div className="text-[11px] mt-1.5" style={{ color: "var(--ink-3)" }}>{a.l}</div>
              <div className="text-[11px] font-bold num">{a.v}</div>
            </div>
          ))}
        </div>

        <div className="divider-thick" />

        <div className="py-2">
          {SETTINGS.map((r, i, arr) => (
            <div
              key={r.l}
              className="flex items-center px-4 py-3.5"
              style={{ borderBottom: i < arr.length - 1 ? "1px solid var(--line-2)" : "none" }}
            >
              <div className="w-7 grid place-items-center">
                <Icon name={r.i} size={18} color="var(--ink-2)" />
              </div>
              <div className="flex-1 ml-2.5">
                <div className="text-[14px] font-medium">{r.l}</div>
                {r.s && <div className="text-[11px] mt-0.5" style={{ color: "var(--ink-3)" }}>{r.s}</div>}
              </div>
              <Icon name="chevR" size={16} color="#8E96A4" />
            </div>
          ))}
        </div>

        <div className="divider-thick" />
        <div className="px-4 pt-5 pb-4">
          <div className="text-[15px] font-extrabold mb-3">Recently viewed</div>
          <div className="no-scrollbar overflow-x-auto -mx-4 px-4">
            <div className="flex gap-2.5 pb-1">
              {PRODUCTS.slice(0, 5).map((p) => (
                <div key={p.id} style={{ width: 110, flexShrink: 0 }}>
                  <ProductCard p={p} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="px-4 pb-10 text-[10px] text-center" style={{ color: "var(--ink-4)" }}>
          yogo · v4.12.0 · © 2026
        </div>
      </div>
    </>
  );
}
