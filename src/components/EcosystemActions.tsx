import React, { useState } from 'react';
import { Fuel, Zap, ShieldAlert, ArrowRight, RefreshCw, CheckCircle2, Flame, Loader2, Lock } from 'lucide-react';
import { WalletState, RaidTarget, formatDYPR, getFuelMultiplier } from '../types';

// Custom 3D Claymorphic Icons
const GlossyMilkBottleIcon = () => (
  <svg className="w-14 h-14 drop-shadow-[0_6px_12px_rgba(251,113,133,0.3)] animate-bounce-slow shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="nippleGrad" x1="24" y1="4" x2="40" y2="16" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDA4AF" />
        <stop offset="100%" stopColor="#F43F5E" />
      </linearGradient>
      <linearGradient id="bottleCapGrad" x1="20" y1="16" x2="44" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#EAB308" />
      </linearGradient>
      <linearGradient id="glassGrad" x1="16" y1="24" x2="48" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="20%" stopColor="#F1F5F9" />
        <stop offset="60%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#94A3B8" />
      </linearGradient>
      <linearGradient id="milkGrad" x1="18" y1="36" x2="46" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#F1F5F9" />
      </linearGradient>
    </defs>
    {/* Pink rubber nipple */}
    <path d="M26 16c0-6 4-12 6-12s6 6 6 12H26z" fill="url(#nippleGrad)" stroke="#FFFFFF" strokeWidth="2" />
    {/* Golden Bottle Cap ring */}
    <rect x="20" y="16" width="24" height="8" rx="3" fill="url(#bottleCapGrad)" stroke="#FFFFFF" strokeWidth="2" />
    {/* Glossy Plastic Bottle Body */}
    <rect x="16" y="24" width="32" height="34" rx="10" fill="url(#glassGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
    {/* White cream milk level */}
    <rect x="18" y="36" width="28" height="20" rx="6" fill="url(#milkGrad)" />
    {/* Measurement tick marks */}
    <line x1="20" y1="32" x2="25" y2="32" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
    <line x1="20" y1="40" x2="25" y2="40" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
    <line x1="20" y1="48" x2="25" y2="48" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
    {/* Beautiful gloss specular reflection highlights */}
    <path d="M42 28v24" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
    <circle cx="28" cy="28" r="2" fill="#FFFFFF" />
  </svg>
);

const RadarScannerIcon = () => (
  <svg className="w-14 h-14 drop-shadow-[0_6px_12px_rgba(168,85,247,0.3)] animate-wiggle shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dishGrad" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E9D5FF" />
        <stop offset="50%" stopColor="#C084FC" />
        <stop offset="100%" stopColor="#7E22CE" />
      </linearGradient>
      <linearGradient id="standGrad" x1="28" y1="44" x2="36" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
    </defs>
    {/* Radar Dish Base stand */}
    <path d="M24 58h16l-4-14h-8l-4 14z" fill="url(#standGrad)" stroke="#FFFFFF" strokeWidth="2" />
    {/* Main Radar Dish Bowl */}
    <circle cx="32" cy="28" r="20" fill="url(#dishGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
    {/* Outer spinning green sensor ring waves */}
    <circle cx="32" cy="28" r="14" stroke="#4ADE80" strokeWidth="1.5" strokeDasharray="6 8" className="animate-spin-slow origin-[32px_28px]" />
    {/* Inner metal receptor hub */}
    <circle cx="32" cy="28" r="5" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1.5" />
    <line x1="32" y1="28" x2="44" y2="20" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" className="animate-spin origin-[32px_28px]" />
    {/* Specular gloss shimmer */}
    <path d="M18 20a16 16 0 0 1 12-6" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
  </svg>
);

interface EcosystemActionsProps {
  walletState: WalletState;
  raidTargets: RaidTarget[];
  onFuel: (usdtAmount: number) => void;
  onRaid: (targetId: string, rewardAmount: number) => void;
  onRefreshRadar: () => void;
  onConnectWallet: () => void;
  /** Show a toast instead of a native alert(). */
  onNotify: (msg: string) => void;
}

export const EcosystemActions: React.FC<EcosystemActionsProps> = ({
  walletState,
  raidTargets,
  onFuel,
  onRaid,
  onRefreshRadar,
  onConnectWallet,
  onNotify,
}) => {
  const [usdtInput, setUsdtInput] = useState<string>('25');
  const [fuelingLoading, setFuelingLoading] = useState<boolean>(false);
  const [fuelingSuccess, setFuelingSuccess] = useState<boolean>(false);
  const [raidingId, setRaidingId] = useState<string | null>(null);
  const [radarRefreshing, setRadarRefreshing] = useState<boolean>(false);

  // Active Fueler Qualification check
  const isFuelerActive =
    walletState.connected &&
    walletState.isFueled &&
    (walletState.fuelExpiryTime === null || walletState.fuelExpiryTime > Date.now());

  const handleFuelClick = () => {
    if (!walletState.connected) {
      onConnectWallet();
      return;
    }

    const amount = parseFloat(usdtInput);
    if (isNaN(amount) || amount < 1) {
      onNotify('Minimum fuel amount is 1 USDT!');
      return;
    }

    if (amount > walletState.usdtBalance) {
      onNotify(`Insufficient USDT balance! Your balance is $${walletState.usdtBalance.toFixed(2)} USDT.`);
      return;
    }

    setFuelingLoading(true);
    setFuelingSuccess(false);

    // Simulate smart contract transaction delay
    setTimeout(() => {
      setFuelingLoading(false);
      setFuelingSuccess(true);
      onFuel(amount);
      setTimeout(() => setFuelingSuccess(false), 5000);
    }, 1500);
  };

  const handleRaidClick = (target: RaidTarget) => {
    if (!walletState.connected) {
      onConnectWallet();
      return;
    }

    if (!isFuelerActive) {
      // Direct user to fueling section
      const fuelerCard = document.getElementById('usdt-fueler-card');
      if (fuelerCard) {
        fuelerCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const inputEl = document.getElementById('usdt-fuel-input');
        if (inputEl) inputEl.focus();
      }
      return;
    }

    setRaidingId(target.id);

    // Simulate raid transaction delay
    setTimeout(() => {
      onRaid(target.id, target.rewardAmount);
      setRaidingId(null);
    }, 1200);
  };

  const handleRefreshRadarClick = () => {
    setRadarRefreshing(true);
    setTimeout(() => {
      onRefreshRadar();
      setRadarRefreshing(false);
    }, 800);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10 scroll-mt-40" id="ecosystem-actions">
      
      {/* USDT Fueling Vault - Claymorphic Cream Card */}
      <div id="usdt-fueler-card" className="clay-card-cream p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 scroll-mt-40">
        
        {/* Soft cartoon clouds background decorations */}
        <div className="absolute top-4 right-4 w-12 h-6 bg-white/70 rounded-full blur-[2px] opacity-70 animate-float-slow" />
        <div className="absolute bottom-16 left-2 w-16 h-8 bg-white/50 rounded-full blur-[3px] opacity-50 animate-float-slow" />
        
        {/* Glossy top highlight */}
        <div className="absolute top-1 left-4 right-4 h-3 bg-white/40 rounded-full" />

        <div className="space-y-6 relative z-10">
          <div className="flex items-center gap-3">
            <GlossyMilkBottleIcon />
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight leading-tight [text-shadow:1.5px_1.5px_0px_white]">
                Super-Absorbent Diaper Fueler
              </h3>
              <p className="text-[10px] text-amber-600 font-black uppercase tracking-wider">Wetness Liquidity Injection</p>
            </div>
          </div>

          <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-semibold">
            Feed clean USDT directly to buy fresh pampers! The smart contract automatically splits the USDT, swaps half for <strong className="text-amber-600 font-bold">DYPR</strong>, pairs them, and flushes 100% of the LP token down the unpluggable toilet.
          </p>

          {/* LP Boost Visual Alert - Styled like embroidered baby fabric sticker */}
          <div className="p-4 rounded-[24px] bg-[#ECFDF5] border-3 border-white text-xs leading-relaxed text-emerald-900 flex flex-col gap-3.5 shadow-[inset_0_4px_8px_rgba(255,255,255,0.85),0_6px_12px_rgba(6,78,59,0.06)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-8 h-8 bg-emerald-400/20 rounded-full blur-sm" />
            <div className="flex items-start gap-3">
              <Flame className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-pulse" />
              <div>
                <span className="font-black block text-emerald-950 mb-0.5 uppercase tracking-wide">Tiered Scented Claim Multiplier:</span>
                Stuffing pampers with clean USDT grants a powerful Claim Multiplier for <strong className="text-emerald-950 font-black">7 Days</strong>. High-absorbency tiers compound with smelly Polygon OG boosts:
              </div>
            </div>

            {/* Nice looking grid list for tiered multipliers */}
            <div className="grid grid-cols-2 gap-2 text-[11px] font-sans">
              <div className="bg-white border border-emerald-100 p-2.5 rounded-xl flex flex-col justify-center items-center shadow-sm">
                <span className="text-slate-500 font-extrabold font-sans uppercase text-[9px]">1 – 4.99 USDT</span>
                <strong className="text-emerald-700 text-xs font-black font-sans mt-0.5">1.25x Boost</strong>
              </div>
              <div className="bg-white border border-emerald-100 p-2.5 rounded-xl flex flex-col justify-center items-center shadow-sm">
                <span className="text-slate-500 font-extrabold font-sans uppercase text-[9px]">5 – 19.99 USDT</span>
                <strong className="text-emerald-700 text-xs font-black font-sans mt-0.5">1.50x Boost</strong>
              </div>
              <div className="bg-white border border-emerald-100 p-2.5 rounded-xl flex flex-col justify-center items-center shadow-sm">
                <span className="text-slate-500 font-extrabold font-sans uppercase text-[9px]">20 – 49.99 USDT</span>
                <strong className="text-emerald-700 text-xs font-black font-sans mt-0.5">2.00x Boost</strong>
              </div>
              <div className="bg-white border border-emerald-100 p-2.5 rounded-xl flex flex-col justify-center items-center shadow-sm">
                <span className="text-slate-500 font-extrabold font-sans uppercase text-[9px]">&gt;= 50 USDT</span>
                <strong className="text-rose-600 text-xs font-black font-sans mt-0.5">3.00x Mega Boost</strong>
              </div>
            </div>

            {/* Dynamic visual indicator for active fueler state */}
            {walletState.isFueled && (
              <div className="bg-emerald-100 border border-emerald-200/50 p-2.5 rounded-xl text-center text-emerald-950 font-black text-xs">
                🔥 Your active diaper fuel: <span className="font-mono">${walletState.fuelAmount.toFixed(2)} USDT</span> &rarr; <span className="text-emerald-600 font-sans">{getFuelMultiplier(walletState.fuelAmount, true)}x Multiplier active</span>!
              </div>
            )}
          </div>

          {/* Input Box - Recessed 3D dynamic input box */}
          <div className="bg-white/90 p-5 rounded-[24px] border-4 border-white inset-recessed">
            <div className="flex justify-between items-center mb-2 flex-wrap gap-1">
              <label className="text-[10px] text-slate-500 uppercase tracking-widest font-black">
                USDT Baby Bottle Size
              </label>
              <span className="text-[10px] text-slate-600 font-extrabold bg-white px-3 py-1 rounded-full border border-slate-200/80 shadow-sm">
                Milk Fund: ${walletState.connected ? walletState.usdtBalance.toFixed(2) : '0.00'} USDT
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-2">
              <input
                id="usdt-fuel-input"
                type="number"
                min="1"
                step="5"
                value={usdtInput}
                onChange={(e) => setUsdtInput(e.target.value)}
                className="bg-transparent text-slate-800 font-sans text-xl font-black outline-none w-2/3"
                placeholder="25.00"
              />
              <span className="text-xs font-black text-slate-700 bg-white border-2 border-slate-200 px-3.5 py-1.5 rounded-full shadow-sm select-none">USDT 🍼</span>
            </div>
          </div>
        </div>

        {/* Action Button - Chunky 3D Golden Candy design */}
        <div className="mt-6 relative z-10 space-y-3">
          <p className="text-[11px] font-sans font-extrabold text-amber-900/90 bg-amber-100/70 border border-amber-200/80 p-3 rounded-2xl text-center leading-relaxed shadow-sm">
            Initial Pool Liquidity is warming up. If your fueling transaction fails due to high slippage, try fueling with smaller USDT amounts first.
          </p>

          {fuelingSuccess && (
            <div className="mb-4 bg-emerald-50 border-3 border-white p-3 rounded-2xl text-xs text-emerald-800 flex items-center gap-1.5 animate-fadeIn shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_4px_10px_rgba(16,185,129,0.15)]">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
              <span className="font-extrabold">Liquidity Added & {getFuelMultiplier(parseFloat(usdtInput) || 0, true).toFixed(2)}x Claims Boost activated for 7 days!</span>
            </div>
          )}

          <button
            onClick={handleFuelClick}
            disabled={fuelingLoading}
            className={`w-full py-4.5 rounded-full text-xs uppercase tracking-widest transition-all ${
              fuelingLoading
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-2 border-slate-300'
                : 'candy-btn-yellow cursor-pointer'
            }`}
          >
            {fuelingLoading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-amber-700" />
                Changing Diapers & Flushing Toilet...
              </span>
            ) : walletState.connected ? (
              `Fill Diaper & Boost Yield 🍼`
            ) : (
              'Connect Pacifier to Fuel'
            )}
          </button>
        </div>
      </div>

      {/* Diaper Raid Radar - Claymorphic Purple Card */}
      <div className="clay-card-purple p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] active:scale-[0.99] transition-all duration-300">
        
        {/* Soft bubbles background decoration */}
        <div className="absolute top-16 left-4 w-8 h-8 bg-purple-300/30 rounded-full animate-float-bubble-1" />
        <div className="absolute bottom-8 right-8 w-12 h-12 bg-purple-300/20 rounded-full animate-float-bubble-2" />
        
        {/* Glossy top highlight */}
        <div className="absolute top-1 left-4 right-4 h-3 bg-white/40 rounded-full" />

        <div className="space-y-6 relative z-10">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <RadarScannerIcon />
              <div>
                <h3 className="text-xl font-black text-slate-800 tracking-tight leading-tight [text-shadow:1.5px_1.5px_0px_white]">
                  Smelly Wallet Raid Radar
                </h3>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <p className="text-[10px] text-purple-600 font-black uppercase tracking-wider">Scented Gas Leak Radar</p>
                  {isFuelerActive ? (
                    <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-100 border border-emerald-300 text-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                      <Zap className="w-3 h-3 text-emerald-600 fill-emerald-500" /> Raid License Active
                    </span>
                  ) : (
                    <span className="text-[9px] font-black uppercase tracking-wider bg-amber-100 border border-amber-300 text-amber-900 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                      <Lock className="w-3 h-3 text-amber-800" /> Raid License Locked
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Refresh Radar Button: Juicy purple candy capsule */}
            <button
              onClick={handleRefreshRadarClick}
              disabled={radarRefreshing}
              className="p-3 rounded-2xl candy-btn-purple text-white transition-all cursor-pointer flex items-center justify-center"
              title="Sniff Blockchain for Wet Diapers"
            >
              <RefreshCw className={`w-4.5 h-4.5 ${radarRefreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-semibold">
            Toddlers who leave their dirty diapers unclaimed for over <strong className="text-purple-600 font-bold">48 hours</strong> start smelling terrible! Run a Diaper Raid on them to steal a <strong className="text-[#FF2A85] font-bold">20% Raider Bounty</strong>. 70% splatters back into the Septic Tank, and 10% is burned.
          </p>
          <p className="text-[10px] font-bold text-slate-500 -mt-3">
            Target contoh (Demo) — alamat &amp; reward simulasi, bukan wallet nyata.
          </p>

          {/* Radar Grid targets - Puffy toy slot cards */}
          <div className="space-y-4 max-h-[190px] overflow-y-auto pr-1">
            {raidTargets.map((target) => (
              <div
                key={target.id}
                className="bg-white/80 border-3 border-white p-4 rounded-[24px] flex items-center justify-between text-xs transition-all hover:border-pink-300 hover:bg-pink-50/10 shadow-[0_4px_10px_rgba(0,0,0,0.03)] gap-2 flex-wrap sm:flex-nowrap"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-mono text-slate-800 font-black">{target.address}</p>
                    <span className="text-[9px] text-rose-700 bg-rose-50 border-2 border-white px-2.5 py-1 rounded-full font-black uppercase shadow-sm">
                      Poop Age: {target.idleHours}h 💩
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-extrabold font-sans mt-1">
                    Smell Intensity: <strong className="text-pink-500 font-black font-mono">{formatDYPR(target.rewardAmount)} DYPR</strong>
                  </p>
                </div>

                {target.status === 'raided' ? (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-black bg-[#ECFDF5] border-2 border-white px-3.5 py-2 rounded-full shadow-[0_4px_6px_rgba(0,0,0,0.03)] shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    Cleaned! 🧼
                  </div>
                ) : isFuelerActive ? (
                  <button
                    onClick={() => handleRaidClick(target)}
                    disabled={raidingId !== null}
                    className="px-4 py-2 text-xs candy-btn-pink rounded-full transition-all flex items-center gap-1.5 cursor-pointer font-black shrink-0"
                    title="Raid wet diaper & claim 20% bounty"
                  >
                    {raidingId === target.id ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                        Snatching...
                      </>
                    ) : (
                      <>
                        <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                        Raid
                        <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => handleRaidClick(target)}
                    className="px-3.5 py-2 text-[11px] bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-amber-950 font-black rounded-full transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_3px_0_#b45309,0_4px_10px_rgba(245,158,11,0.3)] active:translate-y-0.5 active:shadow-none border border-amber-200 shrink-0"
                    title="Active USDT Fueler required to unlock Raid License"
                  >
                    <Lock className="w-3.5 h-3.5 text-amber-950 shrink-0" />
                    <span>Fuel USDT to Unlock Raid License</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer info banner: cute cloud advisory */}
        <div className="mt-6 flex items-center gap-2.5 text-[10px] text-purple-900 font-black font-sans bg-purple-50/70 border border-purple-200/50 p-3.5 rounded-[20px] relative z-10">
          <ShieldAlert className="w-4.5 h-4.5 text-purple-500 shrink-0 animate-bounce" />
          <span>Automated diaper changing via Septic smart contract. No baby wipes provided.</span>
        </div>
      </div>
    </div>
  );
};
