"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, PRODUCTS, formatKRW } from "@/lib/data";
import { Icon } from "@/lib/icons";
import { Placeholder } from "@/components/ui/placeholder";

export default function CategoryPage() {
  const [cat, setCat] = useState<string>("audio");

  return (
    <>
      <div
        className="sticky top-0 z-20 flex items-center gap-3 px-4 bg-[var(--bg)]"
        style={{ height: 48, paddingTop: "env(safe-area-inset-top)", borderBottom: "1px solid var(--line-2)" }}
      >
        <div className="text-[17px] font-bold flex-1" style={{ letterSpacing: "-0.01em" }}>Category</div>
        <Link href="/search" className="w-9 h-9 grid place-items-center" aria-label="Search">
          <Icon name="search" />
        </Link>
        <Link href="/cart" className="w-9 h-9 grid place-items-center" aria-label="Cart">
          <Icon name="cart" />
        </Link>
      </div>
      <div className="flex flex-1 min-h-0">
        {/* left rail */}
        <div
          className="flex flex-col flex-shrink-0 py-1"
          style={{ width: 96, background: "var(--bg-2)" }}
        >
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className="text-left text-[12px]"
              style={{
                height: 56,
                padding: "0 10px",
                fontWeight: cat === c.key ? 700 : 500,
                color: cat === c.key ? "var(--ink-1)" : "var(--ink-3)",
                background: cat === c.key ? "#fff" : "transparent",
                borderLeft: cat === c.key ? "2px solid var(--accent)" : "2px solid transparent",
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
        {/* right pane */}
        <div className="flex-1 p-3.5 overflow-auto">
          <div className="text-[15px] font-extrabold mb-2.5">
            {CATEGORIES.find((c) => c.key === cat)?.label}
          </div>
          <div className="grid grid-cols-2 gap-2.5 mb-4">
            {["Earbuds", "Headphones", "Speakers", "Studio", "Mic", "DAC"].map((s) => (
              <div
                key={s}
                className="relative overflow-hidden"
                style={{
                  aspectRatio: "1 / 1",
                  borderRadius: 10,
                  backgroundImage: "repeating-linear-gradient(135deg, #EEF1F6 0 8px, #E5E9F0 8px 16px)",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: 8,
                }}
              >
                <div className="text-[11px] font-bold">{s}</div>
              </div>
            ))}
          </div>
          <div
            className="text-[12px] font-bold mb-2 uppercase"
            style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
          >
            Top in category
          </div>
          <div className="flex flex-col gap-3.5">
            {PRODUCTS.slice(0, 4).map((p) => (
              <Link key={p.id} href={`/product/${p.id}`} className="flex gap-2.5">
                <div style={{ width: 80, flexShrink: 0 }}>
                  <Placeholder label="" radius={8} />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <div className="prod-brand" style={{ fontSize: 10 }}>{p.brand}</div>
                  <div className="prod-title" style={{ fontSize: 12 }}>{p.name}</div>
                  <div className="prod-price-row">
                    <span className="prod-discount" style={{ fontSize: 13 }}>{p.discount}%</span>
                    <span className="prod-price num" style={{ fontSize: 13 }}>{formatKRW(p.price)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
