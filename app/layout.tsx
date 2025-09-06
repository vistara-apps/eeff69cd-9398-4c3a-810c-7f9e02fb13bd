import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Artisan Flow - Monetize Your AI Creations',
  description: 'A marketplace for AI-generated art and music, enabling creators to sell their works for Vibe Coins, with blockchain-verified ownership and transparent compensation.',
  keywords: ['AI art', 'NFT marketplace', 'Base blockchain', 'Vibe Coins', 'digital art'],
  authors: [{ name: 'Artisan Flow Team' }],
  openGraph: {
    title: 'Artisan Flow - Monetize Your AI Creations',
    description: 'Monetize your AI creations and own your art\'s journey.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-bg text-text-primary antialiased`}>
        <Providers>
          <div className="min-h-screen">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
