"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/lib/icons";
import { findProduct, PRODUCTS } from "@/lib/data";
import { ReviewsBlock } from "@/components/reviews-block";

type Params = Promise<{ id: string }>;

export default function ReviewsPage({ params }: { params: Params }) {
  const { id } = use(params);
  const product = findProduct(id) ?? PRODUCTS[0];
  const router = useRouter();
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
          Reviews
        </div>
        <div style={{ width: 36 }} />
      </div>
      <div className="flex-1 overflow-y-auto">
        <ReviewsBlock product={product} />
      </div>
    </div>
  );
}
