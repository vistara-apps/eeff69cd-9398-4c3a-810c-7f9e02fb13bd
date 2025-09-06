'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PrivyProvider } from '@privy-io/react-auth';
import { WagmiProvider } from '@privy-io/wagmi';
import { MiniKitProvider } from '@coinbase/onchainkit/minikit';
import { base } from 'viem/chains';
import { http } from 'viem';
import { createConfig } from 'wagmi';
import { Toaster } from 'react-hot-toast';
import { useState } from 'react';

// Wagmi configuration
const wagmiConfig = createConfig({
  chains: [base],
  transports: {
    [base.id]: http(process.env.NEXT_PUBLIC_RPC_URL || 'https://mainnet.base.org'),
  },
});

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <PrivyProvider
        appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID!}
        config={{
          appearance: {
            theme: 'dark',
            accentColor: '#FF6B35',
            logo: '/logo.png',
          },
          embeddedWallets: {
            createOnLogin: 'users-without-wallets',
            requireUserPasswordOnCreate: false,
          },
          loginMethods: ['wallet', 'email', 'sms'],
          supportedChains: [base],
        }}
      >
        <WagmiProvider config={wagmiConfig}>
          <MiniKitProvider
            chain={base}
            apiKey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY || 'cdp_demo_key'}
          >
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'hsl(210, 36%, 11%)',
                  color: 'hsl(0, 0%, 95%)',
                  border: '1px solid hsl(210, 36%, 20%)',
                },
                success: {
                  iconTheme: {
                    primary: 'hsl(30, 90%, 55%)',
                    secondary: 'hsl(210, 36%, 11%)',
                  },
                },
                error: {
                  iconTheme: {
                    primary: 'hsl(0, 84%, 60%)',
                    secondary: 'hsl(210, 36%, 11%)',
                  },
                },
              }}
            />
          </MiniKitProvider>
        </WagmiProvider>
      </PrivyProvider>
    </QueryClientProvider>
  );
}
