import type { ReactNode } from "react";

type Kind = "dawn" | "sale" | "new" | "member";

export function Badge({ kind, children }: { kind: Kind; children: ReactNode }) {
  const map: Record<Kind, string> = {
    dawn: "badge-dawn",
    sale: "badge-sale",
    new: "badge-new",
    member: "badge-member",
  };
  return <span className={`badge ${map[kind]}`}>{children}</span>;
}
