'use client';

import { useEffect, useState } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { Header } from '@/components/Header';
import { WalletStats } from '@/components/WalletStats';
import { DiscoveryFeed } from '@/components/DiscoveryFeed';
import { CreatorDashboard } from '@/components/CreatorDashboard';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { 
  Sparkles, 
  Palette, 
  Music, 
  TrendingUp, 
  Users, 
  Zap,
  ArrowRight,
  Play
} from 'lucide-react';
import { MOCK_USER_STATS } from '@/lib/constants';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const [activeTab, setActiveTab] = useState('explore');

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-12 mb-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 gradient-text text-shadow">
              Artisan Flow
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary mb-8 leading-relaxed">
              Monetize your AI creations and own your art's journey. 
              <br />
              Create, sell, and collect AI-generated art and music on Base.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button variant="primary" size="lg" className="group">
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Start Creating
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button variant="outline" size="lg">
                Explore Gallery
              </Button>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card className="glass-card text-center p-6 hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">AI Art Generation</h3>
                <p className="text-text-secondary text-sm">
                  Create stunning artwork with integrated AI tools and upload to the marketplace
                </p>
              </Card>

              <Card className="glass-card text-center p-6 hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Music className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Music Creation</h3>
                <p className="text-text-secondary text-sm">
                  Compose AI-generated music and sell your unique soundscapes
                </p>
              </Card>

              <Card className="glass-card text-center p-6 hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Instant Payouts</h3>
                <p className="text-text-secondary text-sm">
                  Get paid in Vibe Coins with transparent, blockchain-verified transactions
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Wallet Stats */}
        <section className="mb-12">
          <WalletStats stats={MOCK_USER_STATS} />
        </section>

        {/* Platform Stats */}
        <section className="mb-12">
          <Card className="glass-card p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">12.5K</div>
                <div className="text-text-secondary">Total Creations</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">3.2K</div>
                <div className="text-text-secondary">Active Creators</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">89K</div>
                <div className="text-text-secondary">VIBE Coins Earned</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">1.8K</div>
                <div className="text-text-secondary">NFTs Minted</div>
              </div>
            </div>
          </Card>
        </section>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="explore" className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>Explore</span>
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="community" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Community</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="explore">
            <DiscoveryFeed />
          </TabsContent>

          <TabsContent value="dashboard">
            <CreatorDashboard />
          </TabsContent>

          <TabsContent value="community">
            <Card className="p-8 text-center">
              <Users className="w-16 h-16 mx-auto mb-4 text-primary opacity-50" />
              <h3 className="text-2xl font-bold text-text-primary mb-4">
                Community Features Coming Soon
              </h3>
              <p className="text-text-secondary mb-6">
                Connect with other creators, join discussions, and collaborate on amazing projects.
              </p>
              <Button variant="primary">
                Join Our Discord
              </Button>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">AF</span>
              </div>
              <span className="text-lg font-bold gradient-text">Artisan Flow</span>
            </div>
            
            <div className="text-text-secondary text-sm">
              © 2024 Artisan Flow. Built on Base blockchain.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
