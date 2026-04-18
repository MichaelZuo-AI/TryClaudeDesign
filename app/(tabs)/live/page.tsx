"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/lib/icons";
import { PRODUCTS, formatKRW } from "@/lib/data";
import { Placeholder } from "@/components/ui/placeholder";

const SAMPLE_MSGS = [
  { u: "hyunji", m: "wait is the discount live?", c: "#FFD166" },
  { u: "m_oh", m: "dawn delivery confirmed?", c: "#7FA5FF" },
  { u: "siwoo", m: "너무 좋네", c: "#FF6F91" },
  { u: "nova", m: "add to cart done ✓", c: "#0BA56A" },
];

export default function LivePage() {
  const router = useRouter();
  const [hearts, setHearts] = useState<number[]>([]);
  const [viewers, setViewers] = useState(3421);
  const [msgs, setMsgs] = useState([
    { u: "soyoung", m: "is this available in ivory?", c: "#FF6F91" },
    { u: "민재", m: "just bought 2 🔥", c: "#7FA5FF" },
    { u: "alex.k", m: "how is the ANC on subway?", c: "#FFD166" },
    { u: "jy_park", m: "code PLEASE", c: "#0BA56A" },
  ]);

  useEffect(() => {
    const iv = setInterval(() => {
      setViewers((v) => v + Math.floor(Math.random() * 8) - 2);
    }, 2500);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      setMsgs((m) => [...m.slice(-8), SAMPLE_MSGS[Math.floor(Math.random() * SAMPLE_MSGS.length)]]);
    }, 2300);
    return () => clearInterval(iv);
  }, []);

  const popHeart = () => {
    const id = Math.random();
    setHearts((h) => [...h, id]);
    setTimeout(() => setHearts((h) => h.filter((x) => x !== id)), 1800);
  };

  const pinned = PRODUCTS[0];

  return (
    <div className="relative flex-1 min-h-screen overflow-hidden" style={{ background: "#0B0D12" }}>
      {/* backdrop */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #1a2340 0%, #0B0D12 50%, #1A1530 100%)" }}
      >
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.02) 0 8px, transparent 8px 16px)" }}
        />
        <div
          className="absolute left-1/2 -translate-x-1/2 text-[10px]"
          style={{
            bottom: "40%",
            fontFamily: "SF Mono, ui-monospace, Menlo, monospace",
            color: "rgba(255,255,255,0.4)",
            letterSpacing: "0.1em",
          }}
        >
          live stream · host + host demoing earbuds
        </div>
      </div>

      {/* top overlay */}
      <div
        className="relative z-[5] px-4 flex items-center gap-2.5"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 10px)" }}
      >
        <button
          onClick={() => router.back()}
          className="w-9 h-9 rounded-full grid place-items-center backdrop-blur"
          style={{ background: "rgba(0,0,0,0.4)", color: "#fff" }}
          aria-label="Close"
        >
          <Icon name="close" color="#fff" />
        </button>
        <div
          className="flex-1 flex items-center gap-2 rounded-full backdrop-blur"
          style={{ background: "rgba(0,0,0,0.4)", padding: "6px 10px 6px 6px" }}
        >
          <div className="rounded-full" style={{ width: 28, height: 28, background: "#444" }} />
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-bold" style={{ color: "#fff" }}>LUMENX Official</div>
            <div className="text-[10px]" style={{ color: "rgba(255,255,255,0.7)" }}>Ha-eun + Sujin</div>
          </div>
          <button
            className="rounded-full text-[11px] font-bold"
            style={{ height: 26, padding: "0 12px", background: "#fff", color: "#0B0D12" }}
          >
            + Follow
          </button>
        </div>
        <div className="flex gap-1.5 items-center">
          <div
            className="text-[10px] font-extrabold uppercase"
            style={{ background: "var(--sale)", color: "#fff", padding: "4px 8px", borderRadius: 4, letterSpacing: "0.08em" }}
          >
            ● LIVE
          </div>
          <div
            className="text-[11px] font-semibold num backdrop-blur"
            style={{ background: "rgba(0,0,0,0.4)", color: "#fff", padding: "4px 8px", borderRadius: 4 }}
          >
            👁 {viewers.toLocaleString()}
          </div>
        </div>
      </div>

      {/* bottom overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-[5]">
        <div
          className="flex flex-col gap-1.5 px-4 pt-3 pb-2"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}
        >
          {msgs.slice(-5).map((m, i) => (
            <div key={i + m.u} className="animate-toast-in flex gap-1.5 items-start">
              <span className="text-[11px] font-bold" style={{ color: m.c }}>{m.u}</span>
              <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.9)" }}>{m.m}</span>
            </div>
          ))}
        </div>

        <div className="px-4 py-2">
          <Link
            href={`/product/${pinned.id}`}
            className="flex items-center gap-2.5 p-2"
            style={{
              background: "rgba(255,255,255,0.95)",
              borderRadius: 12,
              boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            }}
          >
            <div style={{ width: 50, height: 50, flexShrink: 0 }}>
              <Placeholder label="" radius={6} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex gap-1 mb-0.5">
                <span className="pill-tag" style={{ background: "#FFE9EC", color: "var(--sale)" }}>LIVE ONLY</span>
              </div>
              <div
                className="text-[11px] font-semibold leading-tight"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {pinned.name}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-[12px] font-extrabold" style={{ color: "var(--sale)" }}>32%</span>
                <span className="text-[12px] font-extrabold num">{formatKRW(169000)}</span>
              </div>
            </div>
            <button
              className="btn text-[12px] font-bold"
              style={{ background: "var(--sale)", color: "#fff", height: 36, padding: "0 14px", borderRadius: 8 }}
            >
              Buy
            </button>
          </Link>
        </div>

        <div
          className="flex gap-2 items-center px-4 pt-2"
          style={{ paddingBottom: "calc(14px + env(safe-area-inset-bottom))" }}
        >
          <div
            className="flex-1 flex items-center rounded-full text-[12px] px-3.5"
            style={{
              height: 36,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "rgba(255,255,255,0.6)",
            }}
          >
            Say something…
          </div>
          <button
            className="w-9 h-9 rounded-full grid place-items-center"
            style={{ background: "rgba(255,255,255,0.15)" }}
            aria-label="Gift"
          >
            <Icon name="gift" size={18} color="#fff" />
          </button>
          <button
            onClick={popHeart}
            className="w-9 h-9 rounded-full grid place-items-center relative"
            style={{ background: "rgba(255,255,255,0.15)" }}
            aria-label="Heart"
          >
            <Icon name="heartFill" size={18} color="#FF5B8A" />
            {hearts.map((id, i) => (
              <span
                key={id}
                className="absolute pointer-events-none"
                style={{
                  left: 8,
                  bottom: 8,
                  color: "#FF5B8A",
                  fontSize: 16 + (i % 3) * 4,
                  animation: "heart-float 1.8s ease-out forwards",
                }}
              >
                ♥
              </span>
            ))}
          </button>
        </div>
      </div>
    </div>
  );
}
