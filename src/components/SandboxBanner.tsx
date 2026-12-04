import React from 'react';

/**
 * Always-on Sandbox / Demo banner. This dapp is a demo — every number and
 * transaction is simulated, no real money moves, smart contract not live yet.
 */
export const SandboxBanner: React.FC = () => (
  <div
    role="status"
    className="bg-amber-400 text-amber-950 text-center text-[11px] md:text-xs font-black tracking-wide px-4 py-2.5 relative z-20 leading-relaxed"
  >
    🧪 <span className="uppercase">Sandbox / Demo</span>
    <span className="hidden sm:inline"> — </span>
    <br className="sm:hidden" />
    Semua angka &amp; transaksi di sini simulasi, bukan uang sungguhan. Smart contract
    belum live.
  </div>
);
