"use client"

import { keepPreviousData } from '@tanstack/react-query'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import StudentFilters from './StudentFilters'
import StudentList from './StudentList'
import StudentModal from './StudentModal'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useStudents } from '@/hooks/useStudents'
import { usePrograms } from '@/hooks/usePrograms'
import { useDashboardStats } from '@/hooks/useDashboardStats'
import { useStudentMutations } from '@/hooks/useStudentMutations'
import type { StudentUpsertInput } from '@/services/studentsService'
import type { StudentWithProgram } from '@/services/types'
import { parseAsString, debounce as urlDebounce, useQueryStates } from 'nuqs'
import { Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useToast } from '@/components/ui/toast'
import DashboardStatsGrid from '@/components/shared/DashboardStatsGrid'


const SEARCH_DEBOUNCE_MS = 500

export default function StudentsView() {
  const router = useRouter()
  const toast = useToast()

  const [{ search, filter, sort }, setQueries] = useQueryStates(
    {
      search: parseAsString
        .withOptions({
          limitUrlUpdates: urlDebounce(SEARCH_DEBOUNCE_MS),
        })
        .withDefault(''),
      filter: parseAsString.withDefault('all'),
      sort: parseAsString.withDefault('asc'),
    },
    {
      shallow: false,
    },
  )
  const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS)
  const [selectedStudent, setSelectedStudent] = useState<StudentWithProgram | null>(null)
  const [pendingDeleteStudent, setPendingDeleteStudent] = useState<StudentWithProgram | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editMode, setEditMode] = useState(false)

  const { data: studentsData, isLoading: isLoadingStudents, error: studentsError } = useStudents(
    filter === 'all' && !debouncedSearch.trim()
      ? undefined
      : {
          ...(filter !== 'all' ? { status: filter } : {}),
          ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
        },
    { placeholderData: keepPreviousData },
  )
  const { data: programsData, error: programsError } = usePrograms()
  const { data: statsData, isLoading: isLoadingStats, error: statsError } = useDashboardStats()
  const { createMutation, updateMutation, deleteMutation, saving } = useStudentMutations()

  const sortedStudents =
    studentsData &&
    [...studentsData].sort((a, b) => {
      const nameA = `${a.first_name} ${a.last_name}`
      const nameB = `${b.first_name} ${b.last_name}`
      if (sort === 'asc') return nameA > nameB ? 1 : -1
      return nameA < nameB ? 1 : -1
    })

  const handleDelete = async () => {
    if (!pendingDeleteStudent?.id) return
    try {
      await deleteMutation.mutateAsync(pendingDeleteStudent.id)
      toast.success(
        'Student removed',
        `${pendingDeleteStudent.first_name} ${pendingDeleteStudent.last_name} was deleted successfully.`,
      )
      setPendingDeleteStudent(null)
    } catch (error) {
      toast.error('Could not delete student', error instanceof Error ? error.message : 'Please try again.')
    }
  }

  const handleEdit = (student: StudentWithProgram) => {
    setSelectedStudent(student)
    setEditMode(true)
    setShowModal(true)
  }

  const handleUpdateStudent = async (id: string, data: StudentUpsertInput) => {
    try {
      await updateMutation.mutateAsync({ id, data })
      setShowModal(false)
      setEditMode(false)
      toast.success('Student updated', 'Changes were saved successfully.')
    } catch (error) {
      toast.error('Could not save changes', error instanceof Error ? error.message : 'Please try again.')
    }
  }

  const handleCreateStudent = async (data: StudentUpsertInput) => {
    try {
      await createMutation.mutateAsync(data)
      setShowModal(false)
      toast.success('Student added', 'The new student was created successfully.')
    } catch (e) {
      toast.error('Could not create student', e instanceof Error ? e.message : 'Please try again.')
    }
  }

  const openAddStudentModal = () => {
    setSelectedStudent(null)
    setEditMode(false)
    setShowModal(true)
  }

  return (
    <div>

      {programsError && (
        <p className="mb-4 text-sm text-red-600" role="alert">
          Could not load programs. Creating or editing a student may be limited.
        </p>
      )}

      <DashboardStatsGrid stats={statsData || undefined} isLoading={isLoadingStats} error={statsError} />

      <Card className="mb-6">
        <CardHeader className="flex flex-row flex-wrap items-center gap-2 border-b border-stone-200/80 pb-3 dark:border-neutral-700/80">
          <span className="flex size-9 items-center justify-center rounded-lg bg-stone-200/80 text-stone-700 dark:bg-neutral-700 dark:text-neutral-200">
            <Users className="size-4" aria-hidden />
          </span>
          <div>
            <CardTitle className="text-base">Students</CardTitle>
            <p className="mt-0.5 text-sm text-stone-600 dark:text-neutral-400">
              Search, filter by status, and sort your students.
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-4">
          <StudentFilters
            search={search}
            onSearchChange={value => setQueries({ search: value })}
            filter={filter}
            onFilterChange={value => setQueries({ filter: value })}
            sort={sort}
            onSortToggle={() => setQueries({ sort: sort === 'asc' ? 'desc' : 'asc' })}
            onAddStudent={openAddStudentModal}
          />
          <StudentList
            students={sortedStudents}
            isLoading={isLoadingStudents}
            error={studentsError}
            onView={student => router.push(`/students/${student.id}`)}
            onEdit={handleEdit}
            onDelete={student => setPendingDeleteStudent(student)}
            emptyState={{
              searchQuery: debouncedSearch,
              statusFilter: filter,
              onClearSearch: () => setQueries({ search: '' }),
              onResetStatusFilter: () => setQueries({ filter: 'all' }),
              onAddStudent: openAddStudentModal,
            }}
          />
        </CardContent>
      </Card>

      <StudentModal
        open={showModal}
        selectedStudent={selectedStudent}
        editMode={editMode}
        programs={programsData || []}
        saving={saving}
        onDismiss={() => setShowModal(false)}
        onEditFromView={handleEdit}
        onDeleteFromView={() => {
          if (selectedStudent) {
            setPendingDeleteStudent(selectedStudent)
            setShowModal(false)
          }
        }}
        onCreateStudent={handleCreateStudent}
        onUpdateStudent={handleUpdateStudent}
      />

      <Dialog
        open={!!pendingDeleteStudent}
        onOpenChange={open => {
          if (!open) setPendingDeleteStudent(null)
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete student?</DialogTitle>
            <DialogDescription>
              {pendingDeleteStudent ? (
                <>
                  This will permanently delete{" "}
                  <span className="font-medium text-stone-900 dark:text-neutral-100">
                    {pendingDeleteStudent.first_name} {pendingDeleteStudent.last_name}
                  </span>{" "}
                  from the student list.
                  <span className="mt-3 block text-sm font-medium text-red-700 dark:text-red-400">
                    This action is irreversible. You cannot undo it.
                  </span>
                </>
              ) : (
                "This action is irreversible and cannot be undone."
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setPendingDeleteStudent(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => void handleDelete()}>
              Delete Permanently
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
