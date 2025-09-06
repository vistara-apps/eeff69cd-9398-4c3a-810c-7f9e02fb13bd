import { createClient } from '@supabase/supabase-js';
import { 
  User, 
  Creation, 
  Sale, 
  VibeCoinBalance, 
  ApiResponse,
  CreationFilters,
  PaginatedResponse,
  CreatorStats
} from '@/lib/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Client for browser usage
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client for server-side operations
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// User Management
export class UserService {
  static async createUser(userData: Omit<User, 'userId' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<User>> {
    try {
      const { data, error } = await supabase
        .from('users')
        .insert([{
          ...userData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single();

      if (error) throw error;

      return {
        success: true,
        data: this.transformUser(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create user'
      };
    }
  }

  static async getUserById(userId: string): Promise<ApiResponse<User>> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: this.transformUser(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'User not found'
      };
    }
  }

  static async getUserByWallet(walletAddress: string): Promise<ApiResponse<User>> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('wallet_address', walletAddress)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: this.transformUser(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'User not found'
      };
    }
  }

  static async updateUser(userId: string, updates: Partial<User>): Promise<ApiResponse<User>> {
    try {
      const { data, error } = await supabase
        .from('users')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;

      return {
        success: true,
        data: this.transformUser(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update user'
      };
    }
  }

  private static transformUser(data: any): User {
    return {
      userId: data.user_id,
      walletAddress: data.wallet_address,
      username: data.username,
      bio: data.bio,
      farcasterId: data.farcaster_id,
      profilePictureUrl: data.profile_picture_url,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
      isVerified: data.is_verified,
      socialLinks: data.social_links
    };
  }
}

// Creation Management
export class CreationService {
  static async createCreation(creationData: Omit<Creation, 'creationId' | 'createdAt' | 'updatedAt' | 'likes' | 'views'>): Promise<ApiResponse<Creation>> {
    try {
      const { data, error } = await supabase
        .from('creations')
        .insert([{
          ...creationData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          likes: 0,
          views: 0
        }])
        .select(`
          *,
          creator:users(*)
        `)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: this.transformCreation(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create creation'
      };
    }
  }

  static async getCreations(filters: CreationFilters = {}, page = 1, limit = 20): Promise<PaginatedResponse<Creation>> {
    try {
      let query = supabase
        .from('creations')
        .select(`
          *,
          creator:users(*)
        `, { count: 'exact' });

      // Apply filters
      if (filters.creationType) {
        query = query.eq('creation_type', filters.creationType);
      }

      if (filters.creatorId) {
        query = query.eq('creator_id', filters.creatorId);
      }

      if (filters.priceRange) {
        query = query
          .gte('price_vibe_coins', filters.priceRange.min)
          .lte('price_vibe_coins', filters.priceRange.max);
      }

      if (filters.tags && filters.tags.length > 0) {
        query = query.contains('tags', filters.tags);
      }

      if (filters.search) {
        query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
      }

      // Apply sorting
      switch (filters.sortBy) {
        case 'newest':
          query = query.order('created_at', { ascending: false });
          break;
        case 'oldest':
          query = query.order('created_at', { ascending: true });
          break;
        case 'price_low':
          query = query.order('price_vibe_coins', { ascending: true });
          break;
        case 'price_high':
          query = query.order('price_vibe_coins', { ascending: false });
          break;
        case 'popular':
          query = query.order('likes', { ascending: false });
          break;
        default:
          query = query.order('created_at', { ascending: false });
      }

      // Apply pagination
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) throw error;

      const totalPages = Math.ceil((count || 0) / limit);

      return {
        data: data?.map(this.transformCreation) || [],
        pagination: {
          page,
          limit,
          total: count || 0,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      };
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to fetch creations');
    }
  }

  static async getCreationById(creationId: string): Promise<ApiResponse<Creation>> {
    try {
      const { data, error } = await supabase
        .from('creations')
        .select(`
          *,
          creator:users(*)
        `)
        .eq('creation_id', creationId)
        .single();

      if (error) throw error;

      // Increment view count
      await supabase
        .from('creations')
        .update({ views: (data.views || 0) + 1 })
        .eq('creation_id', creationId);

      return {
        success: true,
        data: this.transformCreation(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Creation not found'
      };
    }
  }

  static async updateCreation(creationId: string, updates: Partial<Creation>): Promise<ApiResponse<Creation>> {
    try {
      const { data, error } = await supabase
        .from('creations')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('creation_id', creationId)
        .select(`
          *,
          creator:users(*)
        `)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: this.transformCreation(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update creation'
      };
    }
  }

  static async likeCreation(creationId: string, userId: string): Promise<ApiResponse<boolean>> {
    try {
      // Check if already liked
      const { data: existingLike } = await supabase
        .from('creation_likes')
        .select('*')
        .eq('creation_id', creationId)
        .eq('user_id', userId)
        .single();

      if (existingLike) {
        // Unlike
        await supabase
          .from('creation_likes')
          .delete()
          .eq('creation_id', creationId)
          .eq('user_id', userId);

        // Decrement like count
        await supabase.rpc('decrement_likes', { creation_id: creationId });

        return { success: true, data: false };
      } else {
        // Like
        await supabase
          .from('creation_likes')
          .insert([{ creation_id: creationId, user_id: userId }]);

        // Increment like count
        await supabase.rpc('increment_likes', { creation_id: creationId });

        return { success: true, data: true };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to like creation'
      };
    }
  }

  private static transformCreation(data: any): Creation {
    return {
      creationId: data.creation_id,
      creatorId: data.creator_id,
      title: data.title,
      description: data.description,
      assetUrl: data.asset_url,
      thumbnailUrl: data.thumbnail_url,
      ipfsHash: data.ipfs_hash,
      blockchainTxHash: data.blockchain_tx_hash,
      mintedOnChain: data.minted_on_chain,
      priceVibeCoins: data.price_vibe_coins,
      creationType: data.creation_type,
      contentType: data.content_type,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
      tags: data.tags,
      likes: data.likes,
      views: data.views,
      isForSale: data.is_for_sale,
      royaltyPercentage: data.royalty_percentage,
      metadata: data.metadata,
      creator: data.creator ? UserService['transformUser'](data.creator) : undefined
    };
  }
}

// Sales Management
export class SaleService {
  static async createSale(saleData: Omit<Sale, 'saleId' | 'timestamp'>): Promise<ApiResponse<Sale>> {
    try {
      const { data, error } = await supabase
        .from('sales')
        .insert([{
          ...saleData,
          timestamp: new Date().toISOString()
        }])
        .select(`
          *,
          creation:creations(*),
          buyer:users(*),
          seller:users(*)
        `)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: this.transformSale(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create sale'
      };
    }
  }

  static async getSalesByUser(userId: string, type: 'buyer' | 'seller' = 'buyer'): Promise<ApiResponse<Sale[]>> {
    try {
      const column = type === 'buyer' ? 'buyer_id' : 'seller_id';
      
      const { data, error } = await supabase
        .from('sales')
        .select(`
          *,
          creation:creations(*),
          buyer:users(*),
          seller:users(*)
        `)
        .eq(column, userId)
        .order('timestamp', { ascending: false });

      if (error) throw error;

      return {
        success: true,
        data: data?.map(this.transformSale) || []
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch sales'
      };
    }
  }

  private static transformSale(data: any): Sale {
    return {
      saleId: data.sale_id,
      creationId: data.creation_id,
      buyerId: data.buyer_id,
      sellerId: data.seller_id,
      vibeCoinsAmount: data.vibe_coins_amount,
      timestamp: data.timestamp,
      transactionHash: data.transaction_hash,
      creation: data.creation ? CreationService['transformCreation'](data.creation) : undefined,
      buyer: data.buyer ? UserService['transformUser'](data.buyer) : undefined,
      seller: data.seller ? UserService['transformUser'](data.seller) : undefined
    };
  }
}

// Vibe Coin Balance Management
export class VibeCoinService {
  static async getBalance(userId: string): Promise<ApiResponse<VibeCoinBalance>> {
    try {
      const { data, error } = await supabase
        .from('vibe_coin_balances')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: this.transformBalance(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Balance not found'
      };
    }
  }

  static async updateBalance(
    userId: string, 
    amount: number, 
    type: 'credit' | 'debit'
  ): Promise<ApiResponse<VibeCoinBalance>> {
    try {
      const { data, error } = await supabase.rpc('update_vibe_coin_balance', {
        user_id: userId,
        amount: type === 'credit' ? amount : -amount
      });

      if (error) throw error;

      return {
        success: true,
        data: this.transformBalance(data)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update balance'
      };
    }
  }

  private static transformBalance(data: any): VibeCoinBalance {
    return {
      userId: data.user_id,
      balance: data.balance,
      lockedBalance: data.locked_balance,
      totalEarned: data.total_earned,
      totalSpent: data.total_spent,
      lastUpdated: data.last_updated
    };
  }
}

// Analytics and Stats
export class AnalyticsService {
  static async getCreatorStats(userId: string): Promise<ApiResponse<CreatorStats>> {
    try {
      const { data, error } = await supabase.rpc('get_creator_stats', {
        creator_id: userId
      });

      if (error) throw error;

      return {
        success: true,
        data: data
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch creator stats'
      };
    }
  }

  static async getPlatformStats(): Promise<ApiResponse<any>> {
    try {
      const { data, error } = await supabase.rpc('get_platform_stats');

      if (error) throw error;

      return {
        success: true,
        data: data
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch platform stats'
      };
    }
  }
}
