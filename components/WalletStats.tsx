'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Coins, Palette, TrendingUp } from 'lucide-react';
import { WalletStats as WalletStatsType } from '@/lib/types';
import { formatVibeCoins } from '@/lib/utils';

interface WalletStatsProps {
  stats: WalletStatsType;
}

export function WalletStats({ stats }: WalletStatsProps) {
  const statItems = [
    {
      title: 'Vibe Coin Balance',
      value: formatVibeCoins(stats.vibeCoins),
      suffix: 'VIBE',
      icon: Coins,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      title: 'NFTs Owned',
      value: stats.nftsOwned.toString(),
      suffix: 'items',
      icon: Palette,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Total Earnings',
      value: formatVibeCoins(stats.totalEarnings),
      suffix: 'VIBE',
      icon: TrendingUp,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {statItems.map((item, index) => (
        <Card key={index} className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              {item.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${item.bgColor}`}>
              <item.icon className={`h-4 w-4 ${item.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline space-x-2">
              <div className={`text-2xl font-bold ${item.color}`}>
                {item.value}
              </div>
              <span className="text-sm text-text-secondary">
                {item.suffix}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
