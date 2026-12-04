export interface WalletState {
  connected: boolean;
  address: string;
  dyprBalance: number;
  usdtBalance: number;
  pendingRewards: number;
  isLegacyHolder: boolean;
  isFueled: boolean;
  fuelExpiryTime: number | null; // Timestamp
  fuelAmount: number; // Stored USDT amount for tiered multiplier
}

export interface ProtocolState {
  maxSupply: number;
  burntLPPercentage: number;
  shitpoolBalance: number;
  totalLpLocked: number; // in USDT value or arbitrary LP
  dailyEmission: number;
}

export interface RaidTarget {
  id: string;
  address: string;
  idleHours: number;
  rewardAmount: number;
  status: 'active' | 'raided';
}

/** Progress of one quest within a single period (day or week). */
export interface QuestProgress {
  count: number;
  /** Period key: YYYY-MM-DD for daily quests, week-start date for weekly. */
  period: string;
  done: boolean;
  xpGranted: boolean;
}

/** Gamification state — local/demo only, persisted in localStorage. */
export interface GamificationState {
  xp: number;
  streak: number;
  /** YYYY-MM-DD of the last daily check-in, or null. */
  lastCheckInDate: string | null;
  /** Timestamp (ms) of the last claim; drives the 24h claim timer. */
  lastClaimAt: number | null;
  totalClaimed: number;
  totalRaided: number;
  totalFueled: number;
  totalSwaps: number;
  ogVerified: boolean;
  quests: Record<string, QuestProgress>;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  level: string;
  xp: number;
  claimed: number;
  raids: number;
}

export interface FAQItem {
  id: string;
  category: 'general' | 'mechanics' | 'security' | 'fueler';
  question: string;
  answer: string;
}

export interface RewardHistoryEntry {
  day: string;
  poolEmitted: number;
  yourShare: number;
  burnRate: number;
}

export function formatDYPR(value: number, decimals: number = 2): string {
  if (value === 0) return '0';
  if (value >= 1_000_000) {
    const formatted = (value / 1_000_000).toFixed(decimals);
    return parseFloat(formatted) + 'M';
  }
  if (value >= 1_000) {
    const formatted = (value / 1_000).toFixed(decimals);
    return parseFloat(formatted) + 'K';
  }
  // For small fractional numbers, keep up to 4 decimal places of precision
  if (value % 1 === 0) {
    return value.toString();
  }
  return parseFloat(value.toFixed(4)).toString();
}

export function getFuelMultiplier(fuelAmount: number, isFueled: boolean): number {
  if (!isFueled || fuelAmount <= 0) return 1.0;
  if (fuelAmount >= 50) return 3.0;
  if (fuelAmount >= 20) return 2.0;
  if (fuelAmount >= 5) return 1.5;
  if (fuelAmount >= 1) return 1.25;
  return 1.0;
}

