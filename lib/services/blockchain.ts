import { createPublicClient, createWalletClient, http, parseEther, formatEther } from 'viem';
import { base } from 'viem/chains';
import { ApiResponse, NFTMetadata, MintRequest } from '@/lib/types';

// Base chain configuration
const BASE_CHAIN = base;
const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || 'https://mainnet.base.org';

// Contract addresses (these would be deployed contracts)
const CONTRACTS = {
  VIBE_COIN: process.env.NEXT_PUBLIC_VIBE_COIN_CONTRACT_ADDRESS as `0x${string}`,
  NFT_COLLECTION: process.env.NEXT_PUBLIC_NFT_CONTRACT_ADDRESS as `0x${string}`,
  MARKETPLACE: process.env.NEXT_PUBLIC_MARKETPLACE_CONTRACT_ADDRESS as `0x${string}`
};

// ABI definitions (simplified for example)
const VIBE_COIN_ABI = [
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }]
  },
  {
    name: 'transfer',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' }
    ],
    outputs: [{ name: '', type: 'bool' }]
  },
  {
    name: 'approve',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'spender', type: 'address' },
      { name: 'amount', type: 'uint256' }
    ],
    outputs: [{ name: '', type: 'bool' }]
  }
] as const;

const NFT_ABI = [
  {
    name: 'mint',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'tokenURI', type: 'string' },
      { name: 'royaltyRecipient', type: 'address' },
      { name: 'royaltyBps', type: 'uint256' }
    ],
    outputs: [{ name: 'tokenId', type: 'uint256' }]
  },
  {
    name: 'ownerOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    outputs: [{ name: '', type: 'address' }]
  },
  {
    name: 'tokenURI',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    outputs: [{ name: '', type: 'string' }]
  }
] as const;

const MARKETPLACE_ABI = [
  {
    name: 'listItem',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'nftContract', type: 'address' },
      { name: 'tokenId', type: 'uint256' },
      { name: 'price', type: 'uint256' }
    ],
    outputs: []
  },
  {
    name: 'buyItem',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'nftContract', type: 'address' },
      { name: 'tokenId', type: 'uint256' }
    ],
    outputs: []
  }
] as const;

export class BlockchainService {
  private static publicClient = createPublicClient({
    chain: BASE_CHAIN,
    transport: http(RPC_URL)
  });

  /**
   * Get Vibe Coin balance for an address
   */
  static async getVibeCoinBalance(address: `0x${string}`): Promise<ApiResponse<number>> {
    try {
      if (!CONTRACTS.VIBE_COIN) {
        throw new Error('Vibe Coin contract address not configured');
      }

      const balance = await this.publicClient.readContract({
        address: CONTRACTS.VIBE_COIN,
        abi: VIBE_COIN_ABI,
        functionName: 'balanceOf',
        args: [address]
      });

      // Convert from wei to tokens (assuming 18 decimals)
      const balanceInTokens = Number(formatEther(balance));

      return {
        success: true,
        data: balanceInTokens
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get Vibe Coin balance'
      };
    }
  }

  /**
   * Transfer Vibe Coins
   */
  static async transferVibeCoins(
    from: `0x${string}`,
    to: `0x${string}`,
    amount: number,
    walletClient: any
  ): Promise<ApiResponse<string>> {
    try {
      if (!CONTRACTS.VIBE_COIN) {
        throw new Error('Vibe Coin contract address not configured');
      }

      const amountInWei = parseEther(amount.toString());

      const hash = await walletClient.writeContract({
        address: CONTRACTS.VIBE_COIN,
        abi: VIBE_COIN_ABI,
        functionName: 'transfer',
        args: [to, amountInWei],
        account: from
      });

      // Wait for transaction confirmation
      const receipt = await this.publicClient.waitForTransactionReceipt({ hash });

      return {
        success: true,
        data: receipt.transactionHash
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to transfer Vibe Coins'
      };
    }
  }

  /**
   * Mint NFT
   */
  static async mintNFT(
    request: MintRequest,
    walletClient: any,
    userAddress: `0x${string}`
  ): Promise<ApiResponse<{ tokenId: string; transactionHash: string }>> {
    try {
      if (!CONTRACTS.NFT_COLLECTION) {
        throw new Error('NFT contract address not configured');
      }

      // Convert royalty percentage to basis points (e.g., 5% = 500 bps)
      const royaltyBps = BigInt(request.royaltyBps);

      const hash = await walletClient.writeContract({
        address: CONTRACTS.NFT_COLLECTION,
        abi: NFT_ABI,
        functionName: 'mint',
        args: [
          userAddress,
          request.metadata.image, // Using image URL as tokenURI for simplicity
          request.royaltyRecipient as `0x${string}`,
          royaltyBps
        ],
        account: userAddress
      });

      // Wait for transaction confirmation
      const receipt = await this.publicClient.waitForTransactionReceipt({ hash });

      // Extract token ID from logs (simplified)
      const tokenId = '1'; // In a real implementation, you'd parse this from the logs

      return {
        success: true,
        data: {
          tokenId,
          transactionHash: receipt.transactionHash
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to mint NFT'
      };
    }
  }

  /**
   * List NFT on marketplace
   */
  static async listNFT(
    tokenId: string,
    price: number,
    walletClient: any,
    userAddress: `0x${string}`
  ): Promise<ApiResponse<string>> {
    try {
      if (!CONTRACTS.MARKETPLACE || !CONTRACTS.NFT_COLLECTION) {
        throw new Error('Contract addresses not configured');
      }

      const priceInWei = parseEther(price.toString());

      const hash = await walletClient.writeContract({
        address: CONTRACTS.MARKETPLACE,
        abi: MARKETPLACE_ABI,
        functionName: 'listItem',
        args: [
          CONTRACTS.NFT_COLLECTION,
          BigInt(tokenId),
          priceInWei
        ],
        account: userAddress
      });

      // Wait for transaction confirmation
      const receipt = await this.publicClient.waitForTransactionReceipt({ hash });

      return {
        success: true,
        data: receipt.transactionHash
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to list NFT'
      };
    }
  }

  /**
   * Buy NFT from marketplace
   */
  static async buyNFT(
    tokenId: string,
    walletClient: any,
    userAddress: `0x${string}`
  ): Promise<ApiResponse<string>> {
    try {
      if (!CONTRACTS.MARKETPLACE || !CONTRACTS.NFT_COLLECTION) {
        throw new Error('Contract addresses not configured');
      }

      const hash = await walletClient.writeContract({
        address: CONTRACTS.MARKETPLACE,
        abi: MARKETPLACE_ABI,
        functionName: 'buyItem',
        args: [
          CONTRACTS.NFT_COLLECTION,
          BigInt(tokenId)
        ],
        account: userAddress
      });

      // Wait for transaction confirmation
      const receipt = await this.publicClient.waitForTransactionReceipt({ hash });

      return {
        success: true,
        data: receipt.transactionHash
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to buy NFT'
      };
    }
  }

  /**
   * Get NFT owner
   */
  static async getNFTOwner(tokenId: string): Promise<ApiResponse<string>> {
    try {
      if (!CONTRACTS.NFT_COLLECTION) {
        throw new Error('NFT contract address not configured');
      }

      const owner = await this.publicClient.readContract({
        address: CONTRACTS.NFT_COLLECTION,
        abi: NFT_ABI,
        functionName: 'ownerOf',
        args: [BigInt(tokenId)]
      });

      return {
        success: true,
        data: owner
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get NFT owner'
      };
    }
  }

  /**
   * Get NFT metadata URI
   */
  static async getNFTMetadata(tokenId: string): Promise<ApiResponse<string>> {
    try {
      if (!CONTRACTS.NFT_COLLECTION) {
        throw new Error('NFT contract address not configured');
      }

      const tokenURI = await this.publicClient.readContract({
        address: CONTRACTS.NFT_COLLECTION,
        abi: NFT_ABI,
        functionName: 'tokenURI',
        args: [BigInt(tokenId)]
      });

      return {
        success: true,
        data: tokenURI
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get NFT metadata'
      };
    }
  }

  /**
   * Get transaction details
   */
  static async getTransaction(hash: `0x${string}`): Promise<ApiResponse<any>> {
    try {
      const transaction = await this.publicClient.getTransaction({ hash });
      const receipt = await this.publicClient.getTransactionReceipt({ hash });

      return {
        success: true,
        data: {
          transaction,
          receipt,
          status: receipt.status === 'success' ? 'success' : 'failed'
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get transaction'
      };
    }
  }

  /**
   * Estimate gas for a transaction
   */
  static async estimateGas(
    to: `0x${string}`,
    data: `0x${string}`,
    from?: `0x${string}`
  ): Promise<ApiResponse<bigint>> {
    try {
      const gas = await this.publicClient.estimateGas({
        to,
        data,
        ...(from && { account: from })
      });

      return {
        success: true,
        data: gas
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to estimate gas'
      };
    }
  }

  /**
   * Get current gas price
   */
  static async getGasPrice(): Promise<ApiResponse<bigint>> {
    try {
      const gasPrice = await this.publicClient.getGasPrice();

      return {
        success: true,
        data: gasPrice
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get gas price'
      };
    }
  }

  /**
   * Get block number
   */
  static async getBlockNumber(): Promise<ApiResponse<bigint>> {
    try {
      const blockNumber = await this.publicClient.getBlockNumber();

      return {
        success: true,
        data: blockNumber
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get block number'
      };
    }
  }

  /**
   * Validate wallet address
   */
  static isValidAddress(address: string): boolean {
    return /^0x[a-fA-F0-9]{40}$/.test(address);
  }

  /**
   * Format address for display
   */
  static formatAddress(address: string): string {
    if (!this.isValidAddress(address)) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  /**
   * Convert wei to ether
   */
  static weiToEther(wei: bigint): number {
    return Number(formatEther(wei));
  }

  /**
   * Convert ether to wei
   */
  static etherToWei(ether: number): bigint {
    return parseEther(ether.toString());
  }

  /**
   * Get contract addresses
   */
  static getContractAddresses() {
    return CONTRACTS;
  }

  /**
   * Get chain information
   */
  static getChainInfo() {
    return {
      id: BASE_CHAIN.id,
      name: BASE_CHAIN.name,
      nativeCurrency: BASE_CHAIN.nativeCurrency,
      rpcUrls: BASE_CHAIN.rpcUrls,
      blockExplorers: BASE_CHAIN.blockExplorers
    };
  }
}

// Zora API integration for easier NFT minting
export class ZoraService {
  private static API_URL = 'https://api.zora.co/v1';
  private static API_KEY = process.env.ZORA_API_KEY;

  /**
   * Create a new NFT collection
   */
  static async createCollection(
    name: string,
    symbol: string,
    description: string,
    walletClient: any,
    userAddress: `0x${string}`
  ): Promise<ApiResponse<{ contractAddress: string; transactionHash: string }>> {
    try {
      if (!this.API_KEY) {
        throw new Error('Zora API key not configured');
      }

      // This would integrate with Zora's actual API
      // For now, returning a mock response
      return {
        success: true,
        data: {
          contractAddress: '0x1234567890123456789012345678901234567890',
          transactionHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create collection'
      };
    }
  }

  /**
   * Mint NFT using Zora
   */
  static async mintWithZora(
    contractAddress: string,
    tokenURI: string,
    walletClient: any,
    userAddress: `0x${string}`
  ): Promise<ApiResponse<{ tokenId: string; transactionHash: string }>> {
    try {
      if (!this.API_KEY) {
        throw new Error('Zora API key not configured');
      }

      // This would integrate with Zora's actual minting API
      // For now, returning a mock response
      return {
        success: true,
        data: {
          tokenId: '1',
          transactionHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to mint with Zora'
      };
    }
  }
}
