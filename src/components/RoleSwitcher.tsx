import React from 'react';
import { Coffee, ClipboardList, TrendingUp } from 'lucide-react';

interface RoleSwitcherProps {
  currentRole: 'customer' | 'cashier' | 'owner';
  onChangeRole: (role: 'customer' | 'cashier' | 'owner') => void;
  ordersCount: number;
  newOrdersCount: number;
}

export default function RoleSwitcher({
  currentRole,
  onChangeRole,
  ordersCount,
  newOrdersCount
}: RoleSwitcherProps) {
  return (
    <div className="bg-[#1a3c2f] text-white border-b border-[#c9a96e]/30 px-4 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-2 shrink-0 relative z-50 shadow-md">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[#c9a96e] text-[#1a3c2f] flex items-center justify-center font-serif font-bold text-lg">
          G
        </div>
        <div>
          <h1 className="font-serif font-bold text-sm tracking-wide">Jamu Gedeg Modern</h1>
          <p className="text-[10px] text-stone-300 font-mono">Prototype Simulator Hub</p>
        </div>
      </div>
      
      <div className="flex items-center bg-black/30 p-1 rounded-xl self-start md:self-auto">
        <button
          onClick={() => onChangeRole('customer')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            currentRole === 'customer'
              ? 'bg-[#c9a96e] text-[#1a3c2f] shadow-sm'
              : 'text-stone-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <Coffee size={14} />
          Pelanggan Kios
        </button>
        
        <button
          onClick={() => onChangeRole('cashier')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all relative ${
            currentRole === 'cashier'
              ? 'bg-[#c9a96e] text-[#1a3c2f] shadow-sm'
              : 'text-stone-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <ClipboardList size={14} />
          Kasir Desa
          {newOrdersCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white animate-bounce">
              {newOrdersCount}
            </span>
          )}
        </button>
        
        <button
          onClick={() => onChangeRole('owner')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            currentRole === 'owner'
              ? 'bg-[#c9a96e] text-[#1a3c2f] shadow-sm'
              : 'text-stone-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <TrendingUp size={14} />
          Owner Panel
        </button>
      </div>

      <div className="hidden lg:flex items-center gap-3 text-xs font-mono text-[#c9a96e]">
        <span>● Simulator Active</span>
        <span>|</span>
        <span>Orders: <strong className="text-white bg-[#2d5a48] px-1.5 py-0.5 rounded">{ordersCount}</strong></span>
      </div>
    </div>
  );
}
