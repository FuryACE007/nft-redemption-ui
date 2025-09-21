"use client";

import React, { useCallback, useMemo } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletReadyState } from "@solana/wallet-adapter-base";
import { Button } from "./ui/Button";
import { Wallet, Copy, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";

interface WalletConnectionButtonProps {
  onWalletConnected?: (address: string) => void;
}

export const WalletConnectionButton: React.FC<WalletConnectionButtonProps> = ({
  onWalletConnected,
}) => {
  const {
    wallet,
    publicKey,
    connecting,
    connected,
    disconnect,
    select,
    wallets,
  } = useWallet();

  const installedWallets = useMemo(() => {
    return wallets.filter(
      (wallet) => wallet.readyState === WalletReadyState.Installed
    );
  }, [wallets]);

  const handleWalletSelect = useCallback(
    async (walletName: string) => {
      try {
        const selectedWallet = wallets.find(
          (w) => w.adapter.name === walletName
        );
        if (selectedWallet) {
          select(selectedWallet.adapter.name);
        }
      } catch (error) {
        toast.error("Failed to select wallet");
        console.error("Wallet selection error:", error);
      }
    },
    [select, wallets]
  );

  const handleDisconnect = useCallback(async () => {
    try {
      await disconnect();
      toast.success("Wallet disconnected");
    } catch (error) {
      toast.error("Failed to disconnect wallet");
      console.error("Disconnect error:", error);
    }
  }, [disconnect]);

  const copyAddress = useCallback(async () => {
    if (publicKey) {
      try {
        await navigator.clipboard.writeText(publicKey.toBase58());
        toast.success("Address copied to clipboard");
      } catch (error) {
        toast.error("Failed to copy address");
        console.error("Copy address error:", error);
      }
    }
  }, [publicKey]);

  const formatAddress = useCallback((address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  }, []);

  React.useEffect(() => {
    if (connected && publicKey && onWalletConnected) {
      onWalletConnected(publicKey.toBase58());
    }
  }, [connected, publicKey, onWalletConnected]);

  if (connected && publicKey) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-green-900/20 border border-green-800 rounded-lg">
          <div className="flex items-center space-x-3">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <div>
              <p className="text-sm font-medium text-green-400">
                Wallet Connected
              </p>
              <p className="text-xs text-gray-400 font-mono">
                {formatAddress(publicKey.toBase58())}
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={copyAddress}
              className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-800"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
        </div>
        <Button variant="outline" onClick={handleDisconnect} className="w-full">
          Disconnect Wallet
        </Button>
      </div>
    );
  }

  if (connecting) {
    return (
      <Button disabled loading className="w-full">
        Connecting...
      </Button>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <Wallet className="h-5 w-5 mr-2" />
        Connect Your Wallet
      </h3>

      {installedWallets.length > 0 ? (
        <div className="grid gap-3">
          {installedWallets.map((walletItem) => (
            <Button
              key={`${walletItem.adapter.name}-${walletItem.readyState}`}
              onClick={() => handleWalletSelect(walletItem.adapter.name)}
              variant="outline"
              className="w-full justify-start"
            >
              <Image
                src={walletItem.adapter.icon}
                alt={walletItem.adapter.name}
                width={20}
                height={20}
                className="h-5 w-5 mr-3"
              />
              {walletItem.adapter.name}
            </Button>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-400 mb-4">No Solana wallets detected</p>
          <div className="space-y-2">
            <Button
              onClick={() => window.open("https://phantom.app/", "_blank")}
              variant="outline"
              size="sm"
            >
              Install Phantom
            </Button>
            <Button
              onClick={() => window.open("https://solflare.com/", "_blank")}
              variant="outline"
              size="sm"
            >
              Install Solflare
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
