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

    const existing = await prisma.attendanceRecord.findFirst({
      where: { student_id: id, date: today, clock_out: null },
    });

    if (existing) {
      return NextResponse.json(
        { error: 'Student is already clocked in today' },
        { status: 409 }
      );
    }

    const record = await prisma.attendanceRecord.create({
      data: { student_id: id, date: today, clock_in: new Date() },
    });

    return NextResponse.json(record, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Failed to clock in' },
      { status: 500 }
    );
  }
}
