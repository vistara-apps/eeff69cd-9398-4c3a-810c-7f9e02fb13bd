import { NextRequest, NextResponse } from 'next/server';
import { CreationService } from '@/lib/services/supabase';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    const result = await CreationService.likeCreation(id, userId);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { liked: result.data }
    });
  } catch (error) {
    console.error('Like creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to like creation' },
      { status: 500 }
    );
  }
}
