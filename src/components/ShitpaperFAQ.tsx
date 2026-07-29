import React, { useState } from 'react';
import { FAQ_DATA } from '../data/faqData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const ShitpaperFAQ: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openId, setOpenId] = useState<string | null>('1');

  const filteredData =
    activeCategory === 'all'
      ? FAQ_DATA
      : FAQ_DATA.filter((item) => item.category === activeCategory);

  return (
    <div className="my-10">
      <div className="flex items-center gap-2 mb-6">
        <HelpCircle className="text-amber-400 w-6 h-6" />
        <h2 className="text-2xl font-bold text-white">Interactive Shitpaper (FAQ)</h2>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['all', 'general', 'mechanics', 'fueler', 'security'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-all font-mono ${
              activeCategory === cat
                ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredData.map((item) => (
          <div
            key={item.id}
            className="border border-slate-800 rounded-xl bg-slate-900/60 overflow-hidden transition-all hover:border-slate-700"
          >
            <button
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
              className="w-full text-left p-4 flex justify-between items-center text-slate-200 text-sm font-semibold hover:text-amber-400 transition-all"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform text-slate-400 ${
                  openId === item.id ? 'rotate-180 text-amber-400' : ''
                }`}
              />
            </button>

            {openId === item.id && (
              <div className="p-4 pt-0 text-slate-400 text-xs leading-relaxed border-t border-slate-800/50 mt-1 bg-slate-950/40 font-sans">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};