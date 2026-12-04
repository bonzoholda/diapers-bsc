import type { GamificationState, LeaderboardEntry, QuestProgress } from '../types';

/**
 * Gamification layer for Diapers Kilo (Sandbox / Demo).
 * All XP, quests and leaderboard data are local/mock — no on-chain calls.
 * Quest & reward rules follow the Shitpaper FAQ exactly:
 * - Daily claim every 24h; early claim = 30% penalty (50% back to pool, 50% burned as LP)
 * - Raid: wallet idle >48h, raider must be an active USDT Fueler; 20% bounty / 70% pool / 10% burn
 * - Fueler tiers (7 days): 1–4.99 USDT = 1.25x, 5–19.99 = 1.5x, 20–49.99 = 2x, >=50 = 3x
 * - OG boost (Polygon): 1.25x permanent via Merkle verification
 */

export interface LevelDef {
  name: string;
  minXp: number;
  icon: string;
}

export const LEVELS: LevelDef[] = [
  { name: 'Bayi Baru', minXp: 0, icon: '🍼' },
  { name: 'Toddler', minXp: 100, icon: '👶' },
  { name: 'Smelly OG', minXp: 300, icon: '💩' },
  { name: 'Diaper Legend', minXp: 600, icon: '🏆' },
  { name: 'Septic Royalty', minXp: 1000, icon: '👑' },
];

export function getLevel(xp: number): {
  index: number;
  current: LevelDef;
  next: LevelDef | null;
  progress: number;
} {
  let index = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) index = i;
  }
  const current = LEVELS[index];
  const next = LEVELS[index + 1] ?? null;
  const progress = next
    ? (xp - current.minXp) / (next.minXp - current.minXp)
    : 1;
  return { index, current, next, progress: Math.min(1, Math.max(0, progress)) };
}

export type QuestAction = 'claim' | 'fuel' | 'raid' | 'swap' | 'read' | 'checkin';

export interface QuestDef {
  id: string;
  period: 'daily' | 'weekly';
  action: QuestAction;
  /** 'sum' adds to the counter, 'set' replaces it (used by the streak quest). */
  mode: 'sum' | 'set';
  title: string;
  description: string;
  target: number;
  unit: string;
  /** XP granted once on completion. 0 = the XP comes from the action itself (claim/fuel/raid). */
  xpReward: number;
  xpNote: string;
  icon: string;
}

export const QUESTS: QuestDef[] = [
  {
    id: 'daily-claim', period: 'daily', action: 'claim', mode: 'sum',
    title: 'Klaim Harian', description: 'Drain diaper yield sekali hari ini.',
    target: 1, unit: 'klaim', xpReward: 0,
    xpNote: '+100 XP klaim optimal / +40 XP klaim dini', icon: '🚰',
  },
  {
    id: 'daily-fuel', period: 'daily', action: 'fuel', mode: 'sum',
    title: 'Fuel 1 USDT', description: 'Isi pampers dengan minimal 1 USDT.',
    target: 1, unit: 'USDT', xpReward: 0,
    xpNote: '+50 XP per tier fuel', icon: '🍼',
  },
  {
    id: 'daily-raid', period: 'daily', action: 'raid', mode: 'sum',
    title: 'Raid 1 Wallet', description: 'Raid satu wallet bau yang idle >48 jam.',
    target: 1, unit: 'raid', xpReward: 0,
    xpNote: '+150 XP', icon: '⚡',
  },
  {
    id: 'daily-swap', period: 'daily', action: 'swap', mode: 'sum',
    title: '1 Swap', description: 'Tukar DYPR/USDT sekali di Quick Swap.',
    target: 1, unit: 'swap', xpReward: 25,
    xpNote: '+25 XP', icon: '🔄',
  },
  {
    id: 'daily-read', period: 'daily', action: 'read', mode: 'sum',
    title: 'Baca Shitpaper', description: 'Buka Shitpaper & baca cara mainnya.',
    target: 1, unit: 'baca', xpReward: 25,
    xpNote: '+25 XP', icon: '📜',
  },
  {
    id: 'weekly-fuel-20', period: 'weekly', action: 'fuel', mode: 'sum',
    title: 'Fuel ≥20 USDT', description: 'Total fuel minggu ini minimal 20 USDT.',
    target: 20, unit: 'USDT', xpReward: 150,
    xpNote: '+150 XP', icon: '🍼',
  },
  {
    id: 'weekly-raid-3', period: 'weekly', action: 'raid', mode: 'sum',
    title: 'Raid 3x', description: 'Raid tiga wallet dalam seminggu.',
    target: 3, unit: 'raid', xpReward: 200,
    xpNote: '+200 XP', icon: '⚡',
  },
  {
    id: 'weekly-streak-7', period: 'weekly', action: 'checkin', mode: 'set',
    title: 'Streak 7 Hari', description: 'Check-in 7 hari berturut-turut.',
    target: 7, unit: 'hari', xpReward: 300,
    xpNote: '+300 XP', icon: '🔥',
  },
];

/** Mock leaderboard — clearly labelled "Demo — data contoh" in the UI. */
export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: 'SmellyOG_88', level: 'Septic Royalty', xp: 2450, claimed: 18240, raids: 31 },
  { rank: 2, name: 'DiaperKing', level: 'Diaper Legend', xp: 1730, claimed: 12890, raids: 22 },
  { rank: 3, name: 'PampersWhale', level: 'Diaper Legend', xp: 1240, claimed: 9750, raids: 18 },
  { rank: 4, name: 'WetWipeWarrior', level: 'Smelly OG', xp: 860, claimed: 6420, raids: 12 },
  { rank: 5, name: 'ToddlerTitan', level: 'Smelly OG', xp: 540, claimed: 4310, raids: 7 },
];

// ---------------------------------------------------------------------------
// Date helpers (local time)
// ---------------------------------------------------------------------------

export function todayStr(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayStr(d);
}

/** Monday of the current week, as YYYY-MM-DD. */
export function weekStartStr(d: Date = new Date()): string {
  const day = (d.getDay() + 6) % 7; // Monday = 0
  const monday = new Date(d);
  monday.setDate(d.getDate() - day);
  return todayStr(monday);
}

export function periodKey(period: 'daily' | 'weekly', d: Date = new Date()): string {
  return period === 'daily' ? todayStr(d) : weekStartStr(d);
}

// ---------------------------------------------------------------------------
// Persistence (localStorage — demo only, survives reloads)
// ---------------------------------------------------------------------------

const STORAGE_KEY = 'dk_gamification_v1';

export const CLAIM_COOLDOWN_MS = 24 * 3600 * 1000;

export function defaultGamificationState(): GamificationState {
  return {
    xp: 0,
    streak: 0,
    lastCheckInDate: null,
    // Seed lastClaimAt so the first-visit demo timer matches the original
    // hardcoded 18h 42m 10s countdown (claim is premature until it hits zero).
    lastClaimAt: Date.now() - (CLAIM_COOLDOWN_MS - (18 * 3600 + 42 * 60 + 10) * 1000),
    totalClaimed: 0,
    totalRaided: 0,
    totalFueled: 0,
    totalSwaps: 0,
    ogVerified: false,
    quests: {},
  };
}

export function loadGamificationState(): GamificationState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultGamificationState();
    const parsed = JSON.parse(raw) as GamificationState;
    return { ...defaultGamificationState(), ...parsed, quests: parsed.quests ?? {} };
  } catch {
    return defaultGamificationState();
  }
}

export function saveGamificationState(state: GamificationState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable (private mode, etc.) — demo keeps running in-memory.
  }
}

export function resetGamificationState(): GamificationState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return defaultGamificationState();
}

// ---------------------------------------------------------------------------
// Quest progress (pure function — safe to call inside a state updater)
// ---------------------------------------------------------------------------

/**
 * Apply an action to quest progress. Resets a quest when its period rolled
 * over, advances the counter, and grants the quest's xpReward once when the
 * target is first reached in that period.
 */
export function applyQuestProgress(
  prev: GamificationState,
  action: QuestAction,
  amount: number = 1,
): GamificationState {
  const quests: Record<string, QuestProgress> = { ...prev.quests };
  let xpGain = 0;

  for (const def of QUESTS) {
    if (def.action !== action) continue;
    const key = periodKey(def.period);
    const cur = quests[def.id];
    const base: QuestProgress =
      cur && cur.period === key
        ? cur
        : { count: 0, period: key, done: false, xpGranted: false };
    const count = def.mode === 'set' ? amount : base.count + amount;
    const done = count >= def.target;
    let xpGranted = base.xpGranted;
    if (done && !base.done && def.xpReward > 0 && !xpGranted) {
      xpGain += def.xpReward;
      xpGranted = true;
    }
    quests[def.id] = { count, period: key, done, xpGranted };
  }

  return { ...prev, quests, xp: prev.xp + xpGain };
}
