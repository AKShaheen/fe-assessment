"use client";

import { PanelLeft } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { createContext, useContext, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SidebarContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function SidebarProvider({
  children,
  defaultOpen = true,
}: {
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const value = useMemo(
    () => ({
      open,
      setOpen,
      toggle: () => setOpen((prev) => !prev),
    }),
    [open],
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider");
  }
  return context;
}

export function Sidebar({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement>) {
  const { open } = useSidebar();
  return (
    <aside
      data-state={open ? "expanded" : "collapsed"}
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 border-r border-stone-200 bg-stone-50/90 transition-[width] duration-200 md:block dark:border-neutral-800 dark:bg-neutral-900/80",
        open ? "w-64" : "w-16",
        className,
      )}
      {...props}
    >
      <div className="flex h-screen flex-col">{children}</div>
    </aside>
  );
}

export function SidebarHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const { open } = useSidebar();
  return (
    <div
      className={cn(
        "flex h-14 items-center border-b border-stone-200 px-3 dark:border-neutral-800",
        open ? "justify-between" : "justify-center",
        className,
      )}
      {...props}
    />
  );
}

export function SidebarContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex-1 overflow-hidden p-2", className)} {...props} />;
}

export function SidebarFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("border-t border-stone-100 p-2 dark:border-neutral-800", className)} {...props} />;
}

export function SidebarInset({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("min-w-0 flex-1", className)} {...props} />;
}

export function SidebarTrigger({ className }: { className?: string }) {
  const { toggle } = useSidebar();
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={toggle}
      className={cn("size-9 p-0 text-stone-600", className)}
      aria-label="Toggle sidebar"
    >
      <PanelLeft className="size-4" />
    </Button>
  );
}

export function SidebarMenu({ className, ...props }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cn("space-y-1", className)} {...props} />;
}

export function SidebarMenuItem({ className, ...props }: HTMLAttributes<HTMLLIElement>) {
  return <li className={cn("", className)} {...props} />;
}

export function SidebarMenuButton({
  className,
  isActive,
  icon,
  children,
  collapsedLabel,
  ...props
}: HTMLAttributes<HTMLButtonElement> & {
  isActive?: boolean;
  icon?: ReactNode;
  collapsedLabel?: string;
}) {
  const { open } = useSidebar();
  return (
    <button
      className={cn(
        "flex w-full cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium text-stone-700 transition-colors dark:text-neutral-300",
        "hover:bg-rose-100 hover:text-rose-500 dark:hover:bg-neutral-800",
        isActive && "bg-rose-50 text-rose-500 hover:bg-rose-100 hover:text-rose-500 dark:bg-neutral-800 dark:text-rose-400",
        className,
      )}
      title={!open ? collapsedLabel : undefined}
      {...props}
    >
      {icon ? <span className="inline-flex size-5 items-center justify-center shrink-0">{icon}</span> : null}
      {open ? <span className="truncate shrink-0">{children}</span> : null}
    </button>
  );
}
