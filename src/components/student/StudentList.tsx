"use client"

import StudentCard from './StudentCard'
import {
  EmptyStudentViewState,
  type EmptyStudentsStateProps,
  StudentViewError,
  StudentViewLoading,
} from './StudentListStates'
import type { StudentWithProgram } from '@/services/types'

type StudentListProps = {
  students: StudentWithProgram[] | undefined
  isLoading: boolean
  error: Error | null
  onView: (student: StudentWithProgram) => void
  onEdit: (student: StudentWithProgram) => void
  onDelete: (student: StudentWithProgram) => void
  emptyState: EmptyStudentsStateProps
}

// Student List component to display the list of students
export default function StudentList({
  students,
  isLoading,
  error,
  onView,
  onEdit,
  onDelete,
  emptyState,
}: StudentListProps) {
  if (isLoading && !students?.length) {
    return <StudentViewLoading />
  }

  if (error) {
    return <StudentViewError />
  }

  if (!students?.length) {
    return <EmptyStudentViewState {...emptyState} />
  }

  return (
    <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,17.5rem),1fr))]">
      {students.map(student => (
        <StudentCard
          key={student.id}
          student={student}
          onView={e => {
            e.stopPropagation()
            onView(student)
          }}
          onEdit={e => {
            e.stopPropagation()
            onEdit(student)
          }}
          onDelete={e => {
            e.stopPropagation()
            onDelete(student)
          }}
        />
      ))}
    </div>
  )
}
