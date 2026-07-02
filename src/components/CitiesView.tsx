import React, { useState, useMemo } from "react";
import { GameState } from "../types";
import TurkeyMap, { CityType } from "turkey-map-react";
import { MapPin, Users, TrendingUp, Briefcase, Plane, ShieldAlert, HeartPulse, Filter } from "lucide-react";
import { CityDetailModal } from "./CityDetailModal";
import { generateCityData, getCityMetric } from "../utils/cityDataGenerator";

interface CitiesViewProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

export function CitiesView({ state, setState }: CitiesViewProps) {
  const [selectedCity, setSelectedCity] = useState<CityType | null>(null);
  const [hoveredCity, setHoveredCity] = useState<CityType | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeLayer, setActiveLayer] = useState<string>("none");

  const layers = [
    { id: "none", label: "Varsayılan", icon: MapPin },
    { id: "population", label: "Nüfus", icon: Users },
    { id: "gdp", label: "GSYH", icon: TrendingUp },
    { id: "unemployment", label: "İşsizlik", icon: Briefcase },
    { id: "migration", label: "Net Göç", icon: Plane },
    { id: "crime", label: "Suç Oranı", icon: ShieldAlert },
    { id: "welfare", label: "Refah Seviyesi", icon: HeartPulse },
  ];

  const layerStats = useMemo(() => {
    if (activeLayer === "none") return null;
    
    const values = Array.from({ length: 81 }, (_, i) => {
      const plate = i + 1;
      return { plate, value: getCityMetric(plate, state, activeLayer) };
    });

    const min = Math.min(...values.map(v => v.value));
    const max = Math.max(...values.map(v => v.value));

    return { min, max, values };
  }, [activeLayer, state]);

  const getCityColor = (city: CityType) => {
    if (activeLayer === "none" || !layerStats) return undefined;
    
    const stat = layerStats.values.find(v => v.plate === city.plateNumber);
    if (!stat) return undefined;

    // Normalize value between 0 and 1
    const normalized = layerStats.max > layerStats.min 
      ? (stat.value - layerStats.min) / (layerStats.max - layerStats.min)
      : 0;

    // We want a gradient. Let's use red for most, but maybe different colors for different layers.
    // Nüfus/GSYH: Yellow to Red
    // İşsizlik/Suç: Light Red to Dark Red
    // Migration: Red (negative) to Green (positive)
    
    if (activeLayer === "population" || activeLayer === "gdp") {
      // Yüksek değerler için kırmızı (azalan yeşil), düşük değerler için sarı
      // Sarı: rgb(239, 220, 30) -> Kırmızı: rgb(239, 0, 30)
      const g = Math.floor(220 * (1 - normalized));
      return `rgb(239, ${g}, 30)`;
    } else if (activeLayer === "migration") {
      if (stat.value < 0) {
        const negNorm = stat.value / layerStats.min; // 0 to 1
        return `rgba(239, 68, 68, ${0.2 + negNorm * 0.8})`; // Red
      } else {
        const posNorm = layerStats.max > 0 ? stat.value / layerStats.max : 0;
        return `rgba(34, 197, 94, ${0.2 + posNorm * 0.8})`; // Green
      }
    } else if (activeLayer === "unemployment" || activeLayer === "crime") {
      return `rgba(239, 68, 68, ${0.1 + normalized * 0.9})`; // Red gradient
    } else if (activeLayer === "welfare") {
      return `rgba(16, 185, 129, ${0.1 + normalized * 0.9})`; // Emerald gradient
    } else {
      return `rgba(59, 130, 246, ${0.1 + normalized * 0.9})`; // Blue gradient
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
    const target = e.target as HTMLElement;
    if (target.tagName !== 'path') {
      setHoveredCity(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <MapPin className="text-blue-400" />
            Türkiye Haritası
          </h2>
          <p className="text-slate-400 mt-1">İl bazında istatistiksel görünümler</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto pb-2 md:pb-0">
          <div className="flex flex-wrap items-center gap-2 bg-slate-800/50 p-1.5 rounded-xl border border-slate-700/50">
            <div className="px-2 text-slate-500">
              <Filter size={16} />
            </div>
            {layers.map(layer => {
              const Icon = layer.icon;
              const isActive = activeLayer === layer.id;
              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayer(layer.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive 
                      ? "bg-blue-600 text-white shadow" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                  }`}
                >
                  <Icon size={14} />
                  {layer.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {activeLayer !== "none" && layerStats && (
          <style>
            {`
              ${layerStats.values.map(stat => {
                const color = getCityColor({ plateNumber: stat.plate } as CityType);
                if (!color) return "";
                return `
                  g[data-plakakodu="${stat.plate}"] path {
                    fill: ${color} !important;
                    transition: fill 0.3s ease;
                  }
                  g[data-plakakodu="${stat.plate}"]:hover path {
                    fill: #ef4444 !important;
                  }
                `;
              }).join("")}
            `}
          </style>
        )}
        <div 
          className="bg-slate-800/50 p-4 border border-slate-700/50 rounded-2xl relative min-h-[500px] lg:min-h-[650px] flex items-center justify-center overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredCity(null)}
        >
          <div className="w-full h-full flex items-center justify-center pt-8 pb-4 [&_#svg-turkiye-haritasi-container]:w-full [&_#svg-turkiye-haritasi-container]:max-w-[950px] [&_svg#svg-turkiye-haritasi]:w-full [&_svg#svg-turkiye-haritasi]:h-auto [&_svg#svg-turkiye-haritasi]:scale-[1.02] lg:[&_svg#svg-turkiye-haritasi]:scale-[1.12] [&_svg#svg-turkiye-haritasi]:transition-transform [&_svg#svg-turkiye-haritasi]:duration-500">
            <TurkeyMap
              hoverable={true}
              showTooltip={false}
              onHover={(city) => setHoveredCity(city)}
              onClick={(city) => setSelectedCity(city)}
              customStyle={{
                idleColor: "#7f1d1d",
                hoverColor: "#ef4444",
              }}
            />
          </div>
        </div>
      </div>

      {hoveredCity && (
        <div 
          className="fixed z-50 pointer-events-none bg-slate-900/95 backdrop-blur text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700/50 animate-in fade-in zoom-in duration-200"
          style={{ left: mousePos.x + 16, top: mousePos.y - 32 }}
        >
          <div className="font-bold text-lg">{hoveredCity.name}</div>
          {activeLayer !== "none" && layerStats && (
            <div className="mt-1 text-sm font-medium text-slate-300 border-t border-slate-700/50 pt-1">
              {layers.find(l => l.id === activeLayer)?.label}: {" "}
              <span className="text-red-400">
                {(() => {
                  const val = layerStats.values.find(v => v.plate === hoveredCity.plateNumber)?.value || 0;
                  if (activeLayer === "population") return val.toLocaleString("tr-TR");
                  if (activeLayer === "gdp") {
                    if (val >= 1e12) return `₺${(val / 1e12).toFixed(2)} Trilyon`;
                    if (val >= 1e9) return `₺${(val / 1e9).toFixed(2)} Milyar`;
                    return `₺${(val / 1e6).toFixed(2)} Milyon`;
                  }
                  if (activeLayer === "migration") return (val > 0 ? "+" : "") + val.toLocaleString("tr-TR") + " bin";
                  if (activeLayer === "unemployment" || activeLayer === "crime") return val.toFixed(1);
                  if (activeLayer === "welfare") return val.toFixed(3);
                  return val;
                })()}
              </span>
            </div>
          )}
        </div>
      )}

      {selectedCity && (
        <CityDetailModal 
          city={selectedCity} 
          data={generateCityData(selectedCity, state)} 
          onClose={() => setSelectedCity(null)} 
          state={state}
          setState={setState}
        />
      )}
    </div>
  );
}

