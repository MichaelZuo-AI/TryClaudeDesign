"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/lib/icons";
import { CATEGORIES, PRODUCTS, formatKRW } from "@/lib/data";
import { SearchBox } from "@/components/ui/top-bar";
import { ProductCard } from "@/components/ui/product-card";
import { Placeholder } from "@/components/ui/placeholder";

export default function HomePage() {
  const [cat, setCat] = useState<string>("all");
  const featured = PRODUCTS[0];

  return (
    <>
      {/* top bar */}
      <div
        className="sticky top-0 z-20 flex items-center gap-3 px-4 bg-[var(--bg)]"
        style={{ height: 48, paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="text-[20px] font-extrabold" style={{ letterSpacing: "-0.02em" }}>
          yogo<span style={{ color: "var(--accent)" }}>.</span>
        </div>
        <SearchBox placeholder="Search earbuds, laptops, monitors…" />
        <button className="w-9 h-9 grid place-items-center relative" aria-label="Notifications">
          <Icon name="bell" stroke={1.8} />
          <span
            className="absolute top-1.5 right-1.5 rounded-full"
            style={{ width: 6, height: 6, background: "var(--sale)" }}
          />
        </button>
      </div>

      <div className="flex-1 overflow-x-hidden">
        {/* category chips */}
        <div className="no-scrollbar overflow-x-auto py-3">
          <div className="flex gap-1.5 px-4 w-max">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                className={`chip ${cat === c.key ? "active" : ""}`}
                onClick={() => setCat(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* hero promo */}
        <div className="px-4 pt-3">
          <div
            className="relative rounded-2xl overflow-hidden p-5 pb-[18px] flex flex-col gap-3.5"
            style={{ background: "linear-gradient(135deg, #0B0D12 0%, #1A2340 100%)", color: "#fff" }}
          >
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold" style={{ letterSpacing: "0.14em", color: "rgba(255,255,255,0.7)" }}>
              <span style={{ width: 14, height: 1, background: "currentColor" }} />
              WEEK 16 · APR
            </div>
            <div className="text-[22px] font-extrabold leading-tight" style={{ letterSpacing: "-0.02em" }}>
              Flagship audio,<br />
              up to <span style={{ color: "#7FA5FF" }}>32% off</span>.
            </div>
            <div className="flex items-center gap-2.5 mt-1">
              <Link
                href="/search"
                className="btn"
                style={{ background: "#fff", color: "#0B0D12", height: 34, padding: "0 14px", borderRadius: 8, fontSize: 12, fontWeight: 700 }}
              >
                Shop now →
              </Link>
              <div className="text-[11px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                ends Sun · 3d 14h left
              </div>
            </div>
            <div
              className="absolute"
              style={{
                right: -30,
                bottom: -40,
                width: 180,
                height: 180,
                borderRadius: 999,
                background: "rgba(127,165,255,0.15)",
                filter: "blur(20px)",
              }}
            />
          </div>
        </div>

        {/* dawn delivery strip */}
        <div className="px-4 pt-5 pb-2">
          <div className="flex items-end justify-between mb-2.5">
            <div>
              <div className="text-[11px] font-bold uppercase" style={{ letterSpacing: "0.12em", color: "var(--dawn)" }}>
                ✦ Dawn delivery
              </div>
              <div className="text-[17px] font-extrabold mt-0.5" style={{ letterSpacing: "-0.01em" }}>
                Order in 5h 23m — arrive by 7 AM
              </div>
            </div>
            <button className="text-xs font-semibold" style={{ color: "var(--ink-3)" }}>
              See all ›
            </button>
          </div>
          <div className="no-scrollbar overflow-x-auto -mx-4 px-4">
            <div className="flex gap-2.5">
              {PRODUCTS.filter((p) => p.dawn).map((p) => (
                <div key={p.id} style={{ width: 138, flexShrink: 0 }}>
                  <ProductCard p={p} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="divider-thick mt-4" />

        {/* daily deal */}
        <div className="px-4 pt-5 pb-2">
          <div className="flex items-baseline gap-2.5 mb-3">
            <div className="text-[17px] font-extrabold" style={{ letterSpacing: "-0.01em" }}>
              Today&apos;s deal
            </div>
            <div className="text-xs font-bold num" style={{ color: "var(--sale)" }}>
              ends in 08 : 24 : 13
            </div>
          </div>
          <Link href={`/product/${featured.id}`} className="flex gap-3.5">
            <div style={{ width: 120, flexShrink: 0 }}>
              <Placeholder label={featured.img} />
            </div>
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <div className="prod-brand">{featured.brand}</div>
                <div className="prod-title" style={{ fontSize: 14 }}>{featured.name}</div>
              </div>
              <div>
                <div className="prod-price-row">
                  <span className="prod-discount" style={{ fontSize: 18 }}>{featured.discount}%</span>
                  <span className="prod-price num" style={{ fontSize: 18 }}>{formatKRW(featured.price)}</span>
                </div>
                <div className="text-[11px] mt-1" style={{ color: "var(--ink-3)" }}>
                  ★ {featured.rating} · {featured.reviews.toLocaleString()} reviews
                </div>
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg-2)" }}>
                  <div className="h-full rounded-full" style={{ width: "72%", background: "var(--sale)" }} />
                </div>
                <div className="text-[10px] ml-2 font-semibold" style={{ color: "var(--ink-3)" }}>72% sold</div>
              </div>
            </div>
          </Link>
        </div>

        <div className="divider-thick mt-5" />

        {/* trending grid */}
        <div className="px-4 pt-5 pb-5">
          <div className="text-[17px] font-extrabold mb-3" style={{ letterSpacing: "-0.01em" }}>
            Trending now
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            {PRODUCTS.slice(1).map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </div>

        <div style={{ height: 12 }} />
      </div>
    </>
  );
}
