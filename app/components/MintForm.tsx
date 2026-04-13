"use client";

import { useState } from "react";
import { Signer } from "ethers";
import { Sparkles, Image as ImageIcon, UploadCloud, Hexagon, CheckCircle2, AlertCircle } from "lucide-react";
import { getDreamCatcherContract } from "@/lib/contract";

interface MintFormProps {
  signer: Signer | null;
  account: string | null;
}

type MintStep = "IDLE" | "GENERATING" | "UPLOADING" | "MINTING" | "SUCCESS" | "ERROR";

export default function MintForm({ signer, account }: MintFormProps) {
  const [dreamText, setDreamText] = useState("");
  const [step, setStep] = useState<MintStep>("IDLE");
  const [errorMsg, setErrorMsg] = useState("");
  const [successTx, setSuccessTx] = useState("");
  const [generatedImage, setGeneratedImage] = useState("");

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dreamText.trim()) return;
    if (!signer || !account) {
      setErrorMsg("Please connect your wallet first.");
      setStep("ERROR");
      return;
    }

    try {
      setErrorMsg("");
      setSuccessTx("");
      setGeneratedImage("");
      
      // Step 1: Generate Image
      setStep("GENERATING");
      const imageRes = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dreamText }),
      });
      const imageData = await imageRes.json();
      if (!imageRes.ok) throw new Error(imageData.error || "Failed to generate image");
      const imageUrl = imageData.imageUrl;
      setGeneratedImage(imageUrl);

      // Step 2: Upload Metadata to IPFS
      setStep("UPLOADING");
      const metadata = {
        name: "DreamCatcher Entry",
        description: dreamText,
        image: imageUrl,
      };
      const ipfsRes = await fetch("/api/upload-metadata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(metadata),
      });
      const ipfsData = await ipfsRes.json();
      if (!ipfsRes.ok) throw new Error(ipfsData.error || "Failed to upload metadata");
      const tokenURI = ipfsData.tokenURI;

      // Step 3: Mint the NFT with the contract
      setStep("MINTING");
      const contract = getDreamCatcherContract(signer);
      const tx = await contract.mint(tokenURI);
      
      // Wait for transaction to be mined
      const receipt = await tx.wait();
      
      setSuccessTx(receipt.hash || tx.hash);
      setStep("SUCCESS");
      setDreamText("");

    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.reason || err.message || "An unexpected error occurred during the minting process.");
      setStep("ERROR");
    }
  };

  const isProcessing = step === "GENERATING" || step === "UPLOADING" || step === "MINTING";

  return (
    <div className="w-full max-w-xl mx-auto bg-white/80 dark:bg-[#15142b]/80 backdrop-blur-2xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 dark:border-white/5 overflow-hidden transition-all duration-500">
      <div className="p-10 md:p-12">
        <div className="mb-10 pb-6 border-b border-gray-100 dark:border-white/5">
          <h2 className="text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Whisper Dream.</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 font-medium leading-relaxed">
            Recount the echoes of your night. Our latent space artists will manifest your subconscious into a permanent digital shard.
          </p>
        </div>

        <form onSubmit={handleMint} className="space-y-10">
          <div className="w-full group">
            <textarea
              value={dreamText}
              onChange={(e) => setDreamText(e.target.value)}
              disabled={isProcessing}
              placeholder="I was drifting through a sea of glass, where the stars hummed a low melody..."
              className="w-full bg-gray-50/50 dark:bg-[#0b0a1a]/50 p-6 rounded-2xl border border-gray-200 dark:border-white/5 h-72 overflow-y-auto custom-scrollbar text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all duration-500 resize-none font-medium leading-relaxed placeholder:text-gray-400 dark:placeholder:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed group-hover:border-violet-500/30"
            />
          </div>

          <button
            type="submit"
            disabled={!dreamText.trim() || isProcessing || !account}
            className={`w-full flex items-center justify-center gap-4 py-5 rounded-2xl font-black text-xs tracking-[0.2em] uppercase transition-all duration-500 
              ${
                !account || !dreamText.trim() || isProcessing
                  ? "bg-gray-100 text-gray-400 dark:bg-[#1a1935] dark:text-gray-600 shadow-none cursor-not-allowed"
                  : "bg-linear-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_10px_25px_-5px_rgba(124,58,237,0.4)] hover:shadow-[0_15px_35px_-5px_rgba(124,58,237,0.5)] hover:-translate-y-1 active:translate-y-0"
              }
            `}
          >
            {isProcessing ? (
              <Sparkles className="w-5 h-5 animate-spin" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
            {isProcessing ? "MANIFESTING..." : "FORGE SUBCONSCIOUS"}
          </button>
        </form>

        {/* Status Indications */}
        {step !== "IDLE" && (
          <div className="mt-10 pt-8 border-t border-gray-100 dark:border-white/5 animate-in fade-in slide-in-from-bottom-6 duration-700">
          
            {generatedImage && (
              <div className="mb-10 rounded-2xl overflow-hidden shadow-2xl relative aspect-square group border border-white/10">
                <img src={generatedImage} alt="Generated Dream Artwork" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-6 left-6 text-white text-[10px] font-black tracking-[0.2em] uppercase px-4 py-2 rounded-lg flex items-center gap-3 bg-violet-600/90 backdrop-blur-md shadow-lg border border-white/20">
                  <ImageIcon className="w-4 h-4" />
                  Latent Manifestation
                </div>
              </div>
            )}

            {step === "ERROR" && (
              <div className="flex gap-4 text-rose-500 bg-rose-500/5 p-6 rounded-2xl border border-rose-500/20">
                <AlertCircle className="w-6 h-6 shrink-0" />
                <p className="text-sm font-semibold leading-relaxed">{errorMsg}</p>
              </div>
            )}

            {step === "SUCCESS" && (
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-emerald-500 bg-emerald-500/5 p-6 rounded-2xl border border-emerald-500/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-1">Shard Eternalized</h4>
                    {successTx && (
                      <p className="text-[10px] opacity-80 break-all font-mono tracking-tighter">
                        TX: {successTx}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {isProcessing && (
              <div className="space-y-6 bg-gray-50/50 dark:bg-white/5 p-8 rounded-3xl shadow-inner border border-gray-100 dark:border-white/5">
                <StatusRow
                  active={step === "GENERATING"}
                  done={step === "UPLOADING" || step === "MINTING"}
                  icon={<ImageIcon className="w-5 h-5" />}
                  text="MANIFESTING ARTWORK"
                />
                <StatusRow
                  active={step === "UPLOADING"}
                  done={step === "MINTING"}
                  icon={<UploadCloud className="w-5 h-5" />}
                  text="UPLOADING TO THE VOID"
                />
                <StatusRow
                  active={step === "MINTING"}
                  done={false}
                  icon={<Hexagon className="w-5 h-5" />}
                  text="SEALING ON NERO CHAIN"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatusRow({ active, done, icon, text }: { active: boolean; done: boolean; icon: React.ReactNode; text: string }) {
  let stateClasses = "text-gray-400 dark:text-gray-500";
  let iconClasses = "text-gray-400 dark:text-gray-500";
  
  if (done) {
    stateClasses = "text-emerald-500 line-through opacity-60";
    iconClasses = "text-emerald-500";
    icon = <CheckCircle2 className="w-5 h-5" />;
  } else if (active) {
    stateClasses = "text-violet-500 font-black";
    iconClasses = "text-violet-600 animate-pulse scale-110";
  }

  return (
    <div className={`flex items-center gap-5 transition-all duration-500 ${stateClasses}`}>
      <div className={`w-10 h-10 flex items-center justify-center shrink-0 transition-all duration-500 ${iconClasses}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-[0.3em]">{text}</span>
    </div>
  );
}
