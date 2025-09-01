# Unis.games - Complete Project Documentation

## 🎮 Project Overview

Unis.games is a cutting-edge gaming platform that integrates blockchain technology with web3 features, providing token-gated access and NFT-based gaming experiences. The project leverages the Coreum blockchain for wallet connectivity and asset validation.

### Core Concepts
- **Name**: Unis.games
- **Social Presence**: @UNISxCORE (X.com/Twitter)
- **Focus**: United gaming community with blockchain integration
- **Technology Stack**: Next.js, TypeScript, Coreum blockchain, Web3 wallets

## 🎨 Brand Identity & Aesthetic

### Brand Essence
- **Tagline Options**: 
  - "United in Gaming, Core to the Experience"
  - "Where Gaming Unites"
  - "Core Gaming, United Community"

### CORE Values
- **C**ommunity - Foster connections between gamers
- **O**riginality - Pioneer new gaming experiences  
- **R**eliability - Never compromise on user experience
- **E**xcellence - Deliver exceptional gaming experiences

### Visual Design Guidelines

#### Background Design
**Pixel Art Landscape** - A vibrant, dreamy pixel art scene with rolling hills, mountains, and dramatic sky
- **Image Path**: `C:\Users\maiso\OneDrive\Pictures\Screenshots\Screenshot 2025-08-31 143606.png`
- **Style**: Retro pixel art with modern web integration
- **Implementation**: Full-screen fixed background with parallax scrolling effects

#### Color Palette (Extracted from Pixel Art Background)
```css
/* Sky & Mountain Colors */
--sky-top: #E8A4E8;           /* Soft pink-purple */
--sky-mid: #D490E8;           /* Vibrant purple */
--mountain-purple: #9B7EC8;   /* Muted purple */
--mountain-shadow: #7A5BA8;   /* Deep purple */

/* Landscape Colors */
--hill-bright: #7ED321;       /* Vibrant lime */
--grass-mid: #5FB829;         /* Grass green */
--grass-dark: #4A9D1F;        /* Forest green */
--accent-yellow: #A8E61D;     /* Bright chartreuse */

/* Cloud & Highlight Colors */
--cloud-pink: #FFB3E6;        /* Soft pink */
--cloud-yellow: #FFE4A1;      /* Warm yellow */
--cloud-white: #FFF5E6;       /* Cream white */

/* UI Overlay Colors */
--overlay-dark: rgba(26, 15, 46, 0.9);     /* Deep purple-black */
--overlay-light: rgba(255, 255, 255, 0.1); /* White overlay */
--glass-effect: rgba(255, 255, 255, 0.1);  /* Glassmorphism */
```

#### Typography
- **Headings**: Inter, Segoe UI, sans-serif (700-900 weight)
- **Body**: Inter, Segoe UI, sans-serif (400-500 weight)
- **Line Height**: 1.6-1.8

#### Design Principles
1. **Pixel Art Aesthetic**: Retro gaming nostalgia with modern web polish
2. **Parallax Depth**: Multi-layer scrolling for immersive experience
3. **Glassmorphism UI**: Semi-transparent panels over vibrant background
4. **Responsive Scaling**: Pixel-perfect rendering across all devices
5. **Interactive Elements**: Hover states, micro-animations, engaging CTAs
6. **Day/Night Cycles**: Optional time-based background variations

## 📁 Project Structure

```
Unis.games/
├── assets/                       # Static assets
│   └── background/              # Background images
│       └── pixel-landscape.png  # Main pixel art background
│
├── components/                   # React components
│   └── BackgroundWrapper.tsx    # Background implementation with parallax
│
├── styles/                       # CSS styles
│   └── background.css           # Background styling and animations
│
├── context/                       # Brand and design context
│   ├── README.md                 # Context overview
│   ├── backstory.md             # Project narrative
│   ├── profile.md               # Social media presence
│   ├── aesthetic.md             # Visual guidelines
│   ├── brand.md                 # Brand identity
│   ├── competitors.md           # Market analysis
│   └── inspiration/             # Design references
│
├── coreum-integration/           # Blockchain integration
│   ├── workshops/               # Example applications
│   │   └── Boostrap_WebApp_Development/  # Complete Next.js app
│   ├── tutorials/               # Step-by-step guides
│   ├── token-registry/          # Token validation
│   ├── wallet-integration-app/  # Custom wallet component
│   └── WALLET_INTEGRATION_GUIDE.md
│
├── firecrawl-mcp-server/        # Web scraping MCP
│   ├── dist/                    # Built files
│   ├── src/                     # Source code
│   └── .env                     # API configuration
│
├── playwright-mcp/              # Browser automation MCP
│   ├── lib/                     # Built files
│   └── src/                     # Source code
│
└── .claude/                     # Claude configuration
```

## 🛠️ Technical Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git
- Supported wallet extension (Keplr, Cosmostation, Leap, or Frontier)

### Environment Configuration

Create `.env.local` in your project root:

```bash
# Coreum Blockchain Configuration
NEXT_PUBLIC_CHAIN_ID=coreum-testnet-1
NEXT_PUBLIC_CHAIN_RPC_ENDPOINT=https://full-node.testnet-1.coreum.dev:26657

# Firecrawl API (for web scraping)
FIRECRAWL_API_KEY=fc-83599002e0ec4a768c73461fea9e67ab

# Production (when ready)
# NEXT_PUBLIC_CHAIN_ID=coreum-mainnet-1
# NEXT_PUBLIC_CHAIN_RPC_ENDPOINT=https://full-node.mainnet-1.coreum.dev:26657
```

## 🚀 MCP Server Setup

### Firecrawl MCP Server
**Purpose**: Web scraping and content extraction

```bash
# Navigate to directory
cd firecrawl-mcp-server

# Install dependencies (already done)
npm install

# Start server
set FIRECRAWL_API_KEY=fc-83599002e0ec4a768c73461fea9e67ab && npm start
```

**Features**:
- Web scraping and crawling
- Content extraction
- Search functionality
- Batch processing
- LLM-powered content analysis

### Playwright MCP Server
**Purpose**: Browser automation and testing

```bash
# Navigate to directory
cd playwright-mcp

# Install dependencies (already done)
npm install

# Build TypeScript
npm run build

# Start server
node lib/program.js
```

**Features**:
- Browser automation using accessibility trees
- No screenshots needed (LLM-friendly)
- Deterministic tool application
- Cross-browser support

## 💰 Coreum Blockchain Integration

### Quick Start

```bash
# Navigate to the example app
cd coreum-integration/workshops/Boostrap_WebApp_Development

# Install dependencies (already done)
npm install

# Start development server
npm run dev
```

Visit: http://localhost:3000

### Key Features

#### Wallet Connection
```typescript
import { useChain } from "@cosmos-kit/react";
import { chainName } from "@/config/defaults";

const chainContext = useChain(chainName);

// Connect wallet
if (!chainContext.isWalletConnected) {
  chainContext.connect();
}

// Get user address
const userAddress = chainContext.address;
```

#### Token Validation
```typescript
async function validateHoldings(address: string, requiredToken: string) {
  const balances = await client.bank.allBalances(address);
  const hasToken = balances.find(b => b.denom === requiredToken);
  return hasToken && parseInt(hasToken.amount) > 0;
}
```

#### NFT Verification
```typescript
async function verifyNFTOwnership(address: string, classId: string) {
  const nfts = await client.nft.owner(classId, address);
  return nfts.length > 0;
}
```

### Supported Wallets
- **Keplr**: Most popular Cosmos wallet
- **Cosmostation**: Professional-grade wallet
- **Leap**: Multi-chain wallet
- **Frontier**: DeFi wallet

### Network Configurations

#### Testnet (Development)
```javascript
{
  chainId: 'coreum-testnet-1',
  chainName: 'Coreum Testnet',
  rpc: 'https://full-node.testnet-1.coreum.dev:26657',
  rest: 'https://full-node.testnet-1.coreum.dev:1317',
  explorer: 'https://explorer.testnet-1.coreum.dev/coreum',
  denom: 'utestcore'
}
```

#### Mainnet (Production)
```javascript
{
  chainId: 'coreum-mainnet-1',
  chainName: 'Coreum',
  rpc: 'https://full-node.mainnet-1.coreum.dev:26657',
  rest: 'https://full-node.mainnet-1.coreum.dev:1317',
  explorer: 'https://explorer.coreum.com/coreum',
  denom: 'ucore'
}
```

## 🎮 Game Integration Features

### Token-Gated Access
```typescript
function GameAccess({ children }) {
  const { address, isWalletConnected } = useChain(chainName);
  const [hasAccess, setHasAccess] = useState(false);
  
  useEffect(() => {
    if (isWalletConnected && address) {
      validateHoldings(address, 'ucore').then(setHasAccess);
    }
  }, [address, isWalletConnected]);
  
  if (!hasAccess) return <div>Connect wallet with required tokens</div>;
  return children;
}
```

### NFT-Based Features
- Character skins and customization
- Achievement badges
- Tradeable game assets
- Exclusive content access
- Tournament passes

### Reward System
- Token distribution for achievements
- Leaderboard rewards
- Staking mechanisms
- Play-to-earn features

## 📝 Development Workflow

### 1. Context Updates
Always check and update context files when making design decisions:
```bash
context/
├── aesthetic.md     # Update when changing visual styles
├── brand.md        # Update for brand voice changes
└── backstory.md    # Update for mission/vision changes
```

### 2. Component Development
1. Check existing components in `coreum-integration/workshops/`
2. Follow the established patterns
3. Maintain TypeScript types
4. Use the design system colors

### 3. Blockchain Features
1. Test on testnet first
2. Validate all transactions
3. Handle wallet disconnections gracefully
4. Provide clear error messages

### 4. Testing Checklist
- [ ] Wallet connections work (all 4 wallets)
- [ ] Token validation functions correctly
- [ ] NFT operations complete successfully
- [ ] Error states handled properly
- [ ] Responsive design works
- [ ] Dark mode displays correctly

## 🔧 Commands Reference

### Development
```bash
# Start the main webapp
cd coreum-integration/workshops/Boostrap_WebApp_Development
npm run dev

# Start Firecrawl MCP
cd firecrawl-mcp-server
set FIRECRAWL_API_KEY=fc-83599002e0ec4a768c73461fea9e67ab && npm start

# Start Playwright MCP
cd playwright-mcp
node lib/program.js

# Install new dependencies
npm install [package-name] --legacy-peer-deps
```

### Build & Deploy
```bash
# Build for production
npm run build

# Run production build locally
npm start

# Type checking
npm run typecheck

# Linting
npm run lint
```

## 📚 Key Resources

### Documentation
- [Coreum Official Docs](https://docs.coreum.dev)
- [Coreum JS SDK](https://www.npmjs.com/package/coreum-js)
- [Cosmos Kit](https://github.com/cosmology-tech/cosmos-kit)
- [Next.js Documentation](https://nextjs.org/docs)

### Community & Support
- [Coreum Discord](https://discord.gg/coreum)
- [X.com Profile](https://x.com/UNISxCORE)
- [GitHub Issues](https://github.com/CoreumFoundation/coreum/issues)

### Tools & Explorers
- [Coreum Explorer (Mainnet)](https://explorer.coreum.com/coreum)
- [Coreum Explorer (Testnet)](https://explorer.testnet-1.coreum.dev/coreum)
- [Keplr Wallet](https://www.keplr.app/)

## 🎯 Implementation Priorities

### Phase 1: Foundation
1. ✅ Set up project structure
2. ✅ Configure MCP servers
3. ✅ Install Coreum integration
4. ⏳ Customize wallet connection UI
5. ⏳ Implement basic token validation

### Phase 2: Core Features
1. ⏳ Design landing page
2. ⏳ Create game lobby with token gates
3. ⏳ Implement NFT showcase
4. ⏳ Build user profile system
5. ⏳ Add leaderboards

### Phase 3: Advanced Features
1. ⏳ Marketplace for NFT trading
2. ⏳ Staking mechanisms
3. ⏳ Tournament system
4. ⏳ Achievement badges
5. ⏳ Social features

### Phase 4: Polish & Launch
1. ⏳ Performance optimization
2. ⏳ Security audit
3. ⏳ Mainnet migration
4. ⏳ Marketing website
5. ⏳ Community launch

## 🔐 Security Considerations

1. **Never commit sensitive data**: API keys, private keys, or secrets
2. **Validate all inputs**: Especially wallet addresses and amounts
3. **Use environment variables**: For all configuration
4. **Implement rate limiting**: For API calls and transactions
5. **Handle errors gracefully**: Never expose internal errors to users
6. **Audit smart contracts**: Before mainnet deployment
7. **Test thoroughly**: On testnet before mainnet

## 🌟 Best Practices

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Implement proper error boundaries
- Use async/await for blockchain calls
- Comment complex logic

### UI/UX Guidelines
- Always show loading states
- Provide clear error messages
- Make CTAs obvious
- Ensure mobile responsiveness
- Maintain consistent styling

### Performance
- Lazy load components
- Optimize images
- Cache blockchain queries
- Minimize bundle size
- Use CDN for static assets

## 🆘 Troubleshooting

### Common Issues

**Wallet won't connect**
- Ensure wallet extension is installed
- Check network configuration
- Clear browser cache
- Try different browser

**Transaction fails**
- Check gas fees
- Verify token balance
- Confirm network selection
- Review transaction parameters

**MCP server errors**
- Verify API keys are set
- Check Node.js version (18+)
- Reinstall dependencies
- Review server logs

## 📈 Monitoring & Analytics

### Key Metrics to Track
- Wallet connections per day
- Token validation success rate
- NFT minting volume
- User retention
- Transaction success rate

### Recommended Tools
- Google Analytics 4
- Mixpanel for user events
- Sentry for error tracking
- Coreum Explorer for on-chain data

## 🚢 Deployment Checklist

### Pre-deployment
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Security audit completed
- [ ] Performance optimized
- [ ] Documentation updated

### Deployment
- [ ] Build production bundle
- [ ] Configure CDN
- [ ] Set up monitoring
- [ ] Enable error tracking
- [ ] Configure analytics

### Post-deployment
- [ ] Verify all features work
- [ ] Monitor error rates
- [ ] Check performance metrics
- [ ] Gather user feedback
- [ ] Plan iterations

---

## 📌 Quick Reference

**Project Location**: `C:\Users\maiso\Projects\Unis.games`
**Main Dev Server**: `cd coreum-integration/workshops/Boostrap_WebApp_Development && npm run dev`
**Firecrawl API Key**: `fc-83599002e0ec4a768c73461fea9e67ab`
**X.com Profile**: `@UNISxCORE`
**Primary Chain**: Coreum (testnet for dev, mainnet for prod)

---

*Last Updated: August 31, 2025*
*Model: Claude Opus 4.1 (claude-opus-4-1-20250805)*