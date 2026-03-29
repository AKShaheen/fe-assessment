import { Timer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StudentDetailHoursProgressCardProps = {
  pct: number;
  hasProgramHoursTarget: boolean;
  programTotalHours: number;
  progressDisplayPct: number;
  progressBarWidthPct: number;
  hoursLoggedRounded: number;
  hoursRemainingForProgram: number;
};
// Student Detail Hours Progress Card component to display the hours progress for a student
export default function StudentDetailHoursProgressCard({
  pct,
  hasProgramHoursTarget,
  programTotalHours,
  progressDisplayPct,
  progressBarWidthPct,
  hoursLoggedRounded,
  hoursRemainingForProgram,
}: StudentDetailHoursProgressCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center gap-2 border-b border-stone-200/80 pb-3 dark:border-neutral-700/80">
        <span className="flex size-9 items-center justify-center rounded-lg bg-stone-200/80 text-stone-700 dark:bg-neutral-700 dark:text-neutral-200">
          <Timer className="size-4" aria-hidden />
        </span>
        <div>
          <CardTitle className="text-base">Hours progress</CardTitle>
          <p className="mt-0.5 text-sm text-stone-600 dark:text-neutral-400">
            Completed hours toward program total
          </p>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {!hasProgramHoursTarget ? (
          <p className="text-sm text-stone-600 dark:text-neutral-400">
            Assign a program with a hours target to track progress here.
          </p>
        ) : (
          <>
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Program progress</p>
                <p
                  className={cn(
                    "mb-0 mt-1 text-[28px] font-medium tabular-nums tracking-tight",
                    pct < 50 && "text-rose-600 dark:text-rose-400",
                    pct >= 50 && pct < 100 && "text-amber-600 dark:text-amber-400",
                    pct >= 100 && "text-emerald-600 dark:text-emerald-400",
                  )}
                >
                  {progressDisplayPct}%
                </p>
              </div>
              <p className="mb-1.5 text-right text-xs leading-snug text-stone-500 dark:text-neutral-500">
                <span className="block font-medium text-stone-700 dark:text-neutral-300">
                  {programTotalHours} hr{programTotalHours !== 1 ? "s" : ""}
                </span>
                <span className="text-stone-500 dark:text-neutral-500">program total</span>
              </p>
            </div>

            <div
              className="mt-4 h-2.5 overflow-hidden rounded-full bg-stone-200 dark:bg-neutral-700"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressDisplayPct}
              aria-label={`${progressDisplayPct}% of program hours complete`}
            >
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300",
                  pct < 50 && "bg-rose-500",
                  pct >= 50 && pct < 100 && "bg-amber-500",
                  pct >= 100 && "bg-emerald-500",
                )}
                style={{ width: `${progressBarWidthPct}%` }}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-stone-200/80 pt-4 dark:border-neutral-700/80">
              <div>
                <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Hours logged</p>
                <p
                  className={cn(
                    "mb-0 mt-1 text-[28px] font-medium tabular-nums",
                    pct >= 100 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
                  )}
                >
                  {hoursLoggedRounded}
                </p>
              </div>
              <div>
                <p className="m-0 text-xs font-medium text-stone-500 dark:text-neutral-400">Remaining</p>
                <p className="mb-0 mt-1 text-[28px] font-medium tabular-nums text-stone-900 dark:text-neutral-100">
                  {hoursRemainingForProgram}
                </p>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
