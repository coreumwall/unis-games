# Coreum Wallet Integration Guide for Unis.games

## Overview
This guide provides comprehensive information on integrating Coreum blockchain wallet connectivity and validation features into the Unis.games website.

## Installed Repositories

### 1. Coreum Workshops
- **Location**: `coreum-integration/workshops/`
- **Key Project**: `Boostrap_WebApp_Development/` - A complete Next.js application with wallet integration
- **Features**: 
  - Wallet connection (Keplr, Cosmostation, Leap, Frontier)
  - NFT minting and management
  - Token transactions
  - Balance validation

### 2. Coreum Tutorials
- **Location**: `coreum-integration/tutorials/`
- **Purpose**: Step-by-step guides for various Coreum features

### 3. Token Registry
- **Location**: `coreum-integration/token-registry/`
- **Purpose**: Registry of all Coreum assets for validation

### 4. Wallet Integration App (Template)
- **Location**: `coreum-integration/wallet-integration-app/`
- **Dependencies Installed**: coreum-js, @cosmjs/stargate, @cosmjs/proto-signing

## Key Features for Unis.games

### 1. Wallet Connection
The Bootstrap WebApp provides wallet connection through `@cosmos-kit`:

```typescript
// From src/components/Header/index.tsx
import { useChain } from "@cosmos-kit/react";
import { chainName } from "../../config/defaults";

const chainContext = useChain(chainName);

// Connect wallet
if (!chainContext.isWalletConnected) {
  chainContext.connect();
}

// Get wallet address
const userAddress = chainContext.address;
```

### 2. Balance Validation
Validate user holdings using the Coreum SDK:

```typescript
// Using coreum-js
import { Client } from 'coreum-js';

// Query user balances
const client = new Client({ 
  endpoint: 'https://full-node.testnet-1.coreum.dev:26657' 
});

const balances = await client.bank.allBalances(userAddress);
```

### 3. Supported Wallets
- **Keplr**: Most popular Cosmos wallet
- **Cosmostation**: Professional-grade wallet
- **Leap**: Multi-chain wallet
- **Frontier**: DeFi wallet

### 4. Token & NFT Operations
The workshop includes examples for:
- Issuing NFT classes
- Minting NFTs
- Sending tokens
- Querying asset information

## Implementation Steps

### Step 1: Set Up Environment
Create a `.env.local` file in the Bootstrap WebApp:
```
NEXT_PUBLIC_CHAIN_ID=coreum-testnet-1
NEXT_PUBLIC_CHAIN_RPC_ENDPOINT=https://full-node.testnet-1.coreum.dev:26657
```

### Step 2: Run the Example Application
```bash
cd coreum-integration/workshops/Boostrap_WebApp_Development
npm run dev
```
Access at: http://localhost:3000

### Step 3: Integrate into Unis.games
Copy relevant components:
- Wallet connection logic from `src/contexts/`
- UI components from `src/components/Header/`
- Configuration from `src/config/`

### Step 4: Customize for Gaming
Modify the templates to fit Unis.games aesthetic:
- Update colors to match gaming theme
- Add gaming-specific token validation
- Implement game asset verification

## Validation Features

### Check Token Holdings
```typescript
async function validateHoldings(address: string, requiredToken: string) {
  const balances = await client.bank.allBalances(address);
  const hasToken = balances.find(b => b.denom === requiredToken);
  return hasToken && parseInt(hasToken.amount) > 0;
}
```

### Verify NFT Ownership
```typescript
async function verifyNFTOwnership(address: string, classId: string) {
  const nfts = await client.nft.owner(classId, address);
  return nfts.length > 0;
}
```

### Gate Content by Holdings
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

## Network Configuration

### Mainnet
```javascript
const mainnetConfig = {
  chainId: 'coreum-mainnet-1',
  chainName: 'Coreum',
  rpc: 'https://full-node.mainnet-1.coreum.dev:26657',
  rest: 'https://full-node.mainnet-1.coreum.dev:1317',
  explorer: 'https://explorer.coreum.com/coreum'
};
```

### Testnet
```javascript
const testnetConfig = {
  chainId: 'coreum-testnet-1', 
  chainName: 'Coreum Testnet',
  rpc: 'https://full-node.testnet-1.coreum.dev:26657',
  rest: 'https://full-node.testnet-1.coreum.dev:1317',
  explorer: 'https://explorer.testnet-1.coreum.dev/coreum'
};
```

## Next Steps

1. **Test Wallet Connection**: Run the Bootstrap WebApp to test wallet connections
2. **Customize UI**: Modify components to match Unis.games aesthetic
3. **Implement Validation**: Add token/NFT validation for game access
4. **Deploy**: Configure for production with mainnet settings

## Resources

- [Coreum Documentation](https://docs.coreum.dev)
- [Coreum JS SDK](https://www.npmjs.com/package/coreum-js)
- [Cosmos Kit](https://github.com/cosmology-tech/cosmos-kit)
- [Workshop Repository](https://github.com/CoreumFoundation/workshops)

## Support

For issues or questions:
- Coreum Discord: https://discord.gg/coreum
- GitHub Issues: https://github.com/CoreumFoundation/coreum/issues