"use client";
import { Icon } from "@/lib/icons";

type Props = {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
};

export function Stepper({ value, onChange, min = 1, max = 99 }: Props) {
  return (
    <div className="stepper">
      <button disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
        <Icon name="minus" size={14} stroke={2.2} />
      </button>
      <div className="qty">{value}</div>
      <button disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        <Icon name="plus" size={14} stroke={2.2} />
      </button>
    </div>
  );
}
