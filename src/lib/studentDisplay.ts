import type { StudentWithProgram } from '@/services/types'

export function getStatusColor(status: string) {
  if (status === 'active') return '#22c55e'
  if (status === 'inactive') return '#ef4444'
  if (status === 'graduated') return '#3b82f6'
  return '#9ca3af'
}

export function getProgressPercent(student: StudentWithProgram) {
  if (!student.program) return 0
  return Math.min(
    100,
    Math.round((student.current_hours / student.program.total_hours) * 100),
  )
}
