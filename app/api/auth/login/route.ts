import { NextRequest, NextResponse } from 'next/server';
import { UserService } from '@/lib/services/supabase';
import { validateWalletAddress } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const { walletAddress, signature, message } = await request.json();

    // Validate input
    if (!walletAddress || !validateWalletAddress(walletAddress)) {
      return NextResponse.json(
        { success: false, error: 'Invalid wallet address' },
        { status: 400 }
      );
    }

    // In a real implementation, you would verify the signature
    // For now, we'll just check if the user exists or create them
    let userResponse = await UserService.getUserByWallet(walletAddress);

    if (!userResponse.success) {
      // User doesn't exist, create a new one
      const username = `user_${walletAddress.slice(-6)}`;
      const createResponse = await UserService.createUser({
        walletAddress,
        username,
        bio: '',
        profilePictureUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${walletAddress}`
      });

      if (!createResponse.success) {
        return NextResponse.json(
          { success: false, error: 'Failed to create user' },
          { status: 500 }
        );
      }

      userResponse = createResponse;
    }

    // In a real implementation, you would generate a JWT token here
    const token = `mock_jwt_token_${Date.now()}`;

    return NextResponse.json({
      success: true,
      data: {
        user: userResponse.data,
        token
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
