"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/lib/icons";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ui/product-card";

const RECENT = ["Airpods Pro", "OLED monitor", "mechanical keyboard", "SSD 2TB"];
const TRENDING = [
  "noise canceling earbuds",
  "4K OLED",
  "ultralight laptop",
  "gaming mouse",
  "dawn delivery",
];

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState("relevance");
  const [onlyDawn, setOnlyDawn] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = PRODUCTS.filter((p) => !onlyDawn || p.dawn);
  const showResults = q.length > 0;

  return (
    <div className="flex flex-col flex-1 min-h-screen" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      <div
        className="sticky top-0 z-20 flex items-center gap-3 px-4 bg-[var(--bg)]"
        style={{ height: 48, borderBottom: "1px solid var(--line-2)" }}
      >
        <button onClick={() => router.back()} className="w-8 grid place-items-center" aria-label="Back">
          <Icon name="back" />
        </button>
        <div
          className="flex-1 flex items-center gap-2 px-3 text-[13px]"
          style={{ height: 38, background: "var(--bg-2)", borderRadius: 10 }}
        >
          <Icon name="search" size={16} stroke={2} color="#5A6170" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, brands…"
            className="flex-1 bg-transparent outline-none border-0 text-sm"
            style={{ color: "var(--ink-1)" }}
          />
          {q && (
            <button onClick={() => setQ("")} aria-label="Clear">
              <Icon name="close" size={14} />
            </button>
          )}
          <Icon name="mic" size={16} stroke={1.8} color="#5A6170" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {!showResults ? (
          <div className="px-4 py-4 pb-6">
            <div className="flex items-center justify-between mb-2.5">
              <div className="text-[13px] font-bold">Recent</div>
              <button className="text-[11px]" style={{ color: "var(--ink-3)" }}>
                Clear all
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {RECENT.map((r) => (
                <button key={r} className="chip line" onClick={() => setQ(r)}>
                  {r} <Icon name="close" size={12} stroke={2} />
                </button>
              ))}
            </div>
            <div className="text-[13px] font-bold mb-2.5">Trending in tech</div>
            <div className="flex flex-col">
              {TRENDING.map((t, i) => (
                <button
                  key={t}
                  onClick={() => setQ(t)}
                  className="flex items-center gap-3 py-2.5 text-left"
                >
                  <span
                    className="text-[13px] font-extrabold"
                    style={{ width: 18, color: i < 3 ? "var(--accent)" : "var(--ink-3)" }}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1 text-sm">{t}</span>
                  {i < 2 && <Icon name="fire" size={14} color="#F23648" />}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div
              className="flex items-center gap-2 px-4 py-2.5"
              style={{ borderBottom: "1px solid var(--line-2)" }}
            >
              <button
                className={`chip ${onlyDawn ? "active" : "line"}`}
                onClick={() => setOnlyDawn(!onlyDawn)}
              >
                ✦ Dawn only
              </button>
              <button className="chip line" onClick={() => setFilterOpen(true)}>
                <Icon name="filter" size={13} stroke={2} /> Filter
              </button>
              <div className="flex-1" />
              <button className="chip line" onClick={() => setFilterOpen(true)}>
                <Icon name="sort" size={13} stroke={2} /> {sort}
              </button>
            </div>
            <div className="px-4 pt-2.5 pb-1 text-[12px]" style={{ color: "var(--ink-3)" }}>
              <span className="num">{results.length.toLocaleString()}</span> results for &quot;
              <span className="font-semibold" style={{ color: "var(--ink-1)" }}>{q}</span>&quot;
            </div>
            <div className="px-4 pt-3 pb-6 grid grid-cols-2 gap-3.5">
              {results.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </>
        )}
      </div>

      {filterOpen && (
        <>
          <div
            className="fixed inset-0 z-[90] animate-fade-in"
            style={{ background: "rgba(10,12,20,0.4)" }}
            onClick={() => setFilterOpen(false)}
          />
          <div
            className="fixed left-0 right-0 bottom-0 z-[95] flex flex-col animate-slide-up"
            style={{
              background: "var(--bg)",
              borderRadius: "20px 20px 0 0",
              padding: "8px 0 12px",
              maxHeight: "85%",
            }}
          >
            <div className="mx-auto mt-2" style={{ width: 40, height: 4, borderRadius: 2, background: "var(--line)" }} />
            <div className="flex items-center px-4 pt-3 pb-2">
              <div className="text-[16px] font-extrabold flex-1">Filter & sort</div>
              <button onClick={() => setFilterOpen(false)} aria-label="Close">
                <Icon name="close" />
              </button>
            </div>
            <div className="overflow-y-auto px-4 pb-4">
              <div
                className="text-[12px] font-bold uppercase mt-2 mb-2"
                style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
              >
                Sort
              </div>
              <div className="grid gap-0">
                {["relevance", "price: low to high", "price: high to low", "newest", "rating", "most reviewed"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSort(s)}
                    className="flex items-center py-3 text-sm text-left"
                    style={{
                      borderBottom: "1px solid var(--line-2)",
                      fontWeight: sort === s ? 700 : 500,
                      color: sort === s ? "var(--accent)" : "var(--ink-1)",
                    }}
                  >
                    <span className="flex-1">{s}</span>
                    {sort === s && <Icon name="check" size={16} stroke={2.5} />}
                  </button>
                ))}
              </div>
              <div
                className="text-[12px] font-bold uppercase mt-5 mb-2.5"
                style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
              >
                Price range
              </div>
              <div className="flex gap-2.5">
                <div
                  className="flex-1 flex items-center px-3 text-[13px]"
                  style={{ height: 44, borderRadius: 10, background: "var(--bg-2)", color: "var(--ink-3)" }}
                >
                  min ₩0
                </div>
                <div
                  className="flex-1 flex items-center px-3 text-[13px]"
                  style={{ height: 44, borderRadius: 10, background: "var(--bg-2)", color: "var(--ink-3)" }}
                >
                  max ₩2,000,000
                </div>
              </div>
              <div
                className="text-[12px] font-bold uppercase mt-5 mb-2.5"
                style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
              >
                Brand
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["LUMENX", "NORA", "KIBI", "PULSE", "AVIAN", "HALO", "OKTA", "ZENO"].map((b) => (
                  <button key={b} className="chip line">
                    {b}
                  </button>
                ))}
              </div>
              <div style={{ height: 12 }} />
            </div>
            <div className="flex gap-2 p-4 safe-bottom-pad" style={{ borderTop: "1px solid var(--line-2)" }}>
              <button
                className="btn btn-line flex-1"
                onClick={() => {
                  setSort("relevance");
                  setOnlyDawn(false);
                }}
              >
                Reset
              </button>
              <button className="btn btn-primary" style={{ flex: 2 }} onClick={() => setFilterOpen(false)}>
                Show results
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
