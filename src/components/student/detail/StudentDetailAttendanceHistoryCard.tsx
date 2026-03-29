import { History } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { AttendanceRecord } from "@/services/types";
import {
  attendanceRecordStatusVariant,
  formatDate,
  formatTime,
} from "./studentDetailFormatters";

type StudentDetailAttendanceHistoryCardProps = {
  attendanceLoading: boolean;
  attendanceError: boolean;
  attendanceRecords: AttendanceRecord[];
};

// Student Detail Attendance History Card component to display the attendance history for a student
export default function StudentDetailAttendanceHistoryCard({
  attendanceLoading,
  attendanceError,
  attendanceRecords,
}: StudentDetailAttendanceHistoryCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center gap-2 border-b border-stone-200/80 pb-3 dark:border-neutral-700/80">
        <span className="flex size-9 items-center justify-center rounded-lg bg-stone-200/80 text-stone-700 dark:bg-neutral-700 dark:text-neutral-200">
          <History className="size-4" aria-hidden />
        </span>
        <div>
          <CardTitle className="text-base">Attendance history</CardTitle>
          <p className="mt-0.5 text-sm text-stone-600 dark:text-neutral-400">
            {attendanceLoading
              ? "Loading records…"
              : attendanceError
                ? "Could not load records"
                : `${attendanceRecords.length} record${attendanceRecords.length === 1 ? "" : "s"}`}
          </p>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {attendanceLoading ? (
          <div className="overflow-hidden rounded-lg border border-stone-300 dark:border-neutral-600">
            <table className="w-full min-w-[520px] table-fixed text-sm">
              <thead className="border-b border-stone-300 bg-stone-200/95 dark:border-neutral-600 dark:bg-neutral-800">
                <tr>
                  <th
                    scope="col"
                    className="px-3 py-2.5 text-left text-xs font-semibold text-stone-800 dark:text-neutral-100"
                  >
                    Date
                  </th>
                  {["Clock in", "Clock out", "Hours"].map(label => (
                    <th
                      key={label}
                      scope="col"
                      className="px-3 py-2.5 text-right text-xs font-semibold text-stone-800 dark:text-neutral-100"
                    >
                      {label}
                    </th>
                  ))}
                  <th
                    scope="col"
                    className="px-3 py-2.5 text-left text-xs font-semibold text-stone-800 dark:text-neutral-100"
                  >
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-300/90 bg-stone-50 dark:divide-neutral-600 dark:bg-neutral-950/80">
                {Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-3 py-3">
                      <Skeleton className="h-4 w-24" />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex justify-end">
                        <Skeleton className="h-4 w-14" />
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex justify-end">
                        <Skeleton className="h-4 w-14" />
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex justify-end">
                        <Skeleton className="h-4 w-10" />
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <Skeleton className="h-5 w-20 rounded-full" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : attendanceError ? (
          <div className="rounded-lg border border-dashed border-red-200/80 bg-red-50/50 px-4 py-10 text-center dark:border-red-900/50 dark:bg-red-950/20">
            <p className="text-sm font-medium text-red-800 dark:text-red-300">Could not load attendance</p>
            <p className="mt-1 text-sm text-red-700/90 dark:text-red-400/90">Try refreshing the page.</p>
          </div>
        ) : attendanceRecords.length === 0 ? (
          <div className="rounded-lg border border-dashed border-stone-200/80 bg-stone-50/40 px-4 py-12 text-center dark:border-neutral-700 dark:bg-neutral-900/30">
            <p className="text-sm font-medium text-stone-700 dark:text-neutral-300">No attendance yet</p>
            <p className="mt-1 text-sm text-stone-500 dark:text-neutral-500">
              Clock in from this profile when the student is active.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-stone-300 dark:border-neutral-600">
            <table className="w-full min-w-[520px] table-fixed text-sm">
              <thead className="border-b border-stone-300 bg-stone-200/95 dark:border-neutral-600 dark:bg-neutral-800">
                <tr>
                  <th
                    scope="col"
                    className="w-[28%] px-3 py-2.5 text-left text-xs font-semibold text-stone-800 dark:text-neutral-100"
                  >
                    Date
                  </th>
                  <th
                    scope="col"
                    className="w-[18%] px-3 py-2.5 text-right text-xs font-semibold text-stone-800 dark:text-neutral-100"
                  >
                    Clock in
                  </th>
                  <th
                    scope="col"
                    className="w-[18%] px-3 py-2.5 text-right text-xs font-semibold text-stone-800 dark:text-neutral-100"
                  >
                    Clock out
                  </th>
                  <th
                    scope="col"
                    className="w-[14%] px-3 py-2.5 text-right text-xs font-semibold text-stone-800 dark:text-neutral-100"
                  >
                    Hours
                  </th>
                  <th
                    scope="col"
                    className="w-[22%] px-3 py-2.5 text-left text-xs font-semibold text-stone-800 dark:text-neutral-100"
                  >
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-300/90 bg-stone-50 dark:divide-neutral-600 dark:bg-neutral-950/80">
                {attendanceRecords.map(record => (
                  <tr
                    key={record.id}
                    className="transition-colors hover:bg-stone-100 dark:hover:bg-neutral-800/55"
                  >
                    <td className="px-3 py-3 font-semibold text-stone-900 dark:text-neutral-100">
                      {formatDate(record.date)}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-stone-800 dark:text-neutral-200">
                      {formatTime(record.clock_in)}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-stone-800 dark:text-neutral-200">
                      {formatTime(record.clock_out)}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums font-semibold text-stone-900 dark:text-neutral-100">
                      {record.total_hours != null ? record.total_hours : "—"}
                    </td>
                    <td className="px-3 py-3">
                      <Badge variant={attendanceRecordStatusVariant(record.clock_out)} className="capitalize">
                        {record.clock_out ? "Completed" : "Open"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
