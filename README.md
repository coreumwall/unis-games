# 🎮 Unis.games - United in Gaming, Core to the Experience

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/coreumwall/unis-games)
[![Live Demo](https://img.shields.io/badge/demo-live-green)](https://unis-games.vercel.app)
[![Cosmic Racers](https://img.shields.io/badge/play-Cosmic%20Racers-blue)](https://unis-games.vercel.app/games/cosmic-racers)

## 🚀 Overview

Unis.games is a cutting-edge gaming platform that integrates blockchain technology with Web3 features, providing token-gated access and NFT-based gaming experiences. Built on the Coreum blockchain, it offers a seamless blend of traditional gaming fun with modern blockchain capabilities.

### 🎯 Live Game
**Play Now:** [Cosmic Racers](https://unis-games.vercel.app/games/cosmic-racers)

## ✨ Features

- 🎮 **Cosmic Racers** - Pixel-perfect kart racing game
- 🔗 **Blockchain Integration** - Powered by Coreum
- 🎨 **NFT Support** - Use NFTs as game assets
- 🔐 **Token-Gated Access** - Exclusive content for token holders
- 🌐 **Web3 Wallets** - Support for Keplr, Cosmostation, Leap, and Frontier
- 🎯 **Cross-Platform** - WebGL and standalone builds

## 🛠️ Tech Stack

- **Frontend:** Next.js, TypeScript, Tailwind CSS
- **Blockchain:** Coreum, Cosmos SDK
- **Game Development:** Unity, Blender
- **MCP Integrations:** Unity MCP, Blender MCP
- **Deployment:** Vercel, WebGL

## 🎮 Games

### Cosmic Racers
A retro-styled kart racing game with:
- 4 AI opponents
- Power-up system (Boost, Shield, Lightning)
- 3-lap races with checkpoints
- Pixel art aesthetic
- Responsive controls

**Controls:**
- `W/↑` - Accelerate
- `S/↓` - Brake/Reverse
- `A/←` `D/→` - Steer
- `SPACE` - Use Power-up
- `ENTER` - Start Race

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Unity 2021.3+ (for development)
- Blender 4.5+ (for asset creation)

### Installation

```bash
# Clone the repository
git clone https://github.com/coreumwall/unis-games.git
cd unis-games

# Navigate to the web app
cd coreum-integration/workshops/Boostrap_WebApp_Development

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` to see the app.

## 🔧 Development Pipeline

### Complete Asset → Game → Deploy Pipeline

1. **Blender** (3D Assets)
   ```bash
   # Run asset creation script
   blender --python blender_scripts/create_kart.py
   ```

2. **Unity** (Game Development)
   - Import FBX models
   - Apply physics and controls
   - Build for target platforms

3. **Deploy** (Distribution)
   ```bash
   # Deploy to Vercel
   vercel --prod
   ```

## 🌐 Blockchain Integration

### Wallet Connection
```typescript
import { useChain } from "@cosmos-kit/react";

const chainContext = useChain("coreum");
if (!chainContext.isWalletConnected) {
  chainContext.connect();
}
```

### Supported Wallets
- Keplr
- Cosmostation
- Leap
- Frontier

## 📁 Project Structure

```
Unis.games/
├── assets/                    # Static assets
├── blender-mcp/              # Blender MCP server
├── blender_scripts/          # Blender automation scripts
├── components/               # React components
├── context/                  # Brand and design context
├── coreum-integration/       # Blockchain integration
│   └── workshops/           # Main web application
├── styles/                   # CSS styles
├── unity-mcp/               # Unity MCP server
└── unity_scripts/           # Unity C# scripts
```

## 🎨 Design System

### Color Palette
- **Primary Green:** `#7ED321`
- **Accent Yellow:** `#FFE4A1`
- **Purple:** `#9B7EC8`
- **Dark BG:** `#1A0F2E`

### Typography
- **Headings:** Inter, 700-900 weight
- **Body:** Inter, 400-500 weight

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Coreum Foundation for blockchain infrastructure
- Unity and Blender communities
- All contributors and testers

## 📞 Contact

- **X/Twitter:** [@UNISxCORE](https://x.com/UNISxCORE)
- **Website:** [unis-games.vercel.app](https://unis-games.vercel.app)
- **Email:** coreumwall@gmail.com

---

**Unis.games** - Where Gaming Unites 🎮🚀