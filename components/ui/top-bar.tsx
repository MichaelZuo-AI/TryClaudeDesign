"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Icon } from "@/lib/icons";

type Props = {
  title?: string;
  titleLeft?: boolean;
  back?: boolean | string;
  right?: ReactNode;
  clear?: boolean;
};

export function TopBar({ title, titleLeft, back, right, clear }: Props) {
  const router = useRouter();
  const handleBack = () => {
    if (typeof back === "string") router.push(back);
    else router.back();
  };
  return (
    <div
      className="sticky top-0 z-20 flex items-center gap-3 px-4 bg-[var(--bg)]"
      style={{
        height: 48,
        borderBottom: clear ? "none" : "1px solid var(--line-2)",
        paddingTop: "env(safe-area-inset-top)",
        marginTop: 0,
      }}
    >
      {back !== undefined && back !== false && (
        <button onClick={handleBack} className="w-9 h-9 grid place-items-center -ml-1.5" aria-label="Back">
          <Icon name="back" />
        </button>
      )}
      {title && (
        <div
          className="text-[17px] font-bold flex-1"
          style={{
            letterSpacing: "-0.01em",
            textAlign: titleLeft ? "left" : "center",
          }}
        >
          {title}
        </div>
      )}
      {!title && <div className="flex-1" />}
      {right}
    </div>
  );
}

export function SearchBox({ onClick, placeholder = "Search products, brands…" }: { onClick?: () => void; placeholder?: string }) {
  return (
    <Link
      href="/search"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className="flex-1 flex items-center gap-2 px-3 text-[13px]"
      style={{ height: 38, background: "var(--bg-2)", borderRadius: 10, color: "var(--ink-3)" }}
    >
      <Icon name="search" size={16} stroke={2} color="#5A6170" />
      <span className="flex-1 truncate">{placeholder}</span>
      <Icon name="camera" size={16} stroke={1.8} color="#5A6170" />
    </Link>
  );
}
