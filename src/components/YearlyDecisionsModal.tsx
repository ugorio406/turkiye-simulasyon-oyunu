import React, { useState, useEffect } from 'react';
import { GameState } from '../types';
import { initialTaxes } from '../data/taxes';
import * as Icons from 'lucide-react';
import { generateYearlyDecisionNews } from '../game/newsGenerators';

interface Props {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

export default function YearlyDecisionsModal({ state, setState }: Props) {
  const [minWage, setMinWage] = useState(state.minimumWage || 28000);
  const [pension, setPension] = useState(state.pension || 20000);
  const [civilSalary, setCivilSalary] = useState(state.civilServantSalary || 60000);
  
  // Calculate 12-month average inflation
  const last12Months = (state.history || []).slice(-12);
  const sumInflation = last12Months.reduce((acc, curr) => acc + (curr.inflation || state.inflation), 0);
  const avgInflation = last12Months.length > 0 ? sumInflation / last12Months.length : state.inflation;
  
  const currentInflation = avgInflation;
  
  // Suggested values based on inflation
  const minWageSuggested = Math.round((state.minimumWage || 28000) * (1 + currentInflation / 100));
  const pensionSuggested = Math.round((state.pension || 20000) * (1 + currentInflation / 100));
  const civilSalarySuggested = Math.round((state.civilServantSalary || 60000) * (1 + currentInflation / 100));

  const handleApply = () => {
    // Calculate percentage changes
    const minWageChange = minWage / (state.minimumWage || 28000) - 1;
    const pensionChange = pension / (state.pension || 20000) - 1;
    const civilChange = civilSalary / (state.civilServantSalary || 60000) - 1;

    // Determine impact on sociology/psychology based on inflation
    let pubSupportChange = 0;
    let stabilityChange = 0;
    let addedInflation = 0;
    let socialTensionChange = 0;

    // Evaluate minimum wage against inflation
    if (minWageChange < currentInflation / 100) {
      pubSupportChange -= 3;
      socialTensionChange += 4;
      stabilityChange -= 1;
    } else if (minWageChange > currentInflation / 100) {
      pubSupportChange += 2;
      socialTensionChange -= 2;
      addedInflation += (minWageChange * 100 - currentInflation) * 0.2; // wage-price spiral
    }

    // Evaluate pension against inflation
    if (pensionChange < currentInflation / 100) {
      pubSupportChange -= 4;
      socialTensionChange += 2;
    } else if (pensionChange > currentInflation / 100) {
      pubSupportChange += 3;
      addedInflation += (pensionChange * 100 - currentInflation) * 0.1;
    }

    // Evaluate civil servant salary against inflation
    if (civilChange < currentInflation / 100) {
      pubSupportChange -= 2;
      socialTensionChange += 2;
    } else if (civilChange > currentInflation / 100) {
      pubSupportChange += 1;
      addedInflation += (civilChange * 100 - currentInflation) * 0.1;
    }

    // Apply multiplier to subBudgets for civil servants and pensions
    const newMultipliers = JSON.parse(JSON.stringify(state.subBudgetMultipliers || {}));
    
    // Default multipliers according to ministrySubCategories
    const defaultMults: Record<string, Record<string, number>> = {
      cumhurbaskanligi: { personel: 100 },
      adalet: { personel: 75 },
      maliye: { personel: 80, transfer: 120 },
      egitim: { ogretmen: 75 },
      savunma: { askeri_personel: 100 },
      saglik: { doktor: 75 },
      icisleri: { polis_jandarma: 90 },
      tarim_hayvancilik: { personel: 65 },
      cevre_sehircilik: { personel: 65 },
      calisma_sosyal_guvenlik: { personel: 70 },
      enerji: { personel: 70 },
      disisleri: { personel: 80 },
      genclik_spor: { personel: 65 },
      aile_sosyal: { personel: 70 },
      sanayi_teknoloji: { personel: 75 },
      kultur_turizm: { personel: 70 },
      ticaret: { personel: 75 },
      ulastirma: { personel: 75 }
    };

    const applyMultiplier = (dept: string, sub: string, increaseRatio: number) => {
       if (!newMultipliers[dept]) newMultipliers[dept] = {};
       const current = newMultipliers[dept][sub] || defaultMults[dept]?.[sub] || 100;
       newMultipliers[dept][sub] = Math.round(current * (1 + increaseRatio));
    };

    applyMultiplier('cumhurbaskanligi', 'personel', civilChange);
    applyMultiplier('adalet', 'personel', civilChange);
    applyMultiplier('maliye', 'personel', civilChange);
    applyMultiplier('egitim', 'ogretmen', civilChange);
    applyMultiplier('savunma', 'askeri_personel', civilChange);
    applyMultiplier('saglik', 'doktor', civilChange);
    applyMultiplier('icisleri', 'polis_jandarma', civilChange);
    applyMultiplier('tarim_hayvancilik', 'personel', civilChange);
    applyMultiplier('cevre_sehircilik', 'personel', civilChange);
    applyMultiplier('calisma_sosyal_guvenlik', 'personel', civilChange);
    applyMultiplier('enerji', 'personel', civilChange);
    applyMultiplier('disisleri', 'personel', civilChange);
    applyMultiplier('genclik_spor', 'personel', civilChange);
    applyMultiplier('aile_sosyal', 'personel', civilChange);
    applyMultiplier('sanayi_teknoloji', 'personel', civilChange);
    applyMultiplier('kultur_turizm', 'personel', civilChange);
    applyMultiplier('ticaret', 'personel', civilChange);
    applyMultiplier('ulastirma', 'personel', civilChange);

    // Pensions usually go through SGK, mapped to calisma_sosyal_guvenlik.sgk_acigi in our updated model
    applyMultiplier('calisma_sosyal_guvenlik', 'sgk_acigi', pensionChange);

    const newsItems = generateYearlyDecisionNews(minWageChange, civilChange, pensionChange, currentInflation);

    setState(prev => ({
      ...prev,
      minimumWage: minWage,
      pension: pension,
      civilServantSalary: civilSalary,
      pendingYearlyDecisions: false,
      publicSupport: Math.min(100, Math.max(0, prev.publicSupport + pubSupportChange)),
      stability: Math.min(100, Math.max(0, prev.stability + stabilityChange)),
      socialTension: Math.min(100, Math.max(0, prev.socialTension + socialTensionChange)),
      inflation: prev.inflation + addedInflation,
      subBudgetMultipliers: newMultipliers,
      notifications: [...(prev.notifications || []), ...newsItems],
      history: [...(prev.history || []), {
         ...prev.history?.[prev.history.length - 1],
         month: prev.currentDate.toLocaleDateString('tr-TR', { month: 'short', year: '2-digit' }) + ' (Maaş Zammı)'
      }]
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl flex flex-col max-h-[90vh]">
        <div className="flex items-center gap-3 mb-6">
          <Icons.Calendar className="text-amber-400" size={28} />
          <h2 className="text-2xl font-bold text-white">Yeni Yıl Ücret Belirleme</h2>
        </div>

        <div className="overflow-y-auto pr-2">
          <div className="bg-amber-950/30 border border-amber-900/50 rounded-xl p-4 mb-6">
            <p className="text-amber-200 text-sm mb-2">
              <strong>{state.currentDate.getFullYear()} Yılı</strong> için yeni maaşları belirlemeniz gerekiyor.
              Geçtiğimiz yılın ortalama enflasyonu: <strong className="text-red-400">%{currentInflation.toFixed(1)}</strong>
            </p>
            <p className="text-slate-400 text-xs">
              Enflasyon altında kalan zamlar halkın tepkisine ve toplumsal gerilime yol açacaktır. 
              Enflasyon üstü zamlar ise halkı memnun ederken, bütçe giderlerini ve ileride tekrar enflasyonu artırabilir.
            </p>
          </div>

          <div className="space-y-6">
            {/* Asgari Ücret */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                    <Icons.Briefcase size={18} className="text-blue-400" /> Asgari Ücret
                  </h3>
                  <p className="text-sm text-slate-400">Özel sektör çalışanlarının taban maaşı.</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Önerilen (Enf. Korumalı)</div>
                  <div className="text-emerald-400 font-bold">₺{minWageSuggested.toLocaleString('tr-TR')}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min={state.minimumWage || 28000} 
                  max={(state.minimumWage || 28000) * 3} 
                  step={500}
                  value={minWage} 
                  onChange={e => setMinWage(Number(e.target.value))}
                  className="flex-1 accent-blue-500"
                />
                <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 w-32 text-center font-bold text-white">
                  ₺{minWage.toLocaleString('tr-TR')}
                </div>
              </div>
              <div className="text-xs mt-2 text-slate-400 flex justify-between">
                <span>Şu anki: ₺{(state.minimumWage || 28000).toLocaleString('tr-TR')}</span>
                <span className={minWage < minWageSuggested ? 'text-red-400' : 'text-emerald-400'}>
                  ZAM: %{(((minWage / (state.minimumWage || 28000)) - 1) * 100).toFixed(1)}
                </span>
              </div>
            </div>

            {/* Emekli Maaşı */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                    <Icons.UserMinus size={18} className="text-purple-400" /> En Düşük Emekli Maaşı
                  </h3>
                  <p className="text-sm text-slate-400">Hazine yardımı dahil taban emekli aylığı.</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Önerilen (Enf. Korumalı)</div>
                  <div className="text-emerald-400 font-bold">₺{pensionSuggested.toLocaleString('tr-TR')}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min={state.pension || 20000} 
                  max={(state.pension || 20000) * 3} 
                  step={500}
                  value={pension} 
                  onChange={e => setPension(Number(e.target.value))}
                  className="flex-1 accent-purple-500"
                />
                <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 w-32 text-center font-bold text-white">
                  ₺{pension.toLocaleString('tr-TR')}
                </div>
              </div>
              <div className="text-xs mt-2 text-slate-400 flex justify-between">
                <span>Şu anki: ₺{(state.pension || 20000).toLocaleString('tr-TR')}</span>
                <span className={pension < pensionSuggested ? 'text-red-400' : 'text-emerald-400'}>
                  ZAM: %{(((pension / (state.pension || 20000)) - 1) * 100).toFixed(1)}
                </span>
              </div>
            </div>

            {/* Memur Maaşı */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                    <Icons.Landmark size={18} className="text-indigo-400" /> En Düşük Memur Maaşı
                  </h3>
                  <p className="text-sm text-slate-400">Devlet personelinin taban aylığı. Doğrudan bakanlık bütçelerini etkiler.</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Önerilen (Enf. Korumalı)</div>
                  <div className="text-emerald-400 font-bold">₺{civilSalarySuggested.toLocaleString('tr-TR')}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min={state.civilServantSalary || 60000} 
                  max={(state.civilServantSalary || 60000) * 3} 
                  step={1000}
                  value={civilSalary} 
                  onChange={e => setCivilSalary(Number(e.target.value))}
                  className="flex-1 accent-indigo-500"
                />
                <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 w-32 text-center font-bold text-white">
                  ₺{civilSalary.toLocaleString('tr-TR')}
                </div>
              </div>
              <div className="text-xs mt-2 text-slate-400 flex justify-between">
                <span>Şu anki: ₺{(state.civilServantSalary || 60000).toLocaleString('tr-TR')}</span>
                <span className={civilSalary < civilSalarySuggested ? 'text-red-400' : 'text-emerald-400'}>
                  ZAM: %{(((civilSalary / (state.civilServantSalary || 60000)) - 1) * 100).toFixed(1)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-700 flex justify-end">
          <button 
            onClick={handleApply}
            className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow-lg transition-colors flex items-center gap-2"
          >
            <Icons.CheckCircle size={20} /> Kararları Onayla
          </button>
        </div>
      </div>
    </div>
  );
}
