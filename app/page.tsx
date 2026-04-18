"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/store";

export default function RootPage() {
  const router = useRouter();
  const onboarded = useCart((s) => s.onboarded);
  useEffect(() => {
    router.replace(onboarded ? "/home" : "/onboarding");
  }, [onboarded, router]);
  return null;
}
