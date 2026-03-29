import { z } from 'zod';
import type { StudentUpsertInput } from '@/services/studentsService';

export const STUDENT_STATUSES = ['active', 'inactive', 'graduated'] as const;

export const studentStatusSchema = z.enum(STUDENT_STATUSES);

export const studentFormSchema = z.object({
  first_name: z.string().trim().min(1, 'First name is required'),
  last_name: z.string().trim().min(1, 'Last name is required'),
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email'),
  phone: z.string().optional(),
  status: studentStatusSchema,
  program_id: z.string().optional(),
});

export type StudentFormValues = z.infer<typeof studentFormSchema>;

export const emptyStudentFormValues: StudentFormValues = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  status: 'active',
  program_id: '',
};

export function parseStudentStatus(value: string): StudentFormValues['status'] {
  const parsed = studentStatusSchema.safeParse(value);
  return parsed.success ? parsed.data : 'active';
}

export function studentToFormValues(student: {
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  status: string;
  program_id: string | null;
}): StudentFormValues {
  return {
    first_name: student.first_name,
    last_name: student.last_name,
    email: student.email,
    phone: student.phone ?? '',
    status: parseStudentStatus(student.status),
    program_id: student.program_id ?? '',
  };
}

export function formValuesToUpsert(values: StudentFormValues): StudentUpsertInput {
  return {
    first_name: values.first_name,
    last_name: values.last_name,
    email: values.email,
    phone: values.phone?.trim() ? values.phone.trim() : undefined,
    status: values.status,
    program_id: values.program_id?.trim() ? values.program_id : null,
  };
}
