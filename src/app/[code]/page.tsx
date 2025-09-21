"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { RedemptionForm } from "@/components/RedemptionForm";
import { Card } from "@/components/ui/Card";
import { api } from "@/lib/api";
import { Loader2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function RedemptionPage() {
  const params = useParams();
  const [isValidating, setIsValidating] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [collectionName, setCollectionName] = useState<string>();
  const [error, setError] = useState<string>();

  const code = params?.code as string;

  useEffect(() => {
    const validateCode = async () => {
      if (!code) {
        setError("No redemption code provided");
        setIsValidating(false);
        return;
      }

      try {
        const result = await api.validateCode(code);
        setIsValid(result.valid);
        setCollectionName(result.collectionName);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Invalid redemption code"
        );
      } finally {
        setIsValidating(false);
      }
    };

    validateCode();
  }, [code]);

  if (isValidating) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="text-center max-w-md w-full">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Loader2 className="h-8 w-8 mx-auto mb-4 text-purple-500" />
          </motion.div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Validating Redemption Code...
          </h2>
          <div className="bg-gray-800/50 rounded-lg px-3 py-1 inline-block mb-2">
            <code className="text-purple-400 font-mono text-sm">{code}</code>
          </div>
          <p className="text-gray-400">
            Please wait while we verify your redemption code.
          </p>
        </Card>
      </div>
    );
  }

  if (error || !isValid) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="max-w-md w-full"
        >
          <Card className="text-center">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">
              Invalid Redemption Code
            </h2>
            <p className="text-gray-400 mb-4">
              {error || "This redemption code is either expired or invalid."}
            </p>
            <div className="bg-gray-800/50 rounded-lg px-3 py-1 inline-block mb-6">
              <code className="text-red-400 font-mono text-sm">{code}</code>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <RedemptionForm redemptionCode={code} collectionName={collectionName} />
      </div>
    </div>
  );
}
