'use client';

import { useState, useEffect } from 'react';
import { NFTCard } from '@/components/NFTCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Search, Filter, TrendingUp, Clock, Heart } from 'lucide-react';
import { Creation } from '@/lib/types';
import { MOCK_CREATIONS } from '@/lib/constants';

export function DiscoveryFeed() {
  const [creations, setCreations] = useState<Creation[]>([]);
  const [filteredCreations, setFilteredCreations] = useState<Creation[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const loadCreations = async () => {
      setIsLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCreations(MOCK_CREATIONS);
      setFilteredCreations(MOCK_CREATIONS);
      setIsLoading(false);
    };

    loadCreations();
  }, []);

  useEffect(() => {
    let filtered = creations;

    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter(creation => creation.creationType === selectedType);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(creation =>
        creation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        creation.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        creation.creator?.username?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.priceVibeCoins - b.priceVibeCoins);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.priceVibeCoins - a.priceVibeCoins);
        break;
      case 'newest':
        // For demo, we'll just reverse the order
        filtered.reverse();
        break;
      default:
        // trending - keep original order
        break;
    }

    setFilteredCreations(filtered);
  }, [creations, selectedType, searchQuery, sortBy]);

  const handlePurchase = async (creationId: string) => {
    // Simulate purchase
    console.log('Purchasing creation:', creationId);
    // Here you would integrate with the actual purchase logic
    await new Promise(resolve => setTimeout(resolve, 2000));
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-surface rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card p-4">
                <div className="aspect-square bg-surface rounded-lg mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-surface rounded w-3/4"></div>
                  <div className="h-3 bg-surface rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold gradient-text">Discover Amazing Creations</h2>
          <p className="text-text-secondary mt-1">
            Explore AI-generated art and music from talented creators
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
            <Input
              variant="search"
              placeholder="Search creations, artists, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Type Filter */}
          <Tabs value={selectedType} onValueChange={setSelectedType}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="art">Art</TabsTrigger>
              <TabsTrigger value="music">Music</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field min-w-[140px]"
          >
            <option value="trending">Trending</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Total Creations
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {filteredCreations.length}
            </div>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Active Artists
            </CardTitle>
            <Heart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {new Set(filteredCreations.map(c => c.creatorId)).size}
            </div>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Avg. Price
            </CardTitle>
            <Clock className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">
              {Math.round(filteredCreations.reduce((sum, c) => sum + c.priceVibeCoins, 0) / filteredCreations.length || 0)} VIBE
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results */}
      {filteredCreations.length === 0 ? (
        <Card className="p-8 text-center">
          <div className="text-text-secondary">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No creations found</h3>
            <p>Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCreations.map((creation) => (
            <NFTCard
              key={creation.creationId}
              creation={creation}
              variant="sale"
              onPurchase={handlePurchase}
            />
          ))}
        </div>
      )}
    </div>
  );
}
