import { NextRequest, NextResponse } from 'next/server';
import { CreationService } from '@/lib/services/supabase';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const result = await CreationService.getCreationById(id);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Get creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch creation' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const updates = await request.json();

    const result = await CreationService.updateCreation(id, updates);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Update creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update creation' },
      { status: 500 }
    );
  }
}
