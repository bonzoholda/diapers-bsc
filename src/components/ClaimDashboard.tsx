import React, { useState } from 'react';
import { Calculator, Clock, Gift, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

interface ClaimDashboardProps {
  walletConnected: boolean;
  isLegacyHolder: boolean;
  onClaimLegacyBoost: () => void;
}

export const ClaimDashboard: React.FC<ClaimDashboardProps> = ({
  walletConnected,
  isLegacyHolder,
  onClaimLegacyBoost,
}) => {
  const [holding, setHolding] = useState<number>(1);
  const maxSupply = 100; // Max Supply DYPR

  // Hitung persentase share dasar
  const baseShare = Math.min(Math.max((holding / maxSupply) * 100, 0), 100);
  
  // Jika Legacy Holder aktif, terapkan 1.25x Multiplier
  const finalShare = isLegacyHolder ? baseShare * 1.25 : baseShare;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-8">
      {/* Interactive Estimator (Left 7 Cols) */}
      <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between shadow-xl">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Shitshare Calculator</h3>
            </div>
            
            {/* Legacy Status Badge */}
            {isLegacyHolder && (
              <span className="flex items-center gap-1 text-[10px] bg-purple-500/10 border border-purple-500/30 text-purple-300 px-2.5 py-1 rounded-full font-mono font-bold">
                <Sparkles className="w-3 h-3 text-purple-400" />
                1.25x Legacy OG Active
              </span>
            )}
          </div>

          <p className="text-xs text-slate-400 mb-6">
            Input your expected $DYPR holding on BSC to estimate your share of the daily Shitpot[cite: 1].
          </p>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-2 font-mono">
                <span>Holding Balance</span>
                <span className="text-amber-400 font-bold">{holding} $DYPR</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="10"
                step="0.1"
                value={holding}
                onChange={(e) => setHolding(parseFloat(e.target.value) || 0)}
                className="w-full accent-amber-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Share Output */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between bg-slate-950/60 p-4 rounded-xl border border-slate-800">
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
              Your Daily Share Percentage
            </p>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-black text-amber-400 font-mono mt-0.5">
                {finalShare.toFixed(2)}%
              </p>
              {isLegacyHolder && (
                <span className="text-[10px] text-purple-400 font-mono">
                  (Includes +25% OG Boost)
                </span>
              )}
            </div>
          </div>

          {/* Legacy Claim Action if Eligible & Not Claimed Yet */}
          {walletConnected && !isLegacyHolder && (
            <button
              onClick={onClaimLegacyBoost}
              className="px-3 py-1.5 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 rounded-lg text-xs font-bold font-mono transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              Verify Polygon OG
            </button>
          )}
        </div>
      </div>

      {/* Daily Claim Box (Right 5 Cols) */}
      <div className="lg:col-span-5 bg-gradient-to-br from-amber-950/20 via-slate-900 to-slate-950 border border-amber-500/30 p-6 rounded-2xl flex flex-col justify-between shadow-xl">
        <div>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Daily Claim Pot</h3>
            </div>
            <span className="text-[10px] bg-amber-400/10 border border-amber-400/30 text-amber-400 px-2 py-0.5 rounded-full font-mono font-bold">
              24h Cycle[cite: 1]
            </span>
          </div>

          {/* Timer Display */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-center mb-4">
            <p className="text-[11px] text-slate-400 mb-1 font-mono">Next Cycle Timer</p>
            <div className="flex justify-center items-center gap-2 font-mono text-2xl font-black text-amber-400">
              <Clock className="w-5 h-5 text-slate-500 animate-pulse" />
              <span>18h : 42m : 10s</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-slate-400 mb-4 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Claiming before 24h triggers a <strong>30% Premature Penalty</strong> (50% Refills Pool[cite: 1], 50% Auto-Burns LP).
            </span>
          </div>
        </div>

        {/* Claim Button */}
        <button
          disabled={!walletConnected}
          className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
            walletConnected
              ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg shadow-amber-400/20 cursor-pointer'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
          }`}
        >
          {walletConnected ? 'Claim Daily Shitshare' : 'Connect Wallet to Claim'}
        </button>
      </div>
    </div>
  );
};