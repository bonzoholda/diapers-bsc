import React, { useState } from 'react';
import { Fuel, Zap, ShieldAlert } from 'lucide-react';

export const EcosystemActions: React.FC = () => {
  const [usdtInput, setUsdtInput] = useState<number>(5);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
      {/* USDT Fueling Vault */}
      <div className="bg-gradient-to-br from-amber-950/30 to-slate-900 border border-amber-500/30 p-6 rounded-2xl flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Fuel className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">Single-Sided USDT Fueler</h3>
          </div>
          <p className="text-xs text-slate-400 mb-4">
            Deposit USDT to auto-build & burn LP to Dead Address. Get <span className="text-amber-400 font-bold">1.5x Claim Multiplier for 7 days</span>!
          </p>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-4">
            <label className="text-[10px] text-slate-400 uppercase block mb-1">Fuel Amount (USDT)</label>
            <input
              type="number"
              min="1"
              value={usdtInput}
              onChange={(e) => setUsdtInput(parseFloat(e.target.value) || 0)}
              className="w-full bg-transparent text-white font-mono text-lg outline-none"
            />
          </div>
        </div>

        <button className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-400/20">
          Inject Liquidity & Activate 1.5x Boost
        </button>
      </div>

      {/* Diaper Raid Radar */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Diaper Raid Radar</h3>
            </div>
            <span className="text-[10px] bg-red-500/10 border border-red-500/30 text-red-400 px-2 py-0.5 rounded-full font-mono">
              Live Radar
            </span>
          </div>
          <p className="text-xs text-slate-400 mb-4">
            Wallets idle &gt; 48h are open for raid. Get <span className="text-amber-400 font-bold">20% instant bounty</span>, 70% refills Shitpool[cite: 1], 10% auto-burns LP!
          </p>

          {/* Sample Target List */}
          <div className="space-y-2">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex items-center justify-between text-xs">
              <div>
                <p className="font-mono text-slate-300">0x71C...4f2a</p>
                <p className="text-[10px] text-red-400">Idle: 52 hours</p>
              </div>
              <button className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-400 border border-amber-400/30 px-3 py-1.5 rounded-lg font-bold font-mono">
                Raid (0.24 DYPR)
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-500 font-mono">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
          <span>Automated execution via ShitPool.sol contract.</span>
        </div>
      </div>
    </div>
  );
};