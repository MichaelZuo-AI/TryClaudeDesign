"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type Toast = { id: string; msg: string; icon?: ReactNode };

type Ctx = { push: (msg: string, opts?: { icon?: ReactNode; duration?: number }) => void };

const ToastContext = createContext<Ctx>({ push: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback<Ctx["push"]>((msg, opts = {}) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, msg, icon: opts.icon }]);
    const dur = opts.duration ?? 2200;
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), dur);
  }, []);
  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div
        className="fixed left-4 right-4 z-[100] flex flex-col gap-2 items-center pointer-events-none"
        style={{ bottom: "calc(80px + env(safe-area-inset-bottom))" }}
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-toast-in flex items-center gap-2 px-4 py-3 rounded-xl text-[13px] font-medium"
            style={{
              background: "var(--ink-1)",
              color: "#fff",
              boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
              maxWidth: "100%",
            }}
          >
            {t.icon && <span>{t.icon}</span>}
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
