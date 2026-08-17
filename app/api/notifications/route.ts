import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/repository';

export async function GET() {
  try {
    const notifications = await dbRepository.getNotifications();
    return NextResponse.json({ success: true, data: notifications });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch notifications' }, { status: 500 });
  }
}

export async function PATCH() {
  try {
    await dbRepository.markAllNotificationsRead();
    return NextResponse.json({ success: true, message: 'All notifications marked as read' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update notifications' }, { status: 500 });
  }
}
