import React from 'react';
import { CheckCircle2, ArrowRight, Target } from 'lucide-react';
import type { GamificationState } from '../types';
import { QUESTS, type QuestDef } from '../data/gamificationData';

interface QuestListProps {
  game: GamificationState;
  onGoToClaim: () => void;
  onGoToFuel: () => void;
  onGoToRaid: () => void;
  onGoToSwap: () => void;
  onReadShitpaper: () => void;
}

function questActionLabel(def: QuestDef): string {
  switch (def.action) {
    case 'claim':
      return 'Klaim Sekarang';
    case 'fuel':
      return 'Fuel USDT';
    case 'raid':
      return 'Buka Radar';
    case 'swap':
      return 'Buka Swap';
    case 'read':
      return 'Baca Shitpaper';
    case 'checkin':
      return 'Check-in di atas ☝️';
    default:
      return 'Kerjakan';
  }
}

/**
 * Daily + weekly quests. Progress is local/demo state (localStorage) and
 * resets every day at 00:00 (daily) and every Monday (weekly).
 */
export const QuestList: React.FC<QuestListProps> = ({
  game,
  onGoToClaim,
  onGoToFuel,
  onGoToRaid,
  onGoToSwap,
  onReadShitpaper,
}) => {
  const goTo = (def: QuestDef) => {
    switch (def.action) {
      case 'claim':
        onGoToClaim();
        break;
      case 'fuel':
        onGoToFuel();
        break;
      case 'raid':
        onGoToRaid();
        break;
      case 'swap':
        onGoToSwap();
        break;
      case 'read':
        onReadShitpaper();
        break;
      case 'checkin':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      default:
        break;
    }
  };

  const renderQuest = (def: QuestDef) => {
    const progress = game.quests[def.id];
    const count = progress?.count ?? 0;
    const done = progress?.done ?? false;
    const pct = Math.min(100, Math.round((count / def.target) * 100));
    const displayCount =
      def.unit === 'USDT' ? count.toFixed(0) : count >= 100 ? count.toFixed(0) : String(count);

    return (
      <div
        key={def.id}
        className={`p-4 rounded-[24px] border-3 border-white flex flex-col gap-3 transition-all ${
          done
            ? 'bg-emerald-50/80 shadow-inner'
            : 'bg-white/85 hover:border-pink-300 shadow-sm'
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl leading-none shrink-0" aria-hidden="true">
            {def.icon}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-black text-slate-800 leading-tight flex items-center gap-2 flex-wrap">
              {def.title}
              {done && (
                <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full font-black uppercase">
                  <CheckCircle2 className="w-3 h-3" /> Selesai
                </span>
              )}
            </p>
            <p className="text-[11px] text-slate-600 font-semibold leading-relaxed mt-0.5">
              {def.description}
            </p>
          </div>
          <span className="text-[10px] font-black text-amber-700 bg-amber-100 border border-amber-200 px-2 py-1 rounded-full shrink-0">
            {def.xpNote}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1">
            <div
              className="h-2.5 rounded-full bg-slate-200 border border-white shadow-inner overflow-hidden"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${def.title} progress`}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  done ? 'bg-emerald-400' : 'bg-gradient-to-r from-pink-400 to-amber-400'
                }`}
                style={{ width: `${Math.max(done ? 100 : pct, 4)}%` }}
              />
            </div>
          </div>
          <span className="text-[11px] font-black text-slate-600 shrink-0">
            {displayCount}/{def.target} {def.unit}
          </span>
          {!done && (
            <button
              onClick={() => goTo(def)}
              className="text-[11px] font-black text-pink-600 bg-pink-50 hover:bg-pink-100 border border-pink-200 px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1 shrink-0"
            >
              {questActionLabel(def)}
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    );
  };

  const daily = QUESTS.filter((q) => q.period === 'daily');
  const weekly = QUESTS.filter((q) => q.period === 'weekly');
  const dailyDone = daily.filter((q) => game.quests[q.id]?.done).length;
  const weeklyDone = weekly.filter((q) => game.quests[q.id]?.done).length;

  return (
    <div className="clay-card-cream p-6 md:p-8 relative overflow-hidden scroll-mt-40" id="quest-list">
      <div className="absolute top-1 left-4 right-4 h-3 bg-white/40 rounded-full" />

      <div className="flex items-center justify-between gap-3 flex-wrap relative z-10">
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden="true">
            🎯
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight leading-tight [text-shadow:1.5px_1.5px_0px_white]">
              Misi Harian &amp; Mingguan
            </h3>
            <p className="text-[10px] text-amber-700 font-black uppercase tracking-wider">
              Selesaikan misi, kumpulkan XP, naik level
            </p>
          </div>
        </div>
        <span className="text-[10px] font-black text-slate-600 bg-white border-2 border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 text-pink-500" />
          Harian {dailyDone}/{daily.length} · Mingguan {weeklyDone}/{weekly.length}
        </span>
      </div>

      <div className="mt-6 space-y-6 relative z-10">
        <div>
          <p className="text-xs font-black uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
            ☀️ Misi Harian
            <span className="text-[10px] font-bold normal-case tracking-normal text-slate-500">
              · reset tiap hari 00:00
            </span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {daily.map(renderQuest)}
          </div>
        </div>

        <div>
          <p className="text-xs font-black uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
            📅 Misi Mingguan
            <span className="text-[10px] font-bold normal-case tracking-normal text-slate-500">
              · reset tiap Senin
            </span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {weekly.map(renderQuest)}
          </div>
        </div>
      </div>
    </div>
  );
};
