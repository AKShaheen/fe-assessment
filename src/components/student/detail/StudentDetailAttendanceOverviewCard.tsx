import { BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type StudentDetailAttendanceOverviewCardProps = {
  attendanceCount: number;
  completedAttendanceCount: number;
  inProgressAttendanceCount: number;
  avgHours: string;
};

// Student Detail Attendance Overview Card component to display the attendance overview for a student
export default function StudentDetailAttendanceOverviewCard({
  attendanceCount,
  completedAttendanceCount,
  inProgressAttendanceCount,
  avgHours,
}: StudentDetailAttendanceOverviewCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center gap-2 border-b border-stone-200/80 pb-3 dark:border-neutral-700/80">
        <span className="flex size-9 items-center justify-center rounded-lg bg-stone-200/80 text-stone-700 dark:bg-neutral-700 dark:text-neutral-200">
          <BarChart3 className="size-4" aria-hidden />
        </span>
        <div>
          <CardTitle className="text-base">Attendance overview</CardTitle>
          <p className="mt-0.5 text-sm text-stone-600 dark:text-neutral-400">
            Sessions, averages, and open clocks at a glance
          </p>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
        <div>
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Attendance records</p>
          <p className="mb-0 mt-1 text-[28px] font-medium tabular-nums text-rose-500">{attendanceCount}</p>
        </div>
        <div>
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Completed sessions</p>
          <p className="mb-0 mt-1 text-[28px] font-medium tabular-nums text-stone-900 dark:text-neutral-100">
            {completedAttendanceCount}
          </p>
        </div>
        <div>
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">In progress</p>
          <p className="mb-0 mt-1 text-[28px] font-medium tabular-nums text-stone-900 dark:text-neutral-100">
            {inProgressAttendanceCount}
          </p>
        </div>
        <div>
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Avg hours / session</p>
          <p className="mb-0 mt-1 text-[28px] font-medium tabular-nums text-stone-900 dark:text-neutral-100">
            {avgHours}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
