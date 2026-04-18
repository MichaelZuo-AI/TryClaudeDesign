"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/lib/icons";
import { formatKRW } from "@/lib/data";
import { useCart } from "@/lib/store";

export default function OrderCompletePage() {
  const router = useRouter();
  const order = useCart((s) => s.lastOrder);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setChecked(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!order) {
      const t = setTimeout(() => router.replace("/home"), 2000);
      return () => clearTimeout(t);
    }
  }, [order, router]);

  const total = order?.total ?? 0;
  const orderNo = order?.orderNo ?? "YG-2026-000000";

  return (
    <div className="flex flex-col flex-1 min-h-screen" style={{ background: "var(--bg-2)" }}>
      <div className="px-4 safe-top-pad">
        <button
          onClick={() => router.replace("/home")}
          className="w-10 h-10 grid place-items-center"
          aria-label="Close"
        >
          <Icon name="close" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-2 pb-6">
        <div className="px-4 pt-8 pb-6 text-center">
          <div
            className="mx-auto grid place-items-center rounded-full"
            style={{
              width: 72,
              height: 72,
              background: "var(--accent)",
              transform: checked ? "scale(1)" : "scale(0)",
              transition: "transform .4s cubic-bezier(.3,1.4,.5,1)",
            }}
          >
            <Icon name="check" size={36} color="#fff" stroke={3} />
          </div>
          <div
            className="text-[22px] font-extrabold mt-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            Order placed
          </div>
          <div className="text-[13px] mt-1.5 leading-snug" style={{ color: "var(--ink-3)" }}>
            Thanks, Min. We&apos;ll prep this for dawn delivery.
          </div>
        </div>

        <div className="bg-white p-4" style={{ borderRadius: 16 }}>
          <div
            className="flex items-center gap-3 pb-3.5"
            style={{ borderBottom: "1px solid var(--line-2)" }}
          >
            <Icon name="dawn" color="var(--dawn)" />
            <div className="flex-1">
              <div className="text-[14px] font-bold">
                Arrives <span style={{ color: "var(--dawn)" }}>Sat, Apr 19 by 7 AM</span>
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: "var(--ink-3)" }}>
                Dawn delivery · contactless
              </div>
            </div>
          </div>
          <div className="flex justify-between py-3 text-[13px]">
            <span style={{ color: "var(--ink-3)" }}>Order number</span>
            <span className="font-semibold num">{orderNo}</span>
          </div>
          <div className="flex justify-between pb-3 text-[13px]">
            <span style={{ color: "var(--ink-3)" }}>Paid</span>
            <span className="font-bold num">{formatKRW(total)}</span>
          </div>
          <div className="flex justify-between text-[13px]">
            <span style={{ color: "var(--ink-3)" }}>Points earned</span>
            <span className="font-bold num" style={{ color: "var(--accent)" }}>
              +{Math.floor(total * 0.01).toLocaleString()}
            </span>
          </div>
        </div>

        <div className="bg-white p-4 mt-2.5" style={{ borderRadius: 16 }}>
          <div
            className="text-[12px] font-bold uppercase mb-3.5"
            style={{ color: "var(--ink-3)", letterSpacing: "0.1em" }}
          >
            Delivery tracking
          </div>
          {[
            { t: "Order placed", s: "Apr 18 · 6:42 PM", done: true },
            { t: "Preparing for dawn dispatch", s: "Est. tonight 11 PM", done: false },
            { t: "Out for delivery", s: "Sat 5 AM", done: false },
            { t: "Delivered", s: "Sat by 7 AM", done: false },
          ].map((s, i, arr) => (
            <div
              key={i}
              className="flex gap-3 relative"
              style={{ paddingBottom: i < arr.length - 1 ? 16 : 0 }}
            >
              <div
                className="grid place-items-center rounded-full mt-0.5 flex-shrink-0"
                style={{
                  width: 18,
                  height: 18,
                  background: s.done ? "var(--accent)" : "#fff",
                  border: s.done ? "none" : "2px solid var(--line)",
                }}
              >
                {s.done && <Icon name="check" size={10} stroke={3} color="#fff" />}
              </div>
              {i < arr.length - 1 && (
                <div
                  className="absolute"
                  style={{
                    left: 8,
                    top: 22,
                    bottom: 4,
                    width: 2,
                    background: s.done ? "var(--accent)" : "var(--line-2)",
                  }}
                />
              )}
              <div>
                <div className="text-[13px] font-semibold">{s.t}</div>
                <div className="text-[11px] mt-0.5" style={{ color: "var(--ink-3)" }}>
                  {s.s}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2.5 mt-3.5">
          <Link href="/my" className="btn btn-line flex-1 grid place-items-center">
            View order
          </Link>
          <Link href="/home" className="btn btn-primary flex-1 grid place-items-center">
            Keep shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
