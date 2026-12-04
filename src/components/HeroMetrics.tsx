import React from 'react';
import { formatDYPR } from '../types';

interface HeroMetricsProps {
  maxSupply: number;
  shitpoolBalance: number;
  burntLPPercentage: number;
  totalLpLocked: number;
}

export const HeroMetrics: React.FC<HeroMetricsProps> = ({
  maxSupply,
  shitpoolBalance,
  burntLPPercentage,
  totalLpLocked,
}) => {
  // Beautiful inline SVGs for custom cartoon icons
  const PinkDiaperPin = () => (
    <div className="relative">
      <div className="absolute inset-0 bg-pink-300 rounded-full blur-md opacity-40 animate-pulse" />
      <svg className="w-18 h-18 relative z-10 drop-shadow-[0_8px_16px_rgba(244,63,94,0.15)] hover:scale-110 hover:rotate-6 transition-all duration-300 animate-wiggle" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pinCapGrad" x1="16" y1="8" x2="48" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFA4C4" />
            <stop offset="35%" stopColor="#FF4081" />
            <stop offset="100%" stopColor="#C2185B" />
          </linearGradient>
          <linearGradient id="pinMetalGrad" x1="22" y1="22" x2="36" y2="55" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="cheeksGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF8A8A" />
            <stop offset="100%" stopColor="#FF3333" />
          </linearGradient>
        </defs>
        
        {/* Shadow behind metal */}
        <path d="M22 26v22c0 4.5 3.5 8 8 8s8-3.5 8-8V22" stroke="rgba(0,0,0,0.1)" strokeWidth="6" strokeLinecap="round" />
        
        {/* Pin Wire Body (3D Metal render) */}
        <path d="M22 26v22c0 4.5 3.5 8 8 8s8-3.5 8-8V22" stroke="url(#pinMetalGrad)" strokeWidth="4.5" strokeLinecap="round" />
        
        {/* Soft white gloss along the pin wire */}
        <path d="M24 26v20c0 3 2 5 6 5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />

        {/* Pink Clay Cap - Extra round bevel */}
        <rect x="14" y="6" width="36" height="20" rx="10" fill="url(#pinCapGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
        
        {/* Bubble highlight for 3D look */}
        <path d="M18 10h12c2.5 0 4.5 1 4.5 3s-2 2-4.5 2H18c-2.5 0-4.5-1-4.5-3s2-3 4.5-3z" fill="#FFFFFF" fillOpacity="0.45" />
        <ellipse cx="18" cy="11" rx="2" ry="1" fill="#FFFFFF" fillOpacity="0.8" />

        {/* Cute sleeping baby face on safety pin cap */}
        {/* Sleeping Eyes ^ ^ */}
        <path d="M21 16c0.5-0.8 1.5-1.2 2.5-0.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <path d="M40 16c-0.5-0.8-1.5-1.2-2.5-0.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        {/* Rosy Cheeks */}
        <circle cx="19" cy="19" r="2.5" fill="url(#cheeksGrad)" fillOpacity="0.8" />
        <circle cx="43" cy="19" r="2.5" fill="url(#cheeksGrad)" fillOpacity="0.8" />
        {/* Tiny smiling mouth */}
        <path d="M29 20c1.5 1.5 4.5 1.5 6 0" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );

  const ToxicSepticBarrel = () => (
    <div className="relative">
      <div className="absolute inset-0 bg-yellow-200 rounded-full blur-md opacity-40 animate-pulse" />
      <svg className="w-18 h-18 relative z-10 drop-shadow-[0_8px_16px_rgba(234,179,8,0.15)] hover:scale-110 hover:-rotate-6 transition-all duration-300 animate-bounce-slow" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="barrelGrad" x1="14" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="40%" stopColor="#EAB308" />
            <stop offset="100%" stopColor="#854D0E" />
          </linearGradient>
          <linearGradient id="slimeGrad" x1="18" y1="18" x2="46" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="60%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>
          <linearGradient id="slimePuddleGrad" x1="18" y1="50" x2="46" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#166534" />
          </linearGradient>
        </defs>
        
        {/* Main Yellowish Clay Barrel */}
        <rect x="14" y="10" width="36" height="44" rx="12" fill="url(#barrelGrad)" stroke="#FFFFFF" strokeWidth="3" />
        
        {/* Top Rim Highlight */}
        <ellipse cx="32" cy="12" rx="18" ry="3.5" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="2.5" />

        {/* Ridges for realistic 3D Toy Barrel */}
        <rect x="13.5" y="21" width="37" height="4" rx="2" fill="#CA8A04" fillOpacity="0.4" />
        <rect x="13.5" y="38" width="37" height="4" rx="2" fill="#CA8A04" fillOpacity="0.4" />
        
        {/* Gloss highlight strip */}
        <path d="M18 14v34" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />

        {/* Dripping Glossy Slime */}
        <path d="M16 14c0 4 2 8 4 8s2-5 5-5s2.5 7 5.5 7s4-10 4-10" fill="none" stroke="url(#slimeGrad)" strokeWidth="6" strokeLinecap="round" />
        <path d="M30 14c0 3 1.5 6 3 6s2-4 4-4s3 8 5.5 8s3.5-10 3.5-10" fill="none" stroke="url(#slimeGrad)" strokeWidth="6" strokeLinecap="round" />

        {/* Slime Puddle below */}
        <ellipse cx="32" cy="54" rx="16" ry="4" fill="url(#slimePuddleGrad)" stroke="#FFFFFF" strokeWidth="2" />
        
        {/* Cute Cartoon Face on Barrel */}
        <circle cx="26" cy="31" r="3" fill="#1E293B" />
        <circle cx="38" cy="31" r="3" fill="#1E293B" />
        <circle cx="25" cy="30" r="1" fill="#FFFFFF" />
        <circle cx="37" cy="30" r="1" fill="#FFFFFF" />
        
        {/* Blush cheeks */}
        <circle cx="23" cy="33" r="2" fill="#F43F5E" fillOpacity="0.6" />
        <circle cx="41" cy="33" r="2" fill="#F43F5E" fillOpacity="0.6" />
        
        {/* Wry smiling mouth */}
        <path d="M29 33.5c1 1.5 3 1.5 4 0" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );

  const FlameCharacter = () => (
    <div className="relative">
      <div className="absolute inset-0 bg-pink-200 rounded-full blur-md opacity-40 animate-pulse" />
      <svg className="w-18 h-18 relative z-10 drop-shadow-[0_8px_16px_rgba(244,63,94,0.15)] hover:scale-110 hover:translate-y-[-4px] transition-all duration-300 animate-pulse" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Flame gradient (Right Side) */}
          <linearGradient id="fireGrad" x1="32" y1="4" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F43F5E" />
            <stop offset="60%" stopColor="#FF007F" />
            <stop offset="100%" stopColor="#BE123C" />
          </linearGradient>
          {/* Water Splash gradient (Left Side) */}
          <linearGradient id="waterGrad" x1="12" y1="4" x2="32" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="60%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#0369A1" />
          </linearGradient>
          {/* Inner dynamic core */}
          <linearGradient id="hybridCore" x1="24" y1="16" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#FF8A00" />
          </linearGradient>
        </defs>

        {/* Combined 3D Shape Outline */}
        <path d="M32 4C32 4 48 18 48 34C48 44 40 52 32 52C24 52 16 44 16 34C16 18 32 4 32 4Z" fill="url(#waterGrad)" stroke="#FFFFFF" strokeWidth="3" />
        
        {/* Right fire side overlay */}
        <path d="M32 4C32 4 32 20 32 34C32 44 40 52 32 52C28 52 32 52 32 52C40 52 48 44 48 34C48 18 32 4 32 4Z" fill="url(#fireGrad)" />

        {/* Inner Glowing Core */}
        <path d="M32 16C32 16 40 24 40 34C40 40 36 44 32 44C28 44 24 40 24 34C24 24 32 16 32 16Z" fill="url(#hybridCore)" stroke="#FFFFFF" strokeWidth="2" />

        {/* Glossy Clay Specular Highlights (Left and Right) */}
        <path d="M22 24c-2 6-1 12 1 15" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
        <path d="M42 24c2 6 1 12-1 15" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
        <circle cx="32" cy="10" r="1.5" fill="#FFFFFF" fillOpacity="0.8" />

        {/* Playful Face on Flame-Water Hybrid */}
        <circle cx="26" cy="34" r="3" fill="#1E293B" />
        <circle cx="38" cy="34" r="3" fill="#1E293B" />
        <circle cx="25" cy="33" r="1" fill="#FFFFFF" />
        <circle cx="37" cy="33" r="1" fill="#FFFFFF" />
        
        {/* Cute blush */}
        <ellipse cx="22" cy="37" rx="2" ry="1" fill="#FF8A8A" />
        <ellipse cx="42" cy="37" rx="2" ry="1" fill="#FF8A8A" />
        
        {/* Playful smile */}
        <path d="M29 37c1 2 5 2 6 0" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );

  const PurpleToiletSwirl = () => (
    <div className="relative">
      <div className="absolute inset-0 bg-purple-200 rounded-full blur-md opacity-40 animate-pulse" />
      <svg className="w-18 h-18 relative z-10 drop-shadow-[0_8px_16px_rgba(147,51,234,0.15)] hover:scale-110 hover:rotate-12 transition-all duration-300" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="toiletTankGrad" x1="8" y1="4" x2="26" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D8B4FE" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="toiletBowlGrad" x1="20" y1="20" x2="54" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="waterSwirlGrad" x1="28" y1="24" x2="48" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>
        </defs>

        {/* Toilet Back Tank (Clay purple) */}
        <rect x="6" y="4" width="18" height="34" rx="8" fill="url(#toiletTankGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
        <rect x="10" y="8" width="10" height="4" rx="2" fill="#A78BFA" />

        {/* Ceramic Toy Toilet Bowl (Glossy White) */}
        <path d="M20 22h32c1 0 4 3 4 8c0 10-10 16-20 16c-10 0-16-6-16-16c0-5 3-8 4-8z" fill="url(#toiletBowlGrad)" stroke="#8B5CF6" strokeWidth="2.5" />
        
        {/* Toilet Base */}
        <path d="M26 36c0 10 5 14 11 14h6" stroke="#CBD5E1" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M26 36c0 10 5 14 11 14h6" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="30" y="49" width="20" height="7" rx="3.5" fill="#475569" stroke="#FFFFFF" strokeWidth="2" />

        {/* Swirl flush animation inside bowl */}
        <ellipse cx="38" cy="28" rx="12" ry="4.5" fill="url(#waterSwirlGrad)" fillOpacity="0.85" />
        
        {/* White glossy swirl lines */}
        <path d="M30 28c3-3 10-3 14-1m-15 1.5c4-1 11 1 12 3" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" className="animate-spin-slow origin-[38px_28px]" />
        
        {/* Sparkles */}
        <circle cx="48" cy="20" r="1.5" fill="#FDE047" />
        <circle cx="28" cy="20" r="1.5" fill="#FDE047" />
      </svg>
    </div>
  );

  const MilkBottlePadlock = () => (
    <div className="relative">
      <div className="absolute inset-0 bg-blue-200 rounded-full blur-md opacity-40 animate-pulse" />
      <svg className="w-18 h-18 relative z-10 drop-shadow-[0_8px_16px_rgba(59,130,246,0.15)] hover:scale-110 hover:scale-x-[-1] transition-all duration-300 animate-wiggle" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="shackleGrad" x1="20" y1="6" x2="44" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="50%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="bottleClayGrad" x1="18" y1="24" x2="46" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="30%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient id="liquidGrad" x1="20" y1="36" x2="44" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="nippleGrad" x1="26" y1="18" x2="38" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFA4C4" />
            <stop offset="100%" stopColor="#FF4081" />
          </linearGradient>
        </defs>

        {/* 3D Shackle */}
        <path d="M20 28V14a12 12 0 0 1 24 0v14" stroke="url(#shackleGrad)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M22 28V14a10 10 0 0 1 20 0v14" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4" />

        {/* Milk Bottle Body */}
        <rect x="18" y="24" width="28" height="32" rx="10" fill="url(#bottleClayGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
        
        {/* Blue Milk Liquid Inside (3D filled look) */}
        <rect x="21" y="36" width="22" height="17" rx="6" fill="url(#liquidGrad)" />
        <ellipse cx="32" cy="36" rx="11" ry="2" fill="#7DD3FC" />

        {/* Pink Cap (Bottle Nipple) */}
        <rect x="25" y="19" width="14" height="5" rx="2.5" fill="url(#nippleGrad)" stroke="#FFFFFF" strokeWidth="1.5" />
        
        {/* Lock Keyhole details */}
        <circle cx="32" cy="44" r="3.5" fill="#FDE047" stroke="#1E293B" strokeWidth="1.5" />
        <path d="M32 46v5" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />

        {/* Extra bubble gloss */}
        <path d="M41 28v14" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.35" />
      </svg>
    </div>
  );

  const metrics = [
    {
      label: 'Max Pampers Supply',
      value: `${formatDYPR(maxSupply)}`,
      unit: '$DYPR',
      sub: 'Zero Minting Limit',
      clayClass: 'clay-card-peach',
      textColor: 'text-[#FF4081]',
      badgeBg: 'bg-gradient-to-r from-pink-500 to-rose-400 text-white',
      renderIcon: PinkDiaperPin,
      id: 'metric-max-supply',
    },
    {
      label: 'The Baby Septic Tank',
      value: `${formatDYPR(shitpoolBalance)}`,
      unit: '$DYPR',
      sub: 'Fuming Rewards Yield',
      clayClass: 'clay-card-yellow',
      textColor: 'text-[#D1A300]',
      badgeBg: 'bg-gradient-to-r from-amber-500 to-yellow-400 text-white',
      renderIcon: ToxicSepticBarrel,
      id: 'metric-shitpool',
    },
    {
      label: 'Diaper Wetness Burned',
      value: `${burntLPPercentage.toFixed(3)}%`,
      unit: '',
      sub: 'Incinerated LP Fumes',
      clayClass: 'clay-card-cream',
      textColor: 'text-[#E65100]',
      badgeBg: 'bg-gradient-to-r from-orange-500 to-amber-400 text-white',
      renderIcon: FlameCharacter,
      id: 'metric-lp-burn',
    },
    {
      label: 'Flushed LP Toilet',
      value: '100%',
      unit: 'Locked',
      sub: 'Unpluggable Septic Pip',
      clayClass: 'clay-card-green',
      textColor: 'text-[#00C853]',
      badgeBg: 'bg-gradient-to-r from-emerald-500 to-teal-400 text-white',
      renderIcon: PurpleToiletSwirl,
      id: 'metric-liq-lock',
    },
    {
      label: 'Scented Value Locked',
      value: `$${totalLpLocked.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`,
      unit: 'USD',
      sub: 'Formula Milk Worth',
      clayClass: 'clay-card-blue',
      textColor: 'text-[#0084FF]',
      badgeBg: 'bg-gradient-to-r from-blue-500 to-sky-400 text-white',
      renderIcon: MilkBottlePadlock,
      id: 'metric-locked-value',
    },
  ];

  return (
    <div className="my-8" id="hero-metrics-container">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
      {metrics.map((item) => {
        const IconComponent = item.renderIcon;
        return (
          <div
            key={item.id}
            id={item.id}
            className={`relative ${item.clayClass} p-6 flex flex-col justify-between overflow-hidden group hover:scale-[1.04] active:scale-[0.98] transition-all duration-300`}
          >
            {/* Glossy top-highlight reflection */}
            <div className="absolute top-1 left-2 right-2 h-3 bg-white/40 rounded-full" />
            
            {/* Header section with candy badge */}
            <div className="flex flex-col gap-2 items-center text-center relative z-10">
              <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full border border-white/60 shadow-sm ${item.badgeBg}`}>
                {item.label}
              </span>
              <span className="text-[9px] font-black uppercase tracking-wider bg-amber-400 text-amber-950 px-2 py-0.5 rounded-full border border-white shadow-sm">
                Demo
              </span>
              <div className="my-2">
                <IconComponent />
              </div>
            </div>

            {/* Claymorphic bold value display */}
            <div className="relative z-10 text-center mt-2 flex flex-col items-center">
              <p className="text-xl md:text-2xl font-black font-sans leading-none tracking-tight flex items-baseline gap-1">
                <span className={`text-2xl md:text-3xl font-black text-slate-800 [text-shadow:1px_1px_0px_rgba(255,255,255,1)]`}>
                  {item.value}
                </span>
                {item.unit && (
                  <span className="text-[10px] font-black text-slate-500 uppercase">{item.unit}</span>
                )}
              </p>
              
              {/* Cute stitched cartoon strip */}
              <p className="text-[9px] text-slate-600 font-extrabold font-sans mt-3.5 tracking-wider uppercase bg-white/70 px-3 py-1 rounded-full border border-slate-200/50 shadow-inner">
                🧸 {item.sub}
              </p>
            </div>
            
            {/* Back glowing ambient light */}
            <div className="absolute -bottom-8 -right-8 w-16 h-16 rounded-full bg-white/30 blur-lg pointer-events-none group-hover:scale-150 transition-all duration-500" />
          </div>
        );
      })}
      </div>
      <p className="text-center text-[11px] font-bold text-white/80 mt-4">
        Angka contoh (simulasi) — TVL &amp; harga belum terverifikasi on-chain. Smart contract belum live.
      </p>
    </div>
  );
};
