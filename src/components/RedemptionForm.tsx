"use client";

import React, { useState, useCallback } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { WalletConnectionButton } from "./WalletConnectionButton";
import { PartyAnimation } from "./PartyAnimations";
import { api } from "@/lib/api";
import { isValidSolanaAddress } from "@/lib/utils";
import toast from "react-hot-toast";
import { Gift, ExternalLink, Copy, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface RedemptionFormProps {
  redemptionCode: string;
  collectionName?: string;
}

export const RedemptionForm: React.FC<RedemptionFormProps> = ({
  redemptionCode,
  collectionName,
}) => {
  const { publicKey, connected } = useWallet();
  const [manualAddress, setManualAddress] = useState("");
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [redemptionResult, setRedemptionResult] = useState<{
    nftAddress: string;
    txSignature: string;
    collectionName: string;
  } | null>(null);
  const [useManualAddress, setUseManualAddress] = useState(false);
  const [showParty, setShowParty] = useState(false);

  const handleRedeem = useCallback(async () => {
    const walletAddress = useManualAddress
      ? manualAddress
      : publicKey?.toBase58();

    if (!walletAddress) {
      toast.error("Please connect wallet or enter wallet address");
      return;
    }

    if (!isValidSolanaAddress(walletAddress)) {
      toast.error("Invalid Solana wallet address");
      return;
    }

    setIsRedeeming(true);

    try {
      const result = await api.redeemCode(redemptionCode, walletAddress);
      setRedemptionResult(result);
      setShowParty(true);
      toast.success("NFT successfully minted! 🎉");
    } catch (error) {
      console.error("Redemption error:", error);
      toast.error(error instanceof Error ? error.message : "Redemption failed");
    } finally {
      setIsRedeeming(false);
    }
  }, [redemptionCode, publicKey, manualAddress, useManualAddress]);

  const copyText = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied to clipboard`);
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  }, []);

  if (redemptionResult) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {showParty && <PartyAnimation />}
        <Card className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-6"
          >
            <div className="mx-auto w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mb-4">
              <Sparkles className="h-10 w-10 text-white animate-pulse" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">Woohoo! 🎉</h2>
            <p className="text-gray-300 text-lg">
              You&apos;ve successfully claimed your NFT!
            </p>
          </motion.div>

          <div className="space-y-4 mb-6">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Collection</span>
                <span className="text-white font-medium">
                  {redemptionResult.collectionName}
                </span>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">NFT Address</span>
                <button
                  onClick={() =>
                    copyText(redemptionResult.nftAddress, "NFT Address")
                  }
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
              <p className="text-white font-mono text-sm break-all">
                {redemptionResult.nftAddress}
              </p>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Transaction</span>
                <button
                  onClick={() =>
                    copyText(redemptionResult.txSignature, "Transaction Hash")
                  }
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
              <p className="text-white font-mono text-sm break-all">
                {redemptionResult.txSignature}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() =>
                window.open(
                  `https://solscan.io/tx/${redemptionResult.txSignature}?cluster=devnet`,
                  "_blank"
                )
              }
              variant="outline"
              className="flex-1"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View on Solscan
            </Button>
            <Button onClick={() => window.location.reload()} className="flex-1">
              Redeem Another
            </Button>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mx-auto w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4"
          >
            ✅
          </motion.div>
          <h1 className="text-3xl font-bold text-white mb-4">
            You can Claim your Proof-of-Collection NFT!
          </h1>
          <div className="bg-gray-800/50 rounded-lg px-4 py-2 inline-block mb-3">
            <code className="text-purple-400 font-mono text-sm">
              {redemptionCode}
            </code>
          </div>
          {collectionName && (
            <p className="text-purple-400 font-medium mb-2">
              Collection: {collectionName}
            </p>
          )}
          <p className="text-gray-300">
            Connect your wallet or enter a wallet address to claim your NFT.
          </p>
        </div>

        <div className="space-y-6">
          {!useManualAddress && (
            <div>
              <WalletConnectionButton />
              <div className="mt-4 text-center">
                <button
                  onClick={() => setUseManualAddress(true)}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Or enter wallet address manually
                </button>
              </div>
            </div>
          )}

          {useManualAddress && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Solana Wallet Address
              </label>
              <input
                type="text"
                value={manualAddress}
                onChange={(e) => setManualAddress(e.target.value)}
                placeholder="Enter your Solana wallet address..."
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Enter a valid Solana wallet address (32-44 characters)
              </p>
              <div className="mt-4 text-center">
                <button
                  onClick={() => {
                    setUseManualAddress(false);
                    setManualAddress("");
                  }}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Or connect wallet instead
                </button>
              </div>
            </div>
          )}

          <Button
            onClick={handleRedeem}
            disabled={
              (!connected && !useManualAddress) ||
              (useManualAddress && !isValidSolanaAddress(manualAddress))
            }
            loading={isRedeeming}
            className="w-full"
            size="lg"
          >
            <Gift className="h-5 w-5 mr-2" />
            {isRedeeming ? "Minting NFT..." : "Redeem and Mint NFT"}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};
