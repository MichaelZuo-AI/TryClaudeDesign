import Link from "next/link";
import { Placeholder } from "@/components/ui/placeholder";
import type { Product } from "@/lib/data";

const BARS: [number, number][] = [
  [5, 78],
  [4, 14],
  [3, 5],
  [2, 2],
  [1, 1],
];

const REVIEWS = [
  {
    name: "j***g",
    rating: 5,
    date: "Apr 15, 2026",
    ver: "Color: Graphite",
    body: "Dawn delivery is no joke — ordered at 11 PM, had them by 6:30 AM. Sound is warm but detailed. ANC cuts ~80% of subway noise.",
    imgs: 2,
  },
  {
    name: "sarah_k",
    rating: 4,
    date: "Apr 12, 2026",
    ver: "Color: Ivory",
    body: "Great battery. Wish the case were a bit smaller. App is clean.",
    imgs: 0,
  },
  {
    name: "윤***",
    rating: 5,
    date: "Apr 10, 2026",
    ver: "Color: Graphite",
    body: "Perfect fit, tested with 4 ear tips in the box. Multipoint works flawlessly across Mac + iPhone.",
    imgs: 3,
  },
];

type Props = {
  product: Product;
  showMoreLink?: boolean;
};

export function ReviewsBlock({ product, showMoreLink = false }: Props) {
  return (
    <div className="p-4">
      <div
        className="flex gap-4 p-4"
        style={{ background: "var(--bg-2)", borderRadius: 12 }}
      >
        <div className="text-center">
          <div className="text-[36px] font-extrabold leading-none num" style={{ letterSpacing: "-0.02em" }}>
            {product.rating}
          </div>
          <div className="text-[12px] mt-1" style={{ color: "var(--warn)" }}>★★★★★</div>
          <div className="text-[10px] mt-0.5 num" style={{ color: "var(--ink-3)" }}>
            {product.reviews.toLocaleString()} reviews
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-1 justify-center">
          {BARS.map(([n, pct]) => (
            <div key={n} className="flex items-center gap-1.5">
              <span className="text-[10px] w-2.5" style={{ color: "var(--ink-3)" }}>{n}</span>
              <div className="flex-1 h-1 rounded-sm" style={{ background: "#E7E9EE" }}>
                <div className="h-full rounded-sm" style={{ width: `${pct}%`, background: "var(--warn)" }} />
              </div>
              <span className="text-[10px] w-6 text-right num" style={{ color: "var(--ink-3)" }}>{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="no-scrollbar overflow-x-auto mt-4 -mx-4 px-4">
        <div className="flex gap-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ width: 78, flexShrink: 0 }}>
              <Placeholder label="" radius={8} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        {REVIEWS.map((r, i) => (
          <div key={i} className="py-3.5" style={{ borderBottom: "1px solid var(--line-2)" }}>
            <div className="flex items-center gap-2">
              <div className="rounded-full" style={{ width: 28, height: 28, background: "var(--bg-3)" }} />
              <div className="flex-1">
                <div className="text-[12px] font-semibold">{r.name}</div>
                <div className="text-[10px]" style={{ color: "var(--ink-4)" }}>
                  {r.ver} · {r.date}
                </div>
              </div>
              <div className="text-[12px]" style={{ color: "var(--warn)" }}>
                {"★".repeat(r.rating)}
                <span style={{ color: "var(--line)" }}>{"★".repeat(5 - r.rating)}</span>
              </div>
            </div>
            <div className="text-[13px] leading-relaxed mt-2">{r.body}</div>
            {r.imgs > 0 && (
              <div className="flex gap-1.5 mt-2">
                {Array.from({ length: r.imgs }).map((_, j) => (
                  <div key={j} style={{ width: 64, height: 64 }}>
                    <Placeholder label="" radius={6} />
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-3.5 mt-2.5 text-[11px]" style={{ color: "var(--ink-3)" }}>
              <span>👍 Helpful (24)</span>
              <span>💬 Reply</span>
            </div>
          </div>
        ))}
      </div>
      {showMoreLink && (
        <Link
          href={`/reviews/${product.id}`}
          className="btn btn-line w-full mt-3 grid place-items-center"
          style={{ height: 44 }}
        >
          See all {product.reviews.toLocaleString()} reviews
        </Link>
      )}
    </div>
  );
}
