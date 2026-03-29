"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { ToastManagerAddOptions } from "@base-ui/react/toast";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastInput = {
  title: string;
  description?: string;
  type?: "success" | "error" | "info";
  timeout?: number;
};

type ToastContextValue = {
  toast: (input: ToastInput) => string;
  success: (title: string, description?: string) => string;
  error: (title: string, description?: string) => string;
  info: (title: string, description?: string) => string;
  close: (id?: string) => void;
};

const toastManager = BaseToast.createToastManager();
const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const contextValue = useMemo<ToastContextValue>(() => {
    const addToast = (input: ToastInput) => {
      return toastManager.add({
        title: input.title,
        description: input.description,
        type: input.type ?? "info",
        timeout: input.timeout,
      } as ToastManagerAddOptions<object>);
    };

    return {
      toast: addToast,
      success: (title, description) =>
        addToast({
          title,
          description: description ?? "Completed successfully.",
          type: "success",
        }),
      error: (title, description) =>
        addToast({
          title,
          description: description ?? "Something went wrong. Please try again.",
          type: "error",
        }),
      info: (title, description) =>
        addToast({
          title,
          description: description ?? "Here is an update.",
          type: "info",
        }),
      close: (id) => toastManager.close(id),
    };
  }, []);

  return (
    <ToastContext.Provider value={contextValue}>
      <BaseToast.Provider toastManager={toastManager} limit={4}>
        {children}
        <ToastViewport />
      </BaseToast.Provider>
    </ToastContext.Provider>
  );
}

function ToastViewport() {
  const { toasts } = BaseToast.useToastManager();

  return (
    <BaseToast.Portal>
      <BaseToast.Viewport className="fixed bottom-4 right-4 z-60 flex w-full max-w-sm flex-col gap-2 outline-none">
        {toasts.map((toast) => (
          <BaseToast.Root key={toast.id} toast={toast} className="w-full">
            <BaseToast.Content className="rounded-xl border border-stone-200 bg-white p-3.5 shadow-md dark:border-neutral-700 dark:bg-neutral-900">
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-0.5 inline-flex shrink-0 rounded-md p-1.5",
                    toast.type === "success" &&
                      "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-500",
                    toast.type === "error" && "bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-500",
                    toast.type === "info" && "bg-stone-100 text-stone-600 dark:bg-neutral-800 dark:text-neutral-300",
                  )}
                  aria-hidden
                >
                  {toast.type === "success" ? (
                    <CheckCircle2 className="size-4.5" />
                  ) : toast.type === "error" ? (
                    <AlertCircle className="size-4.5" />
                  ) : (
                    <Info className="size-4.5" />
                  )}
                </span>
                <div className="min-w-0">
                  {toast.title ? (
                    <BaseToast.Title className="text-sm font-semibold text-stone-900 dark:text-neutral-100">
                      {toast.title}
                    </BaseToast.Title>
                  ) : null}
                  {toast.description ? (
                    <BaseToast.Description className="mt-1 text-sm text-stone-600 dark:text-neutral-300">
                      {toast.description}
                    </BaseToast.Description>
                  ) : null}
                </div>
              </div>
            </BaseToast.Content>
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
