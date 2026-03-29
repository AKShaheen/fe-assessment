"use client"

import Link from "next/link"
import { ArrowRight, LayoutGrid, Users } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import type { DashboardStats } from "@/services/types"

// Dashboard Stats Grid component to display the dashboard metrics (active students, inactive students, graduated students, and clocked in today)
type DashboardStatsGridProps = {
  stats: DashboardStats | undefined
  isLoading?: boolean
  error?: Error | null
  /** When set, shows a CTA card beside the metrics (3+1 on large screens). */
  studentsListHref?: string
}

const metricItems = (stats: DashboardStats) =>
  [
    { label: "Active Students", value: stats.active_students, highlight: true as const },
    { label: "Inactive Students", value: stats.inactive_students, highlight: false as const },
    { label: "Graduated", value: stats.graduated_students, highlight: false as const },
    { label: "Clocked In Today", value: stats.clocked_in_today, highlight: false as const },
  ] as const

export default function DashboardStatsGrid({
  stats,
  isLoading,
  error,
  studentsListHref,
}: DashboardStatsGridProps) {
  if (error) {
    return (
      <div
        className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        role="alert"
      >
        Could not load dashboard statistics.
      </div>
    )
  }

  if (isLoading) {
    return (
      <div
        className={cn(
          "mb-6 grid gap-4",
          studentsListHref ? "grid-cols-1 xl:grid-cols-4 xl:items-stretch" : "grid-cols-1",
        )}
      >
        <div
          className={cn(
            "rounded-xl bg-stone-100 p-4 dark:bg-neutral-800",
            studentsListHref && "h-full min-h-0 xl:col-span-3",
          )}
        >
          <Skeleton className="mb-4 h-5 w-40" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-8 w-12" />
              </div>
            ))}
          </div>
        </div>
        {studentsListHref ? (
          <Skeleton className="h-full min-h-36 w-full rounded-xl xl:col-span-1" />
        ) : null}
      </div>
    )
  }

  if (!stats) return null

  const items = metricItems(stats)

  return (
    <div
      className={cn(
        "mb-6 grid gap-4",
        studentsListHref ? "grid-cols-1 xl:grid-cols-4 xl:items-stretch" : "grid-cols-1",
      )}
    >
      <Card
        className={cn(
          studentsListHref && "h-full min-h-0 xl:col-span-3",
        )}
      >
        <CardHeader className="flex flex-row flex-wrap items-center gap-2 border-b border-stone-200/80 pb-3 dark:border-neutral-700/80">
          <span className="flex size-9 items-center justify-center rounded-lg bg-stone-200/80 text-stone-700 dark:bg-neutral-700 dark:text-neutral-200">
            <LayoutGrid className="size-4" aria-hidden />
          </span>
          <div>
            <CardTitle className="text-base">Overview</CardTitle>
            <p className="mt-0.5 text-sm text-stone-600 dark:text-neutral-400">
              Enrollment and attendance at a glance
            </p>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
          {items.map((item) => (
            <div key={item.label}>
              <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">{item.label}</p>
              <p
                className={cn(
                  "mb-0 mt-1 text-[28px] font-medium tabular-nums",
                  item.highlight
                    ? "text-rose-500"
                    : "text-stone-900 dark:text-neutral-100",
                )}
              >
                {item.value}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {studentsListHref ? (
        <Card className="flex h-full min-h-0 flex-col p-4 xl:col-span-1 gap-4">
          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400">
              <Users className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-medium text-stone-900 dark:text-neutral-100">
                Manage Students
              </h3>
              <p className="mt-1 text-sm text-stone-600 dark:text-neutral-400">
                Browse, filter, and manage all students in one place.
              </p>
            </div>
          </div>
          <Link
            href={studentsListHref}
            className={cn(
              buttonVariants({ variant: "default" }),
              "mt-auto w-full justify-center gap-2",
            )}
          >
            View students
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Card>
      ) : null}
    </div>
  )
}
