import { Creation, WalletStats } from './types';

export const VIBE_COIN_SYMBOL = 'VIBE';
export const PLATFORM_FEE_PERCENTAGE = 2.5;

export const CREATION_TYPES = {
  ART: 'art',
  MUSIC: 'music',
} as const;

export const CONTENT_TYPES = {
  IMAGE: 'image',
  AUDIO: 'audio',
  VIDEO: 'video',
} as const;

export const MOCK_CREATIONS: Creation[] = [
  {
    creationId: '1',
    creatorId: 'creator1',
    title: 'Cosmic Dreams',
    description: 'An ethereal AI-generated artwork exploring the depths of space',
    assetUrl: '/api/placeholder/400/400',
    thumbnailUrl: '/api/placeholder/400/400',
    ipfsHash: 'QmExample1',
    mintedOnChain: true,
    priceVibeCoins: 250,
    creationType: 'art',
    contentType: 'image/png',
    creator: {
      userId: 'creator1',
      walletAddress: '0x1234...5678',
      username: 'CosmicArtist',
      profilePictureUrl: '/api/placeholder/40/40',
    }
  },
  {
    creationId: '2',
    creatorId: 'creator2',
    title: 'Neural Symphony',
    description: 'AI-composed ambient music that evolves with your emotions',
    assetUrl: '/api/placeholder/400/400',
    thumbnailUrl: '/api/placeholder/400/400',
    ipfsHash: 'QmExample2',
    mintedOnChain: true,
    priceVibeCoins: 180,
    creationType: 'music',
    contentType: 'audio/mp3',
    creator: {
      userId: 'creator2',
      walletAddress: '0x9876...4321',
      username: 'SoundWeaver',
      profilePictureUrl: '/api/placeholder/40/40',
    }
  },
  {
    creationId: '3',
    creatorId: 'creator3',
    title: 'Digital Metamorphosis',
    description: 'Abstract transformation captured through AI vision',
    assetUrl: '/api/placeholder/400/400',
    thumbnailUrl: '/api/placeholder/400/400',
    ipfsHash: 'QmExample3',
    mintedOnChain: false,
    priceVibeCoins: 320,
    creationType: 'art',
    contentType: 'image/png',
    creator: {
      userId: 'creator3',
      walletAddress: '0x5555...7777',
      username: 'MetaMorph',
      profilePictureUrl: '/api/placeholder/40/40',
    }
  }
];

export const MOCK_USER_STATS: WalletStats = {
  vibeCoins: 1250,
  nftsOwned: 12,
  totalEarnings: 3420,
};
