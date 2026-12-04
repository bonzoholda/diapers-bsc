import React, { useEffect } from 'react';
import { X, Wallet, Droplets, Fuel, Zap } from 'lucide-react';

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

const STEPS = [
  {
    icon: <Wallet className="w-6 h-6 text-pink-600" />,
    title: '1. Plug In Pacifier',
    text: 'Connect demo wallet (simulasi — tanpa wallet sungguhan) dan dapat saldo demo 1.250 DYPR + 150 USDT.',
  },
  {
    icon: <Droplets className="w-6 h-6 text-sky-600" />,
    title: '2. Klaim Harian',
    text: 'Drain diaper yield tiap 24 jam. Klaim tepat waktu = full reward; klaim dini kena penalti 30%.',
  },
  {
    icon: <Fuel className="w-6 h-6 text-amber-600" />,
    title: '3. Fuel & Raid',
    text: 'Fuel USDT untuk multiplier sampai 3x, lalu raid wallet yang idle >48 jam dan rebut bounty 20%.',
  },
];

/**
 * First-visit onboarding: "Cara main 3 langkah". Shown once (localStorage
 * `dk_onboarded`), reopenable from the "Cara main" button in the gamification bar.
 *
 * Layout fix (4 Des 2026): the card used to be taller than short viewports,
 * so the title + close button were cut off and unreachable. Now the card is
 * capped at 90dvh with an internally scrolling body, a sticky header (title +
 * close button always visible) and a sticky footer ("Mulai Main" always
 * reachable). Every dismiss path (Tutup, "Mulai Main", backdrop click,
 * Escape) funnels through onClose, which persists the `dk_onboarded` flag in
 * App — so the modal never reappears in the same browser.
 */
export const OnboardingModal: React.FC<OnboardingModalProps> = ({ open, onClose }) => {
  // Escape-to-close + body scroll lock while open. Hooks run before the
  // early return below so the Rules of Hooks stay intact.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-[60]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Cara main"
    >
      <div
        className="bg-[#FFFDF5] border-4 border-white rounded-[36px] max-w-md w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.15)] animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky header: title + close button always visible */}
        <div className="flex-none flex items-start justify-between gap-3 px-6 pt-6 md:px-8 md:pt-8">
          <div>
            <h3 className="text-2xl font-black text-slate-800 [text-shadow:1.5px_1.5px_0px_white]">
              Cara Main 🍼
            </h3>
            <p className="text-xs md:text-sm text-slate-600 mt-2 leading-relaxed">
              Tiga langkah, langsung bisa main. Semua di halaman ini simulasi — ini
              Sandbox / Demo, bukan uang sungguhan.
            </p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 p-2 rounded-full bg-white border-2 border-slate-200 text-slate-500 hover:text-rose-600 transition-all cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 md:px-8 py-5 space-y-3">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="flex items-start gap-3 bg-white border-3 border-white p-4 rounded-[20px] shadow-sm"
            >
              <span className="w-11 h-11 rounded-2xl bg-pink-50 border-2 border-pink-100 flex items-center justify-center shrink-0">
                {step.icon}
              </span>
              <div>
                <p className="text-sm font-black text-slate-800">{step.title}</p>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed mt-0.5">
                  {step.text}
                </p>
              </div>
            </div>
          ))}

          <div className="bg-amber-50 border-2 border-amber-200 p-3.5 rounded-2xl text-xs text-amber-900 font-semibold leading-relaxed flex items-start gap-2">
            <Zap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Jangan lupa check-in harian di bar atas (+25 XP) dan kerjakan misi buat
              naik level dari Bayi Baru sampai Septic Royalty!
            </span>
          </div>
        </div>

        {/* Sticky footer: primary action always reachable */}
        <div className="flex-none px-6 pb-6 md:px-8 md:pb-8">
          <button
            onClick={onClose}
            className="w-full py-3.5 candy-btn-pink text-xs font-black cursor-pointer"
          >
            Mulai Main 🚰
          </button>
        </div>
      </div>
    </div>
  );
};
