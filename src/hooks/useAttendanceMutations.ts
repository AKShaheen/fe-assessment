"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clockInStudent, clockOutStudent } from "@/services/studentsService";
import {
  attendanceQueryKeys,
  dashboardQueryKeys,
  studentsQueryKeys,
} from "./queryKeys";

// Hook to clock in and out a student
export function useAttendanceMutations(studentId: string) {
  const queryClient = useQueryClient();

  const invalidateRelated = () => {
    void queryClient.invalidateQueries({
      queryKey: attendanceQueryKeys.byStudent(studentId),
    });
    void queryClient.invalidateQueries({
      queryKey: studentsQueryKeys.detail(studentId),
    });
    void queryClient.invalidateQueries({ queryKey: studentsQueryKeys.all });
    void queryClient.invalidateQueries({
      queryKey: dashboardQueryKeys.stats(),
    });
  };

  const clockInMutation = useMutation({
    mutationFn: () => clockInStudent(studentId),
    onSettled: invalidateRelated,
  });

  const clockOutMutation = useMutation({
    mutationFn: () => clockOutStudent(studentId),
    onSettled: invalidateRelated,
  });

  return {
    clockInMutation,
    clockOutMutation,
    isMutating: clockInMutation.isPending || clockOutMutation.isPending,
  };
}
