import React, { useState } from 'react';
import { HeroMetrics } from './components/HeroMetrics';
import { ClaimDashboard } from './components/ClaimDashboard';
import { EcosystemActions } from './components/EcosystemActions';
import { ShitpaperFAQ } from './components/ShitpaperFAQ';
import { Wallet, ShieldAlert, Sparkles } from 'lucide-react';

export function App() {
  const [walletConnected, setWalletConnected] = useState<boolean>(false);
  const [isLegacyHolder, setIsLegacyHolder] = useState<boolean>(false);

  // Simulasi verifikasi Merkle Proof Polygon
  const handleClaimLegacyBoost = () => {
    setIsLegacyHolder(true);
    alert('Legacy Polygon OG Status Verified! 1.25x Multiplier Activated.');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-4 py-6 md:px-12 max-w-6xl mx-auto">
      {/* Navigation Header */}
      <header className="flex flex-col md:flex-row justify-between items-center gap-4 py-4 border-b border-slate-800/80 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center font-black text-slate-950 text-lg shadow-lg shadow-amber-500/20">
            💩
          </div>
          <div>
            <h1 className="text-xl font-black text-amber-400 tracking-tight leading-none">
              DIAPERS <span className="text-white">FINANCE</span>
            </h1>
            <p className="text-[10px] text-slate-400 mt-1 font-mono">
              BNB Smart Chain (BSC) Deployment
            </p>
          </div>
        </div>

        {/* Wallet Connect Button */}
        <button
          onClick={() => setWalletConnected(!walletConnected)}
          className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 border ${
            walletConnected
              ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-400'
              : 'bg-amber-400/10 border-amber-400/30 text-amber-400 hover:bg-amber-400/20'
          }`}
        >
          <Wallet className="w-4 h-4" />
          {walletConnected ? '0x71C...4f2a' : 'Connect Wallet'}
        </button>
      </header>

      {/* BSC Pure Meme Banner */}
      <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3">
        <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
        <p className="text-xs text-amber-200">
          <strong>0% Buy/Sell Tax Launch:</strong> Pure DEX trading on PancakeSwap. No slippage penalties on buys/sells. All gamification and rewards happen inside this dApp!
        </p>
      </div>

      {/* Top Metrics Bar */}
      <HeroMetrics />

      {/* Claim Dashboard */}
      <ClaimDashboard
        walletConnected={walletConnected}
        isLegacyHolder={isLegacyHolder}
        onClaimLegacyBoost={handleClaimLegacyBoost}
      />

      {/* Actions (USDT Fueler + Raid Radar) */}
      <EcosystemActions />

      {/* FAQ Accordion */}
      <ShitpaperFAQ />

      {/* Footer */}
      <footer className="mt-16 py-6 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-red-400/80 font-mono">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>Not financial advice. Play at your own risk![cite: 1]</span>
        </div>
        <p className="font-mono text-[11px]">Diapers Finance © 2026 • BSC & Polygon</p>
      </footer>
    </div>
  );
}

export default App;