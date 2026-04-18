"use client";
import { Icon } from "@/lib/icons";
import type { MouseEvent } from "react";

type Props = {
  checked: boolean;
  onChange: (v: boolean) => void;
  square?: boolean;
};

export function Checkbox({ checked, onChange, square = false }: Props) {
  return (
    <div
      className={`checkbox ${checked ? "checked" : ""} ${square ? "square" : ""}`}
      onClick={(e: MouseEvent) => {
        e.stopPropagation();
        onChange(!checked);
      }}
    >
      {checked && <Icon name="check" size={12} stroke={3} />}
    </div>
  );
}
