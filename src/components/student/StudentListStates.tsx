'use client'

import { Search, UserPlus, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function StudentViewLoading() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 12 }).map((_, idx) => (
        <Card key={idx} className="flex flex-col">
          <div className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 p-5 pb-3 dark:border-neutral-700/80">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <Skeleton className="size-9 shrink-0 rounded-lg" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-5 w-36 max-w-full" />
                <div className="flex flex-wrap items-center gap-2">
                  <Skeleton className="h-4 w-28 max-w-[60%]" />
                  <Skeleton className="h-5 w-14 rounded-full" />
                </div>
              </div>
            </div>
            <div className="flex gap-0.5">
              <Skeleton className="size-8 rounded-lg" />
              <Skeleton className="size-8 rounded-lg" />
            </div>
          </div>
          <CardContent className="flex flex-1 flex-col space-y-4 p-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Skeleton className="h-3 w-20" />
                <Skeleton className="mt-2 h-8 w-12" />
                <Skeleton className="mt-2 h-3 w-16" />
              </div>
              <div>
                <Skeleton className="h-3 w-16" />
                <Skeleton className="mt-2 h-8 w-10" />
              </div>
            </div>
            <div>
              <Skeleton className="h-3 w-16" />
              <Skeleton className="mt-2 h-2 w-full rounded-full" />
            </div>
            <Skeleton className="h-9 w-full rounded-lg" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export function StudentViewError() {
  return (
    <div className="p-10 text-center text-lg text-red-600">
      Error loading students
    </div>
  )
}

function statusFilterLabel(filter: string): string {
  const labels: Record<string, string> = {
    all: 'All Status',
    active: 'Active',
    inactive: 'Inactive',
    graduated: 'Graduated',
  }
  return labels[filter] ?? filter
}

export type EmptyStudentsStateProps = {
  /** Matches the search term sent to the API (debounced). */
  searchQuery: string
  statusFilter: string
  onClearSearch: () => void
  onResetStatusFilter: () => void
  onAddStudent: () => void
}

export function EmptyStudentViewState({
  searchQuery,
  statusFilter,
  onClearSearch,
  onResetStatusFilter,
  onAddStudent,
}: EmptyStudentsStateProps) {
  const trimmedSearch = searchQuery.trim()
  const hasSearch = trimmedSearch.length > 0
  const hasStatusFilter = statusFilter !== 'all' && statusFilter !== ''

  let title: string
  let description: string
  let Icon: typeof Search

  if (hasSearch && hasStatusFilter) {
    Icon = Search
    title = 'No matches'
    description = `Nothing matches “${trimmedSearch}” among ${statusFilterLabel(statusFilter).toLowerCase()} students. Try another term, adjust the status filter in the toolbar, or clear search.`
  } else if (hasSearch) {
    Icon = Search
    title = 'No matching students'
    description = `We couldn’t find anyone matching “${trimmedSearch}”. Check spelling or try fewer characters.`
  } else if (hasStatusFilter) {
    Icon = Users
    title = `No ${statusFilterLabel(statusFilter).toLowerCase()} students`
    description = 'There are no students with this status right now. Try another status or add a new student.'
  } else {
    Icon = UserPlus
    title = 'No students yet'
    description = 'Get started by adding your first student.'
  }

  return (
    <Card className="border-dashed border-stone-300 bg-stone-50/80 dark:border-neutral-600 dark:bg-neutral-800/50">
      <CardContent className="flex flex-col items-center px-6 py-14 text-center sm:py-16">
        <div
          className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-stone-200/90 text-stone-600 dark:bg-neutral-700 dark:text-neutral-300"
          aria-hidden
        >
          <Icon className="size-7" strokeWidth={1.75} />
        </div>
        <h2 className="text-lg font-semibold tracking-tight text-stone-900 dark:text-neutral-100">{title}</h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-600 dark:text-neutral-400">{description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {hasSearch ? (
            <Button type="button" variant="secondary" onClick={onClearSearch}>
              Clear search
            </Button>
          ) : null}
          {hasStatusFilter && !hasSearch ? (
            <Button type="button" variant="secondary" onClick={onResetStatusFilter}>
              Show all statuses
            </Button>
          ) : null}
          <Button type="button" onClick={onAddStudent} className="gap-2">
            <UserPlus className="size-4" aria-hidden />
            Add student
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
