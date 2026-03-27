import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    const { id } = await params;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const record = await prisma.attendanceRecord.findFirst({
      where: { student_id: id, date: today, clock_out: null },
    });

    if (!record) {
      return NextResponse.json(
        { error: 'No active clock-in found for today' },
        { status: 404 }
      );
    }

    const clockOut = new Date();
    const totalHours =
      (clockOut.getTime() - record.clock_in.getTime()) / (1000 * 60 * 60);

    const updated = await prisma.attendanceRecord.update({
      where: { id: record.id },
      data: {
        clock_out: clockOut,
        total_hours: Math.round(totalHours * 100) / 100,
      },
    });

    await prisma.student.update({
      where: { id },
      data: { current_hours: { increment: Math.round(totalHours * 100) / 100 } },
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json(
      { error: 'Failed to clock out' },
      { status: 500 }
    );
  }
}
