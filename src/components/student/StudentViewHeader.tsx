type StudentViewHeaderProps = {
  schoolName: string
}

export default function StudentViewHeader({ schoolName }: StudentViewHeaderProps) {
  return (
    <div className="mb-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-stone-900 dark:text-neutral-100">
          {schoolName || 'School Name'}
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-neutral-400">
          Manage student records, status, and attendance.
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-neutral-500">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  )
}
