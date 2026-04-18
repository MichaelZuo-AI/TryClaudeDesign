"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/lib/icons";

type Tab = { key: string; icon: IconName; label: string; href: string; match: string };

const TABS: Tab[] = [
  { key: "home", icon: "home", label: "Home", href: "/home", match: "/home" },
  { key: "category", icon: "category", label: "Category", href: "/category", match: "/category" },
  { key: "live", icon: "live", label: "Live", href: "/live", match: "/live" },
  { key: "cart", icon: "cart", label: "Cart", href: "/cart", match: "/cart" },
  { key: "my", icon: "user", label: "My", href: "/my", match: "/my" },
];

export function TabBar() {
  const pathname = usePathname();
  const [bounce, setBounce] = useState(false);
  useEffect(() => {
    const h = () => {
      setBounce(true);
      setTimeout(() => setBounce(false), 500);
    };
    window.addEventListener("cart-ping", h);
    return () => window.removeEventListener("cart-ping", h);
  }, []);
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 backdrop-blur border-t"
      style={{
        height: `calc(64px + env(safe-area-inset-bottom))`,
        paddingBottom: "env(safe-area-inset-bottom)",
        background: "rgba(255,255,255,0.94)",
        borderColor: "var(--line-2)",
      }}
    >
      {TABS.map((t) => {
        const active = pathname.startsWith(t.match);
        return (
          <Link
            key={t.key}
            href={t.href}
            className="relative flex flex-col items-center justify-center gap-[3px] text-[10px] font-semibold"
            style={{ color: active ? "var(--ink-1)" : "var(--ink-4)" }}
          >
            {active && (
              <span
                className="absolute top-0 left-1/2 -translate-x-1/2 rounded-sm"
                style={{ width: 20, height: 2, background: "var(--ink-1)" }}
              />
            )}
            <span className={t.key === "cart" && bounce ? "cart-bounce inline-flex" : "inline-flex"}>
              <Icon name={t.icon} size={22} stroke={active ? 2.2 : 1.8} />
            </span>
            <span>{t.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
