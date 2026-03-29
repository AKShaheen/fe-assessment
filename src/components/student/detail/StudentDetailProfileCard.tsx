import { Check, Clock3, Copy, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { StudentDetail } from "@/services/types";
import { formatDate, formatDateTime } from "./studentDetailFormatters";

type StudentDetailProfileCardProps = {
  student: StudentDetail;
  initials: string;
  lastActivity: string | null;
  hasOpenClockInToday: boolean;
  isMutating: boolean;
  idCopied: boolean;
  onClockIn: () => void;
  onClockOut: () => void;
  onEdit: () => void;
  onCopyStudentId: (id: string) => void;
};

// Student Detail Profile Card component to display the profile information for a student
export default function StudentDetailProfileCard({
  student,
  initials,
  lastActivity,
  hasOpenClockInToday,
  isMutating,
  idCopied,
  onClockIn,
  onClockOut,
  onEdit,
  onCopyStudentId,
}: StudentDetailProfileCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 border-b border-stone-200/80 pb-3 dark:border-neutral-700/80 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-stone-200/80 text-sm font-semibold text-stone-700 dark:bg-neutral-700 dark:text-neutral-200">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <CardTitle className="text-lg leading-snug">
              {student.first_name} {student.last_name}
            </CardTitle>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {student.status === "active" ? (
            hasOpenClockInToday ? (
              <Button onClick={() => void onClockOut()} disabled={isMutating}>
                <Clock3 className="mr-2 size-4" aria-hidden />
                {isMutating ? "Processing..." : "Clock out"}
              </Button>
            ) : (
              <Button onClick={() => void onClockIn()} disabled={isMutating}>
                <Clock3 className="mr-2 size-4" aria-hidden />
                {isMutating ? "Processing..." : "Clock in"}
              </Button>
            )
          ) : null}
          <Button variant="secondary" onClick={onEdit}>
            <Pencil className="mr-2 size-4" aria-hidden />
            Edit
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
        <div>
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Registration date</p>
          <p className="mb-0 mt-1 text-base font-medium text-stone-900 dark:text-neutral-100">
            {formatDate(student.enrollment_date)}
          </p>
        </div>
        <div>
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Last activity</p>
          <p className="mb-0 mt-1 text-base font-medium text-stone-900 dark:text-neutral-100">
            {lastActivity ? formatDateTime(lastActivity) : "—"}
          </p>
        </div>
        <div className="min-w-0 sm:col-span-1">
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Student ID</p>
          <div className="mt-1 inline-flex max-w-full items-center gap-1">
            <span className="font-mono text-sm font-medium text-stone-900 dark:text-neutral-100">
              {student.id.slice(0, 8)}…
            </span>
            <Button
              type="button"
              variant="ghost"
              className="size-8 shrink-0 p-0 text-stone-500 hover:bg-stone-200/80 hover:text-stone-900 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-100"
              onClick={() => void onCopyStudentId(student.id)}
              aria-label={idCopied ? "Copied" : "Copy student ID"}
            >
              {idCopied ? (
                <Check className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
              ) : (
                <Copy className="size-4" aria-hidden />
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
