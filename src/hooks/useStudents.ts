"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import {
  getStudents,
  type StudentsListParams,
} from "@/services/studentsService";
import type { StudentWithProgram } from "@/services/types";
import { studentsQueryKeys } from "./queryKeys";

// Hook to fetch the list of students
export function useStudents(
  params?: StudentsListParams,
  options?: Omit<
    UseQueryOptions<StudentWithProgram[], Error>,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery({
    queryKey: studentsQueryKeys.list(params),
    queryFn: () => getStudents(params),
    ...options,
  });
}
