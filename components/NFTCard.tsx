'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Heart, Music, Palette, ExternalLink } from 'lucide-react';
import { NFTCardProps } from '@/lib/types';
import { formatVibeCoins, truncateText } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function NFTCard({ creation, variant = 'sale', onPurchase }: NFTCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isLoading, setPurchaseLoading] = useState(false);

  const handlePurchase = async () => {
    if (!onPurchase) return;
    
    setPurchaseLoading(true);
    try {
      await onPurchase(creation.creationId);
    } catch (error) {
      console.error('Purchase failed:', error);
    } finally {
      setPurchaseLoading(false);
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  return (
    <Card className={cn('nft-card group', variant === 'preview' && 'cursor-pointer')}>
      <div className="relative">
        {/* Asset Preview */}
        <div className="aspect-square overflow-hidden rounded-t-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20">
          {creation.creationType === 'art' ? (
            <img
              src={creation.thumbnailUrl}
              alt={creation.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `https://via.placeholder.com/400x400/1a1a2e/ffffff?text=${encodeURIComponent(creation.title)}`;
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/20 to-primary/20">
              <Music className="w-16 h-16 text-accent" />
            </div>
          )}
        </div>

        {/* Overlay Actions */}
        <div className="absolute top-3 right-3 flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              'h-8 w-8 p-0 bg-black/50 backdrop-blur-sm hover:bg-black/70',
              isLiked && 'text-red-500'
            )}
            onClick={handleLike}
          >
            <Heart className={cn('h-4 w-4', isLiked && 'fill-current')} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 bg-black/50 backdrop-blur-sm hover:bg-black/70"
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>

        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm text-white border-white/20">
            {creation.creationType === 'art' ? (
              <>
                <Palette className="w-3 h-3 mr-1" />
                Art
              </>
            ) : (
              <>
                <Music className="w-3 h-3 mr-1" />
                Music
              </>
            )}
          </Badge>
        </div>

        {/* Minted Status */}
        {creation.mintedOnChain && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="default" className="bg-green-500/80 text-white">
              Minted
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        {/* Creator Info */}
        <div className="flex items-center space-x-3 mb-3">
          <Avatar size="sm">
            <AvatarImage src={creation.creator?.profilePictureUrl} />
            <AvatarFallback>
              {creation.creator?.username?.charAt(0) || 'A'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">
              {creation.creator?.username || 'Anonymous'}
            </p>
            <p className="text-xs text-text-secondary">
              Creator
            </p>
          </div>
        </div>

        {/* Title and Description */}
        <div className="space-y-2">
          <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
            {creation.title}
          </h3>
          <p className="text-sm text-text-secondary line-clamp-2">
            {truncateText(creation.description, 80)}
          </p>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        {/* Price */}
        <div className="flex flex-col">
          <span className="text-xs text-text-secondary">Price</span>
          <span className="font-bold text-accent">
            {formatVibeCoins(creation.priceVibeCoins)} VIBE
          </span>
        </div>

        {/* Action Button */}
        {variant === 'sale' && (
          <Button
            variant="primary"
            size="sm"
            loading={isLoading}
            onClick={handlePurchase}
            className="ml-4"
          >
            Buy Now
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
