import type { ReactNode } from "react";
import { TabBar } from "@/components/ui/tab-bar";

export default function TabsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col flex-1 min-h-screen">
      <div className="flex-1 flex flex-col" style={{ paddingBottom: "calc(64px + env(safe-area-inset-bottom))" }}>
        {children}
      </div>
      <TabBar />
    </div>
  );
}
