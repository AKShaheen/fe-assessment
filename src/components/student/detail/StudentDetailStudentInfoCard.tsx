import { IdCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { StudentDetail } from "@/services/types";
import { formatDate, statusVariant } from "./studentDetailFormatters";

type StudentDetailStudentInfoCardProps = {
  student: StudentDetail;
};

// Student Detail Student Info Card component to display the student information for a student
export default function StudentDetailStudentInfoCard({ student }: StudentDetailStudentInfoCardProps) {
  return (
    <Card className="lg:col-span-2">
      <CardHeader className="flex flex-row flex-wrap items-center gap-2 border-b border-stone-200/80 pb-3 dark:border-neutral-700/80">
        <span className="flex size-9 items-center justify-center rounded-lg bg-stone-200/80 text-stone-700 dark:bg-neutral-700 dark:text-neutral-200">
          <IdCard className="size-4" aria-hidden />
        </span>
        <div>
          <CardTitle className="text-base">Student information</CardTitle>
          <p className="mt-0.5 text-sm text-stone-600 dark:text-neutral-400">
            Program, contact, and enrollment details
          </p>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
        <div>
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Program</p>
          <p className="mb-0 mt-1 text-base font-medium text-stone-900 dark:text-neutral-100">
            {student.program?.name || "No program"}
          </p>
        </div>
        <div>
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Status</p>
          <div className="mt-1">
            <Badge variant={statusVariant(student.status)} className="border-0 capitalize">
              {student.status}
            </Badge>
          </div>
        </div>
        <div className="min-w-0">
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Email</p>
          <p className="mb-0 mt-1 truncate text-base font-medium text-stone-900 dark:text-neutral-100">
            {student.email}
          </p>
        </div>
        <div className="min-w-0">
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Phone</p>
          <p className="mb-0 mt-1 truncate text-base font-medium text-stone-900 dark:text-neutral-100">
            {student.phone || "—"}
          </p>
        </div>
        <div className="sm:col-span-2">
          <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Enrollment date</p>
          <p className="mb-0 mt-1 text-base font-medium text-stone-900 dark:text-neutral-100">
            {formatDate(student.enrollment_date)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
