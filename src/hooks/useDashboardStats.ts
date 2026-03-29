"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getDashboardStats } from "@/services/dashboardStatsService";
import type { DashboardStats } from "@/services/types";
import { dashboardQueryKeys } from "./queryKeys";

// Hook to fetch the dashboard stats
export function useDashboardStats(
  options?: Omit<
    UseQueryOptions<DashboardStats, Error>,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery({
    queryKey: dashboardQueryKeys.stats(),
    queryFn: getDashboardStats,
    ...options,
  });
}
