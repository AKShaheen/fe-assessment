"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Dialog = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;

export function DialogContent({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof BaseDialog.Popup>) {
  return (
    <BaseDialog.Portal keepMounted>
      <BaseDialog.Backdrop
        className={cn(
          "fixed inset-0 z-50 bg-black/50 transition-opacity duration-200 ease-out dark:bg-black/70",
          "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[closed]:opacity-0",
        )}
      />
      <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <BaseDialog.Popup
          className={cn(
            "w-full max-w-md rounded-xl bg-white p-6 shadow-lg transition-all duration-200 ease-out",
            "data-[starting-style]:translate-y-2 data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            "data-[ending-style]:translate-y-2 data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
            "dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-neutral-950/50",
            className,
          )}
          {...props}
        >
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export function DialogHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mb-3 space-y-1", className)}>{children}</div>;
}

export function DialogFooter({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end [&_button]:w-full [&_button]:sm:w-auto",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DialogTitle({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof BaseDialog.Title>) {
  return (
    <BaseDialog.Title className={cn("text-lg font-semibold text-gray-900 dark:text-neutral-100", className)} {...props}>
      {children}
    </BaseDialog.Title>
  );
}

export function DialogDescription({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof BaseDialog.Description>) {
  return (
    <BaseDialog.Description className={cn("text-sm text-gray-600 dark:text-neutral-400", className)} {...props}>
      {children}
    </BaseDialog.Description>
  );
}
