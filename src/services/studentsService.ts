import { fetchJson } from './http';
import type { AttendanceRecord, StudentDetail, StudentWithProgram } from './types';

export type StudentsListParams = {
  status?: string;
  program_id?: string;
  search?: string;
  sort?: 'asc' | 'desc';
};

function buildQueryString(params?: StudentsListParams): string {
  if (!params) return '';
  const sp = new URLSearchParams();
  if (params.status != null && params.status !== '') sp.set('status', params.status);
  if (params.program_id != null && params.program_id !== '') sp.set('program_id', params.program_id);
  if (params.search != null && params.search !== '') sp.set('search', params.search);
  if (params.sort != null) sp.set('sort', params.sort);
  const q = sp.toString();
  return q ? `?${q}` : '';
}

export function getStudents(params?: StudentsListParams): Promise<StudentWithProgram[]> {
  return fetchJson<StudentWithProgram[]>(`/api/students${buildQueryString(params)}`);
}

export type StudentUpsertInput = {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  status?: string;
  program_id?: string | null;
};

function serializeStudentBody(data: StudentUpsertInput): string {
  return JSON.stringify({
    first_name: data.first_name,
    last_name: data.last_name,
    email: data.email,
    phone: data.phone,
    status: data.status,
    program_id: data.program_id && data.program_id !== '' ? data.program_id : undefined,
  });
}

export function createStudent(data: StudentUpsertInput): Promise<StudentWithProgram> {
  return fetchJson<StudentWithProgram>('/api/students', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: serializeStudentBody(data),
  });
}

export function updateStudent(id: string, data: StudentUpsertInput): Promise<StudentWithProgram> {
  return fetchJson<StudentWithProgram>(`/api/students/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: serializeStudentBody(data),
  });
}

export function deleteStudent(id: string): Promise<{ success: boolean }> {
  return fetchJson<{ success: boolean }>(`/api/students/${id}`, { method: 'DELETE' });
}

export function getStudentById(id: string): Promise<StudentDetail> {
  return fetchJson<StudentDetail>(`/api/students/${id}`);
}

export function clockInStudent(id: string): Promise<AttendanceRecord> {
  return fetchJson<AttendanceRecord>(`/api/students/${id}/clock-in`, { method: 'POST' });
}

export function clockOutStudent(id: string): Promise<AttendanceRecord> {
  return fetchJson<AttendanceRecord>(`/api/students/${id}/clock-out`, { method: 'POST' });
}
