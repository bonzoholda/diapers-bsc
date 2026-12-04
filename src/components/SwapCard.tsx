import React, { useState, useEffect } from 'react';
import { ArrowDownUp, Info, TrendingUp, Sparkles, Loader2 } from 'lucide-react';
import { WalletState, formatDYPR } from '../types';

// Custom 3D Claymorphic Icon
const JellySwapArrowsIcon = () => (
  <svg className="w-14 h-14 drop-shadow-[0_6px_12px_rgba(236,72,153,0.3)] animate-wiggle shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="arrowRightGrad" x1="8" y1="14" x2="52" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FB7185" />
        <stop offset="100%" stopColor="#F43F5E" />
      </linearGradient>
      <linearGradient id="arrowLeftGrad" x1="12" y1="30" x2="56" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    {/* Right-pointing pink jelly arrow */}
    <path d="M12 24h24v-6l16 10l-16 10v-6H12v-8z" fill="url(#arrowRightGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
    {/* Left-pointing blue jelly arrow */}
    <path d="M52 40H28v6l-16-10l16-10v6h24v8z" fill="url(#arrowLeftGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
    {/* Glossy highlight overlays */}
    <path d="M14 26h20" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
    <path d="M48 42H28" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
  </svg>
);

interface SwapCardProps {
  walletState: WalletState;
  onSwap: (fromToken: 'USDT' | 'DYPR', amount: number, receivedAmount: number) => void;
  onConnectWallet: () => void;
}

export const SwapCard: React.FC<SwapCardProps> = ({
  walletState,
  onSwap,
  onConnectWallet,
}) => {
  const [fromToken, setFromToken] = useState<'USDT' | 'DYPR'>('USDT');
  const [fromAmount, setFromAmount] = useState<string>('10');
  const [isSwapping, setIsSwapping] = useState<boolean>(false);
  const [slippage, setSlippage] = useState<number>(0.5);
  const [priceOscillation, setPriceOscillation] = useState<number>(1); // factor for micro fluctuations

  // Base Exchange Rate: 1 USDT = 100 DYPR (1 DYPR = 0.01 USDT)
  const baseRate = 100; 
  const currentRate = baseRate * priceOscillation;

  // Slowly oscillate price to simulate real-time DexScreener/PancakeSwap feed
  useEffect(() => {
    const interval = setInterval(() => {
      setPriceOscillation(1 + (Math.random() * 0.04 - 0.02)); // +/- 2% fluctuation
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const toToken = fromToken === 'USDT' ? 'DYPR' : 'USDT';

  // Calculate conversions
  const parsedFromAmount = parseFloat(fromAmount) || 0;
  const toAmount = fromToken === 'USDT' 
    ? parsedFromAmount * currentRate 
    : parsedFromAmount / currentRate;

  const ratePerDypr = 1 / currentRate;

  const handleSwapDirectionToggle = () => {
    setFromToken(toToken);
    // Convert previous output to new input fluidly
    setFromAmount(toAmount > 0 ? parseFloat(toAmount.toFixed(fromToken === 'USDT' ? 0 : 4)).toString() : '');
  };

  const handleMaxAmount = () => {
    if (!walletState.connected) {
      onConnectWallet();
      return;
    }
    const maxVal = fromToken === 'USDT' ? walletState.usdtBalance : walletState.dyprBalance;
    setFromAmount(maxVal > 0 ? maxVal.toString() : '0');
  };

  const executeSwap = () => {
    if (!walletState.connected) {
      onConnectWallet();
      return;
    }

    if (parsedFromAmount <= 0) return;

    const availableBalance = fromToken === 'USDT' ? walletState.usdtBalance : walletState.dyprBalance;
    if (parsedFromAmount > availableBalance) {
      return; // Not enough balance
    }

    setIsSwapping(true);
    setTimeout(() => {
      onSwap(fromToken, parsedFromAmount, toAmount);
      setIsSwapping(false);
      setFromAmount('');
    }, 1200);
  };

  const hasBalance = walletState.connected && (
    fromToken === 'USDT' 
      ? walletState.usdtBalance >= parsedFromAmount 
      : walletState.dyprBalance >= parsedFromAmount
  );

  return (
    <div className="clay-card-blue p-6 md:p-8 space-y-6 relative overflow-hidden group hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 scroll-mt-40" id="swap-card-section">
      
      {/* Glossy top reflection */}
      <div className="absolute top-1 left-4 right-4 h-3 bg-white/40 rounded-full" />
      
      {/* Decorative background clouds */}
      <div className="absolute -top-10 -left-10 w-28 h-12 bg-white/40 rounded-full blur-md opacity-60 animate-float-slow pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-16 h-8 bg-white/30 rounded-full blur-[2px] opacity-50 animate-float-slow pointer-events-none" />

      {/* Card Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
        <div className="flex items-center gap-3">
          <JellySwapArrowsIcon />
          <div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight leading-tight [text-shadow:1.5px_1.5px_0px_white]">
              Quick Baby Swap
            </h3>
            <p className="text-[10px] text-sky-700 font-black uppercase tracking-wider">Instant DEX Routing</p>
          </div>
        </div>
        
        {/* Dynamic Price Ticker - Styled like a sweet inflated speech-bubble badge */}
        <div className="flex flex-col items-end bg-white/90 border-3 border-white px-3.5 py-2 rounded-2xl shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_4px_10px_rgba(0,0,0,0.03)]">
          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">PancakeSwap Rate</span>
          <span className="text-xs font-black text-pink-600 font-sans flex items-center gap-1 mt-1.5 leading-none">
            <TrendingUp className="w-3.5 h-3.5 text-pink-500" />
            1 DYPR = ${ratePerDypr.toFixed(8)} USDT
          </span>
          <span className="text-[9px] font-bold text-amber-600 mt-1 leading-none">
            Harga simulasi — bukan harga pasar nyata
          </span>
        </div>
      </div>

      {/* Slippage & Configuration Pills: Juicy Marshmallow Ribbon */}
      <div className="flex items-center justify-between text-xs bg-white/80 border-3 border-white p-3.5 rounded-[24px] shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_4px_8px_rgba(0,0,0,0.02)] relative z-10 flex-wrap gap-2">
        <span className="text-slate-700 font-black flex items-center gap-1.5 uppercase tracking-wide text-[10px]">
          <Info className="w-4 h-4 text-pink-500" />
          Slippage Tolerance:
        </span>
        <div className="flex items-center gap-1.5">
          {[0.1, 0.5, 1.0].map((s) => (
            <button
              key={s}
              onClick={() => setSlippage(s)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-black font-sans transition-all cursor-pointer ${
                slippage === s
                  ? 'candy-btn-yellow scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-2 border-slate-200/60 shadow-sm'
              }`}
            >
              {s}%
            </button>
          ))}
        </div>
      </div>

      {/* Swap UI Fields: Soft recessed capsule fields */}
      <div className="space-y-4 relative z-10">
        
        {/* From Field */}
        <div className="bg-white/95 p-5 rounded-[28px] border-4 border-white inset-recessed transition-all relative">
          <div className="flex justify-between items-center mb-2 text-[10px] text-slate-500 uppercase tracking-wider font-black">
            <span>You Send (From)</span>
            <span className="flex items-center gap-1">
              Balance:{' '}
              <strong className="text-slate-800 font-sans bg-white px-2.5 py-0.5 rounded-full border border-slate-200 shadow-sm">
                {walletState.connected
                  ? fromToken === 'USDT'
                    ? `$${walletState.usdtBalance.toFixed(2)}`
                    : `${formatDYPR(walletState.dyprBalance)} DYPR`
                  : '0'}
              </strong>
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <input
              type="number"
              placeholder="0.0"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              disabled={isSwapping}
              className="bg-transparent text-2xl font-black text-slate-800 outline-none w-full font-sans placeholder-slate-300"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleMaxAmount}
                disabled={isSwapping}
                className="text-[10px] bg-pink-100 hover:bg-pink-200 text-pink-700 font-black px-3 py-1.5 rounded-full transition-all cursor-pointer"
              >
                MAX
              </button>
              <span className="bg-white border-2 border-slate-200 px-3.5 py-2 rounded-full text-xs font-black text-slate-800 shadow-sm flex items-center gap-1 select-none">
                {fromToken === 'USDT' ? '💵' : '💩'} {fromToken}
              </span>
            </div>
          </div>
        </div>

        {/* Reversal Toggle Button: Center puffy sweet toggle */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <button
            onClick={handleSwapDirectionToggle}
            disabled={isSwapping}
            className="w-11 h-11 rounded-full candy-btn-pink flex items-center justify-center cursor-pointer disabled:opacity-50"
            title="Switch Swap Direction"
          >
            <ArrowDownUp className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* To Field */}
        <div className="bg-white/95 p-5 rounded-[28px] border-4 border-white inset-recessed transition-all">
          <div className="flex justify-between items-center mb-2 text-[10px] text-slate-500 uppercase tracking-wider font-black">
            <span>You Receive (Estimated)</span>
            <span className="flex items-center gap-1">
              Balance:{' '}
              <strong className="text-slate-800 font-sans bg-white px-2.5 py-0.5 rounded-full border border-slate-200 shadow-sm">
                {walletState.connected
                  ? toToken === 'USDT'
                    ? `$${walletState.usdtBalance.toFixed(2)}`
                    : `${formatDYPR(walletState.dyprBalance)} DYPR`
                  : '0'}
              </strong>
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-2xl font-black text-slate-800 font-sans">
              {toAmount > 0 
                ? fromToken === 'USDT' 
                  ? formatDYPR(toAmount) 
                  : toAmount.toFixed(4)
                : '0.0'
              }
            </span>
            <span className="bg-white border-2 border-slate-200 px-3.5 py-2 rounded-full text-xs font-black text-slate-800 shadow-sm flex items-center gap-1 select-none">
              {toToken === 'USDT' ? '💵' : '💩'} {toToken}
            </span>
          </div>
        </div>
      </div>

      {/* Info Advisory sticker card */}
      <div className="p-4 rounded-[24px] text-xs leading-relaxed border-3 border-white bg-[#FEF3C7] shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_4px_10px_rgba(217,119,6,0.1)] relative z-10">
        {fromToken === 'USDT' ? (
          <div className="space-y-1">
            <span className="font-black text-slate-800 block flex items-center gap-1 text-[11px] uppercase tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
              Stack & Hold DYPR Assets 🍼
            </span>
            <p className="text-slate-700 font-semibold leading-relaxed">
              Fuel your stardust, grow your share of the daily rewards emission pool, and shield yourself against diaper blowouts. Stashing more DYPR directly maximizes your daily passive yield.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            <span className="font-black text-slate-800 block flex items-center gap-1 text-[11px] uppercase tracking-wide">
              🚰 Move Away From Smelly Diapers
            </span>
            <p className="text-slate-700 font-semibold leading-relaxed">
              Selling DYPR triggers temporary diaper smell reductions but reduces your claimable daily share of the $DYPR Septic Tank emissions pool. Exchange safely with zero transaction slippage!
            </p>
          </div>
        )}
      </div>

      {/* Main Execution Button: Large jelly 3D Candy Button */}
      <div className="relative z-10">
        {!walletState.connected ? (
          <button
            onClick={onConnectWallet}
            className="w-full py-4.5 rounded-full font-sans font-black text-xs uppercase tracking-wider candy-btn-pink cursor-pointer"
          >
            Plug In Pacifier (Connect Wallet)
          </button>
        ) : parsedFromAmount <= 0 ? (
          <button
            disabled
            className="w-full py-4.5 rounded-full font-sans font-bold text-xs uppercase tracking-wider bg-slate-200 text-slate-400 border-2 border-slate-300 text-center select-none cursor-not-allowed"
          >
            Enter Amount
          </button>
        ) : !hasBalance ? (
          <button
            disabled
            className="w-full py-4.5 rounded-full font-sans font-bold text-xs uppercase tracking-wider bg-rose-100 text-rose-500 border-2 border-rose-200 text-center select-none cursor-not-allowed"
          >
            Insufficient {fromToken} Balance
          </button>
        ) : (
          <button
            onClick={executeSwap}
            disabled={isSwapping}
            className={`w-full py-4.5 rounded-full font-sans font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer transition-all ${
              fromToken === 'USDT'
                ? 'candy-btn-pink animate-pop-pulse'
                : 'candy-btn-purple'
            }`}
          >
            {isSwapping ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                Swapping diaper reserves...
              </>
            ) : fromToken === 'USDT' ? (
              `Buy DYPR (Contain Shits)`
            ) : (
              `Sell DYPR (Ditch Smelly Diaper)`
            )}
          </button>
        )}
      </div>
    </div>
  );
};
