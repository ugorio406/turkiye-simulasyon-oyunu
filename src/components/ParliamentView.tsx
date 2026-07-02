import React, { useState, useMemo, useEffect } from "react";
import { initialPolicies, getPolicyCost } from "../data/policies";
import { initialTaxes } from "../data/taxes";
import { Policy, GameState } from "../types";
import * as Icons from "lucide-react";
import {
  generateWorkerNewspaperNews,
  generateDoguNewspaperNews,
} from "../game/newsGenerators";

interface ParliamentViewProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

export function ParliamentView({ state, setState }: ParliamentViewProps) {
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [activeTab, setActiveTab] = useState<
    "all" | "implemented" | "available"
  >("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("Tümü");
  const [sortBy, setSortBy] = useState<"default" | "highIncome" | "highExpense">("default");
  const [costFilter, setCostFilter] = useState<"all" | "income" | "expense">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, selectedCategory, sortBy, costFilter, searchQuery]);

  const sortedCategories = [
    ...Array.from(new Set([...initialPolicies.map((p) => p.category), "Siyasi"])).sort((a, b) => a.localeCompare(b, "tr-TR"))
  ];
  const categories = [
    "Tümü",
    ...sortedCategories
  ];

  // Parliament Composition
  const totalSeats = state.lastElectionResults?.appliedMeclisUyeSayisi || 600;

  const results = state.lastElectionResults || {
    iktidar: 45,
    cumhuriyet: 32,
    milliyetci: 23,
  };
  const baraj = state.politicalLaws?.secimBaraji ?? 7;

  let iktidarRate = results.iktidar >= baraj ? results.iktidar : 0;
  let anamuhalefetRate = results.cumhuriyet >= baraj ? results.cumhuriyet : 0;
  let ucuncuRate = results.milliyetci >= baraj ? results.milliyetci : 0;

  const totalValidRate = iktidarRate + anamuhalefetRate + ucuncuRate;
  
  let iktidarSeats = results.iktidarSeats ?? 0;
  let anamuhalefetSeats = results.cumhuriyetSeats ?? 0;
  let ucuncuSeats = results.milliyetciSeats ?? 0;
  let digerSeats = results.digerSeats ?? 0;

  if (results.iktidarSeats === undefined) {
    if (totalValidRate > 0) {
      const system = state.politicalLaws?.secimSistemi || "D'Hondt";
      let iMultiplier = 1;
      let aMultiplier = 1;
      let uMultiplier = 1;

      // Simulate system effects on seat distribution
      if (system === "D'Hondt") {
        // Favors the largest party slightly
        iMultiplier = 1.05;
        aMultiplier = 0.98;
        uMultiplier = 0.95;
      } else if (system === "Dar Bölge") {
        // Heavily favors the largest party
        iMultiplier = 1.20;
        aMultiplier = 0.90;
        uMultiplier = 0.70;
      } else if (system === "Daraltılmış Bölge") {
        iMultiplier = 1.10;
        aMultiplier = 0.95;
        uMultiplier = 0.85;
      } // Nispi Temsil is 1.0 for all

      const iRaw = iktidarRate * iMultiplier;
      const aRaw = anamuhalefetRate * aMultiplier;
      const uRaw = ucuncuRate * uMultiplier;
      const totalRaw = iRaw + aRaw + uRaw;

      iktidarSeats = Math.round((iRaw / totalRaw) * totalSeats);
      anamuhalefetSeats = Math.round((aRaw / totalRaw) * totalSeats);
      ucuncuSeats = Math.round((uRaw / totalRaw) * totalSeats);
      digerSeats = totalSeats - (iktidarSeats + anamuhalefetSeats + ucuncuSeats);
      
      // Ensure no negative diger seats due to rounding
      if (digerSeats < 0) {
        if (iktidarSeats > anamuhalefetSeats) iktidarSeats += digerSeats;
        else anamuhalefetSeats += digerSeats;
        digerSeats = 0;
      }
    } else {
      // If no one passes the threshold (unlikely), give all to diger?
      digerSeats = totalSeats;
    }
  }

  const parties = [
    {
      id: "iktidar",
      name: "İktidar Partisi",
      seats: iktidarSeats,
      percentage: parseFloat(results.iktidar.toFixed(1)),
      color: "bg-orange-500",
    },
    {
      id: "anamuhalefet",
      name: "Ana Muhalefet",
      seats: anamuhalefetSeats,
      percentage: parseFloat(results.cumhuriyet.toFixed(1)),
      color: "bg-red-500",
    },
    {
      id: "ucuncu",
      name: "3. Parti",
      seats: ucuncuSeats,
      percentage: parseFloat(results.milliyetci.toFixed(1)),
      color: "bg-purple-500",
    },
  ];

  if (digerSeats > 0) {
    parties.push({
      id: "diger",
      name: "Diğer / Bağımsız",
      seats: digerSeats,
      percentage: parseFloat(Math.max(0, 100 - (results.iktidar + results.cumhuriyet + results.milliyetci)).toFixed(1)),
      color: "bg-slate-500",
    });
  }

  // Render a simple semi-circle or dots for seats
  // We'll use a visual representation of dots
  const renderSeats = () => {
    let seats = [];
    let currentPartyIdx = 0;
    let seatsDrawnForParty = 0;

    // We'll draw rings for a semi-circle parliament.
    // 600 seats -> distribute across 10 rings.
    // Inner ring to outer ring seats distribution.
    const rings = [30, 40, 50, 60, 65, 70, 75, 80, 85, 45]; // Total: 600

    let globalIndex = 0;

    for (let r = 0; r < rings.length; r++) {
      const seatsInRing = rings[r];
      // Radius from an arbitrary center
      const radius = 100 + r * 15;

      for (let s = 0; s < seatsInRing; s++) {
        if (seatsDrawnForParty >= parties[currentPartyIdx].seats) {
          currentPartyIdx++;
          seatsDrawnForParty = 0;
        }

        const party = parties[currentPartyIdx];

        // Angle from Pi (left) to 0 (right)
        const angle = Math.PI - (s / (seatsInRing - 1)) * Math.PI;

        const x = 300 + radius * Math.cos(angle);
        const y = 280 - radius * Math.sin(angle); // 280 is bottom

        seats.push(
          <circle
            key={globalIndex}
            cx={x}
            cy={y}
            r={4}
            className={`fill-current ${party.color.replace("bg-", "text-")}`}
            opacity="0.85"
          >
            <title>{party.name}</title>
          </circle>,
        );

        seatsDrawnForParty++;
        globalIndex++;
      }
    }

    return (
      <div className="flex justify-center w-full">
        <svg
          viewBox="0 0 600 300"
          className="w-full max-w-xl h-auto drop-shadow-md"
        >
          {seats}
        </svg>
      </div>
    );
  };

  const allStatePolicies = useMemo(() => {
    return initialPolicies.map((p) => {
      if (state.implementedPolicyIds.includes(p.id)) {
        return { ...p, isImplemented: true, type: "Mevcut" as const };
      }
      return { ...p, isImplemented: false, type: "Yeni" as const };
    });
  }, [state.implementedPolicyIds]);

  const currentPriceIndex = state.priceIndex || 1.0;

  const getInflatedPolicyCost = (id: string) => {
    const baseCost = getPolicyCost(id) * currentPriceIndex;
    const fundingRatio = (state.policyFundingLevels?.[id] ?? 100) / 100;
    return baseCost * fundingRatio;
  };

  const filteredPolicies = useMemo(() => {
    let filtered = allStatePolicies.filter((p) => {
      if (selectedCategory !== "Tümü" && p.category !== selectedCategory)
        return false;
      if (activeTab === "implemented" && !p.isImplemented) return false;
      if (activeTab === "available" && p.isImplemented) return false;
      
      const cost = getInflatedPolicyCost(p.id);
      if (costFilter === "income" && cost > 0) return false;
      if (costFilter === "expense" && cost < 0) return false;

      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        if (
          !p.title.toLowerCase().includes(query) &&
          !p.description.toLowerCase().includes(query)
        ) {
          return false;
        }
      }
      
      return true;
    });

    if (sortBy === "highIncome") {
      filtered.sort((a, b) => getInflatedPolicyCost(a.id) - getInflatedPolicyCost(b.id)); // Negative means income, so lowest value first
    } else if (sortBy === "highExpense") {
      filtered.sort((a, b) => getInflatedPolicyCost(b.id) - getInflatedPolicyCost(a.id)); // Highest value first
    } else {
      filtered.sort((a, b) => a.title.localeCompare(b.title, 'tr-TR'));
    }

    return filtered;
  }, [allStatePolicies, activeTab, selectedCategory, sortBy, costFilter, searchQuery, currentPriceIndex]);

  const totalPages = Math.ceil(filteredPolicies.length / itemsPerPage);
  const paginatedPolicies = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredPolicies.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredPolicies, currentPage]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row items-baseline md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Meclis Genel Kurulu
          </h2>
          <p className="text-slate-400 mt-1">
            Yasama faaliyetleri ve meclis aritmetiği
          </p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-slate-200 mb-6 text-center">
          Meclis Dağılımı
        </h3>
        {renderSeats()}

        <div className="flex justify-center gap-6 mt-6">
          {parties.map((p) => (
            <div key={p.id} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded ${p.color}`}></div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-200">
                  {p.name}
                </span>
                <span className="text-xs text-slate-400">
                  %{p.percentage} ({p.seats} MV)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-6">
        <div className="flex flex-col gap-4 w-full">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Icons.Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Yasa veya politika ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2.5 outline-none"
            />
          </div>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 w-full">
            <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800 overflow-x-auto max-w-full">
              {[
                { id: "all", label: "Tüm Politikalar" },
                { id: "implemented", label: "Mevcut Yasalar" },
                { id: "available", label: "Yeni Tasarılar" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`whitespace-nowrap px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-slate-800 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 w-full lg:w-auto">
              <select
                value={costFilter}
                onChange={(e) => setCostFilter(e.target.value as any)}
                className="bg-slate-900 border border-slate-800 text-slate-300 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:w-auto p-2.5 outline-none whitespace-nowrap min-w-[200px]"
              >
                <option value="all">Bütçe: Tümü</option>
                <option value="income">Sadece Gelir Getirenler</option>
                <option value="expense">Sadece Gider Yapanlar</option>
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-900 border border-slate-800 text-slate-300 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:w-auto p-2.5 outline-none whitespace-nowrap min-w-[200px]"
              >
                <option value="default">Sıralama: Varsayılan</option>
                <option value="highIncome">En Yüksek Gelir (Önce)</option>
                <option value="highExpense">En Yüksek Gider (Önce)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pb-2 w-full">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                  selectedCategory === category
                    ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/30"
                    : "bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:bg-slate-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {selectedCategory === "Siyasi" && activeTab !== "available" && (
          <div className="mb-8 pb-8">
            <PoliticalLawsSection state={state} setState={setState} parties={parties} getCost={getInflatedPolicyCost} extraPolicies={paginatedPolicies} onSelectPolicy={setSelectedPolicy} />
          </div>
        )}

        {!(selectedCategory === "Siyasi" && activeTab !== "available") && (
        <>
          {selectedCategory === "Siyasi" && (
             <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
               <Icons.FileText className="w-6 h-6 text-indigo-400" />
               Diğer Siyasi Tasarılar ve Yasalar
             </h3>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {paginatedPolicies.map((policy) => (
              <PolicyCard
                key={policy.id}
                policy={policy}
                onClick={() => setSelectedPolicy(policy)}
                getCost={getInflatedPolicyCost}
                state={state}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors border border-slate-700"
              >
                Önceki
              </button>
              <span className="text-slate-400 font-medium">
                Sayfa {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors border border-slate-700"
              >
                Sonraki
              </button>
            </div>
          )}

          {filteredPolicies.length === 0 && selectedCategory !== "Siyasi" && (
            <div className="text-center py-12 bg-slate-900/50 rounded-xl border border-slate-800">
              <Icons.FilterX className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-300">
                Politika Bulunamadı
              </h3>
              <p className="text-slate-500 mt-1">
                Seçili filtrelere uygun politika bulunmuyor.
              </p>
            </div>
          )}
        </>
        )}
      </div>

      {selectedPolicy && (
        <VotingModal
          policy={selectedPolicy}
          onClose={() => setSelectedPolicy(null)}
          state={state}
          setState={setState}
          parties={parties}
          getCost={getInflatedPolicyCost}
        />
      )}
    </div>
  );
}

interface PolicyCardProps {
  policy: Policy;
  onClick: () => void;
  getCost: (id: string) => number;
  state: GameState;
}

const PolicyCard: React.FC<PolicyCardProps> = ({
  policy,
  onClick,
  getCost,
  state,
}) => {
  // @ts-ignore
  const Icon = Icons[policy.iconName || "FileText"] || Icons.FileText;

  // Calculate dynamic supports
  let hash = 0;
  for (let i = 0; i < policy.id.length; i++) hash += policy.id.charCodeAt(i);
  const seedPublic = hash + state.currentDate.getFullYear() * 13;
  const publicSupportForPolicy = Math.floor(
    (Math.sin(seedPublic) * 0.5 + 0.5) * 80 + 10,
  );

  const fundingLevel = state.policyFundingLevels?.[policy.id] ?? 100;
  const currentCost = getCost(policy.id);

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden group cursor-pointer p-5 rounded-xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${policy.isImplemented ? "bg-blue-900/20 border-blue-900/50 hover:border-blue-500/50" : "bg-slate-800/80 border-slate-700 hover:border-slate-500"}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div
          className={`p-3 rounded-lg ${policy.isImplemented ? "bg-blue-900/40 text-blue-400" : "bg-slate-700/50 text-slate-300"}`}
        >
          <Icon size={24} strokeWidth={1.5} />
        </div>
        <div className="flex gap-2 items-center flex-wrap justify-end">
          {policy.isImplemented && fundingLevel !== 100 && (
             <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 rounded ring-1 ring-inset ring-amber-500/20">
               %{fundingLevel} Bütçe
             </span>
          )}
          {policy.conflictsWith && policy.conflictsWith.length > 0 && (
            <div
              className="text-red-400/80"
              title="Bu yasa mevcut politikalarla çelişir"
            >
              <Icons.AlertTriangle size={16} />
            </div>
          )}
          {policy.type === "Yeni" && !policy.isImplemented && (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 rounded ring-1 ring-inset ring-emerald-500/20">
              YENİ
            </span>
          )}
          <span
            className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded ring-1 ring-inset ${policy.isImplemented ? "bg-blue-500/10 text-blue-400 ring-blue-500/20" : "bg-slate-500/10 text-slate-400 ring-slate-500/20"}`}
          >
            {policy.category}
          </span>
        </div>
      </div>

      <h3 className="font-semibold text-slate-100 mb-2 line-clamp-2 leading-tight">
        {policy.title}
      </h3>
      <p className="text-sm text-slate-400 line-clamp-3 mb-4">
        {policy.description}
      </p>

      <div className="flex justify-between items-center mt-auto border-t border-slate-700/50 pt-3">
        <div
          className={`text-xs font-bold flex items-center gap-1 ${currentCost > 0 ? "text-red-400" : "text-emerald-400"}`}
        >
          <Icons.CircleDollarSign size={14} />₺
          {(Math.abs(currentCost) / 1000000000).toFixed(2)}Mr
          {policy.costType === "Tek Seferlik" ? " (Tek)" : "/Yıl"}
        </div>
        <div
          className={`text-xs font-bold flex items-center gap-1 ${publicSupportForPolicy >= 50 ? "text-emerald-400" : "text-amber-400"}`}
        >
          <Icons.Users size={14} />%{publicSupportForPolicy}
        </div>
      </div>
    </div>
  );
};

function VotingModal({
  policy,
  onClose,
  state,
  setState,
  parties,
  getCost,
}: {
  policy: Policy;
  onClose: () => void;
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
  parties: any[];
  getCost: (id: string) => number;
}) {
  // @ts-ignore
  const Icon = Icons[policy.iconName || "FileText"] || Icons.FileText;

  const [isVoting, setIsVoting] = useState(false);
  const [voteProgress, setVoteProgress] = useState(0); // 0 to 100
  const [voteResult, setVoteResult] = useState<{
    yesVotes: number;
    noVotes: number;
    passed: boolean;
  } | null>(null);

  const initialFunding = state.policyFundingLevels?.[policy.id] ?? 100;
  const [targetFunding, setTargetFunding] = useState(initialFunding);
  const initialSetting = state.policySettings?.[policy.id] ?? policy.sliderConfig?.defaultValue ?? 1;
  const [targetSetting, setTargetSetting] = useState(initialSetting);

  const isModifying = policy.isImplemented && (
    (policy.costType !== "Tek Seferlik" && targetFunding !== initialFunding) ||
    (policy.sliderConfig && targetSetting !== initialSetting)
  );

  // Calculate dynamic supports
  let hash = 0;
  for (let i = 0; i < policy.id.length; i++) hash += policy.id.charCodeAt(i);
  const seedPublic = hash + state.currentDate.getFullYear() * 13;
  const publicSupportForPolicy = Math.floor(
    (Math.sin(seedPublic) * 0.5 + 0.5) * 80 + 10,
  );

  const seedParl = hash + state.currentDate.getFullYear() * 17;
  const parliamentSupport = Math.floor(
    (Math.sin(seedParl) * 0.5 + 0.5) * 60 + 20,
  );

  const getPartyReasoning = (actionType: "enact" | "repeal") => {
    let baseChance = parliamentSupport * 0.6 + state.publicSupport * 0.4;
    if (actionType === "repeal") baseChance = 100 - baseChance;

    // Ana Muhalefet
    let anaReason = "";
    let anaChance = baseChance - 10;
    if (policy.alignment === "Sol") {
      anaChance += 25;
      anaReason =
        "Ana Muhalefet sol/sosyal demokrat politikalara sıcak bakıyor.";
    } else if (policy.alignment === "Sağ") {
      anaChance -= 25;
      anaReason = "Ana Muhalefet sağ/muhafazakar politikalara mesafeli.";
    } else {
      anaReason =
        "Ana Muhalefet tasarıya nötr yaklaşıyor, kutuplaşma belirleyici.";
    }

    if (actionType === "repeal") {
      anaReason = "Mevcut yasanın iptali muhalefetin genel tutumuna bağlı.";
    }

    // 3. Parti
    let thirdReason = "";
    let thirdChance = baseChance;
    if (policy.alignment === "Sağ") {
      thirdChance += 20;
      thirdReason =
        "3. Parti muhafazakar/milliyetçi politikalara destek veriyor.";
    } else if (policy.alignment === "Sol") {
      thirdChance -= 20;
      thirdReason = "3. Parti sol politikalara genellikle karşı çıkıyor.";
    } else {
      thirdReason = "3. Parti pragmatik bir yaklaşımla değerlendiriyor.";
    }

    if (actionType === "repeal") {
      thirdReason =
        "3. Parti yasanın iptali için kendi tabanının hassasiyetlerini gözetiyor.";
    }

    return {
      ana: { chance: Math.max(0, Math.min(100, anaChance)), reason: anaReason },
      third: {
        chance: Math.max(0, Math.min(100, thirdChance)),
        reason: thirdReason,
      },
    };
  };

  const reasoning = getPartyReasoning(
    policy.isImplemented ? (isModifying ? "enact" : "repeal") : "enact",
  );

  const calculateVotes = (actionType: "enact" | "repeal" | "modify") => {
    let yesVotes = 0;
    let noVotes = 0;

    const iktidarSeats = parties.find(p => p.id === 'iktidar')?.seats || 270;
    const anaMuhalefetSeats = parties.find(p => p.id === 'anamuhalefet')?.seats || 192;
    const thirdPartySeats = parties.find(p => p.id === 'ucuncu')?.seats || 138;
    const digerSeats = parties.find(p => p.id === 'diger')?.seats || 0;

    // We (İktidar) always vote YES for our own proposals.
    yesVotes += iktidarSeats;

    // Base chance depends on Parliament's general view + overall government public support
    let baseChance = parliamentSupport * 0.6 + state.publicSupport * 0.4;
    if (actionType === "repeal") baseChance = 100 - baseChance;
    if (actionType === "modify") baseChance = 50 + (state.publicSupport * 0.5); // Modification is usually easier if popular

    // Ana Muhalefet
    let anaMuhalefetChance = baseChance - 10; // Naturally slightly opposed to ruling party
    if (policy.alignment === "Sol") anaMuhalefetChance += 25;
    if (policy.alignment === "Sağ") anaMuhalefetChance -= 25;

    const anaYesPercentage = Math.max(
      0,
      Math.min(100, anaMuhalefetChance + (Math.random() * 20 - 10)),
    );
    const anaYes = Math.round(anaMuhalefetSeats * (anaYesPercentage / 100));
    yesVotes += anaYes;
    noVotes += anaMuhalefetSeats - anaYes;

    // 3. Parti
    let thirdPartyChance = baseChance;
    if (policy.alignment === "Sağ") thirdPartyChance += 20;
    if (policy.alignment === "Sol") thirdPartyChance -= 20;

    const thirdYesPercentage = Math.max(
      0,
      Math.min(100, thirdPartyChance + (Math.random() * 20 - 10)),
    );
    const thirdYes = Math.round(thirdPartySeats * (thirdYesPercentage / 100));
    yesVotes += thirdYes;
    noVotes += thirdPartySeats - thirdYes;
    
    // Diğer (random distribution based on baseChance)
    if (digerSeats > 0) {
      const digerYesPercentage = Math.max(0, Math.min(100, baseChance + (Math.random() * 40 - 20)));
      const digerYes = Math.round(digerSeats * (digerYesPercentage / 100));
      yesVotes += digerYes;
      noVotes += digerSeats - digerYes;
    }

    return { yesVotes, noVotes, total: 600, passed: yesVotes >= 301 };
  };

  const startVote = (actionType: "enact" | "repeal" | "modify") => {
    setIsVoting(true);
    setVoteProgress(0);
    const result = calculateVotes(actionType);
    setVoteResult(result);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setVoteProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => applyVoteResult(result, actionType), 1500);
      }
    }, 100);
  };

  const applyVoteResult = (
    result: { yesVotes: number; noVotes: number; passed: boolean },
    actionType: "enact" | "repeal" | "modify",
  ) => {
    if (result.passed) {
      setState((prev) => {
        let newImplementedIds = [...prev.implementedPolicyIds];
        let newImplementedDates = { ...(prev.implementedPolicyDates || {}) };
        let newNotifications = [...(prev.notifications || [])];
        let newPolicyFundingLevels = { ...(prev.policyFundingLevels || {}) };
        let newPolicySettings = { ...(prev.policySettings || {}) };
        let newReserves = prev.reserves !== undefined ? prev.reserves : 145.0;
        let newTaxRates = prev.taxRates;
        let newBudget = prev.budget;
        let newInternalDebt = prev.internalDebt;

        if (actionType === "modify") {
          let updatedMsg = "";
          if (targetFunding !== initialFunding) {
            newPolicyFundingLevels[policy.id] = targetFunding;
            updatedMsg = `"${policy.title}" politikasının bütçesi %${targetFunding} olarak güncellenmesi`;
          }
          if (policy.sliderConfig && targetSetting !== initialSetting) {
            newPolicySettings[policy.id] = targetSetting;
            updatedMsg = `"${policy.title}" - ${policy.sliderConfig.title}: ${policy.sliderConfig.labels[targetSetting] || targetSetting} olarak güncellenmesi`;
          }

          newNotifications.push({
            id: `vote-${Date.now()}`,
            title: "Düzenleme Meclisten Geçti!",
            message: `${updatedMsg} ${result.yesVotes} KABUL oyu ile meclisten geçti.`,
            type: "success",
            impact: "high",
            sentiment: "positive",
            source: "Meclis",
          });
        } else if (actionType === "enact" && policy.id.startsWith("LAW_CHANGE_")) {
          const parts = policy.id.split("_");
          const lawKey = parts[2];
          let lawVal: any = parts.slice(3).join("_");
          if (!isNaN(lawVal) && lawKey !== "secimSistemi") {
            lawVal = lawVal.includes(".") ? parseFloat(lawVal) : parseInt(lawVal, 10);
          }

          let newPoliticalLaws = { 
            ...(prev.politicalLaws || {
              genelSecimSuresi: 5,
              yerelSecimSuresi: 5,
              meclisUyeSayisi: 600,
              cumhurbaskaniDonemSiniri: 2,
              secimBaraji: 7,
              secmeYasi: 18,
              secilmeYasi: 18,
              partiHazineYardimiBaraji: 3,
              partiHazineYardimiMiktari: 4,
              secimSistemi: "D'Hondt"
            })
          };
          
          if (lawKey === "secmeVeSecilme") {
            const [secme, secilme] = lawVal.split("-").map(Number);
            newPoliticalLaws.secmeYasi = secme;
            newPoliticalLaws.secilmeYasi = secilme;
          } else if (lawKey === "hazineYardimi") {
            const [baraj, miktar] = lawVal.split("-").map(Number);
            newPoliticalLaws.partiHazineYardimiBaraji = baraj;
            newPoliticalLaws.partiHazineYardimiMiktari = miktar;
          } else {
            (newPoliticalLaws as any)[lawKey] = lawVal;
          }

          newNotifications.push({
            id: `vote-${Date.now()}`,
            title: "Yasa Değişikliği Meclisten Geçti!",
            message: `"${policy.title}" ${result.yesVotes} KABUL oyu ile meclisten geçti.`,
            type: "success",
            impact: "high",
            sentiment: "positive",
            source: "Meclis",
          });

          return {
            ...prev,
            politicalLaws: newPoliticalLaws as NonNullable<GameState['politicalLaws']>,
            notifications: newNotifications
          };
        } else if (actionType === "enact") {
          newImplementedIds.push(policy.id);
          newImplementedDates[policy.id] = new Date(prev.currentDate).toISOString();
          
          if (policy.sliderConfig) {
            newPolicySettings[policy.id] = targetSetting;
          }
          
          if (policy.costType === "Tek Seferlik") {
            const cost = getCost(policy.id);
            if (cost > 0) {
              if (newBudget >= cost) {
                newBudget -= cost;
              } else {
                newInternalDebt += cost;
              }
            } else {
              newBudget += Math.abs(cost);
            }
          }

          newNotifications.push({
            id: `vote-${Date.now()}`,
            title: "Meclisten Geçti!",
            message: `"${policy.title}" meclis genel kurulunda ${result.yesVotes} KABUL oyu ile kabul edildi.`,
            type: "success",
            impact: "high",
            sentiment: "positive",
            source: "Meclis",
          });

          const newspaperNews = generateWorkerNewspaperNews(policy, "enact");
          if (newspaperNews) newNotifications.push(newspaperNews);
          const doguNews = generateDoguNewspaperNews(policy, "enact");
          if (doguNews) newNotifications.push(doguNews);

          if (policy.id === "eko-1") {
            newNotifications.push({
              id: Math.random().toString(),
              message: `BÜYÜK ÖZELLEŞTİRME: Ülkeye 15 Milyar Dolar sıcak para (FDI) girdi!`,
              type: "success",
            });
            newReserves += 15.0;
          }

          // Remove conflicting
          if (policy.conflictsWith && policy.conflictsWith.length > 0) {
            policy.conflictsWith.forEach((conflictId) => {
              const index = newImplementedIds.indexOf(conflictId);
              if (index > -1) {
                newImplementedIds.splice(index, 1);
                delete newImplementedDates[conflictId];
                const confPol = initialPolicies.find(
                  (cp) => cp.id === conflictId,
                );
                if (confPol) {
                  newNotifications.push({
                    id: Math.random().toString(),
                    message: `Çakışma nedeniyle iptal edildi: ${confPol.title}`,
                    type: "info",
                  });
                }
              }
            });
          }

          // Update tax rates if this is a tax policy
          if (policy.category === "Vergiler") {
            const taxDef = initialTaxes.find((t) => t.id === policy.id);
            if (taxDef) {
              newTaxRates = {
                ...prev.taxRates,
                [policy.id]:
                  taxDef.defaultEnactRate || taxDef.initialRate || 10,
              };
            }
          }
        } else if (actionType === "repeal") {
          const index = newImplementedIds.indexOf(policy.id);
          if (index > -1) {
            newImplementedIds.splice(index, 1);
            delete newImplementedDates[policy.id];
            delete newPolicyFundingLevels[policy.id];
          }

          newNotifications.push({
            id: `vote-${Date.now()}`,
            title: "Yasa İptal Edildi!",
            message: `"${policy.title}" yasa tasarısının iptali meclis genel kurulunda ${result.yesVotes} KABUL oyu ile onaylandı.`,
            type: "success",
            impact: "medium",
            sentiment: "positive",
            source: "Meclis",
          });

          const newspaperNews = generateWorkerNewspaperNews(policy, "repeal");
          if (newspaperNews) newNotifications.push(newspaperNews);
          const doguNews = generateDoguNewspaperNews(policy, "repeal");
          if (doguNews) newNotifications.push(doguNews);

          // Update tax rates if this is a tax policy
          if (policy.category === "Vergiler") {
            newTaxRates = { ...prev.taxRates, [policy.id]: 0 };
          }
        }

        let finalState = {
          ...prev,
          budget: newBudget,
          internalDebt: newInternalDebt,
          reserves: newReserves,
          implementedPolicyIds: newImplementedIds,
          implementedPolicyDates: newImplementedDates,
          policyFundingLevels: newPolicyFundingLevels,
          policySettings: newPolicySettings,
          notifications: newNotifications,
          taxRates: newTaxRates,
        };
        
        if (actionType === "repeal") {
          if (policy.id === "eko-mevcut-1") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "kkm_repeal_1", delay: 1 }];
          } else if (policy.id === "eko-mevcut-5") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "asgari_vergi_repeal_1", delay: 1 }];
          } else if (policy.id === "eko-mevcut-6") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "kgf_repeal_1", delay: 1 }];
          } else if (policy.id === "eko-mevcut-3") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "exim_repeal_1", delay: 1 }];
          } else if (policy.id === "eko-mevcut-4") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "bes_repeal_1", delay: 1 }];
          } else if (policy.id === "ai-6") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "koruyucu_aile_repeal_1", delay: 1 }];
          } else if (policy.id === "po-10") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "po_10_repeal_1", delay: 1 }];
          } else if (policy.id === "ai-7") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "evde_bakim_repeal_1", delay: 1 }];
          } else if (policy.id === "ai-8") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "cocuk_koruma_repeal_1", delay: 1 }];
          } else if (policy.id === "ai-9") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "aile_egitim_repeal_1", delay: 1 }];
          } else if (policy.id === "eko-mevcut-12") {
            finalState.pendingNextEventIds = [...(prev.pendingNextEventIds || []), { id: "fiyat_istikrari_repeal_1", delay: 1 }];
          }
        }

        return finalState;
      });
    } else {
      setState((prev) => ({
        ...prev,
        notifications: [
          ...(prev.notifications || []),
          {
            id: `vote-${Date.now()}`,
            title: "Mecliste Reddedildi!",
            message: `"${policy.title}" ${actionType === "modify" ? "bütçe güncellemesi" : "yasa tasarısı"} meclis genel kurulunda ${result.noVotes} RET oyu ile reddedildi.`,
            type: "error",
            impact: "medium",
            sentiment: "negative",
            source: "Meclis",
          },
        ],
      }));
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div
          className={`shrink-0 h-24 p-6 flex items-end ${policy.isImplemented ? "bg-gradient-to-r from-blue-900/50 to-slate-900" : "bg-gradient-to-r from-slate-800 to-slate-900"}`}
        >
          <div
            className={`p-4 rounded-xl shadow-lg -mb-10 relative z-10 ${policy.isImplemented ? "bg-blue-600 text-white" : "bg-slate-700 text-white"}`}
          >
            <Icon size={32} />
          </div>
        </div>

        <div className="px-6 pt-12 pb-6 overflow-y-auto">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span
              className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${policy.type === "Yeni" && !policy.isImplemented ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-slate-800 text-slate-300 border-slate-700"}`}
            >
              {policy.isImplemented
                ? "Uygulanıyor"
                : policy.type === "Yeni"
                  ? "Yasa Tasarısı"
                  : "Mevcut Dönem Öncesi"}
            </span>
            <span className="px-2.5 py-0.5 text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 rounded-full">
              Kategori: {policy.category}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-white mb-4 leading-tight">
            {policy.title}
          </h2>

          <div className="prose prose-invert prose-slate max-w-none mb-8">
            <p className="text-slate-300 text-lg leading-relaxed">
              {policy.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <h4 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                <Icons.BarChart3 size={16} /> Finansal ve Sosyal Etki
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-300">
                    {policy.costType === "Tek Seferlik" ? "Tek Seferlik Maliyet/Gelir" : "Yıllık Maliyet/Gelir"}
                  </span>
                  <span
                    className={`text-sm font-bold ${getCost(policy.id) > 0 ? "text-red-400" : "text-emerald-400"}`}
                  >
                    ₺{(Math.abs(getCost(policy.id)) / 1000000000).toFixed(2)}{" "}
                    Milyar
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-300">Halkın Desteği</span>
                  <span
                    className={`text-sm font-bold ${publicSupportForPolicy >= 50 ? "text-emerald-400" : "text-amber-400"}`}
                  >
                    %{publicSupportForPolicy}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-300">
                    Genel Meclis Eğilimi
                  </span>
                  <span
                    className={`text-sm font-bold ${parliamentSupport >= 50 ? "text-emerald-400" : "text-amber-400"}`}
                  >
                    %{parliamentSupport}
                  </span>
                </div>
                {policy.publicOpinionImpact !== undefined && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-300">
                      Tahmini Kamuoyu Etkisi
                    </span>
                    <span
                      className={`text-sm font-bold ${policy.publicOpinionImpact > 0 ? "text-emerald-400" : policy.publicOpinionImpact < 0 ? "text-red-400" : "text-slate-400"}`}
                    >
                      {policy.publicOpinionImpact > 0 ? "+" : ""}
                      {policy.publicOpinionImpact}%
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-300">
                    Politik Spektrum
                  </span>
                  <span className="text-sm font-medium text-blue-400">
                    {policy.alignment || "Merkez"}
                  </span>
                </div>
              </div>
            </div>

            {policy.conflictsWith && policy.conflictsWith.length > 0 && (
              <div className="bg-red-950/20 border border-red-900/50 rounded-xl p-4">
                <h4 className="text-sm font-semibold text-red-400 mb-2 flex items-center gap-2">
                  <Icons.AlertTriangle size={16} /> Çelişen Politikalar
                </h4>
                <p className="text-sm text-slate-400 mb-3 leading-relaxed">
                  {policy.conflictDescription ||
                    "Bu yasa mevcut politikalarla çelişiyor. Onaylanırsa çelişen yasalar otomatik olarak yürürlükten kaldırılacaktır."}
                </p>
                <div className="flex flex-col gap-2">
                  {policy.conflictsWith.map((id) => {
                    const conflictPol = initialPolicies.find(
                      (p) => p.id === id,
                    );
                    return conflictPol ? (
                      <div
                        key={id}
                        className="text-xs font-medium text-slate-300 bg-slate-900 px-3 py-2 rounded-lg border border-slate-700"
                      >
                        • {conflictPol.title}
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>

          {!isVoting && policy.sliderConfig && (
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 mb-6">
              <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                <Icons.Sliders size={18} className="text-indigo-400" />{" "}
                {policy.sliderConfig.title}
              </h3>
              <p className="text-sm text-slate-400 mb-4">
                Bu yasanın kapsamını ve uygulamasını ayarlayabilirsiniz.
              </p>
              <div className="flex flex-col gap-2">
                <input
                  type="range"
                  min={policy.sliderConfig.min}
                  max={policy.sliderConfig.max}
                  step="1"
                  value={targetSetting}
                  onChange={(e) => setTargetSetting(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between items-center px-1">
                  <span className="text-sm font-bold text-indigo-400">
                    Seviye {targetSetting}: {policy.sliderConfig.labels[targetSetting]}
                  </span>
                </div>
              </div>
              {isModifying && (
                <div className="mt-4 text-sm text-amber-400 font-medium">
                  Değişikliği uygulamak için "Düzenlemeyi Onayla" oylaması yapmalısınız.
                </div>
              )}
            </div>
          )}

          {!isVoting && policy.isImplemented && policy.costType !== "Tek Seferlik" && (
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 mb-6">
              <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                <Icons.Sliders size={18} className="text-indigo-400" />{" "}
                Bütçe Seviyesini Güncelle
              </h3>
              <p className="text-sm text-slate-400 mb-4">
                Uygulanmakta olan bu politikanın finansmanını meclis onayıyla kısabilir veya artırabilirsiniz. 
              </p>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-300 w-12 text-right">%{targetFunding}</span>
                <input
                  type="range"
                  min="0"
                  max="200"
                  step="5"
                  value={targetFunding}
                  onChange={(e) => setTargetFunding(Number(e.target.value))}
                  className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
              {isModifying && (
                <div className="mt-4 text-sm text-amber-400 font-medium">
                  Değişikliği uygulamak için "Bütçeyi Güncelle" oylaması yapmalısınız. Yeni Tahmini {getCost(policy.id) > 0 ? "Maliyet" : "Gelir"}: ₺{(Math.abs((getCost(policy.id) / Math.max(0.01, initialFunding / 100)) * (targetFunding / 100)) / 1000000000).toFixed(2)} Milyar
                </div>
              )}
            </div>
          )}

          {!isVoting && (
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
              <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                <Icons.Users size={18} className="text-indigo-400" />{" "}
                Muhalefetin Beklenen Tutumu
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                İktidar partisi olarak mecliste {parties.find(p => p.id === 'iktidar')?.seats} sandalyeniz (%{parties.find(p => p.id === 'iktidar')?.percentage}) bulunuyor.
                Yasanın geçmesi için salt çoğunluğa (301 milletvekili)
                ihtiyacınız var.
              </p>

              <div className="space-y-4">
                <div className="bg-slate-900 border border-slate-700 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-red-400">
                      Ana Muhalefet ({parties.find(p => p.id === 'anamuhalefet')?.seats} MV)
                    </span>
                    <span className="text-xs font-bold px-2 py-1 bg-slate-800 rounded text-slate-300">
                      Destek İhtimali: %{Math.round(reasoning.ana.chance)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">
                    {reasoning.ana.reason}
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-700 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-purple-400">
                      3. Parti ({parties.find(p => p.id === 'ucuncu')?.seats} MV)
                    </span>
                    <span className="text-xs font-bold px-2 py-1 bg-slate-800 rounded text-slate-300">
                      Destek İhtimali: %{Math.round(reasoning.third.chance)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">
                    {reasoning.third.reason}
                  </p>
                </div>
              </div>
            </div>
          )}

          {isVoting && (
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold text-slate-200 mb-6">
                Oylama Devam Ediyor...
              </h3>
              <div className="w-full bg-slate-900 rounded-full h-4 mb-4 overflow-hidden border border-slate-700">
                <div
                  className="bg-indigo-500 h-4 transition-all duration-100 ease-linear"
                  style={{ width: `${voteProgress}%` }}
                ></div>
              </div>

              {voteResult && voteProgress >= 100 && (
                <div
                  className={`mt-6 p-4 rounded-lg border ${voteResult.passed ? "bg-emerald-900/20 border-emerald-500/50" : "bg-red-900/20 border-red-500/50"} animate-in fade-in zoom-in duration-300`}
                >
                  <h4
                    className={`text-lg font-bold mb-2 ${voteResult.passed ? "text-emerald-400" : "text-red-400"}`}
                  >
                    {voteResult.passed
                      ? "Yasa Kabul Edildi!"
                      : "Yasa Reddedildi!"}
                  </h4>
                  <div className="flex justify-center gap-8 mt-4">
                    <div className="text-center">
                      <div className="text-sm text-slate-400">Kabul</div>
                      <div className="text-2xl font-bold text-emerald-500">
                        {voteResult.yesVotes}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-slate-400">Ret</div>
                      <div className="text-2xl font-bold text-red-500">
                        {voteResult.noVotes}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-slate-800">
            <button
              onClick={onClose}
              disabled={isVoting}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${isVoting ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700"}`}
            >
              Kapat
            </button>
            {!policy.isImplemented && (
              <button
                onClick={() => startVote("enact")}
                disabled={isVoting}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium text-white shadow-lg transition-colors flex items-center gap-2 ${isVoting ? "bg-emerald-600/50 shadow-none cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/20"}`}
              >
                {isVoting ? (
                  <Icons.Loader2 size={16} className="animate-spin" />
                ) : (
                  <Icons.Gavel size={16} />
                )}
                {isVoting ? "Oylanıyor..." : "Oylamaya Sun (Kabul Et)"}
              </button>
            )}
            {policy.isImplemented && !isModifying && (
              <button
                onClick={() => startVote("repeal")}
                disabled={isVoting}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium text-white shadow-lg transition-colors flex items-center gap-2 ${isVoting ? "bg-red-600/50 shadow-none cursor-not-allowed" : "bg-red-600 hover:bg-red-500 shadow-red-900/20"}`}
              >
                {isVoting ? (
                  <Icons.Loader2 size={16} className="animate-spin" />
                ) : (
                  <Icons.ArchiveX size={16} />
                )}
                {isVoting ? "Oylanıyor..." : "İptal Oylaması Başlat"}
              </button>
            )}
            {isModifying && (
              <button
                onClick={() => startVote("modify")}
                disabled={isVoting}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium text-white shadow-lg transition-colors flex items-center gap-2 ${isVoting ? "bg-amber-600/50 shadow-none cursor-not-allowed" : "bg-amber-600 hover:bg-amber-500 shadow-amber-900/20"}`}
              >
                {isVoting ? (
                  <Icons.Loader2 size={16} className="animate-spin" />
                ) : (
                  <Icons.Sliders size={16} />
                )}
                {isVoting ? "Oylanıyor..." : "Bütçeyi Güncelle"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PoliticalLawCard({
  title,
  icon: Icon,
  description,
  onClick,
}: {
  title: string;
  icon: any;
  description: string;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="relative overflow-hidden group cursor-pointer p-5 rounded-xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-blue-900/20 border-blue-900/50 hover:border-blue-500/50 flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 rounded-lg bg-blue-900/40 text-blue-400">
            <Icon size={24} strokeWidth={1.5} />
          </div>
          <div className="flex gap-2 items-center flex-wrap justify-end">
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded ring-1 ring-inset bg-blue-500/10 text-blue-400 ring-blue-500/20">
              Siyasi
            </span>
          </div>
        </div>
        <h3 className="font-semibold text-slate-100 mb-2 line-clamp-2 leading-tight">
          {title}
        </h3>
        <p className="text-sm text-slate-400 line-clamp-3 mb-4">
          {description}
        </p>
      </div>
      <div className="flex justify-between items-center mt-auto border-t border-slate-700/50 pt-3">
        <div className="text-xs font-bold flex items-center gap-1 text-emerald-400">
          <Icons.CheckCircle size={14} /> Yürürlükte
        </div>
        <div className="text-xs font-bold flex items-center gap-1 text-blue-400">
          <Icons.Settings2 size={14} /> Değiştirilebilir
        </div>
      </div>
    </div>
  );
}

function PoliticalLawModal({ lawKey, laws, onClose, state, setState, parties, getCost }: any) {
  const [proposedValue, setProposedValue] = useState<any>(
    lawKey === 'secmeVeSecilme' ? `${laws.secmeYasi || 18}-${laws.secilmeYasi || 18}` :
    lawKey === 'hazineYardimi' ? `${laws.partiHazineYardimiBaraji || 3}-${laws.partiHazineYardimiMiktari || 4}` :
    laws[lawKey]
  );
  const [showVoting, setShowVoting] = useState(false);

  let title = "", description = "", Icon: any = Icons.FileText, inputContent = null;

  if (lawKey === "genelSecimSuresi") {
    title = "Genel Seçim Süresi";
    description = "Milletvekili genel seçimlerinin kaç yılda bir yapılacağını belirler. (Not: Değişiklik mevcut seçimi etkilemez, bir sonraki seçim döneminden itibaren geçerli olur.)";
    Icon = Icons.CalendarRange;
    inputContent = (
      <>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold text-white bg-blue-900/40 px-2 py-1 rounded border border-blue-500/20">{proposedValue} Yıl</span>
        </div>
        <input 
          type="range" min="3" max="10" step="1" 
          value={proposedValue} 
          onChange={(e) => setProposedValue(parseInt(e.target.value))}
          className="w-full accent-blue-500 h-2 bg-slate-700/50 rounded-lg appearance-none cursor-pointer" 
        />
        <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-medium">
          <span>3</span><span>10</span>
        </div>
      </>
    );
  } else if (lawKey === "yerelSecimSuresi") {
    title = "Yerel Seçim Süresi";
    description = "Belediye başkanlığı ve yerel yönetim seçimlerinin kaç yılda bir yapılacağını belirler.";
    Icon = Icons.Calendar;
    inputContent = (
      <>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold text-white bg-blue-900/40 px-2 py-1 rounded border border-blue-500/20">{proposedValue} Yıl</span>
        </div>
        <input 
          type="range" min="3" max="10" step="1" 
          value={proposedValue} 
          onChange={(e) => setProposedValue(parseInt(e.target.value))}
          className="w-full accent-blue-500 h-2 bg-slate-700/50 rounded-lg appearance-none cursor-pointer" 
        />
        <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-medium">
          <span>3</span><span>10</span>
        </div>
      </>
    );
  } else if (lawKey === "meclisUyeSayisi") {
    title = "Meclis Üye Sayısı";
    description = "TBMM'de görev yapacak toplam milletvekili sayısını belirler. Bu değişiklik bir sonraki seçimde yürürlüğe girer.";
    Icon = Icons.Users;
    inputContent = (
      <>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold text-white bg-blue-900/40 px-2 py-1 rounded border border-blue-500/20">{proposedValue} MV</span>
        </div>
        <input 
          type="range" min="100" max="1000" step="50" 
          value={proposedValue} 
          onChange={(e) => setProposedValue(parseInt(e.target.value))}
          className="w-full accent-blue-500 h-2 bg-slate-700/50 rounded-lg appearance-none cursor-pointer" 
        />
        <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-medium">
          <span>300</span><span>1000</span>
        </div>
      </>
    );
  } else if (lawKey === "secimBaraji") {
    title = "Seçim Barajı";
    description = "Siyasi partilerin meclise girebilmesi için almaları gereken asgari Türkiye geneli oy oranını belirler.";
    Icon = Icons.Percent;
    inputContent = (
      <select
        value={proposedValue}
        onChange={(e) => setProposedValue(parseFloat(e.target.value))}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
      >
        <option value={0.5}>%0.5</option>
        <option value={1}>%1</option>
        <option value={2}>%2</option>
        <option value={3}>%3</option>
        <option value={4}>%4</option>
        <option value={5}>%5</option>
        <option value={6}>%6</option>
        <option value={7}>%7</option>
        <option value={8}>%8</option>
        <option value={9}>%9</option>
        <option value={10}>%10</option>
      </select>
    );
  } else if (lawKey === "secmeVeSecilme") {
    title = "Seçme ve Seçilme Yaşı";
    description = "Vatandaşların oy kullanabilmesi ve aday olabilmesi için doldurmaları gereken asgari yaş sınırıdır.";
    Icon = Icons.UserCheck;
    
    const [secme, secilme] = proposedValue.split("-");

    inputContent = (
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-xs font-semibold text-slate-400 mb-1">Seçme Yaşı</label>
          <select
            value={secme}
            onChange={(e) => setProposedValue(`${e.target.value}-${secilme}`)}
            className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          >
            {[16, 17, 18, 19, 20, 21, 22, 23, 24, 25].map(y => <option key={y} value={y}>{y} Yaş</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-xs font-semibold text-slate-400 mb-1">Seçilme Yaşı</label>
          <select
            value={secilme}
            onChange={(e) => setProposedValue(`${secme}-${e.target.value}`)}
            className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          >
            {Array.from({length: 18}, (_, i) => i + 18).map(y => <option key={y} value={y}>{y} Yaş</option>)}
          </select>
        </div>
      </div>
    );
  } else if (lawKey === "hazineYardimi") {
    title = "Hazine Yardımı";
    description = "Partilerin hazine yardımı alabilmesi için oy barajı ve miktarını belirler. Bu değişiklik bir sonraki seçimde yürürlüğe girer.";
    Icon = Icons.Landmark;
    
    const [baraj, miktar] = proposedValue.split("-");

    inputContent = (
      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Yardım Barajı</label>
          <select
            value={baraj}
            onChange={(e) => setProposedValue(`${e.target.value}-${miktar}`)}
            className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          >
            {[0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(y => <option key={y} value={y}>%{y}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Yardım Miktarı</label>
          <select
            value={miktar}
            onChange={(e) => setProposedValue(`${baraj}-${e.target.value}`)}
            className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          >
            {[1,2,3,4,5,6,7].map(val => {
              const fraction = 0.0020 * Math.pow(1.5, val - 4);
              const percent = (fraction * 100).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
              return <option key={val} value={val}>%{percent} ({(fraction * 10000).toFixed(1).replace(/\.0$/, '')} / 10000)</option>;
            })}
          </select>
        </div>
      </div>
    );
  } else if (lawKey === "cumhurbaskaniDonemSiniri") {
    title = "CB Dönem Sınırı";
    description = "Bir kişinin en fazla kaç dönem Cumhurbaşkanı seçilebileceğini belirleyen yasadır.";
    Icon = Icons.Crown;
    inputContent = (
      <select
        value={proposedValue}
        onChange={(e) => setProposedValue(parseInt(e.target.value))}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
      >
        <option value={1}>1 Dönem</option>
        <option value={2}>2 Dönem</option>
        <option value={3}>3 Dönem</option>
        <option value={0}>Sınırsız</option>
      </select>
    );
  } else if (lawKey === "secimSistemi") {
    title = "Seçim Sistemi";
    description = "Milletvekili dağılımının hangi aritmetik sisteme göre (örn. D'Hondt, Nispi Temsil) yapılacağını belirler.";
    Icon = Icons.Vote;
    inputContent = (
      <select
        value={proposedValue}
        onChange={(e) => setProposedValue(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
      >
        <option value="D'Hondt" title={`Oyların partilere bölünerek vekil çıkarıldığı,\nbüyük partilere avantaj sağlayan sistem.`}>D'Hondt</option>
        <option value="Nispi Temsil" title={`Her partinin aldığı oy oranında vekil çıkardığı,\ntemsilde adaleti en çok sağlayan sistem.`}>Tam Nispi Temsil</option>
        <option value="Dar Bölge" title={`Ülkenin vekil sayısı kadar bölgeye ayrıldığı,\nher bölgeden en çok oy alanın seçildiği sistem.`}>Dar Bölge</option>
        <option value="Daraltılmış Bölge" title={`Bölgelerin 4-5 vekil çıkaracak şekilde daraltıldığı,\nkısmi olarak yerel adayları öne çıkaran sistem.`}>Daraltılmış Bölge</option>
      </select>
    );
  }

  const getMevcutDeger = () => {
    if (lawKey === 'secmeVeSecilme') {
      return `Seçme: ${laws.secmeYasi}, Seçilme: ${laws.secilmeYasi}`;
    }
    if (lawKey === 'hazineYardimi') {
      const getMiktarText = (val: number) => {
        const fraction = 0.0020 * Math.pow(1.5, val - 4);
        const percent = (fraction * 100).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
        return `%${percent} (${(fraction * 10000).toFixed(1).replace(/\.0$/, '')} / 10000)`;
      };
      return `Baraj: %${laws.partiHazineYardimiBaraji}, Miktar: ${getMiktarText(laws.partiHazineYardimiMiktari || 4)}`;
    }
    return laws[lawKey];
  };

  const currentCompositeValue = 
    lawKey === 'secmeVeSecilme' ? `${laws.secmeYasi || 18}-${laws.secilmeYasi || 18}` :
    lawKey === 'hazineYardimi' ? `${laws.partiHazineYardimiBaraji || 3}-${laws.partiHazineYardimiMiktari || 4}` :
    laws[lawKey];

  const isChanged = proposedValue !== currentCompositeValue;

  const getProposedLabel = () => {
    if (lawKey === 'secmeVeSecilme') {
      const [secme, secilme] = proposedValue.split("-");
      return `Seçme: ${secme}, Seçilme: ${secilme}`;
    }
    if (lawKey === 'hazineYardimi') {
      const [baraj, miktar] = proposedValue.split("-");
      const getMiktarText = (val: number) => {
        const fraction = 0.0020 * Math.pow(1.5, val - 4);
        const percent = (fraction * 100).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
        return `%${percent} (${(fraction * 10000).toFixed(1).replace(/\.0$/, '')} / 10000)`;
      };
      return `Baraj: %${baraj}, Miktar: ${getMiktarText(Number(miktar))}`;
    }
    return proposedValue;
  };

  if (showVoting) {
    const tempPolicy: Policy = {
      id: `LAW_CHANGE_${lawKey}_${proposedValue}`,
      title: `${title} Değişikliği`,
      description: `Mevcut "${getMevcutDeger()}" değeri yerine "${getProposedLabel()}" değerinin kabul edilmesi genel kurula sunulmuştur. ${description}`,
      category: "Siyasi",
      type: "Yeni",
      iconName: "Scale",
      isImplemented: false,
      cost: 0,
      costType: "Tek Seferlik"
    };

    return (
      <VotingModal
        policy={tempPolicy}
        onClose={onClose}
        state={state}
        setState={setState}
        parties={parties}
        getCost={getCost}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className={`shrink-0 h-24 p-6 flex items-end bg-gradient-to-r from-blue-900/50 to-slate-900`}>
          <div className={`p-4 rounded-xl shadow-lg -mb-10 relative z-10 bg-blue-600 text-white`}>
            <Icon size={32} />
          </div>
        </div>

        <div className="px-6 pt-12 pb-6 overflow-y-auto">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border bg-slate-800 text-slate-300 border-slate-700`}>
              Mevcut Değer: {getMevcutDeger()}
            </span>
            <span className="px-2.5 py-0.5 text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 rounded-full">
              Kategori: Siyasi
            </span>
          </div>

          <h2 className="text-2xl font-bold text-white mb-4 leading-tight">
            {title}
          </h2>

          <div className="prose prose-invert prose-slate max-w-none mb-8">
            <p className="text-slate-300 text-lg leading-relaxed">
              {description}
            </p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-xl mb-6">
            <h3 className="font-semibold text-slate-200 mb-4">Yasayı Düzenle</h3>
            {inputContent}
          </div>

          <div className="flex justify-end gap-3 mt-8 border-t border-slate-800 pt-6">
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-slate-800 text-slate-300 font-medium rounded-xl hover:bg-slate-700 transition-colors"
            >
              İptal
            </button>
            {isChanged && (
              <button
                onClick={() => setShowVoting(true)}
                className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-500 transition-colors flex items-center gap-2"
              >
                <Icons.Vote size={18} />
                Meclise Sun
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PoliticalLawsSection({ state, setState, parties, getCost, extraPolicies, onSelectPolicy }: { state: GameState, setState: React.Dispatch<React.SetStateAction<GameState>>, parties: any[], getCost: (id: string) => number, extraPolicies?: Policy[], onSelectPolicy?: (policy: Policy) => void }) {
  const [selectedLaw, setSelectedLaw] = useState<string | null>(null);
  
  const laws = state.politicalLaws || {
    genelSecimSuresi: 5,
    yerelSecimSuresi: 5,
    meclisUyeSayisi: 600,
    cumhurbaskaniDonemSiniri: 2,
    secimBaraji: 7,
    secmeYasi: 18,
    secilmeYasi: 18,
    partiHazineYardimiBaraji: 3,
    partiHazineYardimiMiktari: 4,
    secimSistemi: "D'Hondt",
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="col-span-1 md:col-span-2 mb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Icons.Scale className="w-6 h-6 text-blue-400" />
          Siyasi ve Seçim Yasaları
        </h3>
        <p className="text-slate-400 mt-2 text-sm">
          Bu yasalar mevcut anayasa ve seçim kanunlarını temsil eder. Yapılan değişiklikler doğrudan yürürlüğe girer ve oyun içi mekanikleri etkiler.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <PoliticalLawCard
          title="Genel Seçim Süresi"
          icon={Icons.CalendarRange}
          description="Milletvekili genel seçimlerinin kaç yılda bir yapılacağını belirler."
          onClick={() => setSelectedLaw('genelSecimSuresi')}
        />

        <PoliticalLawCard
          title="Yerel Seçim Süresi"
          icon={Icons.Calendar}
          description="Belediye başkanlığı ve yerel yönetim seçimlerinin kaç yılda bir yapılacağını belirler."
          onClick={() => setSelectedLaw('yerelSecimSuresi')}
        />

        <PoliticalLawCard
          title="Meclis Üye Sayısı"
          icon={Icons.Users}
          description="TBMM'de görev yapacak toplam milletvekili sayısını belirler. Bu değişiklik bir sonraki seçimde yürürlüğe girer."
          onClick={() => setSelectedLaw('meclisUyeSayisi')}
        />

        <PoliticalLawCard
          title="Seçim Barajı"
          icon={Icons.Percent}
          description="Siyasi partilerin meclise girebilmesi için almaları gereken asgari Türkiye geneli oy oranını belirler."
          onClick={() => setSelectedLaw('secimBaraji')}
        />

        <PoliticalLawCard
          title="Seçme ve Seçilme Yaşı"
          icon={Icons.UserCheck}
          description="Vatandaşların oy kullanabilmesi ve aday olabilmesi için gereken asgari yaş sınırlarıdır."
          onClick={() => setSelectedLaw('secmeVeSecilme')}
        />

        <PoliticalLawCard
          title="Hazine Yardımı"
          icon={Icons.Landmark}
          description="Partilerin hazine yardımı alabilmesi için gereken oy barajı ve yapılacak yardımın miktarını belirler. Bu değişiklik bir sonraki seçimde yürürlüğe girer."
          onClick={() => setSelectedLaw('hazineYardimi')}
        />

        <PoliticalLawCard
          title="CB Dönem Sınırı"
          icon={Icons.Crown}
          description="Bir kişinin en fazla kaç dönem Cumhurbaşkanı seçilebileceğini belirleyen yasadır."
          onClick={() => setSelectedLaw('cumhurbaskaniDonemSiniri')}
        />

        <PoliticalLawCard
          title="Seçim Sistemi"
          icon={Icons.Vote}
          description="Milletvekili dağılımının hangi aritmetik sisteme göre (örn. D'Hondt, Nispi Temsil) yapılacağını belirler."
          onClick={() => setSelectedLaw('secimSistemi')}
        />
        
        {extraPolicies?.map((policy) => (
          <PolicyCard
            key={policy.id}
            policy={policy}
            onClick={() => onSelectPolicy && onSelectPolicy(policy)}
            getCost={getCost}
            state={state}
          />
        ))}
      </div>

      {selectedLaw && (
        <PoliticalLawModal 
          lawKey={selectedLaw}
          laws={laws}
          onClose={() => setSelectedLaw(null)}
          state={state}
          setState={setState}
          parties={parties}
          getCost={getCost}
        />
      )}
    </div>
  );
}
