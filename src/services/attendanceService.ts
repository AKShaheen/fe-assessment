import { fetchJson } from "./http";
import type { AttendanceRecord } from "./types";

type AttendanceListParams = {
  student_id?: string;
  from?: string;
  to?: string;
};

function buildQueryString(params?: AttendanceListParams): string {
  if (!params) return "";
  const sp = new URLSearchParams();
  if (params.student_id) sp.set("student_id", params.student_id);
  if (params.from) sp.set("from", params.from);
  if (params.to) sp.set("to", params.to);
  const q = sp.toString();
  return q ? `?${q}` : "";
}

export function getAttendanceRecords(params?: AttendanceListParams): Promise<AttendanceRecord[]> {
  return fetchJson<AttendanceRecord[]>(`/api/attendance${buildQueryString(params)}`);
}
