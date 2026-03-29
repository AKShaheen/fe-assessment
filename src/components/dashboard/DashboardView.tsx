"use client";

import { BookOpen } from "lucide-react";
import { DashboardViewError, DashboardViewSkeleton } from "@/components/dashboard/DashboardStates";
import DashboardStatsGrid from "@/components/shared/DashboardStatsGrid";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDashboardStats } from "@/hooks/useDashboardStats";
import { usePrograms } from "@/hooks/usePrograms";
import type { ProgramWithCount } from "@/services/types";

// Program Status Variant
function programStatusVariant(status: string): "default" | "secondary" | "ghost" {
  if (status === "active") return "default";
  if (status === "archived") return "secondary";
  return "ghost";
}

// Program List Row
function ProgramListRow({ program }: { program: ProgramWithCount }) {
  return (
    <li>
      <div className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-medium text-stone-900 dark:text-neutral-100">{program.name}</span>
            <Badge
              variant={programStatusVariant(program.status)}
              className="border-0 bg-transparent px-0 text-[11px] font-medium capitalize leading-none dark:bg-transparent"
            >
              {program.status}
            </Badge>
          </div>
          <p
            className={
              program.description?.trim()
                ? "mt-1 line-clamp-2 text-sm leading-relaxed text-stone-600 dark:text-neutral-400"
                : "mt-1 line-clamp-2 text-sm italic leading-relaxed text-stone-400 dark:text-neutral-500"
            }
          >
            {program.description?.trim() || "No description"}
          </p>
        </div>
        <dl className="flex shrink-0 flex-row flex-wrap items-baseline gap-x-6 gap-y-1 text-sm sm:justify-end">
          <div className="flex items-baseline gap-2">
            <dt className="text-stone-500 dark:text-neutral-400">Students</dt>
            <dd className="m-0 font-medium tabular-nums text-stone-900 dark:text-neutral-100">
              {program._count.students}
            </dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-stone-500 dark:text-neutral-400">Hours</dt>
            <dd className="m-0 font-medium tabular-nums text-stone-900 dark:text-neutral-100">
              {program.total_hours}
            </dd>
          </div>
        </dl>
      </div>
    </li>
  );
}

// Programs Catalog Card
function ProgramsCatalogCard({ programs }: { programs: ProgramWithCount[] }) {
  const count = programs.length;
  return (
    <section>
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center gap-2 border-b border-stone-200/80 pb-3 dark:border-neutral-700/80">
          <span className="flex size-9 items-center justify-center rounded-lg bg-stone-200/80 text-stone-700 dark:bg-neutral-700 dark:text-neutral-200">
            <BookOpen className="size-4" aria-hidden />
          </span>
          <div>
            <CardTitle className="text-base">Programs</CardTitle>
            <p className="mt-0.5 text-sm text-stone-600 dark:text-neutral-400">
              {count} program{count === 1 ? "" : "s"} in your catalog
            </p>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          {count === 0 ? (
            <p className="py-10 text-center text-sm text-stone-600 dark:text-neutral-400">
              No programs yet. Add students and assign programs to see them here.
            </p>
          ) : (
            <ul
              className="list-none divide-y divide-stone-200/80 rounded-lg border border-stone-200/80 bg-white p-0 dark:divide-neutral-700/80 dark:border-neutral-700/80 dark:bg-neutral-900/50"
              role="list"
            >
              {programs.map((program) => (
                <ProgramListRow key={program.id} program={program} />
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

// Dashboard Main View (has stats and programs catalog)
export default function DashboardView() {
  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
    refetch: refetchStats,
  } = useDashboardStats();
  const {
    data: programs,
    isLoading: programsLoading,
    isError: programsError,
    refetch: refetchPrograms,
  } = usePrograms();

  const loading = statsLoading || programsLoading;
  const error = statsError || programsError;

  if (loading) {
    return <DashboardViewSkeleton />;
  }

  if (error) {
    return (
      <DashboardViewError
        onRetry={() => {
          void refetchStats();
          void refetchPrograms();
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <DashboardStatsGrid stats={stats} studentsListHref="/students" />
      <ProgramsCatalogCard programs={programs ?? []} />
    </div>
  );
}
