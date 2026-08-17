import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/repository';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const entityId = searchParams.get('entityId');
    if (!entityId) {
      return NextResponse.json({ success: false, error: 'entityId query parameter is required' }, { status: 400 });
    }

    const comments = await dbRepository.getComments(entityId);
    return NextResponse.json({ success: true, data: comments });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch comments' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { entityId, entityType, authorName, authorAvatar, authorRole, content } = body;

    if (!entityId || !content) {
      return NextResponse.json({ success: false, error: 'entityId and content are required' }, { status: 400 });
    }

    const newComment = await dbRepository.addComment({
      entityId,
      entityType: entityType || 'story',
      authorName: authorName || 'Verified Builder',
      authorAvatar: authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      authorRole: authorRole || 'Ecosystem Contributor',
      content,
    });

    return NextResponse.json({ success: true, data: newComment }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to post comment' }, { status: 500 });
  }
}
