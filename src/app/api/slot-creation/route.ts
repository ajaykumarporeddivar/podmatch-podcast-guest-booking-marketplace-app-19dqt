import { NextRequest, NextResponse } from 'next/server';
import { mockBookingSlots } from '@/lib/data';
import { BookingSlot } from '@/lib/types';

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(mockBookingSlots);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    const { topicFocus, date, time, duration, hostId } = body;

    if (!topicFocus || !date || !time || !duration || !hostId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newSlot: BookingSlot = {
      id: `slot_${Math.random().toString(36).substring(2, 9)}`, // Unique ID
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      hostId: hostId,
      topicFocus: topicFocus,
      date: date,
      time: time,
      duration: duration,
      status: 'Open',
      aiMatchedGuestIds: [], // Initially empty
      selectedGuestId: undefined,
    };

    // In a real application, you would save newSlot to a database.
    // For this demo, we simulate success and return the new slot.
    return NextResponse.json(newSlot, { status: 201 });
  } catch (error) {
    console.error('Error creating slot:', error);
    return NextResponse.json({ error: 'Failed to create slot' }, { status: 500 });
  }
}