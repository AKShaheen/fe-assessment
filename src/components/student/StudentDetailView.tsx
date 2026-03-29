"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import StudentModal from "@/components/student/StudentModal";
import StudentDetailAttendanceHistoryCard from "@/components/student/detail/StudentDetailAttendanceHistoryCard";
import StudentDetailAttendanceOverviewCard from "@/components/student/detail/StudentDetailAttendanceOverviewCard";
import StudentDetailHoursProgressCard from "@/components/student/detail/StudentDetailHoursProgressCard";
import StudentDetailProfileCard from "@/components/student/detail/StudentDetailProfileCard";
import StudentDetailSkeleton from "@/components/student/detail/StudentDetailSkeleton";
import StudentDetailStudentInfoCard from "@/components/student/detail/StudentDetailStudentInfoCard";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { useAttendance } from "@/hooks/useAttendance";
import { useAttendanceMutations } from "@/hooks/useAttendanceMutations";
import { usePrograms } from "@/hooks/usePrograms";
import { useStudentDetail } from "@/hooks/useStudentDetail";
import { useStudentMutations } from "@/hooks/useStudentMutations";
import { getProgressPercent } from "@/lib/studentDisplay";
import type { StudentUpsertInput } from "@/services/studentsService";

// Student Detail View component to display the student detail page
export default function StudentDetailView({ studentId }: { studentId: string }) {
  const router = useRouter();
  const toast = useToast();
  const [showEditModal, setShowEditModal] = useState(false);
  const [idCopied, setIdCopied] = useState(false);
  const idCopyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

// Cleanup timeout when component unmounts
  useEffect(() => {
    return () => {
      if (idCopyTimeoutRef.current) clearTimeout(idCopyTimeoutRef.current);
    };
  }, []);

  const { data: student, isLoading: studentLoading, error: studentError } = useStudentDetail(studentId);
  const { data: attendance, isLoading: attendanceLoading, error: attendanceError } = useAttendance(studentId);
  const { data: programs } = usePrograms();
  const { updateMutation, saving } = useStudentMutations();
  const { clockInMutation, clockOutMutation, isMutating } = useAttendanceMutations(studentId);

  const pct = student ? getProgressPercent(student) : 0;
  const attendanceRecords = attendance ?? [];
  const todayKey = new Date().toDateString();
  const hasOpenClockInToday = attendanceRecords.some(
    record => new Date(record.date).toDateString() === todayKey && record.clock_out == null,
  );
  const attendanceCount = attendanceRecords.length;
  const completedAttendanceCount = attendanceRecords.filter(record => (record.total_hours ?? 0) > 0).length;
  const inProgressAttendanceCount = attendanceRecords.filter(record => record.clock_out == null).length;
  const avgHours =
    completedAttendanceCount > 0
      ? (
          attendanceRecords.reduce((sum, record) => sum + (record.total_hours ?? 0), 0) /
          completedAttendanceCount
        ).toFixed(1)
      : "0.0";
  // Get the last activity time (clock out or clock in)
  const lastActivity = attendanceRecords[0]?.clock_out ?? attendanceRecords[0]?.clock_in ?? null;
  // Get the initials of the student
  const initials = `${student?.first_name[0] ?? ""}${student?.last_name[0] ?? ""}`;

  const handleUpdate = async (id: string, data: StudentUpsertInput) => {
    try {
      await updateMutation.mutateAsync({ id, data });
      setShowEditModal(false);
      toast.success("Profile updated", "Student details were saved.");
    } catch (error) {
      toast.error("Could not update profile", error instanceof Error ? error.message : "Please try again.");
    }
  };

  const handleClockIn = async () => {
    try {
      await clockInMutation.mutateAsync();
      toast.success("Clocked in", "Attendance session started.");
    } catch (error) {
      toast.error("Clock in failed", error instanceof Error ? error.message : "Please try again.");
    }
  };

  const handleClockOut = async () => {
    try {
      await clockOutMutation.mutateAsync();
      toast.success("Clocked out", "Attendance session was completed.");
    } catch (error) {
      toast.error("Clock out failed", error instanceof Error ? error.message : "Please try again.");
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push("/students");
  };

  // Copy student ID to clipboard
  const copyStudentId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      if (idCopyTimeoutRef.current) clearTimeout(idCopyTimeoutRef.current);
      setIdCopied(true);
      idCopyTimeoutRef.current = setTimeout(() => {
        setIdCopied(false);
        idCopyTimeoutRef.current = null;
      }, 2000);
    } catch {
      toast.error("Could not copy", "Clipboard access was blocked or unavailable.");
    }
  };

  if (studentLoading) {
    return <StudentDetailSkeleton />;
  }

  if (studentError || !student) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
        Could not load student details.
      </div>
    );
  }

  const programTotalHours = student.program?.total_hours ?? 0;
  const hasProgramHoursTarget = Boolean(student.program && programTotalHours > 0);
  const hoursLoggedRounded = Math.round(student.current_hours);
  const hoursRemainingForProgram = hasProgramHoursTarget
    ? Math.max(programTotalHours - hoursLoggedRounded, 0)
    : 0;
  const progressDisplayPct = Math.min(Math.round(pct), 100);
  const progressBarWidthPct = Math.min(Math.max(pct, 0), 100);

  return (
    <div className="space-y-6">
      <Button variant="ghost" className="w-fit gap-2 px-3 py-1.5" onClick={handleBack}>
        <ArrowLeft className="size-4" aria-hidden />
        Back to students
      </Button>

      <StudentDetailProfileCard
        student={student}
        initials={initials}
        lastActivity={lastActivity}
        hasOpenClockInToday={hasOpenClockInToday}
        isMutating={isMutating}
        idCopied={idCopied}
        onClockIn={handleClockIn}
        onClockOut={handleClockOut}
        onEdit={() => setShowEditModal(true)}
        onCopyStudentId={copyStudentId}
      />

      <StudentDetailAttendanceOverviewCard
        attendanceCount={attendanceCount}
        completedAttendanceCount={completedAttendanceCount}
        inProgressAttendanceCount={inProgressAttendanceCount}
        avgHours={avgHours}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StudentDetailStudentInfoCard student={student} />
        <StudentDetailHoursProgressCard
          pct={pct}
          hasProgramHoursTarget={hasProgramHoursTarget}
          programTotalHours={programTotalHours}
          progressDisplayPct={progressDisplayPct}
          progressBarWidthPct={progressBarWidthPct}
          hoursLoggedRounded={hoursLoggedRounded}
          hoursRemainingForProgram={hoursRemainingForProgram}
        />
      </div>

      <StudentDetailAttendanceHistoryCard
        attendanceLoading={attendanceLoading}
        attendanceError={Boolean(attendanceError)}
        attendanceRecords={attendanceRecords}
      />

      <StudentModal
        open={showEditModal}
        selectedStudent={student}
        editMode
        programs={programs ?? []}
        saving={saving}
        onDismiss={() => setShowEditModal(false)}
        onEditFromView={() => {}}
        onDeleteFromView={() => {}}
        onCreateStudent={async () => {}}
        onUpdateStudent={handleUpdate}
      />
    </div>
  );
}
