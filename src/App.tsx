import React, { useState, useEffect, useRef } from 'react';
import { HeroMetrics } from './components/HeroMetrics';
import { ClaimDashboard } from './components/ClaimDashboard';
import { EcosystemActions } from './components/EcosystemActions';
import { ShitpaperFAQ } from './components/ShitpaperFAQ';
import { SwapCard } from './components/SwapCard';
import { SandboxBanner } from './components/SandboxBanner';
import { GamificationBar } from './components/GamificationBar';
import { QuestList } from './components/QuestList';
import { Leaderboard } from './components/Leaderboard';
import { OnboardingModal } from './components/OnboardingModal';
import { WalletState, ProtocolState, RaidTarget, GamificationState, formatDYPR, getFuelMultiplier } from './types';
import {
  applyQuestProgress,
  getLevel,
  loadGamificationState,
  resetGamificationState,
  saveGamificationState,
  todayStr,
  yesterdayStr,
} from './data/gamificationData';
import {
  Wallet,
  ShieldAlert,
  Sparkles,
  Activity,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  RotateCcw,
  Coins,
  ArrowUpRight,
  Flame,
  Info
} from 'lucide-react';

const INITIAL_RAID_TARGETS: RaidTarget[] = [
  { id: 't1', address: '0x8fB...E62b', idleHours: 52, rewardAmount: 352, status: 'active' },
  { id: 't2', address: '0x3cA...A901', idleHours: 74, rewardAmount: 1124, status: 'active' },
  { id: 't3', address: '0x9E1...d451', idleHours: 49, rewardAmount: 185, status: 'active' },
  { id: 't4', address: '0x2Bd...712a', idleHours: 110, rewardAmount: 2450, status: 'active' },
];

interface LogEntry {
  id: string;
  timestamp: string;
  type: 'claim' | 'fuel' | 'raid' | 'og_verify' | 'connect' | 'swap';
  message: string;
  txHash: string;
}

// Custom Mini 3D Glossy Claymorphic Icons to replace flat text emojis
const MiniClayPoop = () => (
  <svg className="w-4.5 h-4.5 inline-block align-middle ml-1 drop-shadow-sm animate-wiggle shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="miniPoopGrad" x1="8" y1="8" x2="24" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D8B4FE" />
        <stop offset="40%" stopColor="#A78BFA" />
        <stop offset="100%" stopColor="#6D28D9" />
      </linearGradient>
    </defs>
    <path d="M16 4c-5 0-7 3-5.5 6c2 3-4 5-2.5 9c1.5 3 4.5 3.5 8 3.5s6.5-0.5 8-3.5c1.5-4-4.5-6-2.5-9c1.5-3-0.5-6-5.5-6z" fill="url(#miniPoopGrad)" stroke="#FFFFFF" strokeWidth="1.2" />
    <circle cx="13" cy="14" r="1" fill="#FFFFFF" />
    <circle cx="19" cy="14" r="1" fill="#FFFFFF" />
    <ellipse cx="11.5" cy="15.5" rx="1" ry="0.6" fill="#F43F5E" />
    <ellipse cx="20.5" cy="15.5" rx="1" ry="0.6" fill="#F43F5E" />
    <path d="M14 17.5c0.5 0.8 1.5 0.8 2 0" stroke="#1E293B" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

const MiniClayBottle = () => (
  <svg className="w-4.5 h-4.5 inline-block align-middle ml-1 drop-shadow-sm animate-bounce-slow shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="miniBottleGrad" x1="8" y1="12" x2="24" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E2E8F0" />
      </linearGradient>
      <linearGradient id="miniLiquidGrad" x1="10" y1="16" x2="22" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDA4AF" />
        <stop offset="100%" stopColor="#F43F5E" />
      </linearGradient>
    </defs>
    {/* Cap */}
    <rect x="12" y="4" width="8" height="4" rx="1.5" fill="#FDE047" stroke="#FFFFFF" strokeWidth="0.75" />
    {/* Body */}
    <rect x="10" y="8" width="12" height="18" rx="3.5" fill="url(#miniBottleGrad)" stroke="#FFFFFF" strokeWidth="1" />
    {/* Liquid */}
    <rect x="11.5" y="15" width="9" height="10" rx="2" fill="url(#miniLiquidGrad)" />
  </svg>
);

const MiniClayTeddy = () => (
  <svg className="w-4.5 h-4.5 inline-block align-middle ml-1 drop-shadow-sm shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="miniTeddyGrad" x1="8" y1="8" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FED7AA" />
        <stop offset="100%" stopColor="#C2410C" />
      </linearGradient>
    </defs>
    {/* Ears */}
    <circle cx="10" cy="12" r="4.5" fill="url(#miniTeddyGrad)" stroke="#FFFFFF" strokeWidth="0.75" />
    <circle cx="22" cy="12" r="4.5" fill="url(#miniTeddyGrad)" stroke="#FFFFFF" strokeWidth="0.75" />
    {/* Head */}
    <circle cx="16" cy="18" r="8" fill="url(#miniTeddyGrad)" stroke="#FFFFFF" strokeWidth="1" />
    {/* Snout */}
    <circle cx="16" cy="20" r="3" fill="#FFEDD5" />
    <circle cx="16" cy="19.2" r="1.2" fill="#1E293B" />
    {/* Eyes */}
    <circle cx="13" cy="16.5" r="1" fill="#1E293B" />
    <circle cx="19" cy="16.5" r="1" fill="#1E293B" />
  </svg>
);

export function App() {
  // Wallet state initialization
  const [walletState, setWalletState] = useState<WalletState>({
    connected: false,
    address: '0x71C83d31FBE2419572d1E964F2abF3A229E4f2a',
    dyprBalance: 1250, // Starting wallet balance (1.25K)
    usdtBalance: 150.0, // Starting USDT balance to allow fueling
    pendingRewards: 84.5, // Pending claimable rewards (84.5)
    isLegacyHolder: false,
    isFueled: false,
    fuelExpiryTime: null,
    fuelAmount: 0,
  });

  // Protocol global state
  const [protocolState, setProtocolState] = useState<ProtocolState>({
    maxSupply: 100000, // 100,000 DYPR
    burntLPPercentage: 14.225,
    shitpoolBalance: 88542, // 88.542K
    totalLpLocked: 12450.75,
    dailyEmission: 442, // 442 DYPR
  });

  // Raid Radar targets
  const [raidTargets, setRaidTargets] = useState<RaidTarget[]>(INITIAL_RAID_TARGETS);

  // Connection modal & Toast feedback
  const [showWalletModal, setShowWalletModal] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [transactionLogs, setTransactionLogs] = useState<LogEntry[]>([
    {
      id: 'tx-init',
      timestamp: '05:32:10',
      type: 'connect',
      message: 'Potty training protocols initialized. Sniffing Baby Septic node.',
      txHash: '0xba23...d8a2',
    },
  ]);

  // Gamification state (XP / level / streak / quests) — local/demo only,
  // persisted in localStorage so streaks survive reloads.
  const [game, setGame] = useState<GamificationState>(() => loadGamificationState());
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      return !localStorage.getItem('dk_onboarded');
    } catch {
      return false;
    }
  });

  // Persist gamification state on every change.
  useEffect(() => {
    saveGamificationState(game);
  }, [game]);

  // Level-up celebration (effect-based so StrictMode double-invocation is safe).
  const prevLevelRef = useRef<number>(getLevel(game.xp).index);
  useEffect(() => {
    const levelIndex = getLevel(game.xp).index;
    if (levelIndex > prevLevelRef.current) {
      prevLevelRef.current = levelIndex;
      const level = getLevel(game.xp).current;
      triggerToast(`Level up! Kamu sekarang ${level.name} ${level.icon}!`);
      addLog('connect', `Level up! Reached ${level.name} (${game.xp} XP).`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.xp]);

  // Live yield confirmation ticker
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (walletState.connected) {
      interval = setInterval(() => {
        setWalletState((prev) => {
          // Accumulate pending rewards proportional to their balance
          const accumulationSpeed = 0.00015 * (prev.dyprBalance || 0.1);
          return {
            ...prev,
            pendingRewards: prev.pendingRewards + accumulationSpeed,
          };
        });
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [walletState.connected, walletState.dyprBalance]);

  // Toast helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Log transaction helper
  const addLog = (type: LogEntry['type'], message: string) => {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    const randomHash = '0x' + Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '...' + Array.from({ length: 4 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    
    setTransactionLogs((prev) => [
      {
        id: `tx-${Date.now()}`,
        timestamp: timeStr,
        type,
        message,
        txHash: randomHash,
      },
      ...prev.slice(0, 14), // Limit log history
    ]);
  };

  // Simulated wallet connect
  const handleConnectWallet = (walletType: string) => {
    setWalletState((prev) => ({
      ...prev,
      connected: true,
    }));
    setShowWalletModal(false);
    triggerToast(`Pacifier plugged in successfully via ${walletType}!`);
    addLog('connect', `Toddler wallet 0x71C8...4f2a plugged in diaper sensors via ${walletType}.`);
  };

  const handleDisconnectWallet = () => {
    setWalletState((prev) => ({
      ...prev,
      connected: false,
      pendingRewards: 84.5,
      isFueled: false,
      fuelExpiryTime: null,
      fuelAmount: 0,
    }));
    triggerToast('Toddler pulled off their wet diaper!');
    addLog('connect', 'Toddler pulled off their wet diaper! Sensors offline.');
  };

  // Merkle proof verification for Legacy OG
  const handleClaimLegacyBoost = () => {
    setWalletState((prev) => ({
      ...prev,
      isLegacyHolder: true,
    }));
    // Gamification: OG verification grants +200 XP (once per wallet in this demo).
    setGame((prev) => {
      if (prev.ogVerified) return prev;
      return { ...prev, ogVerified: true, xp: prev.xp + 200 };
    });
    triggerToast('Certified Smelly OG Baby! 1.25x Odor multiplier active. +200 XP!');
    addLog('og_verify', 'Diaper sniff test passed! Certified OG Smelly Baby. 1.25x odor multiplier applied. +200 XP.');
  };

  // Fuel LP action
  const handleFuelLP = (usdtAmount: number) => {
    // Math logic:
    // Deduct USDT from wallet
    // Increase LP Burned percentage by a proportion
    // Increase Total LP locked value by the USDT amount
    // Activate tiered claim multiplier
    const multiplierVal = getFuelMultiplier(usdtAmount, true);

    setWalletState((prev) => ({
      ...prev,
      usdtBalance: prev.usdtBalance - usdtAmount,
      isFueled: true,
      fuelAmount: usdtAmount,
      fuelExpiryTime: Date.now() + 7 * 24 * 60 * 60 * 1000,
    }));

    setProtocolState((prev) => {
      const addedLpPercentage = usdtAmount * 0.0125; // scaling factor
      return {
        ...prev,
        burntLPPercentage: prev.burntLPPercentage + addedLpPercentage,
        totalLpLocked: prev.totalLpLocked + usdtAmount,
      };
    });

    const percentBoost = Math.round((multiplierVal - 1) * 100);
    // Gamification: fuel grants +50 XP per tier (tier 1 = +50 … tier 4 = +200),
    // advances the daily + weekly fuel quests.
    const tierIndex = usdtAmount >= 50 ? 4 : usdtAmount >= 20 ? 3 : usdtAmount >= 5 ? 2 : 1;
    setGame((prev) => {
      const next = applyQuestProgress(prev, 'fuel', usdtAmount);
      return { ...next, totalFueled: prev.totalFueled + usdtAmount, xp: next.xp + 50 * tierIndex };
    });
    triggerToast(`Pampers Stuffed with $${usdtAmount} USDT! +${percentBoost}% (${multiplierVal}x) Absorbency active! +${50 * tierIndex} XP!`);
    addLog('fuel', `Flushed $${usdtAmount} USDT straight down the toilet! LP tokens permanently melted in the septic pipe. Activated ${multiplierVal}x claims booster for 7 days. +${50 * tierIndex} XP.`);
  };

  // Claim Daily rewards
  const handleClaimRewards = (actualReceived: number, isPremature: boolean) => {
    const rawReward = walletState.pendingRewards;

    setWalletState((prev) => ({
      ...prev,
      dyprBalance: prev.dyprBalance + actualReceived,
      pendingRewards: 0, // Reset
    }));

    setProtocolState((prev) => {
      // If premature, 15% is recycled to shitpool, 15% is burned.
      // Else full amount is claimed from shitpool.
      const penaltyAmount = isPremature ? rawReward * 0.3 : 0;
      const poolDeduction = rawReward - (penaltyAmount * 0.5); // only deduct what didn't flow back
      const addedBurnPercent = isPremature ? (rawReward * 0.15) * 0.25 : 0;
      
      return {
        ...prev,
        shitpoolBalance: Math.max(prev.shitpoolBalance - poolDeduction, 0),
        burntLPPercentage: prev.burntLPPercentage + addedBurnPercent,
        totalLpLocked: prev.totalLpLocked + (isPremature ? penaltyAmount * 6.25 : 0),
      };
    });

    // Gamification: optimal claim (timer at zero) = +100 XP, early claim = +40 XP.
    // Also starts the next 24h claim timer and advances the daily claim quest.
    const xpGain = isPremature ? 40 : 100;
    setGame((prev) => {
      const next = applyQuestProgress(prev, 'claim', 1);
      return {
        ...next,
        lastClaimAt: Date.now(),
        totalClaimed: prev.totalClaimed + actualReceived,
        xp: next.xp + xpGain,
      };
    });
    if (!isPremature) {
      triggerToast(`Klaim optimal! Full reward, tanpa penalti. +${xpGain} XP!`);
    }

    if (isPremature) {
      addLog(
        'claim',
        `DIAPER BLOWOUT! Slashed with 30% premature claim fee! ${formatDYPR(rawReward * 0.3)} DYPR splattered back to LP / Septic Tank.`
      );
    } else {
      addLog('claim', `Drained ${formatDYPR(actualReceived)} DYPR of liquid gold from the Septic Tank.`);
    }
  };

  // Raid inactive wallet action
  const handleRaid = (targetId: string, totalAmount: number) => {
    // 20% goes to raider as bounty
    // 70% goes back to Shitpool
    // 10% is burned to LP
    const bounty = totalAmount * 0.20;
    const recycledToPool = totalAmount * 0.70;
    const burnedLP = totalAmount * 0.10;

    setRaidTargets((prev) =>
      prev.map((t) => (t.id === targetId ? { ...t, status: 'raided' } : t))
    );

    setWalletState((prev) => ({
      ...prev,
      dyprBalance: prev.dyprBalance + bounty,
    }));

    setProtocolState((prev) => ({
      ...prev,
      shitpoolBalance: prev.shitpoolBalance + recycledToPool,
      burntLPPercentage: prev.burntLPPercentage + (burnedLP * 0.3),
      totalLpLocked: prev.totalLpLocked + (burnedLP * 12.5),
    }));

    triggerToast(`Raid Successful! Cleaned up wet pants and snatched +${formatDYPR(bounty)} DYPR bounty! +150 XP!`);
    addLog(
      'raid',
      `Odor leak detected! Raided idle wallet. Snatched ${formatDYPR(bounty)} DYPR bounty, sent ${formatDYPR(recycledToPool)} DYPR to Septic Tank, and burned ${formatDYPR(burnedLP)} DYPR as air freshener. +150 XP.`
    );
    // Gamification: raid grants +150 XP and advances daily + weekly raid quests.
    setGame((prev) => {
      const next = applyQuestProgress(prev, 'raid', 1);
      return { ...next, totalRaided: prev.totalRaided + bounty, xp: next.xp + 150 };
    });
  };

  // Refresh radar
  const handleRefreshRadar = () => {
    // Randomized radar targets
    const randomAddresses = [
      '0x4dA...b912',
      '0xF1A...9c8b',
      '0x573...21ab',
      '0xA92...f7d1',
      '0x3E1...112e',
    ];
    const newTargets: RaidTarget[] = Array.from({ length: 4 }, (_, i) => {
      const address = randomAddresses[Math.floor(Math.random() * randomAddresses.length)] || '0xabc...123';
      const idleHours = Math.floor(Math.random() * 40) + 48; // minimum 48 hours to be raidable
      const rewardAmount = Math.random() * 2500 + 100;
      return {
        id: `t-random-${Date.now()}-${i}`,
        address,
        idleHours,
        rewardAmount,
        status: 'active',
      };
    });

    setRaidTargets(newTargets);
    triggerToast('Radar scan complete! Scent of wet diapers detected on 4 wallets!');
    addLog('connect', 'Odor sensors active. Sniffed out smelly toddlers with dry timers. Radar populated.');
  };

  // Swap DYPR - USDT
  const handleSwap = (fromToken: 'USDT' | 'DYPR', amount: number, receivedAmount: number) => {
    // Gamification: advances the daily swap quest (+25 XP on completion).
    setGame((prev) => {
      const next = applyQuestProgress(prev, 'swap', 1);
      return { ...next, totalSwaps: prev.totalSwaps + 1 };
    });
    if (fromToken === 'USDT') {
      setWalletState((prev) => ({
        ...prev,
        usdtBalance: Math.max(0, prev.usdtBalance - amount),
        dyprBalance: prev.dyprBalance + receivedAmount,
      }));
      triggerToast(`Swapped ${amount.toFixed(2)} USDT for +${formatDYPR(receivedAmount)} DYPR!`);
      addLog(
        'swap',
        `Swapped ${amount.toFixed(2)} USDT for +${formatDYPR(receivedAmount)} DYPR to stack more diaper assets! 🍼`
      );
    } else {
      setWalletState((prev) => ({
        ...prev,
        dyprBalance: Math.max(0, prev.dyprBalance - amount),
        usdtBalance: prev.usdtBalance + receivedAmount,
      }));
      triggerToast(`Swapped ${formatDYPR(amount)} DYPR for +$${receivedAmount.toFixed(2)} USDT!`);
      addLog(
        'swap',
        `Dumped ${formatDYPR(amount)} DYPR for +$${receivedAmount.toFixed(2)} USDT to move away from smelly wet diapers! 🚰`
      );
    }
  };

  // Reset simulation state
  const handleResetSimulation = () => {
    setWalletState({
      connected: true,
      address: '0x71C83d31FBE2419572d1E964F2abF3A229E4f2a',
      dyprBalance: 1250,
      usdtBalance: 150.0,
      pendingRewards: 125,
      isLegacyHolder: false,
      isFueled: false,
      fuelExpiryTime: null,
      fuelAmount: 0,
    });
    setProtocolState({
      maxSupply: 100000,
      burntLPPercentage: 14.225,
      shitpoolBalance: 88542,
      totalLpLocked: 12450.75,
      dailyEmission: 442,
    });
    setRaidTargets(INITIAL_RAID_TARGETS);
    triggerToast('Nursery sanitized! Put on fresh dry diapers.');
    addLog('connect', 'Nursery reset. All diapers dry and clean.');
  };

  // Daily check-in: +25 XP, streak grows when checking in on consecutive days.
  const handleCheckIn = () => {
    const today = todayStr();
    if (game.lastCheckInDate === today) return;
    const newStreak = game.lastCheckInDate === yesterdayStr() ? game.streak + 1 : 1;
    setGame((prev) => {
      const next = applyQuestProgress(prev, 'checkin', newStreak);
      return { ...next, streak: newStreak, lastCheckInDate: today, xp: next.xp + 25 };
    });
    triggerToast(`Check-in harian! +25 XP. Streak ${newStreak} hari 🔥`);
    addLog('connect', `Daily check-in! Streak ${newStreak} day(s). +25 XP.`);
  };

  // "Baca Shitpaper" quest: scroll to the FAQ and record the read (+25 XP on completion).
  const handleReadShitpaper = () => {
    document.getElementById('shitpaper-faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setGame((prev) => applyQuestProgress(prev, 'read', 1));
  };

  // Reset only the gamification progress (XP / streak / quests), not the sim.
  const handleResetDemo = () => {
    setGame(resetGamificationState());
    triggerToast('Demo progress direset! XP, streak & misi mulai dari nol lagi.');
    addLog('connect', 'Demo gamification progress reset (XP, streak, quests).');
  };

  const handleCloseOnboarding = () => {
    setShowOnboarding(false);
    try {
      localStorage.setItem('dk_onboarded', '1');
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#4A72FF_0%,#2948C9_50%,#1A2E8B_100%)] text-slate-800 font-sans selection:bg-pink-200 selection:text-slate-900 relative pb-28 md:pb-12">

      {/* Sandbox / Demo banner — always visible at the top */}
      <SandboxBanner />
      
      {/* Dynamic Animated Glowing Orbs (Atmospheric VFX) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Orb 1: Soft Cyan Glow */}
        <div className="absolute -top-[10%] -left-[5%] w-[55vw] h-[55vw] max-w-[650px] max-h-[650px] rounded-full bg-[#38BDF8] opacity-35 blur-[90px] animate-orb-float-1" />
        {/* Orb 2: Soft Bubblegum Pink Glow */}
        <div className="absolute top-[25%] -right-[10%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full bg-[#F472B6] opacity-25 blur-[90px] animate-orb-float-2" />
        {/* Orb 3: Soft Cream Yellow Glow */}
        <div className="absolute bottom-[5%] left-[10%] w-[45vw] h-[45vw] max-w-[550px] max-h-[550px] rounded-full bg-[#FDE047] opacity-20 blur-[90px] animate-orb-float-3" />
        {/* Orb 4: Secondary Cyan Glow */}
        <div className="absolute -bottom-[10%] -right-[5%] w-[45vw] h-[45vw] max-w-[500px] max-h-[500px] rounded-full bg-[#38BDF8] opacity-25 blur-[90px] animate-orb-float-1" />
      </div>

      <div className="px-4 py-8 md:px-8 lg:px-12 max-w-6xl mx-auto relative z-10 space-y-8 drop-shadow-[0_15px_35px_rgba(10,25,75,0.25)]">
        
        {/* Navigation Header - Jellymorphic Glass Overhaul */}
        <header className="flex flex-col sm:flex-row justify-between items-center p-5 md:p-6 bg-white/88 backdrop-blur-md border-t-2 border-l-2 border-t-white/90 border-l-white/70 border-b-3 border-r-2 border-b-black/10 border-r-black/5 rounded-[32px] gap-4 shadow-[0_20px_40px_rgba(15,23,42,0.25),inset_0_2px_4px_rgba(255,255,255,0.8)] relative overflow-hidden">
          
          {/* Glossy top reflection */}
          <div className="absolute top-1 left-4 right-4 h-2.5 bg-white/40 rounded-full" />
          
          <div className="flex items-center gap-3 relative z-10">
            <svg className="w-16 h-16 relative z-10 drop-shadow-[0_8px_16px_rgba(251,191,36,0.3)] animate-bounce shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="babyBadgeGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF29C" />
                  <stop offset="40%" stopColor="#FFE066" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
                <linearGradient id="babySkinGrad" x1="18" y1="18" x2="46" y2="48" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF1F2" />
                  <stop offset="30%" stopColor="#FECDD3" />
                  <stop offset="100%" stopColor="#FDA4AF" />
                </linearGradient>
                <linearGradient id="hairGrad" x1="28" y1="10" x2="36" y2="20" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FCD34D" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>
              </defs>

              <rect x="4" y="4" width="56" height="56" rx="20" fill="url(#babyBadgeGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
              <rect x="7" y="7" width="50" height="50" rx="17" stroke="#FEF3C7" strokeWidth="1.5" strokeOpacity="0.8" />

              <path d="M32 18c2-6 8-8 10-4s-4 8-10 4z" fill="url(#hairGrad)" stroke="#FFFFFF" strokeWidth="1" />

              <path d="M32 48c-10 0-16-6-16-14s6-12 16-12s16 4 16 12s-6 14-16 14z" fill="url(#babySkinGrad)" stroke="#FFFFFF" strokeWidth="2" />

              <circle cx="25" cy="32" r="3.5" fill="#1E293B" />
              <circle cx="39" cy="32" r="3.5" fill="#1E293B" />
              <circle cx="23.5" cy="30.5" r="1" fill="#FFFFFF" />
              <circle cx="37.5" cy="30.5" r="1" fill="#FFFFFF" />
              <circle cx="26" cy="33.5" r="0.5" fill="#FFFFFF" />
              <circle cx="40" cy="33.5" r="0.5" fill="#FFFFFF" />

              <ellipse cx="20" cy="38" rx="4" ry="2.5" fill="#FF4081" fillOpacity="0.7" />
              <ellipse cx="44" cy="38" rx="4" ry="2.5" fill="#FF4081" fillOpacity="0.7" />

              <path d="M28 39c1.5 2 6.5 2 8 0" stroke="#9F1239" strokeWidth="2.5" strokeLinecap="round" />

              <path d="M12 10a18 18 0 0 1 18-4" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.6" />
            </svg>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight leading-none flex items-center gap-1.5 [text-shadow:1.5px_1.5px_0px_white]">
                DIAPERS <span className="text-[#FF2A85] font-black">KILO</span>
              </h1>
              <p className="text-[10px] md:text-xs text-slate-600 mt-1.5 font-black tracking-wider uppercase flex items-center gap-1 flex-wrap">
                BSC Deployment • Scented Game Theory Sandbox <MiniClayPoop />
              </p>
            </div>
          </div>

          {/* Wallet Actions / Balances */}
          <div className="flex items-center gap-3 relative z-10">
            {walletState.connected && (
              <div className="hidden sm:flex items-center gap-4 bg-white/95 border-3 border-white px-4 py-2.5 rounded-full font-sans text-xs shadow-sm">
                <div className="flex items-center gap-1">
                  <span className="text-slate-500 font-bold">Stash:</span>{' '}
                  <strong className="text-[#FF2A85] font-black flex items-center gap-1">{formatDYPR(walletState.dyprBalance)} DYPR <MiniClayPoop /></strong>
                </div>
                <div className="w-[2px] h-4 bg-slate-200" />
                <div className="flex items-center gap-1">
                  <span className="text-slate-500 font-bold">Formula Fund:</span>{' '}
                  <strong className="text-emerald-600 font-black flex items-center gap-1">${walletState.usdtBalance.toFixed(2)} USDT <MiniClayBottle /></strong>
                </div>
              </div>
            )}

            {/* Wallet Connect Button */}
            {walletState.connected ? (
              <button
                onClick={handleDisconnectWallet}
                className="px-5 py-3 rounded-full text-xs font-black transition-all flex items-center gap-2 border-3 border-white bg-emerald-50 text-emerald-800 hover:bg-rose-50 hover:text-rose-700 cursor-pointer shadow-sm active:scale-95"
                title="Toddler Sensors Active - Click to disconnect"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
                {walletState.address.slice(0, 6)}...{walletState.address.slice(-4)}
              </button>
            ) : (
              <button
                onClick={() => setShowWalletModal(true)}
                className="px-6 py-3.5 text-xs font-black candy-btn-pink cursor-pointer"
              >
                <Wallet className="w-4 h-4" />
                Plug In Pacifier
              </button>
            )}
          </div>
        </header>

        {/* Gamification bar (sticky): level + XP + streak + check-in + section nav */}
        <GamificationBar
          game={game}
          onCheckIn={handleCheckIn}
          onOpenOnboarding={() => setShowOnboarding(true)}
          onResetDemo={handleResetDemo}
        />

        {/* Global Live Toast Message - Neubrutalist style (bottom on mobile so it never covers the header) */}
        {toastMessage && (
          <div className="fixed bottom-24 right-4 left-4 sm:left-auto sm:bottom-auto sm:top-6 sm:right-6 z-50 bg-white/95 border-3 border-white text-slate-800 text-xs py-4 px-6 rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.08)] flex items-center gap-3 animate-slideIn ring-4 ring-pink-100">
            <div className="w-3.5 h-3.5 rounded-full bg-[#FF2A85] border-2 border-white animate-ping" />
            <span className="font-sans font-black">{toastMessage}</span>
          </div>
        )}

        {/* Wallet Connection Modal */}
        {showWalletModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-[#FFFDF5] border-4 border-white p-6 md:p-8 rounded-[36px] max-w-md w-full shadow-[0_15px_40px_rgba(0,0,0,0.15)] relative animate-scaleIn space-y-6">
              <div>
                <h3 className="text-2xl font-black text-slate-800 flex items-center gap-2 [text-shadow:1.5px_1.5px_0px_white]">
                  <span>Plug In Your Pacifier</span> <MiniClayTeddy />
                </h3>
                <p className="text-xs md:text-sm text-slate-600 mt-2 leading-relaxed">
                  Choose your favorite baby provider to connect your smelly diaper sensors to the Diapers Kilo Smart Septic Tank.
                </p>
                <p className="text-[11px] font-black text-amber-700 bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-full inline-block mt-2">
                  🧪 Demo — simulasi, bukan wallet sungguhan
                </p>
              </div>
              
              <div className="space-y-3.5">
                {['MetaMask', 'Trust Wallet', 'Coinbase Wallet', 'WalletConnect'].map((wallet) => (
                  <button
                    key={wallet}
                    onClick={() => handleConnectWallet(wallet)}
                    className="w-full p-4 bg-white hover:bg-pink-50/20 border-3 border-white text-left rounded-[20px] transition-all flex items-center justify-between text-xs font-black text-slate-800 cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95"
                  >
                    <span>{wallet}</span>
                    <ArrowUpRight className="w-4.5 h-4.5 text-pink-500" />
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowWalletModal(false)}
                className="w-full py-3.5 candy-btn-purple text-xs font-black cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* First-visit onboarding: "Cara main 3 langkah" */}
        <OnboardingModal open={showOnboarding} onClose={handleCloseOnboarding} />

        {/* 0% Tax Zero Slippage Promo Banner */}
        <div className="relative p-6 rounded-[32px] bg-[#FFE066] border-4 border-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_8px_25px_rgba(0,0,0,0.04),inset_0_4px_6px_rgba(255,255,255,0.7)]">
          
          {/* Subtle colorful sprinkles inside the banner */}
          <div className="absolute top-1 left-4 text-[10px] opacity-40 select-none pointer-events-none">✨ 🌸 💫</div>
          <div className="absolute bottom-1 right-12 text-[10px] opacity-40 select-none pointer-events-none">✨ 🧼 👶</div>
          
          <div className="flex items-center gap-4 relative z-10">
            {/* Cute smiling royal poop mascot */}
            <svg className="w-18 h-18 relative z-10 drop-shadow-[0_8px_16px_rgba(217,119,6,0.25)] animate-bounce-slow shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="pillBgGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F1F5F9" />
                </linearGradient>
                <linearGradient id="poopClayGrad2" x1="16" y1="20" x2="48" y2="58" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#B45309" />
                  <stop offset="40%" stopColor="#78350F" />
                  <stop offset="100%" stopColor="#451A03" />
                </linearGradient>
                <linearGradient id="crownGrad" x1="20" y1="4" x2="44" y2="20" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FDE047" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#B45309" />
                </linearGradient>
              </defs>

              <circle cx="32" cy="32" r="28" fill="url(#pillBgGrad)" stroke="#FFFFFF" strokeWidth="3" />
              <circle cx="32" cy="32" r="26" stroke="#E2E8F0" strokeWidth="1" />

              <path d="M10 20l2 1-2 1-1-2z" fill="#FDE047" />
              <path d="M54 44l2 1-2 1-1-2z" fill="#38BDF8" />
              <circle cx="52" cy="20" r="2.5" fill="#F43F5E" />

              <path d="M32 20c-10 0-14 6-11 12c4 6-8 10-5 18c3 6 9 7 16 7s13-1 16-7c3-8-9-12-5-18c3-6-1-12-11-12z" fill="url(#poopClayGrad2)" stroke="#FFFFFF" strokeWidth="2" />
              
              <path d="M22 34c4-3 16-3 20 0" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.4" />
              <path d="M20 42c6-3 18-3 24 0" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.4" />

              <path d="M20 18l3-10l5 6l4-8l4 8l5-6l3 10H20z" fill="url(#crownGrad)" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="23" cy="8" r="1.5" fill="#FF4081" />
              <circle cx="32" cy="6" r="1.5" fill="#38BDF8" />
              <circle cx="41" cy="8" r="1.5" fill="#FF4081" />
              <rect x="22" y="15" width="20" height="2" fill="#D97706" />

              <circle cx="26" cy="38" r="2.5" fill="#FFFFFF" />
              <circle cx="38" cy="38" r="2.5" fill="#FFFFFF" />
              <circle cx="26" cy="38" r="1.5" fill="#1E293B" />
              <circle cx="38" cy="38" r="1.5" fill="#1E293B" />
              
              <circle cx="21" cy="41" r="2" fill="#F43F5E" fillOpacity="0.8" />
              <circle cx="43" cy="41" r="2" fill="#F43F5E" fillOpacity="0.8" />

              <path d="M29 43c1 2 5 2 6 0" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

              <path d="M14 26a12 12 0 0 1 12-8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.3" />
            </svg>
            <div>
              <h4 className="text-sm md:text-base font-black text-slate-800 uppercase tracking-tight flex items-center gap-1.5 leading-tight [text-shadow:1px_1px_0px_white]">
                0% Buy & Sell Diaper Tax!
              </h4>
              <p className="text-xs text-slate-800 leading-normal mt-1 font-semibold">
                Zero slippage, zero DEX taxes! Trade freely on PancakeSwap. Leaky diapers get punished with blowout penalties right here in the sandbox!
              </p>
            </div>
          </div>
          
          {/* Sanitize Nursery */}
          <button
            onClick={handleResetSimulation}
            className="text-xs text-slate-800 font-black border-3 border-white bg-white hover:bg-pink-50 px-6 py-3.5 rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-sm hover:scale-105 active:scale-95"
            title="Sanitize nursery and reset diaper timers"
          >
            <RotateCcw className="w-4 h-4 text-pink-600 animate-spin-slow shrink-0 bubble-icon" />
            <span>Sanitize Nursery</span>
          </button>
        </div>

        {/* Global Protocol Statistics Banner */}
        <HeroMetrics
          maxSupply={protocolState.maxSupply}
          shitpoolBalance={protocolState.shitpoolBalance}
          burntLPPercentage={protocolState.burntLPPercentage}
          totalLpLocked={protocolState.totalLpLocked}
        />

        {/* Core Claiming & Yield Share Section */}
        <ClaimDashboard
          walletState={walletState}
          shitpoolBalance={protocolState.shitpoolBalance}
          lastClaimAt={game.lastClaimAt}
          onClaimRewards={handleClaimRewards}
          onClaimLegacyBoost={handleClaimLegacyBoost}
          onConnectWallet={() => setShowWalletModal(true)}
        />

        {/* Swap DYPR - USDT Quick Swap Card */}
        <SwapCard
          walletState={walletState}
          onSwap={handleSwap}
          onConnectWallet={() => setShowWalletModal(true)}
        />

        {/* Ecosystem Mechanics Grid: Fuel LP, Raid Radar */}
        <EcosystemActions
          walletState={walletState}
          raidTargets={raidTargets}
          onFuel={handleFuelLP}
          onRaid={handleRaid}
          onRefreshRadar={handleRefreshRadar}
          onConnectWallet={() => setShowWalletModal(true)}
          onNotify={triggerToast}
        />

        {/* Gamification: daily/weekly quests + leaderboard */}
        <QuestList
          game={game}
          onGoToClaim={() => document.getElementById('claim-dashboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          onGoToFuel={() => document.getElementById('usdt-fueler-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
          onGoToRaid={() => document.getElementById('ecosystem-actions')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          onGoToSwap={() => document.getElementById('swap-card-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          onReadShitpaper={handleReadShitpaper}
        />

        <Leaderboard game={game} />

        {/* Real-time Block-Explorer Activity Ledger - Claymorphic Purple Card */}
        <div className="clay-card-purple p-6 md:p-8 relative overflow-hidden scroll-mt-40" id="onchain-logger">
          
          {/* Glossy top reflection */}
          <div className="absolute top-1 left-4 right-4 h-3 bg-white/40 rounded-full pointer-events-none" />

          <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-purple-200/40 relative z-10">
            <div className="flex items-center gap-3">
              <svg className="w-16 h-16 relative z-10 drop-shadow-[0_8px_16px_rgba(167,139,250,0.2)] animate-wiggle shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="skunkBody" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#DDD6FE" />
                    <stop offset="50%" stopColor="#A78BFA" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                  <linearGradient id="skunkStripe" x1="28" y1="10" x2="36" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#E2E8F0" />
                  </linearGradient>
                  <linearGradient id="scentSwirl" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#4ADE80" />
                    <stop offset="100%" stopColor="#22C55E" />
                  </linearGradient>
                </defs>
                
                {/* Green cartoon scent swirls background */}
                <path d="M4 24c4-3 10-1 12 4s-2 10 2 12" stroke="url(#scentSwirl)" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.8" className="animate-pulse" />
                <path d="M60 24c-4-3-10-1-12 4s2 10-2 12" stroke="url(#scentSwirl)" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.8" className="animate-pulse" />

                {/* Outer thick sticker/clay outline */}
                <circle cx="32" cy="32" r="22" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="2" />
                
                {/* Skunk Head/Body (Soft lavender/purple clay) */}
                <circle cx="32" cy="34" r="18" fill="url(#skunkBody)" />
                
                {/* White center head stripe */}
                <path d="M32 16c-3 0-4 6-4 12c0 3 1.5 5 4 5s4-2 4-5c0-6-1-12-4-12z" fill="url(#skunkStripe)" />
                
                {/* Ears */}
                <circle cx="18" cy="18" r="6" fill="url(#skunkBody)" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx="18" cy="18" r="3" fill="#FDA4AF" />
                <circle cx="46" cy="18" r="6" fill="url(#skunkBody)" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx="46" cy="18" r="3" fill="#FDA4AF" />

                {/* Glossy Eyes (Cute big cartoon style) */}
                <circle cx="24" cy="30" r="3.5" fill="#1E293B" />
                <circle cx="40" cy="30" r="3.5" fill="#1E293B" />
                <circle cx="23" cy="28.5" r="1" fill="#FFFFFF" />
                <circle cx="39" cy="28.5" r="1" fill="#FFFFFF" />
                <circle cx="25" cy="31.5" r="0.5" fill="#FFFFFF" />
                <circle cx="41" cy="31.5" r="0.5" fill="#FFFFFF" />

                {/* Bright pink blushing cheeks */}
                <circle cx="19" cy="36" r="3" fill="#FF4081" fillOpacity="0.75" />
                <circle cx="45" cy="36" r="3" fill="#FF4081" fillOpacity="0.75" />

                {/* Smiling mouth & nose */}
                <ellipse cx="32" cy="34" rx="2.5" ry="1.5" fill="#FF8A8A" />
                <path d="M29 38c1 1.5 5 1.5 6 0" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />

                {/* Clothespin on its nose */}
                <path d="M30 28h4v8h-4zm1 2h2v4h-2z" fill="#FCD34D" stroke="#78350F" strokeWidth="1" />
                <circle cx="32" cy="29" r="1" fill="#D97706" />

                {/* Glossy specular reflection bubble overlay on top */}
                <path d="M22 20a14 14 0 0 1 20 0" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.5" />
              </svg>
              <div>
                <h3 className="text-xl font-black text-slate-800 tracking-tight leading-tight [text-shadow:1.5px_1.5px_0px_white]">
                  Live Septic Tank Gas Sniffer
                </h3>
                <p className="text-[10px] text-purple-600 font-black uppercase tracking-wider">Real-time diaper-changing & toilet-flushing logs</p>
              </div>
            </div>
            <span className="text-[10px] font-sans font-black text-emerald-800 bg-emerald-50 border-2 border-white px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 border border-white animate-ping" />
              Sniffing Live
            </span>
          </div>

          <div className="space-y-3.5 max-h-48 overflow-y-auto pr-1 font-sans relative z-10">
            {transactionLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-start justify-between text-xs bg-white/90 p-4 rounded-[20px] border-3 border-white hover:border-pink-300 shadow-sm transition-all duration-200 gap-4"
              >
                <div className="flex items-start gap-3">
                  <span className="text-purple-400 shrink-0 font-black font-sans">{log.timestamp}</span>
                  <div>
                    <span className="text-slate-700 font-semibold leading-relaxed">{log.message}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 text-slate-400 bg-white/80 px-2.5 py-1 rounded-full border border-slate-100 shadow-sm">
                  <span className="text-[9px] hidden sm:inline text-slate-500 font-extrabold font-sans uppercase">tx:</span>
                  <span className="text-slate-600 font-black select-all font-sans">
                    {log.txHash}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Shitpaper & Accordion FAQ */}
        <div id="shitpaper-faq" className="scroll-mt-40">
          <ShitpaperFAQ />
        </div>

        {/* Footer */}
        <footer className="pt-8 border-t-2 border-white/20 text-center text-xs text-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-friendly text Summary" />
          <div className="flex items-center gap-2 text-rose-300 font-sans font-black uppercase tracking-wide">
            <ShieldAlert className="w-4 h-4 shrink-0 text-rose-300 animate-pulse" />
            <span>Not financial advice. Memes contain extreme variance. Participation is purely gamified.</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-sans font-black">
            <span className="text-slate-200">Diapers Kilo © 2026 • Deployments: Polygon & BSC Mainnet</span>
            <div className="flex items-center gap-2">
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 text-amber-200 border border-white/30 px-2.5 py-1 rounded-full text-[10px] font-black tracking-wide transition-all inline-flex items-center gap-1 shadow-xs"
                title="AI & LLM Documentation Summary"
              >
                📄 llms.txt
              </a>
              <a
                href="/llms-full.txt"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 text-sky-200 border border-white/30 px-2.5 py-1 rounded-full text-[10px] font-black tracking-wide transition-all inline-flex items-center gap-1 shadow-xs"
                title="Full LLM Protocol Specification"
              >
                📜 llms-full.txt
              </a>
            </div>
          </div>
        </footer>
        
      </div>
    </div>
  );
}

export default App;
