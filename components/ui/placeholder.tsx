import type { ReactNode } from "react";

type Props = {
  label?: string;
  ratio?: string;
  stripe?: number;
  radius?: number;
  children?: ReactNode;
  className?: string;
};

export function Placeholder({ label, ratio = "1 / 1", stripe = 135, radius = 12, children, className }: Props) {
  return (
    <div
      className={`prod-img ${className ?? ""}`}
      style={{
        aspectRatio: ratio,
        borderRadius: radius,
        backgroundImage: `repeating-linear-gradient(${stripe}deg, #EEF1F6 0 10px, #E5E9F0 10px 20px)`,
      }}
    >
      {label && <div className="placeholder-label">{label}</div>}
      {children}
    </div>
  );
}
