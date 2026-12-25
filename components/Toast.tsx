"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X, type LucideIcon } from "lucide-react";
import { easeOutSoft } from "@/lib/motion";

export type ToastType = "success" | "error" | "info";

type ToastItem = { id: number; type: ToastType; message: string };

/** Shows a short notification; it closes by itself after a few seconds. */
export type ShowToast = (message: string, type?: ToastType) => void;

const ToastContext = createContext<ShowToast | null>(null);

const AUTO_CLOSE_MS = 4500;
const MAX_VISIBLE = 3;

const look: Record<ToastType, { icon: LucideIcon; box: string; icon_: string }> = {
  success: { icon: CheckCircle2, box: "border-emerald-700/60 bg-emerald-950/90", icon_: "text-emerald-400" },
  error: { icon: AlertCircle, box: "border-red-800/60 bg-red-950/90", icon_: "text-red-400" },
  info: { icon: Info, box: "border-sky-800/60 bg-slate-900/95", icon_: "text-sky-400" },
};

export function useToast(): ShowToast {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast must be used inside <ToastProvider>");
  return show;
}

/**
 * Toast notifications created from JavaScript: any client component calls `useToast()`
 * and passes a message. Toasts stack in the top-right corner, animate in and out,
 * and close on a timer or with the × button.
 */
export function ToastProvider({ children, closeLabel }: { children: ReactNode; closeLabel: string }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const show = useCallback<ShowToast>(
    (message, type = "info") => {
      const id = ++nextId.current;
      setToasts((list) => [...list.slice(-(MAX_VISIBLE - 1)), { id, type, message }]);
      window.setTimeout(() => dismiss(id), AUTO_CLOSE_MS);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="pointer-events-none fixed inset-x-4 top-20 z-60 flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6 sm:w-96 lg:top-24">
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const { icon: Icon, box, icon_ } = look[t.type];
            return (
              <motion.div
                key={t.id}
                layout
                role={t.type === "error" ? "alert" : "status"}
                className={`pointer-events-auto flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-sm text-slate-100 shadow-xl shadow-black/40 backdrop-blur-md ${box}`}
                initial={{ opacity: 0, x: 40, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, scale: 0.96 }}
                transition={{ duration: 0.3, ease: easeOutSoft }}
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${icon_}`} aria-hidden />
                <p className="flex-1 leading-relaxed">{t.message}</p>
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  className="-m-1 rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
                  aria-label={closeLabel}
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
