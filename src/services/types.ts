export type StudentProgramSummary = {
  id: string;
  name: string;
  total_hours: number;
};

export type StudentWithProgram = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  status: string;
  program_id: string | null;
  current_hours: number;
  program: StudentProgramSummary | null;
};

export type AttendanceStudentSummary = {
  id: string;
  first_name: string;
  last_name: string;
};

export type AttendanceRecord = {
  id: string;
  student_id: string;
  date: string;
  clock_in: string;
  clock_out: string | null;
  total_hours: number | null;
  notes: string | null;
  created_at: string;
  student: AttendanceStudentSummary;
};

export type StudentDetail = StudentWithProgram & {
  enrollment_date: string;
  created_at: string;
  updated_at: string;
  attendance_records: AttendanceRecord[];
};

export type ProgramWithCount = {
  id: string;
  name: string;
  description: string | null;
  total_hours: number;
  status: string;
  created_at: string;
  updated_at: string;
  _count: { students: number };
};

export type DashboardStats = {
  total_students: number;
  active_students: number;
  graduated_students: number;
  inactive_students: number;
  active_programs: number;
  clocked_in_today: number;
};
