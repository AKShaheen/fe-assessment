"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"

type StudentFiltersProps = {
  search: string
  onSearchChange: (value: string) => void
  filter: string
  onFilterChange: (value: string) => void
  sort: string
  onSortToggle: () => void
  onAddStudent: () => void
}

// Student Filters component to display the filters for the student list
export default function StudentFilters({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  sort,
  onSortToggle,
  onAddStudent,
}: StudentFiltersProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
      <Input
        placeholder="Search by name or email..."
        value={search}
        onChange={e => onSearchChange(e.target.value)}
        className="w-full md:max-w-3xs bg-white/70 dark:bg-neutral-700/40"
      />
      <div className="flex w-full flex-wrap items-center justify-end gap-3 md:w-auto md:justify-end">
        <Select
          value={filter}
          onValueChange={value => onFilterChange(value ?? "all")}
          options={[
            { value: "all", label: "All Status" },
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
            { value: "graduated", label: "Graduated" },
          ]}
          placeholder="All Status"
          className="w-[140px] shrink-0 bg-white/70 dark:bg-neutral-700/40"
        />
        <Button type="button" variant="secondary" onClick={onSortToggle} className="bg-white/70 dark:bg-neutral-700/40">
          Sort {sort === "asc" ? "↑" : "↓"}
        </Button>
        <Button type="button" variant="default" onClick={onAddStudent} className="gap-2">
          <Plus className="size-4" aria-hidden />
          Add Student
        </Button>
      </div>
    </div>
  )
}
