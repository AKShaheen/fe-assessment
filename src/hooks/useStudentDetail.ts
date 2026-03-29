'use client';

import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { getStudentById } from '@/services/studentsService';
import type { StudentDetail } from '@/services/types';
import { studentsQueryKeys } from './queryKeys';

export function useStudentDetail(
  studentId: string,
  options?: Omit<UseQueryOptions<StudentDetail, Error>, 'queryKey' | 'queryFn'>,
) {
  return useQuery({
    queryKey: studentsQueryKeys.detail(studentId),
    queryFn: () => getStudentById(studentId),
    enabled: !!studentId,
    ...options,
  });
}
