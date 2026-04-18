"use client";
import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/lib/icons";
import { formatKRW, type Product } from "@/lib/data";
import { Placeholder } from "./placeholder";
import { Badge } from "./badge";

type Props = {
  p: Product;
  href?: string;
};

export function ProductCard({ p, href }: Props) {
  const [fav, setFav] = useState(false);
  const link = href ?? `/product/${p.id}`;
  return (
    <Link href={link} className="flex flex-col gap-2">
      <Placeholder label={p.img}>
        <div className="absolute top-2 left-2 flex gap-1">
          {p.tag === "BEST" && <Badge kind="new">Best</Badge>}
          {p.tag === "HOT" && <Badge kind="sale">Hot</Badge>}
          {p.tag === "NEW" && <Badge kind="member">New</Badge>}
        </div>
        <button
          className="absolute bottom-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur"
          style={{ background: "rgba(255,255,255,0.85)" }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setFav(!fav);
          }}
          aria-label={fav ? "Unfavorite" : "Favorite"}
        >
          <Icon
            name={fav ? "heartFill" : "heart"}
            size={14}
            stroke={2}
            color={fav ? "#F23648" : "#5A6170"}
          />
        </button>
      </Placeholder>
      <div className="flex flex-col gap-[3px]">
        <div className="prod-brand">{p.brand}</div>
        <div className="prod-title">{p.name}</div>
        <div className="prod-price-row">
          <span className="prod-discount">{p.discount}%</span>
          <span className="prod-price num">{formatKRW(p.price)}</span>
        </div>
        <div className="prod-meta">
          {p.dawn && <Badge kind="dawn">Dawn</Badge>}
          <span className="prod-star">★ {p.rating}</span>
          <span>({p.reviews.toLocaleString()})</span>
        </div>
      </div>
    </Link>
  );
}
