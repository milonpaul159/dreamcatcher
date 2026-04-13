"use client";

import { Sparkles, Brain, Link, ArrowDown } from "lucide-react";

export default function LandingHero() {
  const scrollToMint = () => {
    const mintSection = document.getElementById("mint-section");
    if (mintSection) {
      mintSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full pb-16 md:pb-24 pt-12 mb-12 relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 dark:opacity-40">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-fuchsia-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      {/* Hero Banner Area */}
      <div className="text-center max-w-5xl mx-auto px-4 mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300 text-[10px] font-black uppercase tracking-[0.3em] mb-8 shadow-sm border border-violet-500/20 backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5" />
          NERO Chain & Stability AI Fusion
        </div>
        
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-[0.9] mb-8 uppercase">
          Weave your <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent bg-linear-to-r from-violet-600 via-fuchsia-500 to-violet-400">
            Nocturnal Legacy.
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
          Capture the ephemeral. Describe your nocturnal echoes and let neural networks forge them into 1-of-1 digital shards, anchored forever on the immutable NERO blockchain.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={scrollToMint}
            className="group relative overflow-hidden inline-flex items-center justify-center gap-3 px-10 py-5 bg-linear-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl text-xs font-black tracking-[0.2em] uppercase transition-all duration-500 shadow-[0_10px_30px_-10px_rgba(124,58,237,0.5)] hover:shadow-[0_20px_40px_-10px_rgba(124,58,237,0.6)] hover:-translate-y-1 active:translate-y-0"
          >
            <span>Whisper a Dream</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" />
          </button>
          
          <a href="#gallery-section" className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-violet-600 transition-colors">
            Explore the Journal
          </a>
        </div>
      </div>

      {/* Feature Story Grid */}
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <FeatureCard 
            step="1"
            icon={<Brain className="w-7 h-7 text-violet-600" />}
            title="Whisper the Echo"
            description="Recount the raw, surreal fragments of your night. No logic required—only the essence of the experience matters."
          />

          <FeatureCard 
            step="2"
            icon={<Sparkles className="w-7 h-7 text-fuchsia-600" />}
            title="Manifest the Unseen"
            description="Our latent space artists translate your prose into high-fidelity visual artifacts, bridge-mapping your subconscious to reality."
          />

          <FeatureCard 
            step="3"
            icon={<Link className="w-7 h-7 text-violet-500" />}
            title="Eternalize the Shard"
            description="The resulting shard is cryptographically sealed on NERO, creating a permanent, timestamped archive of your inner world."
          />

        </div>
      </div>

    </div>
  );
}

function FeatureCard({ step, icon, title, description }: { step: string, icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="relative bg-white/50 dark:bg-[#15142b]/50 backdrop-blur-xl p-10 rounded-2xl border border-gray-200/50 dark:border-white/5 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group overflow-hidden">
      <div className="absolute -top-4 -right-2 text-gray-900/5 dark:text-white/5 font-black text-9xl tracking-tighter select-none pointer-events-none transition-all duration-500 group-hover:text-violet-600/10 group-hover:scale-110">
        0{step}
      </div>
      
      <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-violet-500/10 to-fuchsia-500/10 flex items-center justify-center mb-8 shadow-inner border border-white/10 relative z-10">
        {icon}
      </div>
      
      <h3 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight mb-4 relative z-10">
        {title}
      </h3>
      
      <p className="text-sm text-gray-600 dark:text-gray-400 font-medium leading-relaxed relative z-10">
        {description}
      </p>
    </div>
  );
}
