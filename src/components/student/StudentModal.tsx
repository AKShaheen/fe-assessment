"use client"

import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { FormField } from '@/components/ui/form-field'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import {
  studentFormSchema,
  emptyStudentFormValues,
  studentToFormValues,
  formValuesToUpsert,
  type StudentFormValues,
} from '@/lib/studentFormSchema'
import type { StudentUpsertInput } from '@/services/studentsService'
import type { StudentWithProgram, ProgramWithCount } from '@/services/types'

type StudentModalProps = {
  open: boolean
  selectedStudent: StudentWithProgram | null
  editMode: boolean
  programs: ProgramWithCount[]
  saving: boolean
  onDismiss: () => void
  onEditFromView: (student: StudentWithProgram) => void
  onDeleteFromView: () => void
  onCreateStudent: (data: StudentUpsertInput) => void | Promise<void>
  onUpdateStudent: (id: string, data: StudentUpsertInput) => void | Promise<void>
}

export default function StudentModal({
  open,
  selectedStudent,
  editMode,
  programs,
  saving,
  onDismiss,
  onEditFromView,
  onDeleteFromView,
  onCreateStudent,
  onUpdateStudent,
}: StudentModalProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StudentFormValues>({
    resolver: zodResolver(studentFormSchema),
    defaultValues: emptyStudentFormValues,
  })

  const showingForm = !selectedStudent || editMode

  useEffect(() => {
    if (!showingForm) return
    if (selectedStudent && editMode) {
      reset(studentToFormValues(selectedStudent))
    } else {
      reset(emptyStudentFormValues)
    }
  }, [selectedStudent, editMode, showingForm, reset])

  const onValidSubmit = handleSubmit(async values => {
    const data = formValuesToUpsert(values)
    if (editMode && selectedStudent?.id) {
      await onUpdateStudent(selectedStudent.id, data)
    } else {
      await onCreateStudent(data)
    }
  })

  return (
    <Dialog open={open} onOpenChange={nextOpen => !nextOpen && onDismiss()}>
      <DialogContent className="max-h-[80vh] w-[500px] overflow-y-auto rounded-2xl p-6">
        <div className="mb-6 flex items-start justify-between">
          <div className='flex flex-col gap-1'>
          <h2 className=" text-lg font-semibold text-stone-900 dark:text-neutral-100">
            {selectedStudent && !editMode ? 'Student Details' : selectedStudent && editMode ? 'Edit Student' : 'Add New Student'}
          </h2>
          <p className="text-sm text-stone-500 dark:text-neutral-400">
            {selectedStudent && !editMode ? 'View student details' : selectedStudent && editMode ? 'Edit student information' : 'Add a new student to the system'}
          </p>
          </div>
         
          <Button
            variant="ghost"
            onClick={onDismiss}
            className="h-auto px-2 py-1 text-[20px] text-gray-500 dark:text-neutral-400"
          >
            ✕
          </Button>
        </div>

        {selectedStudent && !editMode ? (
          <div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="mb-0.5 mt-0 text-xs text-gray-500 dark:text-neutral-500">First Name</p>
                <p className="m-0 font-medium text-stone-900 dark:text-neutral-100">{selectedStudent.first_name}</p>
              </div>
              <div>
                <p className="mb-0.5 mt-0 text-xs text-gray-500 dark:text-neutral-500">Last Name</p>
                <p className="m-0 font-medium text-stone-900 dark:text-neutral-100">{selectedStudent.last_name}</p>
              </div>
              <div>
                <p className="mb-0.5 mt-0 text-xs text-gray-500 dark:text-neutral-500">Email</p>
                <p className="m-0 font-medium text-stone-900 dark:text-neutral-100">{selectedStudent.email}</p>
              </div>
              <div>
                <p className="mb-0.5 mt-0 text-xs text-gray-500 dark:text-neutral-500">Phone</p>
                <p className="m-0 font-medium text-stone-900 dark:text-neutral-100">{selectedStudent.phone || 'N/A'}</p>
              </div>
              <div>
                <p className="mb-0.5 mt-0 text-xs text-gray-500 dark:text-neutral-500">Status</p>
                <Badge
                  variant={
                    selectedStudent.status === 'active'
                      ? 'default'
                      : selectedStudent.status === 'inactive'
                        ? 'destructive'
                        : selectedStudent.status === 'graduated'
                          ? 'secondary'
                          : 'ghost'
                  }
                  className="mt-1 border-0"
                >
                  {selectedStudent.status}
                </Badge>
              </div>
              <div>
                <p className="mb-0.5 mt-0 text-xs text-gray-500 dark:text-neutral-500">Program</p>
                <p className="m-0 font-medium text-stone-900 dark:text-neutral-100">
                  {selectedStudent.program ? selectedStudent.program.name : 'None'}
                </p>
              </div>
              <div>
                <p className="mb-0.5 mt-0 text-xs text-gray-500 dark:text-neutral-500">Hours</p>
                <p className="m-0 font-medium text-stone-900 dark:text-neutral-100">
                  {Math.round(selectedStudent.current_hours)} /{' '}
                  {selectedStudent.program ? selectedStudent.program.total_hours : '?'}
                </p>
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              <Button
                variant="default"
                onClick={() => onEditFromView(selectedStudent)}
                className="flex-1"
              >
                Edit
              </Button>
              <Button
                variant="destructive"
                onClick={onDeleteFromView}
                className="flex-1"
              >
                Delete
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={onValidSubmit} noValidate>
            <div className="grid grid-cols-2 gap-3">
              <FormField
                label={
                  <>
                    First Name <span className="text-red-600 dark:text-red-400">*</span>
                  </>
                }
                error={errors.first_name?.message}
              >
                <Input {...register('first_name')} autoComplete="given-name" />
              </FormField>
              <FormField
                label={
                  <>
                    Last Name <span className="text-red-600 dark:text-red-400">*</span>
                  </>
                }
                error={errors.last_name?.message}
              >
                <Input {...register('last_name')} autoComplete="family-name" />
              </FormField>
              <FormField
                label={
                  <>
                    Email <span className="text-red-600 dark:text-red-400">*</span>
                  </>
                }
                error={errors.email?.message}
                className="col-span-2"
              >
                <Input type="email" {...register('email')} autoComplete="email" />
              </FormField>
              <FormField label="Phone" error={errors.phone?.message}>
                <Input {...register('phone')} autoComplete="tel" />
              </FormField>
              <FormField label="Status" error={errors.status?.message}>
                <Controller
                  control={control}
                  name="status"
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={value => {
                        if (value) field.onChange(value)
                      }}
                      options={[
                        { value: 'active', label: 'Active' },
                        { value: 'inactive', label: 'Inactive' },
                        { value: 'graduated', label: 'Graduated' },
                      ]}
                      placeholder="Select status"
                    />
                  )}
                />
              </FormField>
              <FormField label="Program" error={errors.program_id?.message} className="col-span-2">
                <Controller
                  control={control}
                  name="program_id"
                  render={({ field }) => (
                    <Select
                      value={field.value ?? ''}
                      onValueChange={value => field.onChange(value ?? '')}
                      options={[
                        { value: '', label: 'No Program' },
                        ...programs.map(p => ({ value: p.id, label: p.name })),
                      ]}
                      placeholder="Select program"
                    />
                  )}
                />
              </FormField>
            </div>
            <div className="mt-5 flex gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={onDismiss}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="flex-1"
              >
                {saving ? 'Saving...' : editMode ? 'Save Changes' : 'Add Student'}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
