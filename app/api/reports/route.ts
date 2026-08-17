import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/repository';

export async function GET() {
  try {
    const reports = await dbRepository.getAllReports();
    return NextResponse.json({ success: true, data: reports });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch ecosystem reports' }, { status: 500 });
  }
}
