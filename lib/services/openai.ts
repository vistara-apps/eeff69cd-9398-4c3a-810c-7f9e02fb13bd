import OpenAI from 'openai';
import { AIGenerationRequest, AIGenerationResponse, ApiResponse } from '@/lib/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export class AIService {
  /**
   * Generate AI artwork using DALL-E
   */
  static async generateArt(request: AIGenerationRequest): Promise<ApiResponse<AIGenerationResponse>> {
    try {
      if (request.type !== 'art') {
        throw new Error('Invalid request type for art generation');
      }

      const response = await openai.images.generate({
        model: request.model || 'dall-e-3',
        prompt: request.prompt,
        n: 1,
        size: this.getImageSize(request.dimensions),
        quality: 'hd',
        style: request.style === 'natural' ? 'natural' : 'vivid',
        response_format: 'url'
      });

      const imageUrl = response.data[0]?.url;
      if (!imageUrl) {
        throw new Error('No image generated');
      }

      return {
        success: true,
        data: {
          success: true,
          assetUrl: imageUrl,
          metadata: {
            model: request.model || 'dall-e-3',
            prompt: request.prompt,
            seed: Math.floor(Math.random() * 1000000),
            steps: 50
          }
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate art'
      };
    }
  }

  /**
   * Generate AI music description (OpenAI doesn't directly generate audio)
   * This would typically integrate with a music generation service
   */
  static async generateMusicDescription(request: AIGenerationRequest): Promise<ApiResponse<string>> {
    try {
      if (request.type !== 'music') {
        throw new Error('Invalid request type for music generation');
      }

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are a music composition AI. Generate detailed musical composition instructions based on the user's prompt. Include:
            - Musical style and genre
            - Tempo and time signature
            - Key signature
            - Instrumentation
            - Mood and atmosphere
            - Structure (intro, verse, chorus, etc.)
            - Duration: ${request.duration || 30} seconds`
          },
          {
            role: 'user',
            content: request.prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.8
      });

      const description = response.choices[0]?.message?.content;
      if (!description) {
        throw new Error('No music description generated');
      }

      return {
        success: true,
        data: description
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate music description'
      };
    }
  }

  /**
   * Generate enhanced prompts for better AI art generation
   */
  static async enhancePrompt(originalPrompt: string, style?: string): Promise<ApiResponse<string>> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are an AI art prompt engineer. Enhance the user's prompt to create better AI-generated artwork. 
            Add artistic details, lighting, composition, and style elements while maintaining the original intent.
            ${style ? `Focus on ${style} style.` : ''}
            Keep the enhanced prompt under 400 characters.`
          },
          {
            role: 'user',
            content: originalPrompt
          }
        ],
        max_tokens: 150,
        temperature: 0.7
      });

      const enhancedPrompt = response.choices[0]?.message?.content;
      if (!enhancedPrompt) {
        throw new Error('No enhanced prompt generated');
      }

      return {
        success: true,
        data: enhancedPrompt
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to enhance prompt'
      };
    }
  }

  /**
   * Generate metadata and tags for creations
   */
  static async generateMetadata(
    title: string, 
    description: string, 
    creationType: 'art' | 'music'
  ): Promise<ApiResponse<{ tags: string[]; enhancedDescription: string }>> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are a metadata generator for ${creationType} NFTs. Based on the title and description, generate:
            1. 5-8 relevant tags (single words or short phrases)
            2. An enhanced description that's more engaging and marketable
            
            Return the response in JSON format:
            {
              "tags": ["tag1", "tag2", ...],
              "enhancedDescription": "enhanced description here"
            }`
          },
          {
            role: 'user',
            content: `Title: ${title}\nDescription: ${description}`
          }
        ],
        max_tokens: 300,
        temperature: 0.6
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error('No metadata generated');
      }

      try {
        const metadata = JSON.parse(content);
        return {
          success: true,
          data: metadata
        };
      } catch (parseError) {
        // Fallback if JSON parsing fails
        return {
          success: true,
          data: {
            tags: [creationType, 'ai-generated', 'digital-art'],
            enhancedDescription: description
          }
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate metadata'
      };
    }
  }

  /**
   * Generate alt text for accessibility
   */
  static async generateAltText(imageUrl: string): Promise<ApiResponse<string>> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4-vision-preview',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Generate a detailed but concise alt text description for this image for accessibility purposes. Focus on the main subjects, colors, composition, and artistic style.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageUrl
                }
              }
            ]
          }
        ],
        max_tokens: 150
      });

      const altText = response.choices[0]?.message?.content;
      if (!altText) {
        throw new Error('No alt text generated');
      }

      return {
        success: true,
        data: altText
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate alt text'
      };
    }
  }

  /**
   * Moderate content for safety
   */
  static async moderateContent(text: string): Promise<ApiResponse<{ flagged: boolean; categories: string[] }>> {
    try {
      const response = await openai.moderations.create({
        input: text
      });

      const result = response.results[0];
      const flaggedCategories = Object.entries(result.categories)
        .filter(([_, flagged]) => flagged)
        .map(([category]) => category);

      return {
        success: true,
        data: {
          flagged: result.flagged,
          categories: flaggedCategories
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to moderate content'
      };
    }
  }

  /**
   * Helper method to convert dimensions to OpenAI format
   */
  private static getImageSize(dimensions?: { width: number; height: number }): '1024x1024' | '1792x1024' | '1024x1792' {
    if (!dimensions) return '1024x1024';

    const { width, height } = dimensions;
    
    if (width > height) {
      return '1792x1024'; // Landscape
    } else if (height > width) {
      return '1024x1792'; // Portrait
    } else {
      return '1024x1024'; // Square
    }
  }

  /**
   * Get available AI models and their capabilities
   */
  static getAvailableModels() {
    return {
      art: [
        {
          id: 'dall-e-3',
          name: 'DALL-E 3',
          description: 'Latest and most advanced image generation model',
          maxResolution: '1792x1024',
          features: ['High quality', 'Better prompt adherence', 'Improved safety']
        },
        {
          id: 'dall-e-2',
          name: 'DALL-E 2',
          description: 'Previous generation model, faster and more cost-effective',
          maxResolution: '1024x1024',
          features: ['Fast generation', 'Cost effective', 'Reliable']
        }
      ],
      music: [
        {
          id: 'gpt-4-music',
          name: 'GPT-4 Music Composer',
          description: 'AI-powered music composition and arrangement',
          features: ['Detailed compositions', 'Multiple genres', 'Professional structure']
        }
      ]
    };
  }

  /**
   * Estimate generation cost
   */
  static estimateCost(request: AIGenerationRequest): number {
    if (request.type === 'art') {
      const model = request.model || 'dall-e-3';
      const size = this.getImageSize(request.dimensions);
      
      // DALL-E 3 pricing (approximate)
      if (model === 'dall-e-3') {
        if (size === '1024x1024') return 0.040;
        if (size === '1792x1024' || size === '1024x1792') return 0.080;
      }
      
      // DALL-E 2 pricing (approximate)
      if (model === 'dall-e-2') {
        return 0.020;
      }
    }

    if (request.type === 'music') {
      // Estimated cost for music description generation
      return 0.010;
    }

    return 0.040; // Default estimate
  }
}
