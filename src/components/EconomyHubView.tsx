import React from 'react';
import { TrendingUp, Calculator, Landmark, ArrowRight } from 'lucide-react';
import { GameState } from '../types';

export function EconomyHubView({ state, setState }: { state: GameState, setState: React.Dispatch<React.SetStateAction<GameState>> }) {
  const cards = [
    { id: 'economy_macro', title: 'Makroekonomik Göstergeler', icon: TrendingUp, desc: 'Enflasyon, işsizlik, faiz kararları ve para basımı gibi makroekonomik verileri yönetin.', color: 'text-blue-400', bg: 'bg-blue-500/20', hover: 'hover:border-blue-500/50 hover:bg-blue-500/5' },
    { id: 'taxes', title: 'Vergiler', icon: Calculator, desc: 'Gelir, kurumlar, KDV ve ÖTV gibi vergi kalemlerini ayarlayarak devlet gelirlerini düzenleyin.', color: 'text-emerald-400', bg: 'bg-emerald-500/20', hover: 'hover:border-emerald-500/50 hover:bg-emerald-500/5' },
    { id: 'budgets', title: 'Bakanlık Bütçeleri', icon: Landmark, desc: 'Eğitim, sağlık, savunma gibi çeşitli bakanlıkların yıllık bütçelerini tahsis edin ve yönetin.', color: 'text-amber-400', bg: 'bg-amber-500/20', hover: 'hover:border-amber-500/50 hover:bg-amber-500/5' },
  ];

  return (
    <div className="p-6 md:p-10 animate-in fade-in zoom-in-95 duration-300">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">Ekonomi Yönetimi</h2>
        <p className="text-slate-400">Türkiye ekonomisini yönetmek için alt kategorilerden birini seçin.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map(card => (
          <button 
            key={card.id}
            onClick={() => setState(s => ({ ...s, activeScreen: card.id as any }))}
            className={`bg-slate-800/40 border border-slate-700/50 transition-all duration-300 rounded-3xl p-8 text-left group flex flex-col h-full relative overflow-hidden ${card.hover}`}
          >
            <div className={`w-16 h-16 rounded-2xl ${card.bg} ${card.color} flex items-center justify-center mb-8 shadow-inner`}>
              <card.icon size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-200 mb-4 group-hover:text-white transition-colors">{card.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">
              {card.desc}
            </p>
            <div className="flex items-center text-sm font-semibold text-slate-300 group-hover:text-white transition-colors mt-auto">
              Yönetime Git <ArrowRight size={18} className="ml-2 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
