import React, { useState } from 'react';
import { GameState } from '../types';
import { calculateTaxRevenue, ministrySubCategories, calculateMinistryBudgets } from '../utils/taxesUtils';
import * as Icons from 'lucide-react';

export function BudgetsView({ state, setState }: { state: GameState, setState: React.Dispatch<React.SetStateAction<GameState>> }) {
  const [selectedDept, setSelectedDept] = useState<string | null>(null);

  const [draggedDept, setDraggedDept] = useState<Record<string, number>>({});
  const [draggedCat, setDraggedCat] = useState<Record<string, Record<string, number>>>({});
  const [pendingConfirm, setPendingConfirm] = useState<{
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
  } | null>(null);

  const taxResults = calculateTaxRevenue(state.taxRates || {}, state);
  const currentPriceIndex = state.priceIndex || 1.0;
  const totalYearlyRevenue = taxResults.totalYearlyRevenue * currentPriceIndex;

  const { totalMinistryMonthlyCost, defaultTotalYearlyMinistryBudget, budgetShares } = calculateMinistryBudgets(state, totalYearlyRevenue);
  const trueTotalBudgetLimit = totalMinistryMonthlyCost * 12;

  // Current month (0-11)
  const currentMonth = state.currentDate.getMonth();
  // We consider the whole year's spending pace. E.g. in January (0), we spent some of the 1st month.
  // Add a slight randomization seed based on ministry name so they don't look perfectly identical.
  
  const formatMoney = (amount: number) => {
    return `₺${(amount / 1000000000).toFixed(2)} Milyar`;
  };

  const isBudgetAdjustmentOpen = currentMonth === 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
            <Icons.Landmark className="text-yellow-500" size={32} />
            Devlet Bütçesi
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl">
            Cumhurbaşkanlığı ve kabinede bulunan bakanlıkların güncel yıl için ayrılmış ödenekleri ve harcama durumları.
            Toplam bütçe büyüklüğü departmanların ödenek çarpanlarına göre şekillenir.
          </p>
        </div>
        <div className="bg-slate-800 border border-slate-700 px-6 py-4 rounded-xl text-right">
           <div className="text-xs text-slate-400 uppercase font-medium mb-1">Gerçekleşen Yıllık Ödenek</div>
           <div className="text-2xl font-bold text-yellow-400">{formatMoney(trueTotalBudgetLimit)}</div>
        </div>
      </div>

      {!isBudgetAdjustmentOpen ? (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-center gap-4 animate-in slide-in-from-top-2">
          <div className="p-3 bg-amber-500/20 rounded-lg text-amber-500">
            <Icons.CalendarClock size={24} />
          </div>
          <div>
            <h3 className="font-bold text-amber-500">Bütçe Ayarlamaları Kapalı</h3>
            <p className="text-sm text-amber-400/80 mt-1">Bakanlık bütçelerinde ayarlama sadece her mali yılın başında (Ocak ayında) yılda 1 kez yapılabilmektedir. Şu anda sadece mevcut bütçe yürütmesini izleyebilirsiniz.</p>
          </div>
        </div>
      ) : (
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-center gap-4 animate-in slide-in-from-top-2">
          <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
            <Icons.Info size={24} />
          </div>
          <div>
            <h3 className="font-bold text-blue-400">Yeni Mali Yıl Bütçe Planlaması</h3>
            <p className="text-sm text-blue-300/80 mt-1">Yıllık enflasyon oranınız <strong className="text-blue-300">%{state.inflation.toFixed(1)}</strong> olarak gerçekleşmiştir. Hizmetlerin aksamaması için bakanlık ödeneklerini bu orana göre güncellemeniz tavsiye edilir.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-6">
        {budgetShares.map(dept => {
          // Calculate allocated amount for this department
          const allocatedAmount = defaultTotalYearlyMinistryBudget * dept.share;
          
          // Yıllık Düşünülen Ödenek üzerinden geçen aya göre (Geçen Ay / 12) oranı
          let spentRatio = currentMonth / 12;

          const deptSubCats = ministrySubCategories[dept.id] || {};
          
          let currentMultiplier = 0;
          Object.entries(deptSubCats).forEach(([catId, catInfo]) => {
              const subMult = state.subBudgetMultipliers?.[dept.id]?.[catId] ?? catInfo.defaultMultiplier;
              currentMultiplier += subMult * catInfo.share;
          });
          currentMultiplier = Math.round(currentMultiplier);
          
          const draggedVal = draggedDept[dept.id];
          const displayMultiplier = draggedVal !== undefined ? draggedVal : currentMultiplier;
          
          let trueDeptBudget = 0;
          Object.entries(deptSubCats).forEach(([catId, catInfo]) => {
              const baseSub = state.subBudgetMultipliers?.[dept.id]?.[catId] ?? catInfo.defaultMultiplier;
              
              let previewSub = baseSub;
              if (draggedVal !== undefined && currentMultiplier > 0 && !catInfo.readonly) {
                  const ratio = draggedVal / currentMultiplier;
                  previewSub = Math.round(baseSub * ratio);
              }
              
              trueDeptBudget += allocatedAmount * catInfo.share * (previewSub / 100);
          });

          const spentAmount = trueDeptBudget * spentRatio;
          const percentage = Math.min(100, Math.round(spentRatio * 100));
          
          const IconComponent = (Icons as any)[dept.icon] || Icons.Landmark;

          return (
            <div key={dept.id} className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl flex flex-col relative group">
               <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                     <div className={`p-3 rounded-lg bg-opacity-20 flex-shrink-0 ${dept.textColor} bg-slate-900`}>
                        <IconComponent size={24} className={dept.textColor} />
                     </div>
                     <div>
                       <h3 className="font-semibold text-slate-200 leading-tight">{dept.name}</h3>
                       <div className="text-[11px] text-slate-500 uppercase font-medium mt-1">Bütçe Payı: %{(dept.share * 100).toFixed(2)}</div>
                     </div>
                  </div>
                  <button 
                    onClick={() => setSelectedDept(dept.id)}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                    title="Alt Kategorileri İncele"
                  >
                    <Icons.Plus size={20} />
                  </button>
               </div>

               <div className="mt-2 flex-grow">
                 <div className="flex justify-between items-center text-sm mb-3">
                     <span className="text-slate-400 flex flex-col">
                       Düşünülen Ödenek: 
                       <strong className="text-slate-200 text-lg">{formatMoney(trueDeptBudget)}</strong>
                     </span>
                     <div className="text-right flex flex-col items-end">
                       <span className="text-[10px] text-slate-500 uppercase">Bütçe Çarpanı</span>
                       <span className={`text-xl font-bold ${displayMultiplier > 100 ? 'text-orange-400' : displayMultiplier < 100 ? 'text-emerald-400' : 'text-slate-200'}`}>
                         %{displayMultiplier}
                       </span>
                     </div>
                 </div>

                 <input
                     type="range"
                     min="1"
                     max="300"
                     value={displayMultiplier}
                     disabled={!isBudgetAdjustmentOpen}
                     onChange={(e) => {
                       setDraggedDept(prev => ({...prev, [dept.id]: parseInt(e.target.value)}));
                     }}
                     onMouseUp={(e) => {
                       if (!isBudgetAdjustmentOpen) return;
                       const val = parseInt((e.target as HTMLInputElement).value);
                       if (val === currentMultiplier) return;
                       
                       setPendingConfirm({
                         title: "Bakanlık Bütçesi Değişikliği",
                         message: `${dept.name} genel bütçe oranını %${currentMultiplier} seviyesinden %${val} seviyesine çekiyorsunuz. Bu değişiklik alt kalemlere de etki edecektir. Onaylıyor musunuz?`,
                         onCancel: () => {
                           setDraggedDept(prev => { const n = {...prev}; delete n[dept.id]; return n; });
                           setPendingConfirm(null);
                         },
                         onConfirm: () => {
                           const ratio = val / (currentMultiplier || 1);
                           setState(s => {
                             const existingSub = s.subBudgetMultipliers || {};
                             const existingDeptSub = existingSub[dept.id] || {};
                             const newDeptSub = { ...existingDeptSub };
                             
                             Object.entries(deptSubCats).forEach(([catId, catInfo]) => {
                               const subMult = existingDeptSub[catId] ?? catInfo.defaultMultiplier;
                               if (!catInfo.readonly) {
                                 newDeptSub[catId] = Math.round(subMult * ratio);
                               } else {
                                 newDeptSub[catId] = subMult;
                               }
                             });

                             return {
                               ...s,
                               subBudgetMultipliers: {
                                 ...existingSub,
                                 [dept.id]: newDeptSub
                               }
                             }
                           });
                           setDraggedDept(prev => { const n = {...prev}; delete n[dept.id]; return n; });
                           setPendingConfirm(null);
                         }
                       });
                     }}
                     onTouchEnd={(e) => {
                       if (!isBudgetAdjustmentOpen) return;
                       const val = parseInt((e.target as HTMLInputElement).value);
                       if (val === currentMultiplier) return;
                       
                       setPendingConfirm({
                         title: "Bakanlık Bütçesi Değişikliği",
                         message: `${dept.name} genel bütçe oranını %${currentMultiplier} seviyesinden %${val} seviyesine çekiyorsunuz. Bu değişiklik alt kalemlere de etki edecektir. Onaylıyor musunuz?`,
                         onCancel: () => {
                           setDraggedDept(prev => { const n = {...prev}; delete n[dept.id]; return n; });
                           setPendingConfirm(null);
                         },
                         onConfirm: () => {
                           const ratio = val / (currentMultiplier || 1);
                           setState(s => {
                             const existingSub = s.subBudgetMultipliers || {};
                             const existingDeptSub = existingSub[dept.id] || {};
                             const newDeptSub = { ...existingDeptSub };
                             
                             Object.entries(deptSubCats).forEach(([catId, catInfo]) => {
                               const subMult = existingDeptSub[catId] ?? catInfo.defaultMultiplier;
                               if (!catInfo.readonly) {
                                 newDeptSub[catId] = Math.round(subMult * ratio);
                               } else {
                                 newDeptSub[catId] = subMult;
                               }
                             });

                             return {
                               ...s,
                               subBudgetMultipliers: {
                                 ...existingSub,
                                 [dept.id]: newDeptSub
                               }
                             }
                           });
                           setDraggedDept(prev => { const n = {...prev}; delete n[dept.id]; return n; });
                           setPendingConfirm(null);
                         }
                       });
                     }}
                     className={`w-full accent-blue-500 mb-6 ${!isBudgetAdjustmentOpen ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                 />
                 
                 <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Tahmini Harcanan</span>
                    <strong className="text-slate-300">{formatMoney(spentAmount)}</strong>
                 </div>
                 <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-700/50">
                    <div 
                      className={`h-full ${percentage > 95 ? 'bg-red-500' : dept.color} transition-all duration-1000`}
                      style={{ width: `${Math.min(100, percentage)}%` }}
                    />
                 </div>
                 <div className="mt-1 text-right">
                    <span className={`text-[10px] font-bold ${percentage > 95 ? 'text-red-400' : 'text-slate-500'}`}>Yılın %{percentage}'si kullanıldı</span>
                 </div>
               </div>
            </div>
          );
        })}
      </div>

      {selectedDept && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0f172a] border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/50">
              <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                {budgetShares.find(d => d.id === selectedDept)?.name} Alt Kalemleri
              </h3>
              <button 
                onClick={() => setSelectedDept(null)}
                className="text-slate-400 hover:text-white transition-colors"
               >
                <Icons.X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {Object.entries(ministrySubCategories[selectedDept] || {}).map(([catId, catInfo]) => {
                const multiCategoryObj = state.subBudgetMultipliers?.[selectedDept] || {};
                const currentCatMulti = multiCategoryObj[catId] !== undefined ? multiCategoryObj[catId] : catInfo.defaultMultiplier;
                
                const displayCatMulti = draggedCat[selectedDept]?.[catId] ?? currentCatMulti;
                
                const selectedDeptObj = budgetShares.find(d => d.id === selectedDept);
                const deptAllocated = selectedDeptObj ? (defaultTotalYearlyMinistryBudget * selectedDeptObj.share) : 0;
                
                const trueSubCategoryBudget = deptAllocated * catInfo.share * (displayCatMulti / 100);

                return (
                  <div key={catId} className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex flex-col">
                         <span className="font-medium text-slate-300 flex items-center gap-2">
                           {catInfo.name}
                           {catInfo.readonly && <span title="Sabit Gider"><Icons.Lock size={14} className="text-slate-500" /></span>}
                         </span>
                         <span className="text-xs text-slate-500 mt-1">{formatMoney(trueSubCategoryBudget)}</span>
                      </div>
                      <span className={`font-bold ${displayCatMulti > catInfo.defaultMultiplier ? 'text-orange-400' : displayCatMulti < catInfo.defaultMultiplier ? 'text-emerald-400' : 'text-slate-400'}`}>
                        %{displayCatMulti}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="300"
                      value={displayCatMulti}
                      disabled={catInfo.readonly || !isBudgetAdjustmentOpen}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setDraggedCat(prev => ({
                          ...prev,
                          [selectedDept]: {
                            ...(prev[selectedDept] || {}),
                            [catId]: val
                          }
                        }));
                      }}
                      onMouseUp={(e) => {
                        if (!isBudgetAdjustmentOpen) return;
                        const val = parseInt((e.target as HTMLInputElement).value);
                        if (val === currentCatMulti) return;
                        
                        setPendingConfirm({
                          title: "Alt Kalem Değişikliği",
                          message: `${catInfo.name} ödenek oranını %${currentCatMulti} seviyesinden %${val} seviyesine çekiyorsunuz. Onaylıyor musunuz?`,
                          onCancel: () => {
                            setDraggedCat(prev => { 
                              const n = {...prev}; 
                              if(n[selectedDept]) { delete n[selectedDept][catId]; }
                              return n; 
                            });
                            setPendingConfirm(null);
                          },
                          onConfirm: () => {
                            setState(s => {
                              const existingSub = s.subBudgetMultipliers || {};
                              const existingDeptSub = existingSub[selectedDept] || {};
                              return {
                                ...s,
                                subBudgetMultipliers: {
                                  ...existingSub,
                                  [selectedDept]: {
                                    ...existingDeptSub,
                                    [catId]: val
                                  }
                                }
                              }
                            });
                            setDraggedCat(prev => { 
                              const n = {...prev}; 
                              if(n[selectedDept]) { delete n[selectedDept][catId]; }
                              return n; 
                            });
                            setPendingConfirm(null);
                          }
                        });
                      }}
                      onTouchEnd={(e) => {
                        if (!isBudgetAdjustmentOpen) return;
                        const val = parseInt((e.target as HTMLInputElement).value);
                        if (val === currentCatMulti) return;
                        
                        setPendingConfirm({
                          title: "Alt Kalem Değişikliği",
                          message: `${catInfo.name} ödenek oranını %${currentCatMulti} seviyesinden %${val} seviyesine çekiyorsunuz. Onaylıyor musunuz?`,
                          onCancel: () => {
                            setDraggedCat(prev => { 
                              const n = {...prev}; 
                              if(n[selectedDept]) { delete n[selectedDept][catId]; }
                              return n; 
                            });
                            setPendingConfirm(null);
                          },
                          onConfirm: () => {
                            setState(s => {
                              const existingSub = s.subBudgetMultipliers || {};
                              const existingDeptSub = existingSub[selectedDept] || {};
                              return {
                                ...s,
                                subBudgetMultipliers: {
                                  ...existingSub,
                                  [selectedDept]: {
                                    ...existingDeptSub,
                                    [catId]: val
                                  }
                                }
                              }
                            });
                            setDraggedCat(prev => { 
                              const n = {...prev}; 
                              if(n[selectedDept]) { delete n[selectedDept][catId]; }
                              return n; 
                            });
                            setPendingConfirm(null);
                          }
                        });
                      }}
                      className={`w-full accent-blue-500 ${catInfo.readonly || !isBudgetAdjustmentOpen ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {pendingConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <div className="flex items-center gap-4 text-orange-400 mb-4">
                <Icons.AlertTriangle size={32} />
                <h3 className="text-xl font-bold text-slate-100">{pendingConfirm.title}</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {pendingConfirm.message}
              </p>
              
              <div className="flex gap-3 justify-end mt-8">
                <button
                  onClick={pendingConfirm.onCancel}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors"
                >
                  İptal
                </button>
                <button
                  onClick={pendingConfirm.onConfirm}
                  className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-lg transition-colors"
                >
                  Onayla
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
