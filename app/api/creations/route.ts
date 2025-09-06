import { NextRequest, NextResponse } from 'next/server';
import { CreationService } from '@/lib/services/supabase';
import { CreationFilters } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse query parameters
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const creationType = searchParams.get('creationType') as 'art' | 'music' | undefined;
    const creatorId = searchParams.get('creatorId') || undefined;
    const search = searchParams.get('search') || undefined;
    const sortBy = searchParams.get('sortBy') as any || 'newest';
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const tags = searchParams.get('tags')?.split(',').filter(Boolean);

    // Build filters
    const filters: CreationFilters = {
      creationType,
      creatorId,
      search,
      sortBy,
      tags,
      ...(minPrice && maxPrice && {
        priceRange: {
          min: parseFloat(minPrice),
          max: parseFloat(maxPrice)
        }
      })
    };

    const result = await CreationService.getCreations(filters, page, limit);

    return NextResponse.json({
      success: true,
      data: result.data,
      pagination: result.pagination
    });
  } catch (error) {
    console.error('Get creations error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch creations' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const creationData = await request.json();

    // Validate required fields
    const requiredFields = ['creatorId', 'title', 'description', 'assetUrl', 'thumbnailUrl', 'ipfsHash', 'priceVibeCoins', 'creationType', 'contentType'];
    for (const field of requiredFields) {
      if (!creationData[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Set default values
    const creation = {
      ...creationData,
      mintedOnChain: false,
      isForSale: true,
      royaltyPercentage: creationData.royaltyPercentage || 5
    };

    const result = await CreationService.createCreation(creation);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: result.data
    }, { status: 201 });
  } catch (error) {
    console.error('Create creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create creation' },
      { status: 500 }
    );
  }
}
