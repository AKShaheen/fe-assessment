"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users } from "lucide-react";
import type { ReactNode } from "react";
import { PageTransition } from "@/components/layout/page-transition";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

// Sidebar Logo
function SidebarBrand() {
  const { open } = useSidebar();

  if (open) {
    return (
      <>
        <span className="shrink-0 px-2 text-sm font-medium text-stone-900 dark:text-neutral-100">Bella SMS</span>
        <SidebarTrigger />
      </>
    );
  }

  return (
    <div className="group relative">
      <div className="flex size-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-xs font-medium text-stone-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200">
        B
      </div>
      <SidebarTrigger
        className={cn(
          "absolute inset-0 size-9 bg-white/95 opacity-0 transition-opacity duration-150",
          "dark:bg-neutral-950/95",
          "group-hover:opacity-100",
        )}
      />
    </div>
  );
}

// Sidebar Theme Toggle
function SidebarThemeToggle() {
  const { open } = useSidebar();
  return <ThemeToggle collapsed={!open} />;
}

// Mobile Top Navigation
function MobileTopNav({ pathname }: { pathname: string }) {
  const navLinkClass = (active: boolean) =>
    cn(
      "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
      active
        ? "bg-rose-50 text-rose-600 dark:bg-neutral-800 dark:text-rose-400"
        : "text-stone-700 hover:bg-stone-100 dark:text-neutral-300 dark:hover:bg-neutral-800",
    );

  return (
    <header
      className={cn(
        "sticky inset-0 z-40 -mx-4 mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/90 bg-white/95 px-2 py-2 backdrop-blur-sm sm:-mx-6 sm:px-3 md:hidden dark:border-neutral-800/90 dark:bg-neutral-900/95",
      )}
    >
      <span className="shrink-0 px-1 text-sm font-semibold text-stone-900 dark:text-neutral-100">Bella SMS</span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-1 sm:gap-2">
        <nav className="flex flex-wrap items-center gap-0.5" aria-label="Primary">
          <Link href="/" className={navLinkClass(pathname === "/")}>
            Dashboard
          </Link>
          <Link href="/students" className={navLinkClass(pathname.startsWith("/students"))}>
            Students
          </Link>
        </nav>
        <ThemeToggle collapsed />
      </div>
    </header>
  );
}

// App shell container (includes sidebar and main content)
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar>
          <SidebarHeader>
            <SidebarBrand />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <Link href="/">
                  <SidebarMenuButton
                    isActive={pathname === "/"}
                    icon={<Home className="size-4" />}
                    collapsedLabel="Dashboard"
                  >
                    Dashboard
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/students">
                  <SidebarMenuButton
                    isActive={pathname.startsWith("/students")}
                    icon={<Users className="size-4" />}
                    collapsedLabel="Students"
                  >
                    Students
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarThemeToggle />
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="h-screen min-w-0 overflow-y-auto overflow-x-hidden">
          <main className="min-h-full bg-white p-4 sm:p-6 dark:bg-neutral-900">
            <MobileTopNav pathname={pathname} />
            <PageTransition>{children}</PageTransition>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
