"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

// Dashboard View Skeleton
export function DashboardViewSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-4 xl:items-stretch">
        <div className="h-full min-h-0 rounded-xl bg-stone-100 p-4 dark:bg-neutral-800 xl:col-span-3">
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
        <Skeleton className="h-full min-h-36 w-full rounded-xl xl:col-span-1" />
      </div>
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center gap-2 border-b border-stone-200/80 pb-3 dark:border-neutral-700/80">
          <Skeleton className="size-9 shrink-0 rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-4 w-64 max-w-full" />
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="divide-y divide-stone-200/80 rounded-lg border border-stone-200/80 bg-white dark:divide-neutral-700/80 dark:border-neutral-700/80 dark:bg-neutral-900/50">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-4 w-48 max-w-full" />
                  <Skeleton className="h-3 w-full max-w-md" />
                </div>
                <div className="flex gap-6">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-16" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Dashboard View Error
type DashboardViewErrorProps = {
  onRetry: () => void;
};

export function DashboardViewError({ onRetry }: DashboardViewErrorProps) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-8 text-center dark:border-neutral-700 dark:bg-neutral-900">
      <p className="font-medium text-stone-900 dark:text-neutral-100">Could not load dashboard data.</p>
      <p className="mt-1 text-sm text-stone-600 dark:text-neutral-400">
        Check your connection and try again.
      </p>
      <Button type="button" variant="secondary" className="mt-4" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}
