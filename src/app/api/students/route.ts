import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const { searchParams } = request.nextUrl;
    const status = searchParams.get('status');
    const programId = searchParams.get('program_id');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'asc';

    const where: Record<string, unknown> = {};
    if (status && status !== 'all') where.status = status;
    if (programId) where.program_id = programId;
    if (search) {
      where.OR = [
        { first_name: { contains: search, mode: 'insensitive' } },
        { last_name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    const students = await prisma.student.findMany({
      where,
      include: {
        program: { select: { id: true, name: true, total_hours: true } },
      },
      orderBy: { first_name: sort === 'desc' ? 'desc' : 'asc' },
    });

    return NextResponse.json(students);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch students' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    const { first_name, last_name, email, phone, program_id, status, address, city, state, zip_code, date_of_birth, gender } = body;

    if (!first_name || !last_name || !email) {
      return NextResponse.json(
        { error: 'first_name, last_name, and email are required' },
        { status: 400 }
      );
    }

    const student = await prisma.student.create({
      data: {
        first_name,
        last_name,
        email,
        phone,
        program_id,
        status: status || 'active',
        address,
        city,
        state,
        zip_code,
        date_of_birth: date_of_birth ? new Date(date_of_birth) : null,
        gender,
      },
      include: { program: true },
    });

    return NextResponse.json(student, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Object && 'code' in error && (error as { code: string }).code === 'P2002') {
      return NextResponse.json(
        { error: 'A student with this email already exists' },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create student' },
      { status: 500 }
    );
  }
}
