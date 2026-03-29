"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getAttendanceRecords } from "@/services/attendanceService";
import type { AttendanceRecord } from "@/services/types";
import { attendanceQueryKeys } from "./queryKeys";

// Hook to fetch the attendance records for a student
export function useAttendance(
  studentId: string,
  options?: Omit<
    UseQueryOptions<AttendanceRecord[], Error>,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery({
    queryKey: attendanceQueryKeys.byStudent(studentId),
    queryFn: () => getAttendanceRecords({ student_id: studentId }),
    enabled: !!studentId,
    ...options,
  });
}
