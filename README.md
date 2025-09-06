# Artisan Flow

**Monetize your AI creations and own your art's journey.**

A marketplace for AI-generated art and music, enabling creators to sell their works for Vibe Coins, with blockchain-verified ownership and transparent compensation.

## 🚀 Features

### Core Features
- **AI Art/Music Generation & Upload**: Create stunning artwork using integrated AI tools or upload existing AI-generated content
- **Vibe Coin Wallet & Transactions**: Seamless payment system with native Vibe Coin integration
- **Immutable Ownership & Provenance**: NFT minting on Base blockchain with transparent ownership tracking
- **Creator Compensation Dashboard**: Real-time earnings tracking and automated royalty distribution
- **Curated Discovery Feed**: Personalized content discovery with advanced filtering

### Technical Highlights
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom design system
- **Privy** for wallet authentication
- **Supabase** for backend services
- **Base blockchain** integration
- **OpenAI API** for AI content generation
- **Pinata** for IPFS storage
- **Zora API** for NFT minting

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **UI Components**: Custom component library with shadcn/ui patterns
- **State Management**: React Query (TanStack Query)
- **Animations**: Framer Motion

### Backend & Services
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Privy (Web3 wallet integration)
- **Blockchain**: Base (Ethereum L2)
- **File Storage**: Pinata (IPFS)
- **AI Services**: OpenAI API (DALL-E, GPT)
- **NFT Platform**: Zora API

### Development Tools
- **Package Manager**: npm/yarn
- **Linting**: ESLint with TypeScript rules
- **Formatting**: Prettier
- **Type Checking**: TypeScript strict mode
- **Git Hooks**: Husky (optional)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Environment Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd artisan-flow
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Variables**
   
   Copy `.env.example` to `.env.local` and fill in your API keys:

   ```bash
   cp .env.example .env.local
   ```

   Required environment variables:
   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

   # Privy Authentication
   NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
   PRIVY_APP_SECRET=your_privy_app_secret

   # OpenAI
   OPENAI_API_KEY=your_openai_api_key

   # Pinata (IPFS)
   PINATA_API_KEY=your_pinata_api_key
   PINATA_SECRET_API_KEY=your_pinata_secret_key
   PINATA_JWT=your_pinata_jwt

   # Base Blockchain
   NEXT_PUBLIC_RPC_URL=https://mainnet.base.org
   NEXT_PUBLIC_CHAIN_ID=8453

   # Zora
   ZORA_API_KEY=your_zora_api_key

   # OnchainKit
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key
   ```

4. **Database Setup**
   
   Set up your Supabase database with the required tables. The schema includes:
   - `users` - User profiles and wallet information
   - `creations` - AI-generated art and music listings
   - `sales` - Transaction history
   - `vibe_coin_balances` - User token balances

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
artisan-flow/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── creations/     # Creation management
│   │   └── ai/            # AI generation endpoints
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── providers.tsx      # App providers
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── Header.tsx        # Navigation header
│   ├── DiscoveryFeed.tsx # Content discovery
│   ├── CreatorDashboard.tsx # Creator tools
│   ├── NFTCard.tsx       # NFT display component
│   └── WalletStats.tsx   # Wallet information
├── lib/                  # Utilities and services
│   ├── services/         # External service integrations
│   │   ├── supabase.ts   # Database operations
│   │   ├── openai.ts     # AI generation
│   │   ├── pinata.ts     # IPFS storage
│   │   └── blockchain.ts # Blockchain interactions
│   ├── types.ts          # TypeScript type definitions
│   ├── constants.ts      # App constants
│   └── utils.ts          # Utility functions
├── public/               # Static assets
├── .env.example          # Environment variables template
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## 🎨 Design System

### Color Palette
- **Background**: `hsl(210, 36%, 7%)` - Deep dark blue
- **Surface**: `hsl(210, 36%, 11%)` - Elevated surfaces
- **Accent**: `hsl(30, 90%, 55%)` - Orange accent color
- **Primary**: `hsl(210, 70%, 50%)` - Blue primary
- **Text Primary**: `hsl(0, 0%, 95%)` - High contrast text
- **Text Secondary**: `hsl(210, 5%, 70%)` - Muted text

### Typography
- **Display**: 3rem, extrabold, tight leading
- **Heading**: 1.875rem, bold
- **Subheading**: 1.25rem, semibold
- **Body**: 1rem, normal, relaxed leading

### Spacing & Layout
- **Grid**: 12-column fluid grid with 16px gutters
- **Container**: max-width screen-xl with 16px padding
- **Spacing Scale**: 8px, 16px, 24px base units

## 🔧 API Documentation

### Authentication
- `POST /api/auth/login` - User authentication with Privy

### Creations
- `GET /api/creations` - List creations with filtering
- `POST /api/creations` - Create new artwork/music
- `GET /api/creations/[id]` - Get specific creation
- `PUT /api/creations/[id]` - Update creation
- `POST /api/creations/[id]/like` - Like/unlike creation

### AI Generation
- `POST /api/ai/generate` - Generate AI content (art/music)

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
1. Build the application:
   ```bash
   npm run build
   ```
2. Start the production server:
   ```bash
   npm start
   ```

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Run tests (when implemented)
npm test
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

For support, email support@artisanflow.com or join our Discord community.

## 🔗 Links

- **Website**: [artisanflow.com](https://artisanflow.com)
- **Documentation**: [docs.artisanflow.com](https://docs.artisanflow.com)
- **Discord**: [discord.gg/artisanflow](https://discord.gg/artisanflow)
- **Twitter**: [@ArtisanFlow](https://twitter.com/ArtisanFlow)

---

Built with ❤️ by the Artisan Flow team on Base blockchain.
