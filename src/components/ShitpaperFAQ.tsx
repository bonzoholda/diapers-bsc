import React, { useState } from 'react';
import { FAQ_DATA } from '../data/faqData';
import { ChevronDown, MessageSquare } from 'lucide-react';

export const ShitpaperFAQ: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openId, setOpenId] = useState<string | null>('1');

  const categories = [
    { label: 'Full Diaper Sandbox 🍼', value: 'all' },
    { label: 'Moms & Babes Philosophy 🧸', value: 'general' },
    { label: 'Septic Tank Game Theory 💩', value: 'mechanics' },
    { label: 'USDT Baby Bottles 🍼', value: 'fueler' },
    { label: 'Anti-Rash Protections 🧼', value: 'security' },
  ];

  const filteredData =
    activeCategory === 'all'
      ? FAQ_DATA
      : FAQ_DATA.filter((item) => item.category === activeCategory);

  return (
    <div className="clay-card-cream p-6 md:p-8 relative overflow-hidden group hover:scale-[1.01] active:scale-[0.99] transition-all duration-300" id="shitpaper-faq-section">
      
      {/* Glossy top reflection */}
      <div className="absolute top-1 left-4 right-4 h-3 bg-white/40 rounded-full" />
      
      {/* Visual background cloud blobs */}
      <div className="absolute -top-12 right-12 w-32 h-16 bg-white/40 rounded-full blur-md opacity-75 animate-float-slow pointer-events-none" />
      <div className="absolute bottom-4 left-4 w-20 h-10 bg-white/30 rounded-full blur-[2px] opacity-60 animate-float-slow pointer-events-none" />

      <div className="flex items-center gap-3 mb-6 relative z-10">
        <svg className="w-16 h-16 relative z-10 drop-shadow-[0_8px_16px_rgba(244,63,94,0.15)] animate-wiggle shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="paperGrad" x1="12" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#FFFDF5" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
            <linearGradient id="innerCoreGrad" x1="24" y1="14" x2="36" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFC2D1" />
              <stop offset="100%" stopColor="#F43F5E" />
            </linearGradient>
            <linearGradient id="sparkleGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>

          {/* Golden/pink 3D sparkle stars bursting from top */}
          <path d="M12 12l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="url(#sparkleGrad)" className="animate-pulse" />
          <path d="M48 8l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#FF8A8A" className="animate-pulse" />
          <path d="M54 18l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="url(#sparkleGrad)" className="animate-pulse" />

          {/* Outer outline for sticker style */}
          <path d="M16 20c0-6 8-10 16-10s16 4 16 10v24c0 6-8 10-16 10s-16-4-16-10V20z" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="2.5" />

          {/* Toilet Paper Roll Main Body (Tactile Puffy Cylinder) */}
          <path d="M16 20c0-5.5 7.2-10 16-10s16 4.5 16 10v24c0 5.5-7.2 10-16 10s-16-4.5-16-10V20z" fill="url(#paperGrad)" />

          {/* Top Oval Plane of Cylinder */}
          <ellipse cx="32" cy="20" rx="16" ry="6.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          
          {/* Inner Core hole (Pink core shading) */}
          <ellipse cx="32" cy="20" rx="6" ry="2.5" fill="url(#innerCoreGrad)" />
          <ellipse cx="32" cy="20" rx="3.2" ry="1.3" fill="#881337" />

          {/* Hanging sheet overlay for high tactile depth */}
          <path d="M38 24c0 0 10 2 10 12v12c0 2-2 4-4 4s-6-1-6-1V24z" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M44 48c0 2-2 4-4 4s-4-2-4-4V24" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

          {/* Cute Smiling Cartoon Face on the side of paper roll */}
          <circle cx="24" cy="34" r="2.5" fill="#1E293B" />
          <circle cx="34" cy="34" r="2.5" fill="#1E293B" />
          <circle cx="23" cy="32.5" r="0.8" fill="#FFFFFF" />
          <circle cx="33" cy="32.5" r="0.8" fill="#FFFFFF" />

          {/* Soft blush rosy cheeks */}
          <circle cx="19" cy="36.5" r="2" fill="#FF4081" fillOpacity="0.75" />
          <circle cx="38" cy="36.5" r="2" fill="#FF4081" fillOpacity="0.75" />

          {/* Smiling mouth */}
          <path d="M27 37c1 1.5 3 1.5 4 0" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />

          {/* Soft specular glossy highlights on cylinder side */}
          <path d="M19 24v16" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
        </svg>
        <div>
          <h2 className="text-xl font-black text-slate-800 tracking-tight leading-tight [text-shadow:1.5px_1.5px_0px_white]">
            Interactive Ultra-Absorbent Shitpaper (FAQ)
          </h2>
          <p className="text-[10px] text-pink-600 font-black uppercase tracking-wider font-sans">Sniff out game-theory mechanics & baby-boss regulations</p>
        </div>
      </div>

      {/* Category Tabs: Puffy sweet capsule candy tabs */}
      <div className="flex flex-wrap gap-2.5 mb-8 relative z-10">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => {
              setActiveCategory(cat.value);
              setOpenId(null); // Close active when changing category
            }}
            className={`px-4 py-2.5 rounded-full text-xs font-black transition-all cursor-pointer ${
              activeCategory === cat.value
                ? 'candy-btn-pink scale-105'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200/60 shadow-sm'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Accordion List: Squishy 3D candy boxes */}
      <div className="space-y-4 relative z-10" id="faq-accordion-list">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div
              key={item.id}
              className={`border-3 border-white rounded-[24px] overflow-hidden transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.03)] ${
                openId === item.id
                  ? 'bg-white/95 ring-4 ring-pink-100/50 scale-[1.01]'
                  : 'bg-white/80 hover:bg-white'
              }`}
            >
              <button
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className="w-full text-left p-5 flex justify-between items-center text-slate-800 text-xs sm:text-sm font-black transition-all cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <span className={`w-3 h-3 rounded-full border-2 border-white shrink-0 transition-transform shadow-md ${
                    openId === item.id ? 'bg-pink-500 scale-125 animate-pulse' : 'bg-slate-300'
                  }`} />
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform text-slate-700 shrink-0 ${
                    openId === item.id ? 'rotate-180 text-pink-500' : ''
                  }`}
                />
              </button>

              {openId === item.id && (
                <div className="p-5 pt-0 text-slate-700 text-xs md:text-sm leading-relaxed font-semibold">
                  <div className="bg-white p-4.5 rounded-[20px] border-2 border-slate-100 text-slate-600 leading-relaxed inset-recessed font-semibold">
                    {item.answer}
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-slate-500 text-xs font-sans border-3 border-dashed border-slate-200 rounded-[28px] flex flex-col items-center gap-2 bg-white/90">
            <MessageSquare className="w-8 h-8 text-pink-400 animate-pulse" />
            <span className="font-bold">No data available in this category.</span>
          </div>
        )}
      </div>
    </div>
  );
};
