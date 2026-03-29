"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getPrograms } from "@/services/programsService";
import type { ProgramWithCount } from "@/services/types";
import { programsQueryKeys } from "./queryKeys";

// Hook to fetch the list of programs
export function usePrograms(
  options?: Omit<
    UseQueryOptions<ProgramWithCount[], Error>,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery({
    queryKey: programsQueryKeys.list(),
    queryFn: getPrograms,
    ...options,
  });
}
