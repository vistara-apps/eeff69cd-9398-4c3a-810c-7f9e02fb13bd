import { NextRequest, NextResponse } from 'next/server';
import { AIService } from '@/lib/services/openai';
import { PinataService } from '@/lib/services/pinata';
import { AIGenerationRequest } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const generationRequest: AIGenerationRequest = await request.json();

    // Validate request
    if (!generationRequest.prompt || !generationRequest.type) {
      return NextResponse.json(
        { success: false, error: 'Prompt and type are required' },
        { status: 400 }
      );
    }

    // Moderate content first
    const moderationResult = await AIService.moderateContent(generationRequest.prompt);
    if (moderationResult.success && moderationResult.data.flagged) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Content violates safety guidelines',
          details: moderationResult.data.categories
        },
        { status: 400 }
      );
    }

    let result;

    if (generationRequest.type === 'art') {
      // Generate AI art
      result = await AIService.generateArt(generationRequest);
      
      if (result.success && result.data.assetUrl) {
        // Upload to IPFS for permanent storage
        const ipfsResult = await PinataService.uploadFromURL(
          result.data.assetUrl,
          {
            name: `ai-art-${Date.now()}.png`,
            keyvalues: {
              type: 'ai-generated-art',
              prompt: generationRequest.prompt,
              model: generationRequest.model || 'dall-e-3'
            }
          }
        );

        if (ipfsResult.success) {
          result.data.ipfsHash = ipfsResult.data.ipfsHash;
          result.data.ipfsUrl = ipfsResult.data.url;
        }
      }
    } else if (generationRequest.type === 'music') {
      // Generate music description (placeholder for actual music generation)
      result = await AIService.generateMusicDescription(generationRequest);
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid generation type' },
        { status: 400 }
      );
    }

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
    console.error('AI generation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}
