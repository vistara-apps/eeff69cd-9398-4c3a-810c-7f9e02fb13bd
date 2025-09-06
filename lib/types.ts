export interface User {
  userId: string;
  walletAddress: string;
  username: string;
  bio?: string;
  farcasterId?: string;
  profilePictureUrl?: string;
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
}

export interface Sale {
  saleId: string;
  creationId: string;
  buyerId: string;
  sellerId: string;
  vibeCoinsAmount: number;
  timestamp: string;
  transactionHash: string;
}

export interface VibeCoinBalance {
  userId: string;
  balance: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface NFTCardProps {
  creation: Creation;
  variant?: 'preview' | 'sale';
  onPurchase?: (creationId: string) => void;
}

export interface WalletStats {
  vibeCoins: number;
  nftsOwned: number;
  totalEarnings: number;
}
