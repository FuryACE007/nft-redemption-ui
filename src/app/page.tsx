"use client";

import { Card } from "@/components/ui/Card";
import { AlertTriangle, Gift } from "lucide-react";
import { motion } from "framer-motion";

export default function FallbackPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mx-auto w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mb-6"
          >
            <AlertTriangle className="h-8 w-8 text-white" />
          </motion.div>

          <h1 className="text-2xl font-bold text-white mb-4">
            No Redemption Code Found
          </h1>

          <p className="text-gray-300 mb-8">
            It looks like you accessed the site without a valid redemption code.
            Please scan your QR code or use the correct redemption link.
          </p>

          <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-400 mb-2">Expected URL format:</p>
            <code className="text-xs text-purple-400 bg-gray-900 px-2 py-1 rounded">
              https://yourdomain.com/YOUR-CODE-HERE
            </code>
          </div>

          <div className="flex items-center justify-center text-gray-500 text-sm">
            <Gift className="h-4 w-4 mr-2" />
            NFT Redemption Portal
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
