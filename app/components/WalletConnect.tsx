"use client";

import { Wallet, Loader2 } from "lucide-react";

interface WalletConnectProps {
  account: string | null;
  onConnect: () => void;
  isConnecting: boolean;
}

export default function WalletConnect({
  account,
  onConnect,
  isConnecting,
}: WalletConnectProps) {
  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  if (account) {
    return (
      <div className="flex items-center gap-3 px-5 py-2.5 bg-violet-500/10 dark:bg-violet-500/5 backdrop-blur-xl rounded-xl border border-violet-500/20 dark:border-white/5 shadow-inner transition-all duration-500 hover:bg-violet-500/20">
        <div className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 shadow-[0_0_12px_rgba(217,70,239,0.8)] animate-pulse"></div>
        <span className="text-[10px] font-black tracking-[0.2em] text-white uppercase">
          {formatAddress(account)}
        </span>
      </div>
    );
  }

  return (
    <button
      onClick={onConnect}
      disabled={isConnecting}
      className={`relative overflow-hidden flex items-center gap-3 px-8 py-3 rounded-xl text-[10px] font-black tracking-[0.3em] uppercase transition-all duration-500 shadow-xl hover:shadow-2xl active:shadow-sm hover:-translate-y-0.5 active:translate-y-0
        ${
          isConnecting
            ? "bg-gray-800 text-gray-500 cursor-not-allowed shadow-none"
            : "bg-white text-violet-600 hover:bg-gray-50 dark:bg-violet-600 dark:text-white dark:hover:bg-violet-500"
        }
      `}
    >
      {isConnecting ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Wallet className="w-4 h-4" />
      )}
      {isConnecting ? "SYNCING..." : "CAPTURE SESSION"}
    </button>
  );
}
