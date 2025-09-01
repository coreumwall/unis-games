import React, { useState, useEffect } from 'react';
import { Client } from 'coreum-js';
import { SigningStargateClient } from '@cosmjs/stargate';

/**
 * Unis.games Wallet Connection Component
 * Handles Coreum blockchain wallet connectivity and token validation
 */

interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: string;
  hasRequiredTokens: boolean;
}

// Coreum network configuration
const COREUM_CONFIG = {
  // Testnet configuration
  testnet: {
    chainId: 'coreum-testnet-1',
    chainName: 'Coreum Testnet',
    rpc: 'https://full-node.testnet-1.coreum.dev:26657',
    rest: 'https://full-node.testnet-1.coreum.dev:1317',
    explorer: 'https://explorer.testnet-1.coreum.dev/coreum',
    denom: 'utestcore'
  },
  // Mainnet configuration
  mainnet: {
    chainId: 'coreum-mainnet-1',
    chainName: 'Coreum',
    rpc: 'https://full-node.mainnet-1.coreum.dev:26657',
    rest: 'https://full-node.mainnet-1.coreum.dev:1317',
    explorer: 'https://explorer.coreum.com/coreum',
    denom: 'ucore'
  }
};

// Use testnet for development
const currentNetwork = COREUM_CONFIG.testnet;

export const WalletConnection: React.FC = () => {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: '0',
    hasRequiredTokens: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize Coreum client
  const initializeClient = async () => {
    try {
      const client = new Client({ 
        endpoint: currentNetwork.rpc 
      });
      return client;
    } catch (err) {
      console.error('Failed to initialize Coreum client:', err);
      setError('Failed to connect to Coreum network');
      return null;
    }
  };

  // Connect to Keplr wallet
  const connectKeplr = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Check if Keplr is installed
      if (!window.keplr) {
        throw new Error('Please install Keplr wallet extension');
      }

      // Request chain addition to Keplr
      await window.keplr.experimentalSuggestChain({
        chainId: currentNetwork.chainId,
        chainName: currentNetwork.chainName,
        rpc: currentNetwork.rpc,
        rest: currentNetwork.rest,
        bip44: {
          coinType: 990,
        },
        bech32Config: {
          bech32PrefixAccAddr: 'core',
          bech32PrefixAccPub: 'corepub',
          bech32PrefixValAddr: 'corevaloper',
          bech32PrefixValPub: 'corevaloperpub',
          bech32PrefixConsAddr: 'corevalcons',
          bech32PrefixConsPub: 'corevalconspub',
        },
        currencies: [
          {
            coinDenom: currentNetwork.denom === 'ucore' ? 'CORE' : 'TESTCORE',
            coinMinimalDenom: currentNetwork.denom,
            coinDecimals: 6,
          },
        ],
        feeCurrencies: [
          {
            coinDenom: currentNetwork.denom === 'ucore' ? 'CORE' : 'TESTCORE',
            coinMinimalDenom: currentNetwork.denom,
            coinDecimals: 6,
            gasPriceStep: {
              low: 0.0625,
              average: 0.1,
              high: 0.25,
            },
          },
        ],
        stakeCurrency: {
          coinDenom: currentNetwork.denom === 'ucore' ? 'CORE' : 'TESTCORE',
          coinMinimalDenom: currentNetwork.denom,
          coinDecimals: 6,
        },
        features: ['ibc-transfer', 'ibc-go'],
      });

      // Enable the chain
      await window.keplr.enable(currentNetwork.chainId);

      // Get account info
      const offlineSigner = window.keplr.getOfflineSigner(currentNetwork.chainId);
      const accounts = await offlineSigner.getAccounts();
      
      if (accounts.length === 0) {
        throw new Error('No accounts found');
      }

      const address = accounts[0].address;
      
      // Get balance
      const client = await initializeClient();
      if (client) {
        const balances = await client.bank.allBalances(address);
        const coreBalance = balances.find(b => b.denom === currentNetwork.denom);
        
        setWalletState({
          isConnected: true,
          address,
          balance: coreBalance ? coreBalance.amount : '0',
          hasRequiredTokens: coreBalance && parseInt(coreBalance.amount) > 0
        });
      }

    } catch (err: any) {
      console.error('Wallet connection error:', err);
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setIsLoading(false);
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setWalletState({
      isConnected: false,
      address: null,
      balance: '0',
      hasRequiredTokens: false
    });
    setError(null);
  };

  // Validate token holdings for game access
  const validateGameAccess = async (requiredAmount: number = 1000000) => {
    if (!walletState.address) return false;

    try {
      const client = await initializeClient();
      if (!client) return false;

      const balances = await client.bank.allBalances(walletState.address);
      const coreBalance = balances.find(b => b.denom === currentNetwork.denom);
      
      if (!coreBalance) return false;
      
      const hasEnough = parseInt(coreBalance.amount) >= requiredAmount;
      setWalletState(prev => ({ ...prev, hasRequiredTokens: hasEnough }));
      
      return hasEnough;
    } catch (err) {
      console.error('Validation error:', err);
      return false;
    }
  };

  // Format balance for display
  const formatBalance = (amount: string) => {
    const balance = parseInt(amount) / 1000000; // Convert from micro units
    return balance.toFixed(6);
  };

  // Shorten address for display
  const shortenAddress = (addr: string) => {
    if (!addr) return '';
    return `${addr.slice(0, 10)}...${addr.slice(-8)}`;
  };

  return (
    <div className="wallet-connection-container">
      <style jsx>{`
        .wallet-connection-container {
          background: linear-gradient(135deg, #0A0E1A 0%, #1a1f2e 100%);
          border: 1px solid #6366F1;
          border-radius: 12px;
          padding: 24px;
          color: white;
          font-family: 'Inter', sans-serif;
          max-width: 400px;
          margin: 20px auto;
          box-shadow: 0 0 30px rgba(99, 102, 241, 0.3);
        }

        .wallet-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .wallet-title {
          font-size: 20px;
          font-weight: 700;
          background: linear-gradient(90deg, #6366F1, #818CF8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .network-badge {
          background: rgba(99, 102, 241, 0.2);
          border: 1px solid #6366F1;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          color: #818CF8;
        }

        .wallet-info {
          background: rgba(0, 0, 0, 0.3);
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 16px;
        }

        .info-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .info-row:last-child {
          margin-bottom: 0;
        }

        .info-label {
          color: #94A3B8;
          font-size: 14px;
        }

        .info-value {
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 500;
        }

        .connect-button {
          width: 100%;
          background: linear-gradient(90deg, #6366F1, #818CF8);
          color: white;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .connect-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 20px rgba(99, 102, 241, 0.5);
        }

        .connect-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .disconnect-button {
          background: transparent;
          border: 1px solid #F59E0B;
          color: #F59E0B;
        }

        .disconnect-button:hover {
          background: rgba(245, 158, 11, 0.1);
        }

        .status-indicator {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-right: 8px;
        }

        .status-connected {
          background: #10B981;
          box-shadow: 0 0 10px #10B981;
        }

        .status-disconnected {
          background: #94A3B8;
        }

        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid #EF4444;
          color: #F87171;
          padding: 12px;
          border-radius: 8px;
          margin-top: 16px;
          font-size: 14px;
        }

        .access-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .access-granted {
          background: rgba(16, 185, 129, 0.2);
          color: #10B981;
          border: 1px solid #10B981;
        }

        .access-denied {
          background: rgba(239, 68, 68, 0.2);
          color: #EF4444;
          border: 1px solid #EF4444;
        }
      `}</style>

      <div className="wallet-header">
        <h2 className="wallet-title">Unis.games Wallet</h2>
        <span className="network-badge">
          {currentNetwork.chainName}
        </span>
      </div>

      {walletState.isConnected ? (
        <>
          <div className="wallet-info">
            <div className="info-row">
              <span className="info-label">Status</span>
              <span className="info-value">
                <span className="status-indicator status-connected"></span>
                Connected
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Address</span>
              <span className="info-value">
                {shortenAddress(walletState.address || '')}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Balance</span>
              <span className="info-value">
                {formatBalance(walletState.balance)} {currentNetwork.denom === 'ucore' ? 'CORE' : 'TESTCORE'}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Game Access</span>
              <span className="info-value">
                {walletState.hasRequiredTokens ? (
                  <span className="access-badge access-granted">✓ Granted</span>
                ) : (
                  <span className="access-badge access-denied">✗ Insufficient Tokens</span>
                )}
              </span>
            </div>
          </div>
          <button 
            className="connect-button disconnect-button" 
            onClick={disconnectWallet}
          >
            Disconnect Wallet
          </button>
        </>
      ) : (
        <>
          <div className="wallet-info">
            <div className="info-row">
              <span className="info-label">Status</span>
              <span className="info-value">
                <span className="status-indicator status-disconnected"></span>
                Not Connected
              </span>
            </div>
          </div>
          <button 
            className="connect-button" 
            onClick={connectKeplr}
            disabled={isLoading}
          >
            {isLoading ? 'Connecting...' : 'Connect Keplr Wallet'}
          </button>
        </>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
    </div>
  );
};

// Type definitions for Keplr
declare global {
  interface Window {
    keplr: any;
  }
}

export default WalletConnection;