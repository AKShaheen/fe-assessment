"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createStudent,
  updateStudent,
  deleteStudent,
  type StudentUpsertInput,
} from "@/services/studentsService";
import {
  studentsQueryKeys,
  programsQueryKeys,
  dashboardQueryKeys,
} from "./queryKeys";

// Hook to create, update, and delete students
export function useStudentMutations() {
  const queryClient = useQueryClient();

  // Invalidate related queries when a mutation is settled
  const invalidateRelated = () => {
    void queryClient.invalidateQueries({ queryKey: studentsQueryKeys.all });
    void queryClient.invalidateQueries({ queryKey: programsQueryKeys.all });
    void queryClient.invalidateQueries({
      queryKey: dashboardQueryKeys.stats(),
    });
  };

  // Create student mutation
  const createMutation = useMutation({
    mutationFn: (data: StudentUpsertInput) => createStudent(data),
    onSettled: invalidateRelated,
  });

  // Update student mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: StudentUpsertInput }) =>
      updateStudent(id, data),
    onSettled: invalidateRelated,
  });

  // Delete student mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteStudent(id),
    onSettled: invalidateRelated,
  });

  // Check if a mutation is pending
  const saving =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending;

  return { createMutation, updateMutation, deleteMutation, saving };
}
