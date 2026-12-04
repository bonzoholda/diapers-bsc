import React from 'react';
import { Flame, HelpCircle, RotateCcw, CheckCircle2, Trophy } from 'lucide-react';
import type { GamificationState } from '../types';
import { getLevel, todayStr } from '../data/gamificationData';

interface GamificationBarProps {
  game: GamificationState;
  onCheckIn: () => void;
  onOpenOnboarding: () => void;
  onResetDemo: () => void;
}

const NAV_LINKS = [
  { href: '#claim-dashboard', label: 'Klaim' },
  { href: '#swap-card-section', label: 'Swap' },
  { href: '#ecosystem-actions', label: 'Fuel & Raid' },
  { href: '#quest-list', label: 'Misi' },
  { href: '#leaderboard', label: 'Leaderboard' },
  { href: '#onchain-logger', label: 'Log' },
  { href: '#shitpaper-faq', label: 'FAQ' },
];

/**
 * Sticky gamification bar: level + XP progress, daily streak, check-in button,
 * and the section nav. On mobile a fixed bottom bar keeps the check-in and
 * claim CTA one tap away.
 */
export const GamificationBar: React.FC<GamificationBarProps> = ({
  game,
  onCheckIn,
  onOpenOnboarding,
  onResetDemo,
}) => {
  const level = getLevel(game.xp);
  const checkedInToday = game.lastCheckInDate === todayStr();

  return (
    <>
      <div className="sticky top-3 z-40 space-y-2">
        <div className="bg-white/90 backdrop-blur-md border-2 border-white rounded-[24px] px-3 py-2.5 md:px-4 md:py-3 shadow-[0_10px_25px_rgba(15,23,42,0.25)] flex items-center gap-2.5 md:gap-4 flex-wrap">
          {/* Level chip */}
          <div className="flex items-center gap-2 shrink-0" title={`Level ${level.index + 1} — ${level.current.name}`}>
            <span className="text-2xl leading-none" aria-hidden="true">
              {level.current.icon}
            </span>
            <div className="leading-tight">
              <p className="text-[9px] font-black uppercase tracking-wider text-slate-500">
                Level {level.index + 1}
              </p>
              <p className="text-xs md:text-sm font-black text-slate-800">{level.current.name}</p>
            </div>
          </div>

          {/* XP progress */}
          <div className="flex-1 min-w-[140px]">
            <div className="flex justify-between items-baseline text-[10px] font-black text-slate-600">
              <span className="flex items-center gap-1">
                <Trophy className="w-3 h-3 text-amber-500" />
                {game.xp} XP
              </span>
              <span>
                {level.next
                  ? `${level.next.minXp - game.xp} XP lagi ke ${level.next.name}`
                  : 'Level max! 👑'}
              </span>
            </div>
            <div
              className="mt-1 h-3.5 rounded-full bg-slate-200 border border-white shadow-inner overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.round(level.progress * 100)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="XP progress to next level"
            >
              <div
                className="xp-progress h-full rounded-full transition-all duration-700"
                style={{ width: `${Math.max(4, level.progress * 100)}%` }}
              />
            </div>
          </div>

          {/* Streak */}
          <div
            className="flex items-center gap-1.5 bg-orange-50 border-2 border-orange-200 px-3 py-1.5 rounded-full shrink-0"
            title={`${game.streak} hari check-in berturut-turut`}
          >
            <Flame className="w-4 h-4 text-orange-500 fill-orange-400" />
            <span className="text-xs font-black text-orange-800">{game.streak} hari</span>
          </div>

          {/* Daily check-in */}
          <button
            onClick={onCheckIn}
            disabled={checkedInToday}
            className={`px-4 py-2.5 rounded-full text-xs font-black transition-all flex items-center gap-1.5 shrink-0 ${
              checkedInToday
                ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-200 cursor-default'
                : 'candy-btn-green cursor-pointer'
            }`}
          >
            {checkedInToday ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span className="hidden sm:inline">Check-in done ✓</span>
                <span className="sm:hidden">✓ Done</span>
              </>
            ) : (
              <>🔥 Check-in +25 XP</>
            )}
          </button>

          {/* How to play + reset demo */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={onOpenOnboarding}
              className="p-2 rounded-full bg-white border-2 border-slate-200 text-slate-600 hover:bg-pink-50 hover:text-pink-600 transition-all cursor-pointer"
              title="Cara main"
              aria-label="Cara main"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button
              onClick={onResetDemo}
              className="p-2 rounded-full bg-white border-2 border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-all cursor-pointer"
              title="Reset demo progress (XP, streak, misi)"
              aria-label="Reset demo progress"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sticky section nav */}
        <nav
          aria-label="Section navigation"
          className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 text-[11px] font-black uppercase tracking-wide bg-white/80 backdrop-blur-sm border-2 border-white text-slate-700 px-3.5 py-1.5 rounded-full shadow-sm hover:bg-pink-500 hover:text-white hover:border-pink-400 transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Mobile-only fixed bottom bar: check-in + claim one tap away */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t-2 border-pink-200 px-4 py-2.5 flex items-center gap-3 shadow-[0_-8px_20px_rgba(15,23,42,0.15)]">
        <span className="text-lg leading-none" aria-hidden="true">
          {level.current.icon}
        </span>
        <div className="leading-tight flex-1 min-w-0">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-wide truncate">
            Lv {level.index + 1} · {level.current.name}
          </p>
          <p className="text-xs font-black text-slate-800">{game.xp} XP · 🔥 {game.streak} hari</p>
        </div>
        <button
          onClick={onCheckIn}
          disabled={checkedInToday}
          className={`px-3.5 py-2 rounded-full text-[11px] font-black shrink-0 ${
            checkedInToday
              ? 'bg-emerald-100 text-emerald-700'
              : 'candy-btn-green cursor-pointer'
          }`}
        >
          {checkedInToday ? '✓ Done' : '🔥 Check-in'}
        </button>
        <a
          href="#claim-dashboard"
          className="px-3.5 py-2 rounded-full text-[11px] font-black candy-btn-pink shrink-0"
        >
          Klaim 🚰
        </a>
      </div>
    </>
  );
};
