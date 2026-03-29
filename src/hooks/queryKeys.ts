import type { StudentsListParams } from '@/services/studentsService';

export const studentsQueryKeys = {
  all: ['students'] as const,
  list: (params?: StudentsListParams) => [...studentsQueryKeys.all, 'list', params] as const,
  detail: (id: string) => [...studentsQueryKeys.all, 'detail', id] as const,
};

export const programsQueryKeys = {
  all: ['programs'] as const,
  list: () => [...programsQueryKeys.all, 'list'] as const,
};

export const dashboardQueryKeys = {
  all: ['dashboard'] as const,
  stats: () => [...dashboardQueryKeys.all, 'stats'] as const,
};

export const attendanceQueryKeys = {
  all: ['attendance'] as const,
  byStudent: (studentId: string) => [...attendanceQueryKeys.all, 'by-student', studentId] as const,
};
