"use client";

import { use, useMemo, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/lib/icons";
import { findProduct, formatKRW, PRODUCTS } from "@/lib/data";
import { useCart } from "@/lib/store";
import { useToast } from "@/components/ui/toast";
import { Badge } from "@/components/ui/badge";
import { Placeholder } from "@/components/ui/placeholder";
import { Stepper } from "@/components/ui/stepper";
import { ReviewsBlock } from "@/components/reviews-block";

type Params = Promise<{ id: string }>;

export default function PDPPage({ params }: { params: Params }) {
  const { id } = use(params);
  const product = useMemo(() => findProduct(id) ?? PRODUCTS[0], [id]);
  const images = useMemo(
    () => [product.img, `${product.img} · angle`, `${product.img} · detail`, `${product.img} · in use`],
    [product.img],
  );

  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [buyOpen, setBuyOpen] = useState(false);
  const [tab, setTab] = useState<"info" | "spec" | "reviews" | "qa">("info");
  const [fav, setFav] = useState(false);
  const addBtnRef = useRef<HTMLButtonElement>(null);

  const router = useRouter();
  const addToCart = useCart((s) => s.add);
  const toast = useToast();

  const handleAddCart = () => {
    const rect = addBtnRef.current?.getBoundingClientRect();
    if (rect) {
      const dot = document.createElement("div");
      dot.className = "fly-dot";
      dot.style.left = `${rect.left + rect.width / 2 - 10}px`;
      dot.style.top = `${rect.top + rect.height / 2 - 10}px`;
      const targetX = window.innerWidth * 0.7;
      const targetY = window.innerHeight - 40;
      dot.style.setProperty("--fx", `${targetX - rect.left - rect.width / 2}px`);
      dot.style.setProperty("--fy", `${targetY - rect.top}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 700);
    }
    setTimeout(() => window.dispatchEvent(new CustomEvent("cart-ping")), 400);
    addToCart(product, qty);
    toast.push(`Added to cart · ${qty}`, { icon: "✓" });
    setBuyOpen(false);
  };

  return (
    <div className="flex flex-col flex-1 min-h-screen relative">
      {/* floating top bar */}
      <div
        className="fixed left-0 right-0 z-30 flex items-center gap-3 px-4 backdrop-blur"
        style={{
          top: 0,
          height: `calc(48px + env(safe-area-inset-top))`,
          paddingTop: "env(safe-area-inset-top)",
          background: "rgba(255,255,255,0.92)",
        }}
      >
        <button onClick={() => router.back()} className="w-9 h-9 grid place-items-center" aria-label="Back">
          <Icon name="back" />
        </button>
        <div className="flex-1" />
        <Link href="/search" className="w-9 h-9 grid place-items-center" aria-label="Search">
          <Icon name="search" />
        </Link>
        <button className="w-9 h-9 grid place-items-center" aria-label="Share">
          <Icon name="share" />
        </button>
        <Link href="/cart" className="w-9 h-9 grid place-items-center" aria-label="Cart">
          <Icon name="cart" />
        </Link>
      </div>

      <div className="flex-1" style={{ paddingBottom: `calc(88px + env(safe-area-inset-bottom))` }}>
        {/* carousel */}
        <div className="relative" style={{ aspectRatio: "1 / 1", background: "var(--bg-2)" }}>
          <div
            className="flex h-full"
            style={{ transform: `translateX(-${imgIdx * 100}%)`, transition: "transform .35s cubic-bezier(.2,.9,.3,1)" }}
          >
            {images.map((img, i) => (
              <div key={i} style={{ width: "100%", height: "100%", flexShrink: 0 }}>
                <Placeholder label={img} radius={0} stripe={135 + i * 20} />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 flex">
            <div className="flex-1" onClick={() => setImgIdx(Math.max(0, imgIdx - 1))} />
            <div className="flex-1" onClick={() => setImgIdx(Math.min(images.length - 1, imgIdx + 1))} />
          </div>
          <div
            className="absolute left-1/2 -translate-x-1/2 flex gap-1 num backdrop-blur"
            style={{
              bottom: 14,
              padding: "5px 10px",
              background: "rgba(10,12,20,0.55)",
              borderRadius: 999,
              fontSize: 11,
              color: "#fff",
              fontWeight: 600,
            }}
          >
            {imgIdx + 1} / {images.length}
          </div>
        </div>

        {/* title block */}
        <div className="px-4 pt-5 pb-4">
          <div className="flex items-center gap-1.5 mb-2">
            {product.dawn && <Badge kind="dawn">✦ Dawn</Badge>}
            <Badge kind="member">Members –3%</Badge>
          </div>
          <div className="prod-brand" style={{ fontSize: 12 }}>{product.brand}</div>
          <div className="text-[17px] font-bold leading-snug mt-1" style={{ letterSpacing: "-0.01em" }}>
            {product.name}
          </div>
          <div className="flex items-baseline gap-2 mt-3.5">
            <span className="text-[13px] line-through" style={{ color: "var(--ink-4)" }}>
              {formatKRW(product.was)}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[22px] font-extrabold" style={{ color: "var(--sale)" }}>{product.discount}%</span>
            <span className="text-[26px] font-extrabold num" style={{ letterSpacing: "-0.02em" }}>
              {formatKRW(product.price)}
            </span>
          </div>
          <div className="text-[11px] mt-1.5" style={{ color: "var(--ink-3)" }}>
            Members pay{" "}
            <span className="num font-bold" style={{ color: "var(--accent)" }}>
              {formatKRW(Math.round(product.price * 0.97))}
            </span>
          </div>
        </div>

        <div className="divider" />

        {/* delivery */}
        <div className="p-4 flex flex-col gap-3">
          <div className="flex gap-2.5 items-start">
            <Icon name="dawn" color="var(--dawn)" />
            <div className="flex-1">
              <div className="text-[13px] font-bold">
                Dawn delivery — arrives{" "}
                <span style={{ color: "var(--dawn)" }}>Sat, Apr 19 by 7 AM</span>
              </div>
              <div className="text-[12px] mt-1" style={{ color: "var(--ink-3)" }}>
                Order within{" "}
                <span className="font-bold" style={{ color: "var(--ink-1)" }}>5h 23m</span> · Free on orders over ₩50,000
              </div>
            </div>
            <Icon name="chevR" size={16} color="#8E96A4" />
          </div>
          <div className="flex gap-2.5 items-start">
            <Icon name="coupon" color="var(--accent)" />
            <div className="flex-1">
              <div className="text-[13px] font-bold">3 coupons available — save up to ₩18,000</div>
              <div className="text-[12px] mt-1" style={{ color: "var(--ink-3)" }}>
                Stackable with member discount
              </div>
            </div>
            <Icon name="chevR" size={16} color="#8E96A4" />
          </div>
        </div>

        <div className="divider-thick" />

        {/* tabs */}
        <div
          className="flex sticky top-0 z-10 bg-white"
          style={{ borderBottom: "1px solid var(--line-2)" }}
        >
          {[
            { k: "info", l: "Details" },
            { k: "spec", l: "Specs" },
            { k: "reviews", l: `Reviews (${product.reviews.toLocaleString()})` },
            { k: "qa", l: "Q&A" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k as "info" | "spec" | "reviews" | "qa")}
              className="flex-1 text-[13px] font-semibold"
              style={{
                height: 44,
                color: tab === t.k ? "var(--ink-1)" : "var(--ink-3)",
                borderBottom: tab === t.k ? "2px solid var(--ink-1)" : "2px solid transparent",
              }}
            >
              {t.l}
            </button>
          ))}
        </div>

        {tab === "info" && (
          <div className="p-4">
            <Placeholder label="lifestyle shot · on-desk" ratio="4 / 3" radius={12} />
            <div className="text-[20px] font-extrabold mt-5 leading-tight" style={{ letterSpacing: "-0.02em" }}>
              Hear what you&apos;ve been missing.
            </div>
            <div className="text-[13px] leading-relaxed mt-2.5" style={{ color: "var(--ink-3)" }}>
              Six-mic array, 36-hour battery, and the smoothest active noise cancellation in the category. Adaptive EQ tunes to the shape of your ears in under a second.
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-5">
              <Placeholder label="detail · drivers" ratio="1 / 1" />
              <Placeholder label="detail · case" ratio="1 / 1" />
            </div>
          </div>
        )}
        {tab === "spec" && (
          <div className="p-4">
            {[
              ["Driver", "11mm dynamic + BA tweeter"],
              ["Codecs", "LDAC, AAC, SBC"],
              ["Battery", "9h buds · 36h with case"],
              ["Charging", "USB-C · Qi wireless"],
              ["Water", "IPX5 sweat & splash"],
              ["Weight", "5.4g per earbud"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex py-3 text-[13px]"
                style={{ borderBottom: "1px solid var(--line-2)" }}
              >
                <div style={{ width: 100, color: "var(--ink-3)" }}>{k}</div>
                <div className="flex-1 font-medium">{v}</div>
              </div>
            ))}
          </div>
        )}
        {tab === "reviews" && <ReviewsBlock product={product} showMoreLink />}
        {tab === "qa" && (
          <div className="p-4">
            {[
              "Does it work with my Galaxy S24?",
              "How long does the case hold charge?",
              "Is the multipoint stable on Mac + iPhone?",
            ].map((q, i) => (
              <div key={i} className="py-3.5" style={{ borderBottom: "1px solid var(--line-2)" }}>
                <div className="text-[13px] font-semibold">Q. {q}</div>
                <div className="text-[12px] mt-1" style={{ color: "var(--ink-3)" }}>
                  2 answers · asked 3 days ago
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* sticky bottom bar */}
      <div
        className="fixed left-0 right-0 z-40 flex gap-2.5 px-4 backdrop-blur"
        style={{
          bottom: 0,
          paddingTop: 10,
          paddingBottom: `max(12px, env(safe-area-inset-bottom))`,
          background: "rgba(255,255,255,0.96)",
          borderTop: "1px solid var(--line-2)",
        }}
      >
        <button
          onClick={() => setFav(!fav)}
          className="grid place-items-center"
          style={{
            width: 48,
            height: 52,
            borderRadius: 12,
            border: "1px solid var(--line)",
            color: fav ? "var(--sale)" : "var(--ink-2)",
          }}
          aria-label={fav ? "Unfavorite" : "Favorite"}
        >
          <Icon name={fav ? "heartFill" : "heart"} size={22} />
        </button>
        <button
          ref={addBtnRef}
          className="btn btn-line flex-1 text-[14px] font-bold"
          style={{ height: 52, borderRadius: 12 }}
          onClick={() => setBuyOpen(true)}
        >
          Add to cart
        </button>
        <button className="btn btn-primary" style={{ flex: 1.2 }}>
          Buy now
        </button>
      </div>

      {buyOpen && (
        <>
          <div
            className="fixed inset-0 z-[90] animate-fade-in"
            style={{ background: "rgba(10,12,20,0.4)" }}
            onClick={() => setBuyOpen(false)}
          />
          <div
            className="fixed left-0 right-0 bottom-0 z-[95] animate-slide-up"
            style={{ background: "var(--bg)", borderRadius: "20px 20px 0 0", padding: "8px 0 12px" }}
          >
            <div
              className="mx-auto mt-2"
              style={{ width: 40, height: 4, borderRadius: 2, background: "var(--line)" }}
            />
            <div className="p-4 text-sm font-bold">Select quantity</div>
            <div
              className="px-4 pb-4 flex flex-col gap-3.5 safe-bottom-pad"
            >
              <div
                className="flex items-center gap-3 p-3"
                style={{ background: "var(--bg-2)", borderRadius: 12 }}
              >
                <div style={{ width: 60 }}>
                  <Placeholder label="" radius={8} />
                </div>
                <div className="flex-1">
                  <div className="text-[12px] font-semibold">{product.name}</div>
                  <div className="text-[14px] font-extrabold mt-1 num">{formatKRW(product.price)}</div>
                </div>
                <Stepper value={qty} onChange={setQty} />
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-[13px]" style={{ color: "var(--ink-3)" }}>Subtotal</span>
                <span className="text-[20px] font-extrabold num">{formatKRW(product.price * qty)}</span>
              </div>
              <button className="btn btn-primary w-full" onClick={handleAddCart}>
                Add to cart · {formatKRW(product.price * qty)}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
