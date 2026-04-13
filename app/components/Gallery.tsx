"use client";

import { useEffect, useState } from "react";
import { Signer } from "ethers";
import { getDreamCatcherContract } from "@/lib/contract";
import { Image as ImageIcon, ExternalLink, Loader2, Wallet } from "lucide-react";

interface NFTData {
  tokenId: number;
  name: string;
  description: string;
  image: string;
}

interface GalleryProps {
  signer: Signer | null;
  account: string | null;
}

export default function Gallery({ signer, account }: GalleryProps) {
  const [nfts, setNfts] = useState<NFTData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Helper to convert an IPFS URI into a Pinata Gateway HTTP URL
  const ipfsToGateway = (uri: string) => {
    if (!uri) return "";
    if (uri.startsWith("ipfs://")) {
      return uri.replace("ipfs://", "https://gateway.pinata.cloud/ipfs/");
    }
    return uri;
  };

  const fetchNFTs = async () => {
    if (!signer) return;

    setIsLoading(true);
    setError(null);

    try {
      const contract = getDreamCatcherContract(signer);

      // We read the global token supply from the state
      let totalSupplyRaw;
      try {
        totalSupplyRaw = await contract.totalSupply();
      } catch (callErr: any) {
        if (callErr.code === "BAD_DATA" || callErr.message?.includes("0x")) {
          // Attempt to get the current network to show the user exactly what's wrong!
          let currentChainId = "Unknown";
          try {
             if(signer.provider) {
               const net = await signer.provider.getNetwork();
               currentChainId = net.chainId.toString();
             }
          } catch(e) {}
          
          throw new Error(`Contract not found on the active network (Chain ID: ${currentChainId}). Remix deployed it to NERO, but your browser's Web3 extension is feeding us a different network! Check if a different wallet (like Rabby/Coinbase) is hijacking 'window.ethereum' or if MetaMask is set to a different network in this tab.`);
        }
        throw callErr;
      }
      const totalSupply = Number(totalSupplyRaw);

      if (totalSupply === 0) {
        setNfts([]);
        setIsLoading(false);
        return;
      }

      // Fetch the latest up to 12 NFTs
      const limit = Math.min(12, totalSupply);
      const startId = totalSupply - 1;
      
      const loadedNfts: NFTData[] = [];

      for (let i = 0; i < limit; i++) {
        const tokenId = startId - i;
        try {
          const tokenURI = await contract.tokenURI(tokenId);
          
          if (!tokenURI) continue;
          const metadataUrl = ipfsToGateway(tokenURI);
          
          // Fetch exact JSON metadata generated previously and stored on IPFS
          const metaRes = await fetch(metadataUrl);
          if (!metaRes.ok) continue;
          
          const metaJson = await metaRes.json();

          loadedNfts.push({
            tokenId,
            name: metaJson.name || "Dream Entry",
            description: metaJson.description || "",
            image: ipfsToGateway(metaJson.image), // Convert image IPFS to HTTP!
          });
        } catch (fetchErr) {
          console.warn(`Failed to fetch metadata for Token ID ${tokenId}`, fetchErr);
        }
      }

      setNfts(loadedNfts);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to load the gallery from Nero Chain.");
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch when component mounts or signer changes
  useEffect(() => {
    if (signer) {
      fetchNFTs();
    }
  }, [signer]);

  if (!account) {
    return (
      <div className="w-full mt-24 max-w-6xl mx-auto py-32 flex flex-col items-center justify-center text-gray-500 bg-white/5 dark:bg-white/5 backdrop-blur-xl border-2 border-dashed border-gray-200 dark:border-white/5 rounded-3xl transition-all duration-500">
        <div className="w-20 h-20 bg-violet-500/10 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <Wallet className="w-8 h-8 text-violet-600 opacity-80" />
        </div>
        <p className="font-black tracking-[0.3em] uppercase text-[10px]">Establish Sync to view Journal</p>
      </div>
    );
  }

  return (
    <div id="gallery-section" className="w-full mt-24 max-w-6xl mx-auto scroll-mt-32">
      <div className="flex items-center justify-between mb-12 pb-8 border-b border-gray-200 dark:border-white/5">
        <div>
          <h2 className="text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Nocturnal Journal</h2>
          <p className="text-[10px] text-violet-600 dark:text-violet-400 mt-3 font-black uppercase tracking-[0.4em] opacity-80">
            Timestamped Shards
          </p>
        </div>
        <button 
          onClick={fetchNFTs}
          disabled={isLoading}
          className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-600 hover:text-white bg-violet-600/10 hover:bg-violet-600 px-6 py-3 rounded-xl transition-all duration-500 disabled:opacity-50 border border-violet-600/20 shadow-lg hover:shadow-violet-600/20"
        >
          {isLoading ? "Synchronizing..." : "Refresh Journal"}
        </button>
      </div>

      {isLoading && nfts.length === 0 ? (
        <div className="py-32 flex flex-col items-center justify-center text-gray-400">
          <Loader2 className="w-12 h-12 animate-spin text-fuchsia-500 mb-6" />
          <p className="font-black tracking-[0.3em] uppercase text-[10px]">Tuning into the Void...</p>
        </div>
      ) : error ? (
        <div className="py-16 bg-rose-500/5 border border-rose-500/20 rounded-3xl flex flex-col items-center justify-center text-rose-500 p-8 text-center backdrop-blur-xl">
          <span className="font-black uppercase tracking-[0.3em] text-[10px] mb-3">Sync Disruption</span>
          <p className="text-sm font-medium leading-relaxed max-w-md">{error}</p>
        </div>
      ) : nfts.length === 0 ? (
        <div className="py-32 text-center text-gray-500 bg-white/5 dark:bg-white/5 backdrop-blur-xl border-2 border-dashed border-gray-200 dark:border-white/5 rounded-3xl transition-all duration-500">
          <ImageIcon className="w-12 h-12 mx-auto mb-6 opacity-30 text-violet-600" />
          <p className="font-black tracking-[0.3em] uppercase text-[10px]">No Shards Recorded</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {nfts.map((nft) => (
            <div key={nft.tokenId} className="bg-white/70 dark:bg-[#15142b]/70 backdrop-blur-2xl rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col border border-white/20 dark:border-white/5 group hover:-translate-y-2">
              
              <div className="w-full aspect-square bg-gray-100 dark:bg-[#0b0a1a] relative overflow-hidden">
                {nft.image ? (
                  <img 
                    src={nft.image} 
                    alt={nft.description} 
                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <ImageIcon className="w-12 h-12 opacity-20" />
                  </div>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-violet-900/90 via-violet-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                   <p className="text-[10px] text-white/90 uppercase tracking-[0.3em] leading-relaxed font-black">
                     <span className="text-fuchsia-400">ORIGIN:</span> IPFS NEURAL
                   </p>
                </div>
              </div>

              <div className="p-8 grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-black text-2xl text-gray-900 dark:text-white uppercase tracking-tighter">
                    Shard #{nft.tokenId}
                  </h3>
                  <a href={`https://gateway.pinata.cloud/ipfs/`} target="_blank" className="text-gray-400 hover:text-fuchsia-500 transition-all duration-300 hover:scale-110" title="View Source">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 leading-relaxed italic border-l-4 border-violet-500 pl-5">
                  "{nft.description}"
                </p>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
