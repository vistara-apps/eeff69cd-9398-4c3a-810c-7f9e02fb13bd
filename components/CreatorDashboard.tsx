'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { 
  TrendingUp, 
  DollarSign, 
  Eye, 
  Heart, 
  Upload, 
  BarChart3,
  Calendar,
  Download
} from 'lucide-react';
import { formatVibeCoins } from '@/lib/utils';

export function CreatorDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  const stats = {
    totalEarnings: 3420,
    totalSales: 28,
    totalViews: 1250,
    totalLikes: 89,
    pendingPayouts: 450,
  };

  const recentSales = [
    {
      id: '1',
      title: 'Cosmic Dreams',
      buyer: '0x1234...5678',
      amount: 250,
      date: '2024-01-15',
      status: 'completed',
    },
    {
      id: '2',
      title: 'Neural Symphony',
      buyer: '0x9876...4321',
      amount: 180,
      date: '2024-01-14',
      status: 'completed',
    },
    {
      id: '3',
      title: 'Digital Metamorphosis',
      buyer: '0x5555...7777',
      amount: 320,
      date: '2024-01-13',
      status: 'pending',
    },
  ];

  const handlePayout = () => {
    console.log('Requesting payout...');
    // Implement payout logic
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold gradient-text">Creator Dashboard</h2>
          <p className="text-text-secondary mt-1">
            Track your earnings, manage your creations, and grow your audience
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button variant="primary" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Upload New
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Total Earnings
            </CardTitle>
            <DollarSign className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">
              {formatVibeCoins(stats.totalEarnings)} VIBE
            </div>
            <p className="text-xs text-text-secondary">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Total Sales
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {stats.totalSales}
            </div>
            <p className="text-xs text-text-secondary">
              +3 this week
            </p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Total Views
            </CardTitle>
            <Eye className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {stats.totalViews.toLocaleString()}
            </div>
            <p className="text-xs text-text-secondary">
              +8% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Total Likes
            </CardTitle>
            <Heart className="h-4 w-4 text-red-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-400">
              {stats.totalLikes}
            </div>
            <p className="text-xs text-text-secondary">
              +15 this week
            </p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Pending Payouts
            </CardTitle>
            <Calendar className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-400">
              {formatVibeCoins(stats.pendingPayouts)} VIBE
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-2 w-full"
              onClick={handlePayout}
            >
              Request Payout
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="analytics">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="sales">Sales History</TabsTrigger>
          <TabsTrigger value="creations">My Creations</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Performance Analytics</CardTitle>
                <div className="flex items-center space-x-2">
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="input-field text-sm"
                  >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                  </select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-surface/30 rounded-lg">
                <div className="text-center text-text-secondary">
                  <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Analytics chart would be displayed here</p>
                  <p className="text-sm">Integration with charting library needed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentSales.map((sale) => (
                  <div
                    key={sale.id}
                    className="flex items-center justify-between p-4 bg-surface/30 rounded-lg"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium text-text-primary">{sale.title}</h4>
                      <p className="text-sm text-text-secondary">
                        Sold to {sale.buyer} on {new Date(sale.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-bold text-accent">
                          {formatVibeCoins(sale.amount)} VIBE
                        </div>
                      </div>
                      <Badge
                        variant={sale.status === 'completed' ? 'default' : 'secondary'}
                      >
                        {sale.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="creations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>My Creations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center text-text-secondary py-8">
                <Upload className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Your creations will appear here</p>
                <Button variant="primary" className="mt-4">
                  Upload Your First Creation
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payout History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center text-text-secondary py-8">
                <DollarSign className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No payouts yet</p>
                <p className="text-sm">Your payout history will appear here once you start earning</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
