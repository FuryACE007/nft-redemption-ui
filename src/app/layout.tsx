import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "@solana/wallet-adapter-react-ui/styles.css";
import WalletContextProvider from "@/components/WalletProvider";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NFT Redemption - Claim Your Proof-of-Collection",
  description: "Redeem your unique NFT using your redemption code",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <WalletContextProvider>
          <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">{children}</div>
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#374151",
                color: "#fff",
                border: "1px solid #4B5563",
              },
            }}
          />
        </WalletContextProvider>
      </body>
    </html>
  );
}
