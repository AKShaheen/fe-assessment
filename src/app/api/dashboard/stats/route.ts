import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(): Promise<NextResponse> {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalStudents,
      activeStudents,
      graduatedStudents,
      inactiveStudents,
      activePrograms,
      clockedInToday,
    ] = await Promise.all([
      prisma.student.count(),
      prisma.student.count({ where: { status: 'active' } }),
      prisma.student.count({ where: { status: 'graduated' } }),
      prisma.student.count({ where: { status: 'inactive' } }),
      prisma.program.count({ where: { status: 'active' } }),
      prisma.attendanceRecord.count({
        where: { date: today, clock_out: null },
      }),
    ]);

    return NextResponse.json({
      total_students: totalStudents,
      active_students: activeStudents,
      graduated_students: graduatedStudents,
      inactive_students: inactiveStudents,
      active_programs: activePrograms,
      clocked_in_today: clockedInToday,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    );
  }
}
