"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/lib/icons";
import { useCart } from "@/lib/store";
import { Placeholder } from "@/components/ui/placeholder";

const SLIDES = [
  { t: "Tech, delivered by dawn.", s: "Order by midnight, unbox by 7 AM. Free on orders over ₩50,000.", stripe: 135 },
  { t: "Every spec. Every review.", s: "Verified buyer reviews, side-by-side comparisons, price history.", stripe: 90 },
  { t: "Members save more.", s: "Tier pricing, stackable coupons, and exclusive early drops.", stripe: 45 },
] as const;

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState("");
  const router = useRouter();
  const setOnboarded = useCart((s) => s.setOnboarded);

  const finish = () => {
    setOnboarded(true);
    router.replace("/home");
  };

  if (step < 3) {
    const sl = SLIDES[step];
    return (
      <div className="flex flex-col flex-1 min-h-screen bg-white" style={{ paddingTop: "env(safe-area-inset-top)" }}>
        <div className="flex items-center gap-1 px-4 py-2">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-full"
              style={{ height: 3, background: i <= step ? "var(--ink-1)" : "var(--line)" }}
            />
          ))}
          <button className="text-xs ml-3" style={{ color: "var(--ink-3)" }} onClick={() => setStep(3)}>
            Skip
          </button>
        </div>
        <div className="flex-1 flex flex-col px-6 pt-5">
          <Placeholder label={`illustration · slide ${step + 1}`} ratio="4 / 5" stripe={sl.stripe} radius={20} />
          <div className="mt-8">
            <div className="text-[28px] font-extrabold leading-[1.15]" style={{ letterSpacing: "-0.02em" }}>
              {sl.t}
            </div>
            <div className="mt-3 text-sm leading-relaxed" style={{ color: "var(--ink-3)" }}>
              {sl.s}
            </div>
          </div>
        </div>
        <div className="px-4 pt-4 pb-6 safe-bottom-pad">
          <button className="btn btn-primary w-full" onClick={() => setStep(step + 1)}>
            {step < 2 ? "Next" : "Get started"}
          </button>
        </div>
      </div>
    );
  }

  // Login step
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      <div className="px-4 py-2">
        <button onClick={() => setStep(0)} className="w-10 h-10 grid place-items-center" aria-label="Back">
          <Icon name="back" />
        </button>
      </div>
      <div className="flex-1 px-6 pt-6">
        <div className="text-[26px] font-extrabold" style={{ letterSpacing: "-0.02em" }}>
          Sign in or sign up
        </div>
        <div className="text-[13px] mt-2" style={{ color: "var(--ink-3)" }}>
          Enter your mobile number to continue.
        </div>

        <div className="mt-8 flex gap-2">
          <div
            className="grid place-items-center text-sm font-semibold"
            style={{ width: 80, height: 52, borderRadius: 12, background: "var(--bg-2)" }}
          >
            +82 ▾
          </div>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))}
            placeholder="010 0000 0000"
            inputMode="numeric"
            className="flex-1 outline-none border-0 num"
            style={{
              height: 52,
              borderRadius: 12,
              background: "var(--bg-2)",
              padding: "0 16px",
              fontSize: 15,
              letterSpacing: "0.02em",
            }}
          />
        </div>

        <div className="mt-5 text-xs leading-relaxed" style={{ color: "var(--ink-4)" }}>
          By continuing you agree to our{" "}
          <span className="underline" style={{ color: "var(--ink-2)" }}>Terms</span> and{" "}
          <span className="underline" style={{ color: "var(--ink-2)" }}>Privacy Policy</span>.
        </div>

        <div className="mt-8 mb-5 flex items-center gap-3">
          <div className="flex-1 h-px" style={{ background: "var(--line)" }} />
          <span className="text-[11px]" style={{ color: "var(--ink-4)", letterSpacing: "0.1em" }}>
            OR CONTINUE WITH
          </span>
          <div className="flex-1 h-px" style={{ background: "var(--line)" }} />
        </div>
        <div className="flex flex-col gap-2.5">
          {[
            { n: "Apple", bg: "#000", c: "#fff" },
            { n: "Email", bg: "var(--bg-2)", c: "var(--ink-1)" },
            { n: "Passkey", bg: "var(--bg-2)", c: "var(--ink-1)" },
          ].map((o) => (
            <button
              key={o.n}
              className="btn w-full"
              style={{ background: o.bg, color: o.c, height: 48, borderRadius: 12, fontSize: 14 }}
              onClick={finish}
            >
              Continue with {o.n}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4 pb-6 safe-bottom-pad">
        <button className="btn btn-primary w-full" disabled={phone.length < 10} onClick={finish}>
          Continue
        </button>
      </div>
    </div>
  );
}
