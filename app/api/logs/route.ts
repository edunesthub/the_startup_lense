import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/repository';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { logContent, category, videoAttached, builderId, builderName, builderUsername } = body;

    if (!logContent) {
      return NextResponse.json({ success: false, error: 'Log content is required' }, { status: 400 });
    }

    const newLog = await dbRepository.createRawLog({
      builderId: builderId || 'b1',
      builderName: builderName || 'Kofi Ansah',
      builderUsername: builderUsername || 'kofiansah',
      category: category || 'Progress',
      content: logContent,
      videoAttached: Boolean(videoAttached),
    });

    return NextResponse.json({ success: true, data: newLog }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to record progress log' }, { status: 500 });
  }
}
