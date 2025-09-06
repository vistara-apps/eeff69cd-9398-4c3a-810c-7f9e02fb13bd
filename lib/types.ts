// Core Data Models
export interface User {
  userId: string;
  walletAddress: string;
  username: string;
  bio?: string;
  farcasterId?: string;
  profilePictureUrl?: string;
  createdAt: string;
  updatedAt: string;
  isVerified?: boolean;
  socialLinks?: {
    twitter?: string;
    instagram?: string;
    website?: string;
  };
}

export interface Creation {
  creationId: string;
  creatorId: string;
  title: string;
  description: string;
  assetUrl: string;
  thumbnailUrl: string;
  ipfsHash: string;
  blockchainTxHash?: string;
  mintedOnChain: boolean;
  priceVibeCoins: number;
  creationType: 'art' | 'music';
  contentType: string;
  creator?: User;
  createdAt: string;
  updatedAt: string;
  tags?: string[];
  likes: number;
  views: number;
  isForSale: boolean;
  royaltyPercentage: number;
  metadata?: {
    width?: number;
    height?: number;
    duration?: number;
    fileSize: number;
    aiModel?: string;
    prompt?: string;
  };
}

export interface Sale {
  saleId: string;
  creationId: string;
  buyerId: string;
  sellerId: string;
  vibeCoinsAmount: number;
  timestamp: string;
  transactionHash: string;
  creation?: Creation;
  buyer?: User;
  seller?: User;
}

export interface VibeCoinBalance {
  userId: string;
  balance: number;
  lockedBalance: number;
  totalEarned: number;
  totalSpent: number;
  lastUpdated: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Component Props
export interface NFTCardProps {
  creation: Creation;
  variant?: 'preview' | 'sale';
  onPurchase?: (creationId: string) => void;
  onLike?: (creationId: string) => void;
  isLiked?: boolean;
  showCreator?: boolean;
}

export interface WalletStats {
  vibeCoins: number;
  nftsOwned: number;
  totalEarnings: number;
  totalSales: number;
  creationsCount: number;
}

// AI Generation Types
export interface AIGenerationRequest {
  type: 'art' | 'music';
  prompt: string;
  style?: string;
  dimensions?: {
    width: number;
    height: number;
  };
  duration?: number;
  model?: string;
}

export interface AIGenerationResponse {
  success: boolean;
  assetUrl?: string;
  error?: string;
  metadata?: {
    model: string;
    prompt: string;
    seed?: number;
    steps?: number;
  };
}

// Blockchain Types
export interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  external_url?: string;
  attributes: Array<{
    trait_type: string;
    value: string | number;
  }>;
  animation_url?: string;
  background_color?: string;
}

export interface MintRequest {
  creationId: string;
  metadata: NFTMetadata;
  royaltyRecipient: string;
  royaltyBps: number;
}

// Filter and Search Types
export interface CreationFilters {
  creationType?: 'art' | 'music';
  priceRange?: {
    min: number;
    max: number;
  };
  tags?: string[];
  creatorId?: string;
  sortBy?: 'newest' | 'oldest' | 'price_low' | 'price_high' | 'popular';
  search?: string;
}

// Upload Types
export interface UploadProgress {
  progress: number;
  stage: 'uploading' | 'processing' | 'minting' | 'complete';
  message: string;
}

// Dashboard Types
export interface CreatorStats {
  totalCreations: number;
  totalSales: number;
  totalEarnings: number;
  totalViews: number;
  totalLikes: number;
  averagePrice: number;
  topCreation?: Creation;
  recentSales: Sale[];
  monthlyEarnings: Array<{
    month: string;
    earnings: number;
  }>;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'sale' | 'like' | 'follow' | 'mint' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  data?: any;
}

// Form Types
export interface CreateCreationForm {
  title: string;
  description: string;
  price: number;
  tags: string[];
  creationType: 'art' | 'music';
  royaltyPercentage: number;
}

export interface UserProfileForm {
  username: string;
  bio: string;
  profilePictureUrl?: string;
  socialLinks: {
    twitter?: string;
    instagram?: string;
    website?: string;
  };
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: any;
}

// Pagination Types
export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}
