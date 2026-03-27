import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(): Promise<NextResponse> {
  try {
    const programs = await prisma.program.findMany({
      include: { _count: { select: { students: true } } },
      orderBy: { name: 'asc' },
    });
    return NextResponse.json(programs);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch programs' },
      { status: 500 }
    );
  }
}
