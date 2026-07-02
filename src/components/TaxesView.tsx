import React, { useState } from "react";
import { GameState } from "../types";
import { initialTaxes } from "../data/taxes";
import {
  calculateTaxRevenue,
  calculateSingleTaxRevenue,
} from "../utils/taxesUtils";
import * as Icons from "lucide-react";

interface TaxesViewProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

export function TaxesView({ state, setState }: TaxesViewProps) {
  const [pendingTaxChange, setPendingTaxChange] = useState<{
    id: string;
    newRate: number;
    name: string;
  } | null>(null);

  const formatMoney = (amount: number) => {
    return `₺${(amount / 1000000000).toFixed(2)} Milyar`;
  };

  const handleTaxChange = (id: string, newRate: number, name: string) => {
    const currentRate = state.taxRates[id] || 0;
    if (newRate - currentRate > 5) {
      setPendingTaxChange({ id, newRate, name });
    } else {
      applyTaxChange(id, newRate);
    }
  };

  const applyTaxChange = (
    id: string,
    newRate: number,
    penalty: boolean = false,
  ) => {
    setState((prev) => {
      const currentSupport = prev.publicSupport;
      let supportDrop = 0;
      if (penalty) {
        supportDrop = Math.max(1, (newRate - prev.taxRates[id]) * 0.5); // drop support on large tax hikes
      }
      return {
        ...prev,
        taxRates: {
          ...prev.taxRates,
          [id]: newRate,
        },
        publicSupport: Math.max(0, currentSupport - supportDrop),
        notifications: [
          ...prev.notifications,
          {
            id: Math.random().toString(),
            type: penalty ? "error" : "info",
            message: `${initialTaxes.find((t) => t.id === id)?.name} vergisi %${newRate} olarak güncellendi. ${penalty ? "Halk tepkili!" : ""}`,
          },
        ],
      };
    });
    setPendingTaxChange(null);
  };

  // Calculate total yearly tax revenue via Laffer curve formula
  const taxResults = calculateTaxRevenue(state.taxRates || {}, state);
  const currentPriceIndex = state.priceIndex || 1.0;
  let totalYearlyRevenue = taxResults.totalYearlyRevenue * currentPriceIndex;
  if (
    state.implementedPolicyIds &&
    state.implementedPolicyIds.includes("eko-1")
  ) {
    totalYearlyRevenue *= 0.9;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Icons.Calculator className="text-purple-400" />
            Vergi Düzenlemeleri
          </h2>
          <p className="text-slate-400 mt-1">
            Türkiye'nin 25 ana vergi kalemi ve devletin yıllık gelir
            projeksiyonu
          </p>
        </div>
        <div className="bg-purple-900/30 border border-purple-500/30 px-4 py-2 rounded-lg text-right">
          <div className="text-sm text-purple-200">
            Toplam Yıllık Vergi Geliri
          </div>
          <div className="text-xl font-bold text-purple-400">
            {formatMoney(totalYearlyRevenue)} / Yıl
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-blue-900/40 text-blue-400 rounded-lg">
            <Icons.TrendingUp size={24} />
          </div>
          <div>
            <div className="text-xs text-slate-400 uppercase font-medium">
              Vergi Uyum Oranı
            </div>
            <div className="text-xl font-bold text-slate-100">
              %{taxResults.taxComplianceRate}
            </div>
          </div>
        </div>
        <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-red-900/40 text-red-400 rounded-lg">
            <Icons.AlertTriangle size={24} />
          </div>
          <div>
            <div className="text-xs text-slate-400 uppercase font-medium">
              Kayıt Dışı Ekonomi
            </div>
            <div className="text-xl font-bold text-slate-100">
              %{taxResults.shadowEconomySize}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {initialTaxes
          .filter((tax) => state.implementedPolicyIds.includes(tax.id))
          .map((tax) => {
            const currentRate = state.taxRates[tax.id] || 0;
            const { projectedRevenue, isOverOptimal } =
              calculateSingleTaxRevenue(tax.id, currentRate);

            return (
              <div
                key={tax.id}
                className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-slate-200">{tax.name}</h3>
                    {isOverOptimal && (
                      <div
                        className="px-2 py-1 bg-red-900/40 border border-red-500/30 text-red-400 text-[10px] uppercase font-bold rounded-md flex items-center gap-1"
                        title="Laffer Eğrisi uyarısı: Vergi oranı optimum seviyeyi aştı. Uyum oranı düşüyor ve tahsilat azalıyor."
                      >
                        <Icons.TrendingDown size={12} />
                        Kayıt Dışı Riski
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 mb-4 h-8 line-clamp-2">
                    {tax.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end border-b border-slate-700 pb-3">
                    <div>
                      <div className="text-xs text-slate-500 uppercase tracking-wide font-medium">
                        Mevcut Oran
                      </div>
                      <div
                        className={`text-lg font-bold ${isOverOptimal ? "text-red-400" : "text-slate-300"}`}
                      >
                        %{currentRate}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-500 uppercase tracking-wide font-medium">
                        Yıllık Gelir Projeksiyonu
                      </div>
                      <div
                        className={`text-lg font-bold ${isOverOptimal ? "text-orange-400" : "text-emerald-400"}`}
                      >
                        {formatMoney(projectedRevenue)}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-xs text-slate-400 font-medium">
                        Oranı Değiştir
                      </label>
                      {pendingTaxChange?.id === tax.id && (
                        <span className="text-xs text-orange-400 font-bold animate-pulse">
                          Değişiklik Bekleniyor...
                        </span>
                      )}
                    </div>

                    <TaxSlider
                      tax={tax}
                      currentRate={currentRate}
                      onChange={(val) => handleTaxChange(tax.id, val, tax.name)}
                    />
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {pendingTaxChange && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-red-900/50 p-6 rounded-2xl max-w-md w-full shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center gap-3 text-red-400 mb-4">
              <Icons.AlertTriangle size={32} />
              <h3 className="text-xl font-bold">Yüksek Vergi Artışı Uyarı</h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-6">
              <strong className="text-slate-100">
                {pendingTaxChange.name}
              </strong>{" "}
              oranını %5'ten daha fazla arttırarak{" "}
              <strong className="text-red-400">
                %{pendingTaxChange.newRate}
              </strong>{" "}
              yapmak istiyorsunuz.
              <br />
              <br />
              Halk buna öfkelenebilir ve hükûmetinizin halk desteği ciddi
              şekilde düşebilir. Yine de yükseltmek ister misiniz?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setPendingTaxChange(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors font-medium"
              >
                Hayır, İptal Et
              </button>
              <button
                onClick={() =>
                  applyTaxChange(
                    pendingTaxChange.id,
                    pendingTaxChange.newRate,
                    true,
                  )
                }
                className="px-4 py-2 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600/40 hover:text-red-300 transition-colors font-bold"
              >
                Evet, Yükselt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TaxSlider({
  tax,
  currentRate,
  onChange,
}: {
  tax: any;
  currentRate: number;
  onChange: (val: number) => void;
}) {
  const [val, setVal] = useState(currentRate);

  React.useEffect(() => {
    setVal(currentRate);
  }, [currentRate]);

  const projectedRevenue = val * tax.baseRevenuePerPercent;
  const currentRevenue = currentRate * tax.baseRevenuePerPercent;
  const diff = projectedRevenue - currentRevenue;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <input
          type="range"
          min="0"
          max={tax.maxRate}
          value={val}
          onChange={(e) => setVal(parseInt(e.target.value))}
          className="w-full accent-purple-500 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
        />
        <span className="text-sm font-bold text-slate-300 w-12 text-right">
          %{val}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div
          className={`text-xs font-semibold ${diff > 0 ? "text-emerald-400" : diff < 0 ? "text-red-400" : "text-slate-500"}`}
        >
          {diff > 0 ? "+" : ""}
          {(diff / 1000000000).toFixed(2)} Milyar $ {diff !== 0 && "fark"}
        </div>
        {val !== currentRate && (
          <button
            onClick={() => onChange(val)}
            className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded shadow-sm transition-colors"
          >
            Uygula
          </button>
        )}
      </div>
    </div>
  );
}
