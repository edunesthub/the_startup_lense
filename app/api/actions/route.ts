import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/repository';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'usr_me';
    const userActions = await dbRepository.getUserActions(userId);
    return NextResponse.json({ success: true, data: userActions });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch user actions' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { actionType, targetId, userId = 'usr_me' } = body;

    if (!actionType || !targetId) {
      return NextResponse.json({ success: false, error: 'actionType and targetId are required' }, { status: 400 });
    }

    let result;

    switch (actionType) {
      case 'upvote_startup':
        result = await dbRepository.toggleStartupUpvote(targetId, userId);
        break;
      case 'save_startup':
        result = await dbRepository.toggleStartupSave(targetId, userId);
        break;
      case 'follow_builder':
        result = await dbRepository.toggleBuilderFollow(targetId, userId);
        break;
      case 'react_story':
        result = await dbRepository.toggleStoryReaction(targetId, userId);
        break;
      default:
        return NextResponse.json({ success: false, error: 'Invalid actionType' }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to record user action' }, { status: 500 });
  }
}
