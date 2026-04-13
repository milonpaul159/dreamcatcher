"use client";

import { useState } from "react";
import { Signer } from "ethers";
import { getSigner } from "@/lib/ethers";
import WalletConnect from "./components/WalletConnect";
import LandingHero from "./components/LandingHero";
import MintForm from "./components/MintForm";
import Gallery from "./components/Gallery";

export default function Home() {
  const [account, setAccount] = useState<string | null>(null);
  const [signer, setSigner] = useState<Signer | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const connectWallet = async () => {
    setIsConnecting(true);
    try {
      const _signer = await getSigner();
      if (_signer) {
        setSigner(_signer);
        const address = await _signer.getAddress();
        setAccount(address);
      } else {
        alert("Web3 provider not found. Please install MetaMask.");
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 4001) {
        alert("Wallet connection rejected by user.");
      } else {
        alert("Failed to connect wallet.");
      }
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaff] dark:bg-[#0b0a1a] font-sans transition-colors duration-300">
      
      {/* Midnight Nebula Header */}
      <header className="sticky top-0 z-50 w-full bg-[#312e81]/90 backdrop-blur-md border-b border-white/10 dark:bg-[#0f0e24]/90 shadow-2xl text-white transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 bg-linear-to-br from-[#7c3aed] to-[#d946ef] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-transform duration-300 group-hover:scale-110">
                <span className="text-white font-black text-2xl tracking-tighter">D</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight uppercase leading-none">
                  DreamCatcher
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-fuchsia-400 opacity-80">
                  Nocturnal Legacy
                </span>
              </div>
            </div>
            
            <WalletConnect 
              account={account} 
              onConnect={connectWallet} 
              isConnecting={isConnecting} 
            />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full relative">
        {/* Subtle Mesh Gradient Background */}
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[60%] rounded-full bg-violet-500/10 dark:bg-violet-900/20 blur-[120px]"></div>
          <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[50%] rounded-full bg-fuchsia-500/10 dark:bg-fuchsia-900/20 blur-[120px]"></div>
        </div>

        <LandingHero />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div id="mint-section" className="scroll-mt-32">
            <MintForm signer={signer} account={account} />
          </div>
          
          {/* Gallery Component fetching directly from Nero Blockchain */}
          <Gallery signer={signer} account={account} />
        </div>
      </main>
      
    </div>
  );
}
