import React from 'react';
import { Crown } from 'lucide-react';
import type { GamificationState } from '../types';
import { LEADERBOARD, getLevel } from '../data/gamificationData';
import { formatDYPR } from '../types';

interface LeaderboardProps {
  game: GamificationState;
}

/**
 * Top raiders / claimers. The ranking is mock data — clearly labelled
 * "Demo — data contoh" — and the user's own demo progress is shown as a
 * "Kamu" row at the bottom.
 */
export const Leaderboard: React.FC<LeaderboardProps> = ({ game }) => {
  const myLevel = getLevel(game.xp);

  return (
    <div className="clay-card-purple p-6 md:p-8 relative overflow-hidden scroll-mt-40" id="leaderboard">
      <div className="absolute top-1 left-4 right-4 h-3 bg-white/40 rounded-full" />

      <div className="flex items-center justify-between gap-3 flex-wrap relative z-10">
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden="true">
            🏆
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight leading-tight [text-shadow:1.5px_1.5px_0px_white]">
              Leaderboard
            </h3>
            <p className="text-[10px] text-purple-600 font-black uppercase tracking-wider">
              Top raider &amp; claimer minggu ini
            </p>
          </div>
        </div>
        <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-amber-950 px-3 py-1.5 rounded-full border-2 border-white shadow-sm">
          Demo — data contoh
        </span>
      </div>

      <div className="mt-5 space-y-2.5 relative z-10">
        {LEADERBOARD.map((entry) => (
          <div
            key={entry.rank}
            className="flex items-center gap-3 bg-white/85 border-3 border-white px-4 py-3 rounded-[20px] shadow-sm"
          >
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black shrink-0 border-2 border-white shadow-sm ${
                entry.rank === 1
                  ? 'bg-amber-400 text-amber-950'
                  : entry.rank === 2
                    ? 'bg-slate-300 text-slate-800'
                    : entry.rank === 3
                      ? 'bg-orange-300 text-orange-950'
                      : 'bg-slate-100 text-slate-600'
              }`}
            >
              {entry.rank === 1 ? <Crown className="w-4 h-4" /> : entry.rank}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black text-slate-800 truncate">{entry.name}</p>
              <p className="text-[10px] font-bold text-slate-500">
                {entry.level} · {entry.xp} XP
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs font-black text-pink-600">
                {formatDYPR(entry.claimed)} DYPR
              </p>
              <p className="text-[10px] font-bold text-slate-500">⚡ {entry.raids} raid</p>
            </div>
          </div>
        ))}

        {/* The user's own demo row */}
        <div className="flex items-center gap-3 bg-pink-50 border-3 border-pink-300 px-4 py-3 rounded-[20px] shadow-sm">
          <span className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-black shrink-0 border-2 border-white shadow-sm">
            👶
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-black text-slate-800 truncate">
              Kamu <span className="text-[10px] font-black text-pink-600 bg-pink-100 px-2 py-0.5 rounded-full uppercase ml-1">Demo</span>
            </p>
            <p className="text-[10px] font-bold text-slate-500">
              {myLevel.current.name} · {game.xp} XP
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs font-black text-pink-600">
              {formatDYPR(game.totalClaimed)} DYPR
            </p>
            <p className="text-[10px] font-bold text-slate-500">
              ⚡ {game.totalRaided > 0 ? 'raid tercatat' : '0 raid'}
            </p>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 font-semibold mt-4 relative z-10">
        Leaderboard nyata aktif setelah smart contract live — peringkat di atas hanya
        contoh untuk demo.
      </p>
    </div>
  );
};
