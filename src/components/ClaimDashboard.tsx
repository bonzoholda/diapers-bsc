import React, { useState, useEffect } from 'react';
import { Clock, AlertCircle, TrendingUp, CheckCircle, Flame, Star, Coins } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { WalletState, formatDYPR, getFuelMultiplier } from '../types';
import { CLAIM_COOLDOWN_MS } from '../data/gamificationData';

interface ClaimDashboardProps {
  walletState: WalletState;
  shitpoolBalance: number;
  /** Timestamp (ms) of the last claim — drives the 24h claim timer. */
  lastClaimAt: number | null;
  onClaimRewards: (amount: number, earlyClaim: boolean) => void;
  onClaimLegacyBoost: () => void;
  onConnectWallet: () => void;
}

// Custom 3D Glossy Claymorphic Icons
const TripleSplashCharacter = () => (
  <div className="relative">
    <div className="absolute inset-0 bg-blue-300 rounded-full blur-md opacity-30 animate-pulse" />
    <svg className="w-14 h-14 relative z-10 drop-shadow-[0_6px_12px_rgba(56,189,248,0.2)] animate-wiggle" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="dropGrad1" x1="16" y1="12" x2="32" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="dropGrad2" x1="32" y1="20" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      {/* Back drop */}
      <path d="M44 26c0 0 10 10 10 18s-4 12-10 12s-10-12-10-12s3-4 6-12c1-3 4-6 4-6z" fill="url(#dropGrad2)" stroke="#FFFFFF" strokeWidth="2" />
      {/* Front main drop */}
      <path d="M26 12c0 0 14 14 14 26s-6 18-14 18S12 46 12 38s8-6 11-18c1-4 3-8 3-8z" fill="url(#dropGrad1)" stroke="#FFFFFF" strokeWidth="2.5" />
      
      {/* Glossy Highlights */}
      <path d="M18 34c-1 5 1 10 3 12" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.8" />
      <path d="M48 42c0 3 1 6 2 7" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
      <circle cx="26" cy="22" r="1.5" fill="#FFFFFF" />

      {/* Cute eyes & smile on main drop */}
      <circle cx="22" cy="36" r="2.5" fill="#1E293B" />
      <circle cx="32" cy="36" r="2.5" fill="#1E293B" />
      <path d="M25 39.5c1.5 1.5 3.5 1.5 5 0" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  </div>
);

const DryDiaperIcon = () => (
  <svg className="w-6 h-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)] inline-block mr-1" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="16" width="40" height="32" rx="14" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.5" />
    {/* Diaper wings/tabs */}
    <path d="M12 24c-4-2-6-8-6-8h10c0 0-1 6-4 8zm40 0c4-2 6-8 6-8H48c0 0 1 6 4 8z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
    {/* Front clean blue stripe */}
    <rect x="22" y="30" width="20" height="6" rx="3" fill="#38BDF8" />
    {/* Pink baby safety pin */}
    <circle cx="32" cy="22" r="3" fill="#FF4081" />
    {/* Specular gloss */}
    <path d="M18 20h28" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
  </svg>
);

const SlightlyWetDiaperIcon = () => (
  <svg className="w-6 h-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)] inline-block mr-1 animate-bounce-slow" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="16" width="40" height="32" rx="14" fill="#F1F5F9" stroke="#64748B" strokeWidth="2.5" />
    {/* Diaper wings/tabs */}
    <path d="M12 24c-4-2-6-8-6-8h10c0 0-1 6-4 8zm40 0c4-2 6-8 6-8H48c0 0 1 6 4 8z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
    {/* Soggy wet yellow/blue stripe */}
    <rect x="22" y="30" width="20" height="6" rx="3" fill="#FFE066" />
    {/* Water droplets dripping */}
    <path d="M24 44c0 1.5-1.5 3-3 3s-3-1.5-3-3s3-4 3-4s3 2.5 3 4z" fill="#0EA5E9" />
    <path d="M46 42c0 1.5-1.5 3-3 3s-3-1.5-3-3s3-4 3-4s3 2.5 3 4z" fill="#0EA5E9" />
  </svg>
);

const HeavySludgeDiaperIcon = () => (
  <svg className="w-6 h-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)] inline-block mr-1 animate-wiggle" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="16" width="40" height="32" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
    <path d="M12 24c-4-2-6-8-6-8h10c0 0-1 6-4 8zm40 0c4-2 6-8 6-8H48c0 0 1 6 4 8z" fill="#FCD34D" stroke="#D97706" strokeWidth="2" />
    {/* Golden overloaded sludge stripes */}
    <rect x="18" y="28" width="28" height="10" rx="4" fill="#CA8A04" />
    {/* Tiny sparkles */}
    <path d="M14 12l2 2-2 2-2-2z" fill="#FDE047" />
    <path d="M50 14l2 2-2 2-2-2z" fill="#FDE047" />
    <path d="M32 46l2 2-2 2-2-2z" fill="#FDE047" />
  </svg>
);

const SniffingNoseIcon = () => (
  <svg className="w-6 h-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)] inline-block mr-1.5 align-middle" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="noseGrad" x1="20" y1="16" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FED7AA" />
        <stop offset="100%" stopColor="#F97316" />
      </linearGradient>
    </defs>
    {/* Blushing Nose Structure */}
    <path d="M32 12c-4 0-6 10-6 18c0 6 2 10 6 10s6-4 6-10c0-8-2-18-6-18z" fill="url(#noseGrad)" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M20 34c-4 0-6 3-6 6s3 6 8 6s6-4 6-8c0-2-4-4-8-4z" fill="#FFEDD5" stroke="#FFFFFF" strokeWidth="1.5" />
    <path d="M44 34c4 0 6 3 6 6s-3 6-8 6s-6-4-6-8c0-2 4-4 8-4z" fill="#FFEDD5" stroke="#FFFFFF" strokeWidth="1.5" />
    
    {/* Cute nostril lines */}
    <circle cx="26" cy="38" r="2" fill="#7C2D12" />
    <circle cx="38" cy="38" r="2" fill="#7C2D12" />

    {/* Green scent waves swirling around nose */}
    <path d="M10 20c4-2 8 0 10 3" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
    <path d="M54 20c-4-2-8 0-10 3" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
  </svg>
);

const ToyPlungerIcon = () => (
  <svg className="w-12 h-12 animate-bounce-slow" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="handleGrad" x1="28" y1="4" x2="36" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#CA8A04" />
      </linearGradient>
      <linearGradient id="cupGrad" x1="12" y1="34" x2="52" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF85A7" />
        <stop offset="50%" stopColor="#FF4081" />
        <stop offset="100%" stopColor="#9D174D" />
      </linearGradient>
    </defs>
    {/* Wooden Handle with Glossy Bevel */}
    <rect x="29" y="4" width="6" height="30" rx="3" fill="url(#handleGrad)" stroke="#FFFFFF" strokeWidth="2" />
    {/* Golden/White Highlight on handle */}
    <path d="M30 6v22" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.6" />

    {/* Plunger Red Rubber Cup (Clay Style) */}
    <path d="M14 46c0-7 8-11 18-11s18 4 18 11H14z" fill="url(#cupGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
    {/* Thick bottom rubber lip */}
    <rect x="11" y="46" width="42" height="7" rx="3.5" fill="#be123c" stroke="#FFFFFF" strokeWidth="2" />

    {/* A cute golden sparkle star on top of plunger */}
    <path d="M48 10l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#FDE047" className="animate-spin-slow origin-[48px_10px]" />
  </svg>
);

const MadPoopIcon = () => (
  <svg className="w-14 h-14 drop-shadow-[0_8px_16px_rgba(0,0,0,0.12)] animate-shake-vibe" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="madPoopGrad" x1="16" y1="14" x2="48" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D8B4FE" />
        <stop offset="40%" stopColor="#A78BFA" />
        <stop offset="100%" stopColor="#6D28D9" />
      </linearGradient>
      <linearGradient id="steamGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#94A3B8" stopOpacity="0" />
      </linearGradient>
    </defs>
    
    {/* Tiny puff steam clouds coming from sides */}
    <path d="M6 22c1-2 4-2 5 0s0 4-2 4s-4-2-3-4z" fill="url(#steamGrad)" className="animate-ping" />
    <path d="M54 22c1-2 4-2 5 0s0 4-2 4s-4-2-3-4z" fill="url(#steamGrad)" className="animate-ping" />

    {/* Main Clay Swirly Poop Shape */}
    <path d="M32 14c-12 0-16 8-12 14c5 7-10 12-6 22c3 7 11 8 18 8s15-1 18-8c4-10-11-15-6-22c4-6 0-14-12-14z" fill="url(#madPoopGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
    
    {/* Glossy highlights */}
    <path d="M22 24c-2 4-2 8 0 10" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
    <path d="M32 16c3 0 5 2 5 4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4" />

    {/* Angry Eyebrows */}
    <path d="M21 27l6 3" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
    <path d="M43 27l-6 3" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />

    {/* Angry Eyes */}
    <circle cx="24" cy="33" r="3" fill="#1E293B" />
    <circle cx="40" cy="33" r="3" fill="#1E293B" />
    <circle cx="23" cy="32" r="1" fill="#FFFFFF" />
    <circle cx="39" cy="32" r="1" fill="#FFFFFF" />

    {/* Flushed rosy cheeks */}
    <ellipse cx="18" cy="36" rx="3.5" ry="2" fill="#EF4444" fillOpacity="0.9" />
    <ellipse cx="46" cy="36" rx="3.5" ry="2" fill="#EF4444" fillOpacity="0.9" />

    {/* Pouting/mad mouth */}
    <path d="M28 43s2-3 4-3s4 3 4 3" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

export const ClaimDashboard: React.FC<ClaimDashboardProps> = ({
  walletState,
  shitpoolBalance,
  lastClaimAt,
  onClaimRewards,
  onClaimLegacyBoost,
  onConnectWallet,
}) => {
  const [holding, setHolding] = useState<number>(1200); // Default 1.2K $DYPR holding
  const [showPenaltyConfirm, setShowPenaltyConfirm] = useState<boolean>(false);
  const [claimSuccessMessage, setClaimSuccessMessage] = useState<string | null>(null);
  const [claimNotice, setClaimNotice] = useState<string | null>(null);

  // 24h claim timer, derived from the last claim time (persisted via the
  // gamification state in localStorage) — survives reloads, unlike the old
  // hardcoded 18h 42m countdown.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const remainingMs =
    lastClaimAt == null ? 0 : Math.max(0, lastClaimAt + CLAIM_COOLDOWN_MS - now);
  const hoursRemaining = Math.floor(remainingMs / 3600000);
  const minutesRemaining = Math.floor((remainingMs % 3600000) / 60000);
  const secondsRemaining = Math.floor((remainingMs % 60000) / 1000);
  const timerString = `${hoursRemaining}h : ${minutesRemaining}m : ${secondsRemaining}s`;
  const isClaimReady = remainingMs <= 0;

  // Diaper fullness grows as the 24h incubation completes.
  const fullnessPercent = Math.min(
    100,
    Math.max(5, Math.round(((24 - (hoursRemaining + minutesRemaining / 60)) / 24) * 100)),
  );

  // Determine multiplier factors based on user states
  const legacyMultiplier = walletState.isLegacyHolder ? 1.25 : 1.0;
  const fuelMultiplier = getFuelMultiplier(walletState.fuelAmount, walletState.isFueled);
  const totalMultiplier = legacyMultiplier * fuelMultiplier;

  // Let's assume total circulating supply is 10,000 $DYPR for the active claiming share pool
  const baseSharePercent = Math.min((holding / 10000) * 100, 100);
  const finalSharePercent = baseSharePercent * totalMultiplier;

  // 1-day reward estimated from the current Shitpool emission rate (e.g., 0.5% emission daily of Shitpool)
  const shitpoolDailyEmission = shitpoolBalance * 0.005;
  const estimatedRewardDaily = (finalSharePercent / 100) * shitpoolDailyEmission;

  // Generate mock projection data for the AreaChart based on user holding selection
  const chartData = Array.from({ length: 7 }, (_, i) => {
    const dayIndex = i + 1;
    const baseReward = (baseSharePercent / 100) * shitpoolDailyEmission * dayIndex;
    const boostedReward = baseReward * totalMultiplier;
    return {
      name: `Day ${dayIndex}`,
      'Base Reward': parseFloat(baseReward.toFixed(2)),
      'Your Boosted Reward': parseFloat(boostedReward.toFixed(2)),
    };
  });

  // Dynamic diaper indicator based on current slider input
  const getDiaperState = (val: number) => {
    if (val < 1000) {
      return {
        label: 'Dry Popok 🍼',
        color: 'bg-gradient-to-r from-blue-400 to-sky-400 text-white border-white/40',
        emoji: '🍼',
        description: 'Super fresh & dry! Add more load to containment.'
      };
    } else if (val < 3500) {
      return {
        label: 'Soggy Diaper 💦',
        color: 'bg-gradient-to-r from-yellow-400 to-amber-400 text-white border-white/40',
        emoji: '💦',
        description: 'Slightly wet! Accumulating active yellow gold.'
      };
    } else {
      return {
        label: 'Critical Heavy Sludge 💩',
        color: 'bg-gradient-to-r from-rose-500 to-red-400 text-white border-white/40 animate-pulse',
        emoji: '💩',
        description: 'EXPLOSIVE LOAD! Max output share achieved!'
      };
    }
  };

  const diaperState = getDiaperState(holding);

  const handleClaimClick = () => {
    if (!walletState.connected) {
      onConnectWallet();
      return;
    }

    if (walletState.pendingRewards <= 0) {
      setClaimNotice('You have no claimable rewards right now! Earn rewards by holding $DYPR or raiding.');
      setTimeout(() => setClaimNotice(null), 6000);
      return;
    }

    // Optimal claim when the 24h timer hit zero; otherwise it is premature (-30%).
    if (isClaimReady) {
      executeClaim(false);
    } else {
      setShowPenaltyConfirm(true);
    }
  };

  const executeClaim = (early: boolean) => {
    setShowPenaltyConfirm(false);
    const reward = walletState.pendingRewards;
    
    if (early) {
      // 30% penalty
      const actualReceived = reward * 0.7;
      onClaimRewards(actualReceived, true);
      setClaimSuccessMessage(
        `Success! Claimed early. You received ${formatDYPR(actualReceived)} DYPR. ${formatDYPR(reward * 0.3)} DYPR (30%) was burned and recycled into LP/Shitpool!`
      );
    } else {
      onClaimRewards(reward, false);
    }

    setTimeout(() => {
      setClaimSuccessMessage(null);
    }, 6000);
  };

  // Custom Sparkle Dot for Peak Data Points in AreaChart
  const CustomSparkleDot = (props: any) => {
    const { cx, cy, index } = props;
    if (index === 6) {
      return (
        <g key={`sparkle-dot-${index}`}>
          <circle cx={cx} cy={cy} r="10" fill="#FFF176" stroke="#FFFFFF" strokeWidth="2.5" className="animate-ping" />
          <circle cx={cx} cy={cy} r="7" fill="#FF4081" stroke="#FFFFFF" strokeWidth="2" />
          <path
            d={`M${cx} ${cy - 4} l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z`}
            fill="#FFFFFF"
          />
        </g>
      );
    }
    return <circle key={`std-dot-${index}`} cx={cx} cy={cy} r="5" fill="#FF4081" stroke="#FFFFFF" strokeWidth="1.5" />;
  };

  // Calculate percentage of jar fill
  const jarFillPercentage = walletState.connected && walletState.pendingRewards > 0 
    ? Math.min(96, Math.max(15, (walletState.pendingRewards / 300) * 100)) 
    : 10;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-10 scroll-mt-40" id="claim-dashboard">
      
      {/* Estimator & Recharts Projection (Left 7 Cols) - Claymorphic Peach Card */}
      <div className="lg:col-span-7 clay-card-peach p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
        
        {/* Soft, playful cartoon toy ears at the top of the card! */}
        <div className="absolute top-0 left-12 -mt-3 w-12 h-6 bg-white border-4 border-b-0 border-white/90 rounded-t-full" />
        <div className="absolute top-0 right-12 -mt-3 w-12 h-6 bg-white border-4 border-b-0 border-white/90 rounded-t-full" />

        {/* Glossy highlight line */}
        <div className="absolute top-1 left-4 right-4 h-3 bg-white/40 rounded-full" />

        <div className="space-y-6 relative z-10 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <TripleSplashCharacter />
              <div>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight leading-tight [text-shadow:1px_1px_0px_white]">
                  Diaper Wetness Estimator
                </h3>
                <p className="text-[11px] text-pink-500 font-black uppercase tracking-wider">Daily Sludge Projection</p>
              </div>
            </div>

            {/* Active Boost Badges - Styled in 3D Candy Badge Style */}
            <div className="flex flex-wrap gap-2">
              {walletState.isLegacyHolder && (
                <span className="flex items-center gap-1.5 text-xs bg-gradient-to-r from-purple-500 to-indigo-400 border-2 border-white text-white px-3 py-1.5 rounded-full font-black shadow-[0_4px_0_#4c1d95,0_4px_10px_rgba(76,29,149,0.3)] hover:scale-105 transition-transform">
                  ✨ 1.25x OG Smelly
                </span>
              )}
              {walletState.isFueled && (
                <span className="flex items-center gap-1.5 text-xs bg-gradient-to-r from-emerald-400 to-teal-400 border-2 border-white text-white px-3 py-1.5 rounded-full font-black shadow-[0_4px_0_#064e3b,0_4px_10px_rgba(6,78,59,0.3)] animate-pulse">
                  🍼 1.50x Ultra Absorb
                </span>
              )}
              {totalMultiplier > 1 && (
                <span className="text-xs bg-gradient-to-r from-amber-400 to-orange-400 border-2 border-white text-slate-900 px-3 py-1.5 rounded-full font-black shadow-[0_4px_0_#78350f,0_4px_10px_rgba(120,53,15,0.2)]">
                  🔥 {totalMultiplier.toFixed(2)}x Boost
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed font-semibold">
            Drag the slider to input your planned <strong className="text-pink-600 font-bold">$DYPR</strong> diaper load. The communal smart contract rewards you with a daily fraction of the active <strong className="text-amber-600 font-bold">Baby Septic Tank</strong> based on your soil share multiplied by active absorbency boosters!
          </p>

          {/* Interactive Slider Area with Claymorphic Inner Puffy container */}
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-[28px] border-3 border-white/60 shadow-[inset_0_4px_8px_rgba(0,0,0,0.04),0_6px_15px_rgba(0,0,0,0.03)] space-y-5">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div className={`flex items-center gap-2 border-2 border-white px-4 py-2 rounded-full text-xs font-black uppercase ${diaperState.color} shadow-[0_4px_6px_rgba(0,0,0,0.08),inset_0_2px_4px_rgba(255,255,255,0.4)]`}>
                <span className="text-sm">{diaperState.emoji}</span>
                <span>{diaperState.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="100000"
                  step="1"
                  value={holding}
                  onChange={(e) => setHolding(Math.max(1, parseFloat(e.target.value) || 1))}
                  className="w-28 bg-white border-2 border-pink-200/80 text-pink-500 font-sans text-xs text-center px-2.5 py-1.5 rounded-xl outline-none font-black shadow-inner focus:border-pink-400"
                />
                <span className="text-xs font-black text-slate-600 font-mono">$DYPR</span>
              </div>
            </div>

            {/* Wetness track gradient slider - Thick Pipe concept */}
            <div className="pt-2 relative">
              <div className="absolute left-0 right-0 top-[20px] h-6 bg-gradient-to-r from-yellow-300 via-orange-400 to-rose-500 rounded-full border-4 border-white shadow-[inset_0_4px_6px_rgba(0,0,0,0.15),0_4px_8px_rgba(0,0,0,0.05)] pointer-events-none" />
              <input
                type="range"
                min="1"
                max="5000"
                step="1"
                value={holding > 5000 ? 5000 : holding}
                onChange={(e) => setHolding(parseFloat(e.target.value) || 1)}
                className="w-full h-10 appearance-none cursor-pointer relative z-10 bg-transparent focus:outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-9 [&::-webkit-slider-thumb]:w-9 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-b [&::-webkit-slider-thumb]:from-pink-400 [&::-webkit-slider-thumb]:to-pink-600 [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-[0_4px_8px_rgba(0,0,0,0.25),inset_0_3px_5px_rgba(255,255,255,0.6)] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:active:scale-125 [&::-webkit-slider-thumb]:hover:scale-110"
              />
              <div className="flex justify-between text-[11px] text-slate-800 font-black font-sans mt-3 px-1">
                <span className="flex items-center gap-1"><DryDiaperIcon /> Dry Diaper</span>
                <span className="flex items-center gap-1"><SlightlyWetDiaperIcon /> Slightly Wet</span>
                <span className="flex items-center gap-1"><HeavySludgeDiaperIcon /> Heavy Sludge</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-600 font-black italic mt-1 bg-amber-50/50 p-3 rounded-2xl border border-dashed border-amber-200">
              💡 {diaperState.description}
            </p>
          </div>

          {/* Recharts Yield Projection Chart */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black text-slate-800 flex items-center gap-1.5 font-sans uppercase tracking-wide">
                <TrendingUp className="w-4 h-4 text-pink-500" />
                7-Day Accumulated Sewage Flow
              </span>
              
              {/* Odor share warning pill with custom green scent trail */}
              <span className="text-xs text-white font-black bg-gradient-to-r from-emerald-500 to-teal-400 border-2 border-white px-3.5 py-1.5 rounded-full shadow-[0_4px_6px_rgba(0,0,0,0.06)] flex items-center gap-1 hover:scale-105 transition-transform">
                <span>💨 Scent Share:</span>
                <span className="font-mono font-black">{finalSharePercent.toFixed(2)}%</span>
              </span>
            </div>
            <p className="text-[10px] font-bold text-slate-500">
              Proyeksi simulasi — angka contoh, bukan hasil nyata.
            </p>
            
            <div className="h-36 w-full bg-white p-3 rounded-3xl border-3 border-white/60 shadow-[inset_0_4px_8px_rgba(0,0,0,0.05)]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 10, fontWeight: '900' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#475569', fontSize: 10, fontWeight: '900' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#FFD1E1',
                      borderWidth: '3px',
                      borderRadius: '24px',
                      fontSize: '11px',
                      fontWeight: '900',
                      color: '#1E293B',
                      boxShadow: '0 10px 20px rgba(0,0,0,0.08)'
                    }}
                    labelStyle={{ color: '#1e293b', fontWeight: '900' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="Base Reward"
                    stroke="#cbd5e1"
                    strokeWidth={2}
                    fillOpacity={0.05}
                    fill="#cbd5e1"
                  />
                  <Area
                    type="monotone"
                    dataKey="Your Boosted Reward"
                    stroke="#FF4081"
                    strokeWidth={4}
                    fillOpacity={0.3}
                    fill="url(#colorBoostedGradient)"
                    dot={<CustomSparkleDot />}
                  />
                  <defs>
                    <linearGradient id="colorBoostedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF4081" stopOpacity={0.4} />
                      <stop offset="50%" stopColor="#FFE066" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#FFE066" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Share Output Footer: Bold Glowing Badge & Smell Test CTA */}
        <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white/70 p-5 rounded-3xl border-2 border-white shadow-sm">
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">
              Estimated Daily Poop Volume
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-xs font-black bg-gradient-to-r from-pink-500 to-rose-400 text-white border-2 border-white shadow-[0_4px_10px_rgba(244,63,94,0.3)] animate-pop-pulse">
                +{formatDYPR(estimatedRewardDaily)} DYPR
              </span>
              <span className="text-[10px] text-slate-500 font-extrabold">/ day</span>
            </div>
          </div>

          {/* Large candy-pink button with sniffing nose/face icon & glossy press effect */}
          {!walletState.isLegacyHolder ? (
            <button
              onClick={() => {
                if (!walletState.connected) {
                  onConnectWallet();
                } else {
                  onClaimLegacyBoost();
                }
              }}
              className="w-full sm:w-auto px-6 py-4 candy-btn-pink text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <SniffingNoseIcon />
              Smell-Test Polygon OG
            </button>
          ) : (
            <div className="flex items-center gap-2 text-emerald-900 bg-emerald-100/80 border-2 border-emerald-300 px-4 py-2.5 rounded-full text-xs font-black shadow-inner">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              1.25x OG Smelly Verified
            </div>
          )}
        </div>
      </div>

      {/* Daily Claim Box (Right 5 Cols) - Claymorphic Blue Card */}
      <div className="lg:col-span-5 clay-card-blue p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
        
        {/* Soft, playful cartoon toy ears at the top of the card! */}
        <div className="absolute top-0 left-12 -mt-3 w-12 h-6 bg-white border-4 border-b-0 border-white/90 rounded-t-full" />
        <div className="absolute top-0 right-12 -mt-3 w-12 h-6 bg-white border-4 border-b-0 border-white/90 rounded-t-full" />

        {/* Glossy highlight line */}
        <div className="absolute top-1 left-4 right-4 h-3 bg-white/40 rounded-full" />

        <div className="space-y-6 pt-2">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-14 h-14 bg-white/80 border-2 border-white rounded-2xl flex items-center justify-center shadow-[0_4px_8px_rgba(0,0,0,0.06)] text-3xl shrink-0">
                <ToyPlungerIcon />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-800 leading-tight [text-shadow:1px_1px_0px_white]">
                  Sewage Drain
                </h3>
                <p className="text-[10px] text-blue-600 font-black uppercase tracking-wider">Clean Up Full Diaper</p>
              </div>
            </div>

            {/* Status tags: pulsing Neon Green when the 24h timer hit zero, warning Amber while incubating */}
            {walletState.connected && walletState.pendingRewards > 0 && isClaimReady ? (
              <span className="text-[10px] bg-gradient-to-r from-emerald-400 to-teal-400 border-2 border-white text-white px-3 py-1 rounded-full font-black uppercase tracking-widest animate-pulse shadow-sm">
                🟢 DRAIN READY
              </span>
            ) : (
              <span className="text-[10px] bg-gradient-to-r from-amber-400 to-yellow-400 border-2 border-white text-slate-900 px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">
                ⏳ INCUBATING
              </span>
            )}
          </div>

          {/* Gamified 3D-styled GLASS YIELD JAR Container with bubbles and shiny coins */}
          <div className="bg-gradient-to-b from-sky-50 to-[#E1F0FF] p-6 rounded-[32px] border-4 border-white text-center shadow-[inset_0_4px_10px_rgba(255,255,255,0.8),0_10px_20px_rgba(0,0,0,0.04)] relative overflow-hidden h-[180px] flex flex-col justify-between">
            
            {/* The 3D Glass Jar illustration overlay */}
            <div className="absolute right-4 bottom-4 w-28 h-[148px] border-4 border-white/90 rounded-b-[40px] rounded-t-xl bg-gradient-to-b from-white/20 to-white/5 flex flex-col justify-end overflow-hidden p-1 shadow-[0_15px_30px_rgba(0,0,0,0.1),inset_0_4px_15px_rgba(255,255,255,0.7)] backdrop-blur-[2px] z-20">
              
              {/* Wooden Jar Cap */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[85%] h-3 bg-amber-600 rounded-md border border-amber-800 shadow-sm z-30" />
              
              {/* Dynamic Rising colorful fluid fill inside the glass jar */}
              <div 
                className="w-full bg-gradient-to-t from-pink-500 via-purple-400 to-emerald-400 rounded-b-[32px] transition-all duration-1000 flex flex-col items-center justify-center relative overflow-hidden"
                style={{ height: `${jarFillPercentage}%` }}
              >
                {/* Floating sparkling stars inside the liquid */}
                <div className="absolute top-2 left-3 text-[10px] animate-bounce-slow">✨</div>
                <div className="absolute bottom-4 right-3 text-[10px] animate-pulse">💫</div>
                
                {/* Bubble trails */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.3)_10%,transparent_70%)] animate-pulse" />
                
                <span className="text-base select-none animate-bounce">💩</span>
              </div>

              {/* Reflections on Glass */}
              <div className="absolute top-4 left-2 w-1.5 h-20 bg-white/40 rounded-full pointer-events-none" />
              <div className="absolute top-4 right-2 w-1 h-24 bg-white/20 rounded-full pointer-events-none" />
            </div>

            <div className="relative z-10 text-left w-3/5">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Accumulated Waste</p>
              <p className="text-3xl font-black text-pink-500 font-sans mt-1 leading-none tracking-tight [text-shadow:1.5px_1.5px_0px_white]">
                {walletState.connected ? formatDYPR(walletState.pendingRewards) : '0'}
              </p>
              <p className="text-[10px] font-black text-slate-500 uppercase mt-1">DYPR Gold Assets</p>
            </div>

            <div className="relative z-10 text-left">
              {walletState.connected && walletState.pendingRewards > 0 ? (
                <div className="inline-block bg-white/80 border-2 border-white px-3 py-1.5 rounded-full shadow-sm">
                  <p className="text-[10px] text-emerald-600 font-black flex items-center gap-1">
                    🍼 Worth ~${(walletState.pendingRewards * 0.0000125).toFixed(2)} USD
                  </p>
                </div>
              ) : (
                <p className="text-[10px] text-slate-400 font-black">Deposit some load first...</p>
              )}
            </div>
          </div>

          {/* Incubation Countdown with visual diaper fullness progress bar */}
          <div className="bg-white/80 backdrop-blur-sm p-5 rounded-[28px] border-3 border-white/60 shadow-inner space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Nursery Incubator</p>
              <div className="flex items-center gap-1.5 font-sans text-xs font-black text-slate-700 bg-white border-2 border-sky-100 px-3 py-1.5 rounded-full shadow-sm">
                <Clock className="w-3.5 h-3.5 text-blue-500 animate-pulse shrink-0" />
                <span>{timerString}</span>
              </div>
            </div>

            {/* Explicit claim status: when the optimal claim is available vs. early-claim penalty */}
            {isClaimReady ? (
              <p className="text-[11px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-2xl">
                ✅ Klaim optimal tersedia — tanpa penalti!
              </p>
            ) : (
              <p className="text-[11px] font-black text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-2xl">
                Klaim optimal dalam {hoursRemaining}j {minutesRemaining}m — klaim sekarang kena penalti 30%.
              </p>
            )}

            {/* Custom Fullness Candy-Bar Progress Meter */}
            <div className="space-y-1.5">
              <div className={`w-full h-8 bg-sky-100/50 border-3 border-white rounded-full overflow-hidden p-1 relative shadow-inner`}>
                <div 
                  className="h-full bg-gradient-to-r from-yellow-300 via-pink-400 to-emerald-400 rounded-full transition-all duration-1000 border-r-2 border-white/60"
                  style={{ 
                    width: `${fullnessPercent}%`,
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.2) 10px, rgba(255,255,255,0.2) 20px)'
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black font-sans text-slate-800 [text-shadow:0_1px_0px_white]">
                  {fullnessPercent}% CAPACITY ({fullnessPercent === 100 ? 'SOGGY' : 'WET'})
                </div>
              </div>
              <div className="flex justify-between text-[9px] text-slate-400 font-black uppercase px-1">
                <span>🍼 DRY</span>
                <span>💧 SOGGY</span>
                <span>💩 EXPLOSIVE</span>
              </div>
            </div>
          </div>

          {/* Penalty Warning Box: Exploding Mad Poop character SVG and shaking alert */}
          <div className="relative overflow-hidden bg-gradient-to-r from-yellow-50 to-amber-50 border-3 border-amber-200 p-4.5 rounded-[24px] shadow-sm flex items-start gap-3 animate-shake-vibe">
            {/* Exploding mad poop cartoon character SVG */}
            <div className="shrink-0 mt-0.5">
              <MadPoopIcon />
            </div>
            <div>
              <span className="font-black text-xs uppercase tracking-wider text-amber-900 block mb-0.5">
                Blowout Penalty (30%)
              </span>
              <p className="text-[11px] text-slate-600 leading-normal font-semibold">
                Claiming early triggers a <strong className="text-amber-900 font-bold">30% Premature Blowout Penalty</strong>! 50% splatters back into the Septic Tank, and 50% is incinerated as LP gas.
              </p>
            </div>
          </div>
        </div>

        {/* Claim Buttons / Confirmation */}
        <div className="space-y-4 mt-6">
          {showPenaltyConfirm && (
            <div className="bg-red-50 border-3 border-red-200 p-5 rounded-[24px] text-xs space-y-3 shadow-md animate-fadeIn">
              <p className="text-red-700 font-black font-sans text-xs flex items-center gap-1.5 uppercase">
                🚨 DIAPER BLOWOUT WARNING!
              </p>
              <p className="text-xs text-slate-600 leading-normal font-semibold">
                You are claiming before your diapers are fully incubated. You will get smelly pants and get hit with a{' '}
                <strong className="text-red-600 font-black">
                  30% diaper-wetness penalty
                </strong>. You will receive{' '}
                <strong className="text-emerald-700 font-black">
                  {formatDYPR(walletState.pendingRewards * 0.7)} DYPR
                </strong>{' '}
                instead of the full stash.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => executeClaim(true)}
                  className="bg-red-500 hover:bg-red-600 text-white font-black py-2.5 rounded-full text-xs shadow-md transition-all cursor-pointer border border-white"
                >
                  Flush & Lose 30%
                </button>
                <button
                  onClick={() => setShowPenaltyConfirm(false)}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-black py-2.5 rounded-full text-xs shadow-sm transition-all cursor-pointer"
                >
                  Hold & Wait
                </button>
              </div>
            </div>
          )}

          {claimNotice && (
            <div className="bg-amber-50 border-2 border-amber-200 p-4 rounded-2xl text-xs text-amber-800 leading-normal font-semibold animate-fadeIn flex items-start gap-2 shadow-sm">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span>{claimNotice}</span>
            </div>
          )}

          {claimSuccessMessage && (
            <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-2xl text-xs text-emerald-800 leading-normal font-semibold animate-fadeIn flex items-start gap-2 shadow-sm">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{claimSuccessMessage}</span>
            </div>
          )}

          {/* Primary Action Button ("DRAIN DIAPER YIELD"): Massive, vibrant green jelly pill button */}
          {!showPenaltyConfirm && (
            <button
              onClick={handleClaimClick}
              className={`w-full py-4.5 rounded-full text-sm tracking-widest transition-all flex items-center justify-center gap-2 relative overflow-hidden group ${
                walletState.connected
                  ? walletState.pendingRewards > 0
                    ? 'candy-btn-green cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300/60 shadow-none'
                  : 'candy-btn-pink cursor-pointer'
              }`}
            >
              {walletState.connected
                ? walletState.pendingRewards > 0
                  ? (
                    <>
                      <span>{isClaimReady ? 'DRAIN DIAPER YIELD' : 'DRAIN EARLY (-30%)'}</span>
                      <span className="text-lg leading-none group-hover:animate-wiggle">🚰</span>
                    </>
                  )
                  : 'Diaper is Completely Dry'
                : 'Plug In Wallet to Check Diaper Fill'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
