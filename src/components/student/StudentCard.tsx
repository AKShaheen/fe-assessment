"use client"

import type { MouseEvent } from "react"
import { Pencil, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getProgressPercent } from "@/lib/studentDisplay"
import { cn } from "@/lib/utils"
import type { StudentWithProgram } from "@/services/types"

function statusVariant(status: string): "default" | "destructive" | "secondary" | "ghost" {
  if (status === "active") return "default"
  if (status === "inactive") return "destructive"
  if (status === "graduated") return "secondary"
  return "ghost"
}

type StudentCardProps = {
  student: StudentWithProgram
  onView: (e: MouseEvent<HTMLButtonElement>) => void
  onEdit: (e: MouseEvent<HTMLButtonElement>) => void
  onDelete: (e: MouseEvent<HTMLButtonElement>) => void
}
// Student Card component to display a student in the student list
export default function StudentCard({ student, onView, onEdit, onDelete }: StudentCardProps) {
  const pct = getProgressPercent(student)
  const safePct = Math.min(Math.round(pct), 100)
  const totalHours = student.program?.total_hours
  const currentHours = Math.round(student.current_hours)
  const remainingHours = totalHours != null ? Math.max(totalHours - currentHours, 0) : null
  const initials = `${student.first_name[0] ?? ""}${student.last_name[0] ?? ""}`

  return (
    <Card className="group flex flex-col bg-white dark:bg-neutral-900/50 border border-stone-200/80 dark:border-neutral-700/80">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 p-5 pb-3 dark:border-neutral-700/80">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-stone-200/80 text-sm font-semibold text-stone-700 dark:bg-neutral-700 dark:text-neutral-200">
            {initials}
          </span>
          <div className="min-w-0">
            <CardTitle className="text-base leading-snug">
              {student.first_name} {student.last_name}
            </CardTitle>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="min-w-0 truncate text-sm text-stone-600 dark:text-neutral-400">
                {student.program?.name ?? "No program"}
              </span>
              <Badge
                variant={statusVariant(student.status)}
                className="shrink-0 border-0 bg-transparent px-2 py-0 text-[11px] font-medium capitalize leading-none dark:bg-transparent"
              >
                {student.status}
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-0.5 opacity-80 transition-opacity group-hover:opacity-100">
          <Button
            type="button"
            variant="ghost"
            onClick={onEdit}
            className="size-8 cursor-pointer rounded-lg p-0 text-stone-600 hover:bg-stone-200/80 dark:text-neutral-300 dark:hover:bg-neutral-700"
            aria-label={`Edit ${student.first_name} ${student.last_name}`}
          >
            <Pencil className="size-4" aria-hidden />
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={onDelete}
            className="size-8 cursor-pointer rounded-lg p-0 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
            aria-label={`Delete ${student.first_name} ${student.last_name}`}
          >
            <Trash2 className="size-4" aria-hidden />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col p-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Hours logged</p>
            <p
              className={cn(
                "mb-0 mt-1 text-[28px] font-medium tabular-nums",
                pct >= 100
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400",
              )}
            >
              {currentHours}
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-neutral-500">
              of {totalHours ?? "—"} hrs
            </p>
          </div>
          <div>
            <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Remaining</p>
            <p className="mb-0 mt-1 text-[28px] font-medium tabular-nums text-stone-900 dark:text-neutral-100">
              {remainingHours != null ? remainingHours : "—"}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Progress</p>
            <span className="text-xs font-semibold tabular-nums text-stone-700 dark:text-neutral-300">
              {safePct}%
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-neutral-700">
            <div
              className={cn("h-full rounded-full transition-all duration-300", {
                "bg-rose-500": pct < 50,
                "bg-amber-500": pct >= 50 && pct < 100,
                "bg-emerald-500": pct >= 100,
              })}
              style={{ width: `${Math.min(Math.max(pct, 0), 100)}%` }}
            />
          </div>
        </div>

        <Button
          type="button"
          variant="secondary"
          onClick={onView}
          className="mt-5 w-full"
          aria-label={`View profile for ${student.first_name} ${student.last_name}`}
        >
          View profile
        </Button>
      </CardContent>
    </Card>
  )
}
