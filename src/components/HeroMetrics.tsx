import React from 'react';
import { Coins, Flame, Percent, ShieldCheck, Zap } from 'lucide-react';

export const HeroMetrics: React.FC = () => {
  const metrics = [
    { label: 'Max Supply', value: '100 $DYPR', sub: 'Hard Capped (No Mint)', icon: Coins },
    { label: 'DEX Tax', value: '0% Fee', sub: 'Pure Trade / No Slippage', icon: Percent },
    { label: 'Shitpool Share', value: '90%', sub: 'Dynamic Yield Emission', icon: Flame },
    { label: 'Raid Bounty', value: '20%', sub: 'For Inactive Wallets >48h', icon: Zap },
    { label: 'Liquidity Lock', value: '100% Dead', sub: 'Burned LP (Anti-Rug)', icon: ShieldCheck },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 my-6">
      {metrics.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div key={idx} className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 p-4 rounded-2xl transition-all">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-mono uppercase text-slate-400">{item.label}</span>
              <Icon className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-base font-extrabold text-amber-400 tracking-tight">{item.value}</p>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{item.sub}</p>
          </div>
        );
      })}
    </div>
  );
};