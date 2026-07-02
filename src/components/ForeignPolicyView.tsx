import React, { useState, useEffect } from "react";
import { GameState } from "../types";
import { foreignCountries, CountryData } from "../data/countries";
import {
  Globe,
  Users,
  TrendingUp,
  Handshake,
  Info,
  Search,
  X,
  BarChart,
  ArrowRightLeft,
  ShieldCheck,
  Target,
  FileText,
  Calendar,
  RefreshCw,
  ArrowUpDown,
  ChevronUp,
  ChevronDown,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { NegotiationTable } from "./NegotiationTable";

interface ForeignPolicyViewProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

const getTreatySuggestions = (countryName: string, type: string) => {
  switch (type) {
    case "trade":
      return [
        `İstanbul ${countryName} Serbest Ticaret Anlaşması`,
        `${countryName} ile Ortak Gümrük Protokolü`,
        `Ankara Ekonomik İşbirliği Çerçevesi`,
        `Avrasya Ortak Pazar Mutabakatı`,
      ];
    case "military":
      return [
        `Ankara ${countryName} Tam Savunma Paktı`,
        `Ortak Güvenlik ve İttifak Protokolü`,
        `Boğaziçi Stratejik Savunma Çerçevesi`,
      ];
    case "military_coop":
      return [
        `${countryName} Silahlı Kuvvetleri Ortak Tatbikat Anlaşması`,
        `Ankara-${countryName} Savunma Sanayi Ar-Ge Mutabakatı`,
        `Ortak İstihbarat ve Teknoloji Paylaşım Protokolü`,
      ];
    case "cultural":
      return [
        `Kapadokya Kültür ve Eğitim Zirvesi`,
        `${countryName} - Türkiye Öğrenci Değişim Protokolü`,
        `Anadolu Ortak Miras Deklarasyonu`,
        `İstanbul Kültürel Etkileşim Anlaşması`,
      ];
    case "political":
      return [
        `Dolmabahçe Diplomatik Mutabakatı`,
        `${countryName} - Türkiye Stratejik Ortaklık Belgesi`,
        `Ankara İyi Niyet ve İşbirliği Deklarasyonu`,
        `Karşılıklı Dostluk ve Bölgesel Barış Anlaşması`,
      ];
    case "social":
      return [
        `${countryName} Vize Serbestisi Çerçevesi`,
        `Ortak Göç ve İnsani Yardım Protokolü`,
        `İzmir Sosyal Kalkınma Mutabakatı`,
        `${countryName} - Türkiye Sivil Toplum Dayanışması`,
      ];
    case "financial_swap":
      return [
        `İstanbul Merkez Bankaları Swap Mutabakatı`,
        `${countryName} ile Yerel Para Ticareti Çerçevesi`,
        `Ankara Finansal İstikrar Protokolü`,
        `Karşılıklı Rezerv Destek Anlaşması`,
      ];
    default:
      return [
        `İstanbul Mutabakatı`,
        `Ankara Çerçeve Anlaşması`,
        `İzmir Protokolü`,
        `Antalya Diplomatik Belgesi`,
      ];
  }
};

import { renderFlag } from "../utils/flagUtils";

export function ForeignPolicyView({ state, setState }: ForeignPolicyViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    "countries" | "organizations"
  >("countries");
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(
    null,
  );
  const [sortField, setSortField] = useState<
    "name" | "population" | "gdp" | "relation"
  >("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const [activeModalTab, setActiveModalTab] = useState<
    "overview" | "treaties" | "propose"
  >("overview");

  const [isProposeModalOpen, setIsProposeModalOpen] = useState(false);
  const [newTreatyType, setNewTreatyType] = useState<
    | "trade"
    | "military"
    | "military_coop"
    | "cultural"
    | "political"
    | "financial_swap"
    | "financial_borrow"
    | "financial_lend"
  >("trade");
  const [newTreatySubType, setNewTreatySubType] = useState<string>("");
  const [newTreatyName, setNewTreatyName] = useState("");
  const [newTreatyDescription, setNewTreatyDescription] = useState("");
  const [treatyDuration, setTreatyDuration] = useState<number>(48);

  // Specific Treaty Details
  const [swapAmount, setSwapAmount] = useState<number>(5); // in Billion USD
  const [giveAmountTL, setGiveAmountTL] = useState<number>(150); // in Billion TL

  const [tradeTariffReduction, setTradeTariffReduction] = useState<number>(10); // % reduction
  const [tradeTargetVolume, setTradeTargetVolume] = useState<number>(10); // Billion USD target

  const [loanAmount, setLoanAmount] = useState<number>(5); // Billion USD
  const [loanInterestRate, setLoanInterestRate] = useState<number>(5); // % annual

  const [proposalResult, setProposalResult] = useState<{
    isOpen: boolean;
    isAccepted: boolean;
    message: string;
    treatyName: string;
  } | null>(null);

  const getDynamicRelation = (countryId: string, baseRelation: number) => {
    let bonus = state.countryRelations?.[countryId] || 0;
    (state.treaties || []).forEach((t) => {
      if (t.isActive && t.countryId === countryId && t.effects.relationBonus) {
        bonus += t.effects.relationBonus;
      }
    });
    return Math.min(100, Math.max(0, baseRelation + bonus));
  };

  const parseNumberString = (str: string) => {
    if (!str || str === "N/A") return 0;
    let multiplier = 1;
    const lowerStr = str.toLowerCase();
    if (lowerStr.includes("milyon")) multiplier = 1e6;
    if (lowerStr.includes("milyar")) multiplier = 1e9;
    if (lowerStr.includes("trilyon")) multiplier = 1e12;

    const numStr = str.replace(/[^0-9.]/g, "");
    return parseFloat(numStr) * multiplier;
  };

  const formatNumberString = (value: number, originalStr: string) => {
    if (!originalStr || originalStr === "N/A") return "N/A";
    const isCurrency = originalStr.includes("$");

    let formatted = "";
    if (value >= 1e12) {
      formatted = (value / 1e12).toFixed(1) + " Trilyon";
    } else if (value >= 1e9) {
      formatted = (value / 1e9).toFixed(1) + " Milyar";
    } else if (value >= 1e6) {
      formatted = (value / 1e6).toFixed(1) + " Milyon";
    } else {
      formatted = value.toLocaleString("tr-TR");
    }

    return isCurrency ? "$" + formatted : formatted;
  };

  const getDynamicCountryData = (country: CountryData): CountryData => {
    // Calculate elapsed months since game start (approx Jan 2026)
    const elapsedMonths = Math.max(
      0,
      state.currentDate.getFullYear() * 12 +
        state.currentDate.getMonth() -
        2026 * 12,
    );

    // Growth rates per month
    const popGrowthRate = 1 + 0.0008 * elapsedMonths; // ~1% annual
    const gdpGrowthRate = 1 + 0.002 * elapsedMonths; // ~2.4% annual

    // TR specific trade modifier based on our GDP growth (if we are growing fast, trade volume increases)
    const trGrowthBonus = 1 + ((state.gdpGrowth || 0) / 100) * 0.1; // minor scale factor
    const tradeGrowthRate = gdpGrowthRate * trGrowthBonus;

    return {
      ...country,
      population: formatNumberString(
        parseNumberString(country.population) * popGrowthRate,
        country.population,
      ),
      gdp: formatNumberString(
        parseNumberString(country.gdp) * gdpGrowthRate,
        country.gdp,
      ),
      gdpPerCapita: formatNumberString(
        parseNumberString(country.gdpPerCapita) *
          (gdpGrowthRate / popGrowthRate),
        country.gdpPerCapita,
      ),
      tradeVolume: formatNumberString(
        parseNumberString(country.tradeVolume) * tradeGrowthRate,
        country.tradeVolume,
      ),
      exportVolume: formatNumberString(
        parseNumberString(country.exportVolume) * tradeGrowthRate,
        country.exportVolume,
      ),
      importVolume: formatNumberString(
        parseNumberString(country.importVolume) * tradeGrowthRate,
        country.importVolume,
      ),
    };
  };

  const dynamicCountries = foreignCountries.map(getDynamicCountryData);

  const filteredCountries = dynamicCountries
    .filter((country) => {
      const matchesSearch =
        country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.region.toLowerCase().includes(searchTerm.toLowerCase());

      const isOrg = country.region === "Uluslararası Örgütler";
      const matchesCategory =
        activeCategory === "organizations" ? isOrg : !isOrg;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      let valA: any = a[sortField];
      let valB: any = b[sortField];

      if (sortField === "population" || sortField === "gdp") {
        valA = parseNumberString(a[sortField]);
        valB = parseNumberString(b[sortField]);
      } else if (sortField === "relation") {
        valA = getDynamicRelation(a.id, a.relationWithTurkey);
        valB = getDynamicRelation(b.id, b.relationWithTurkey);
      }

      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

  const countryTreaties = selectedCountry
    ? (state.treaties || []).filter((t) => t.countryId === selectedCountry.id)
    : [];

  const getAcceptanceProbability = () => {
    if (!selectedCountry) return 0;
    const currentRel = getDynamicRelation(
      selectedCountry.id,
      selectedCountry.relationWithTurkey,
    );

    // Country's own stability affects negotiations
    const stabilityFactor = (state.stability - 50) / 2;
    let prob = currentRel + stabilityFactor;

    if (newTreatyType === "military") {
      prob -= 30;
    } else if (newTreatyType === "financial_swap") {
      prob -= 20;

      // Swap amount negatively impacts probability significantly if it's too high
      prob -= swapAmount * 1.5;

      // Compare offered exchange rate to market rate
      const offeredRate = giveAmountTL / (swapAmount || 1);
      const actualRate = state.exchangeRate || 30.0;

      if (offeredRate < actualRate) {
        // Punish bad exchange rates heavily
        const diffPercent = ((actualRate - offeredRate) / actualRate) * 100;
        prob -= diffPercent * 1.5;
      } else {
        // Reward generous rates slightly
        const diffPercent = ((offeredRate - actualRate) / actualRate) * 100;
        prob += diffPercent * 0.5;
      }

      if ((selectedCountry as any).economicStrength === "Yüksek") prob += 10;
      if ((selectedCountry as any).economicStrength === "Düşük") prob -= 20;
    } else if (newTreatyType === "trade") {
      prob -= 5;
      prob -= tradeTargetVolume * 0.5;
      prob -= tradeTariffReduction * 0.5;
      if ((selectedCountry as any).economicStrength === "Yüksek") prob += 5;
    } else if (newTreatyType === "financial_borrow") {
      let targetLoan = 10;
      let targetInterest = 5;

      if (selectedCountry.id === "china") {
        targetLoan = 63;
        targetInterest = 8;
        prob += 10;
      } else if (selectedCountry.id === "usa") {
        targetLoan = 40;
        targetInterest = 8;
        prob += 5;
      } else if (selectedCountry.id === "imf") {
        targetLoan = 25;
        targetInterest = 4;
        prob += 15;
      } else {
        prob -= 20; // Hard to convince random countries to give loans
        if ((selectedCountry as any).economicStrength !== "Yüksek") prob -= 40; // Only rich countries can lend easily
      }

      // If we ask for more than target, heavily penalize
      if (loanAmount > targetLoan) {
        prob -= (loanAmount - targetLoan) * 3;
      } else {
        // Slightly reward asking for less than the max
        prob += (targetLoan - loanAmount) * 0.2;
      }

      // Interest rate diff
      const interestDiff = loanInterestRate - targetInterest;
      prob += interestDiff * 5;
    } else if (newTreatyType === "financial_lend") {
      prob += 10; // They generally want money
      prob += loanAmount * 0.5; // They want more
      prob -= loanInterestRate * 2; // They don't want high interest
    } else if (newTreatyType === "cultural") {
      prob += 15;
    } else if (newTreatyType === "political") {
      prob -= 15;
    }

    return Math.max(1, Math.min(99, prob));
  };

  const handleRenewTreaty = (treatyId: string) => {
    setState((prev) => {
      const activeTreaties = prev.treaties || [];
      const treaty = activeTreaties.find((t) => t.id === treatyId);
      if (!treaty) return prev;

      const country = foreignCountries.find((c) => c.id === treaty.countryId);
      const relation = country?.relationWithTurkey || 50;

      // 60+ relation to renew
      if (relation > 60) {
        return {
          ...prev,
          treaties: activeTreaties.map((t) =>
            t.id === treatyId ? { ...t, remainingMonths: t.durationMonths } : t,
          ),
          notifications: [
            ...(prev.notifications || []),
            {
              id: `news-renew-${Date.now()}`,
              title: `Anlaşma Uzatıldı`,
              message: `"${treaty.name}" anlaşması başarıyla uzatıldı.`,
              type: "success",
              date: new Date(prev.currentDate),
              sentiment: "positive",
              impact: "low",
              source: "Dışişleri Bakanlığı",
            },
          ],
        };
      } else {
        return {
          ...prev,
          notifications: [
            ...(prev.notifications || []),
            {
              id: `news-renew-fail-${Date.now()}`,
              title: `Uzatma Reddedildi`,
              message: `"${treaty.name}" anlaşmasının uzatılması ilişkilerin yetersiz olması sebebiyle reddedildi.`,
              type: "error",
              date: new Date(prev.currentDate),
              sentiment: "negative",
              impact: "low",
              source: "Dışişleri Bakanlığı",
            },
          ],
        };
      }
    });
  };

  const handleProposeTreaty = () => {
    if (!selectedCountry || !newTreatyName) return;

    const prob = getAcceptanceProbability();
    const roll = Math.random() * 100;
    const isAccepted = roll <= prob;

    if (isAccepted) {
      let gdpGrowthEffect = 0;
      let inflationEffect = 0;
      let stabilityEffect = 0;
      let publicSupportEffect = 0;
      let relationBonusEffect = 5;

      let finalDescription =
        newTreatyDescription || "Yeni imzalanan diplomatik anlaşma.";

      if (newTreatyType === "trade") {
        gdpGrowthEffect =
          tradeTariffReduction * 0.005 + tradeTargetVolume * 0.005;
        finalDescription += `\n[Kapsam: ${newTreatySubType}, Hedef Hacim: $${tradeTargetVolume} Milyar, Gümrük İndirimi: %${tradeTariffReduction}]`;
        relationBonusEffect = 8;
        if (newTreatySubType === "Enerji") inflationEffect = -0.05;
        else if (newTreatySubType === "Tarım ve Gıda") inflationEffect = -0.03;
        else if (newTreatySubType === "Yüksek Teknoloji")
          gdpGrowthEffect += 0.02;
      } else if (newTreatyType === "military_coop") {
        stabilityEffect = 0.2;
        relationBonusEffect = 6;
        finalDescription += `\n[Kapsam: ${newTreatySubType}]`;
        if (newTreatySubType === "Ortak Tatbikat") publicSupportEffect += 0.2;
        else if (newTreatySubType === "Savunma Sanayi Ar-Ge")
          gdpGrowthEffect += 0.01;
      } else if (newTreatyType === "financial_swap") {
        gdpGrowthEffect = 0.05;
        inflationEffect = -(swapAmount * 0.02);
        finalDescription += `\n[Swap Hacmi: $${swapAmount} Milyar <-> ${giveAmountTL} Milyar TL]`;
        relationBonusEffect = 6;
      } else if (newTreatyType === "military") {
        stabilityEffect = 0.5;
        relationBonusEffect = 10;
        finalDescription += `\n[Kapsam: Tam Savunma İttifakı]`;
      } else if (newTreatyType === "cultural") {
        publicSupportEffect = 0.5;
      } else if (newTreatyType === "financial_borrow") {
        finalDescription += `\n[Alınan Borç: $${loanAmount} Milyar, Yıllık Faiz: %${loanInterestRate}]`;
        relationBonusEffect = 5;
        stabilityEffect = 0.2; // Temporary relief
      } else if (newTreatyType === "financial_lend") {
        finalDescription += `\n[Verilen Borç: $${loanAmount} Milyar, Yıllık Faiz: %${loanInterestRate}]`;
        relationBonusEffect = 15; // Huge relation boost
      }

      const newTreaty = {
        id: `tr_${selectedCountry.id}_${Date.now()}`,
        countryId: selectedCountry.id,
        name: newTreatyName,
        type: newTreatyType,
        subType: newTreatySubType,
        description: finalDescription,
        durationMonths: treatyDuration,
        remainingMonths: treatyDuration,
        isActive: true,
        loanAmountUsd:
          newTreatyType === "financial_borrow"
            ? loanAmount
            : newTreatyType === "financial_lend"
              ? -loanAmount
              : undefined,
        loanInterestRate:
          newTreatyType === "financial_borrow" ||
          newTreatyType === "financial_lend"
            ? loanInterestRate
            : undefined,
        swapAmountUsd:
          newTreatyType === "financial_swap" ? swapAmount : undefined,
        swapAmountTry:
          newTreatyType === "financial_swap" ? giveAmountTL : undefined,
        effects: {
          gdpGrowth: Number(gdpGrowthEffect.toFixed(3)),
          inflation: Number(inflationEffect.toFixed(3)),
          stability: Number(stabilityEffect.toFixed(3)),
          relationBonus: relationBonusEffect,
          publicSupport: Number(publicSupportEffect.toFixed(3)),
        },
      };

      setState((prev) => {
        let newReserves = prev.reserves || 0;
        let newExternalDebt = prev.externalDebt || 0;
        let newBudget = prev.budget || 0;

        if (newTreatyType === "financial_borrow") {
          newReserves += loanAmount;
          newExternalDebt += loanAmount;
          newBudget += loanAmount * (prev.exchangeRate || 30.0) * 1_000_000_000;
        } else if (newTreatyType === "financial_lend") {
          newReserves -= loanAmount;
          newBudget -= loanAmount * (prev.exchangeRate || 30.0) * 1_000_000_000;
        } else if (newTreatyType === "financial_swap") {
          newReserves += swapAmount;
          newBudget -= giveAmountTL * 1_000_000_000;
        }

        return {
          ...prev,
          budget: newBudget,
          reserves: newReserves,
          externalDebt: newExternalDebt,
          treaties: [...(prev.treaties || []), newTreaty as any],
          notifications: [
            ...(prev.notifications || []),
            {
              id: `news-${Date.now()}`,
              title: `Yeni Anlaşma: ${selectedCountry.name}`,
              message: `${selectedCountry.name} ile önerilen "${newTreatyName}" başarıyla imzalandı.`,
              type: "success",
              date: new Date(prev.currentDate),
              sentiment: "positive",
              impact: "high",
              source: "Dışişleri Bakanlığı",
            },
          ],
        };
      });
      setProposalResult({
        isOpen: true,
        isAccepted: true,
        treatyName: newTreatyName,
        message: `${selectedCountry.name} hükümeti sunduğumuz "${newTreatyName}" anlaşmasını kabul etti. Bu tarihi adım, her iki taraf için de yeni bir dönemin başlangıcını işaret ediyor.`,
      });
    } else {
      setState((prev) => ({
        ...prev,
        notifications: [
          ...(prev.notifications || []),
          {
            id: `news-${Date.now()}`,
            title: `Reddedildi: ${selectedCountry.name}`,
            message: `${selectedCountry.name} hükümeti "${newTreatyName}" teklifimizi reddetti. İlişkilerin geliştirilmesi gerekiyor.`,
            type: "error",
            date: new Date(prev.currentDate),
            sentiment: "negative",
            impact: "medium",
            source: "Dışişleri Bakanlığı",
          },
        ],
      }));
      setProposalResult({
        isOpen: true,
        isAccepted: false,
        treatyName: newTreatyName,
        message: `${selectedCountry.name} hükümeti sunduğumuz "${newTreatyName}" anlaşmasını maalesef reddetti. Şartları veya ikili ilişkilerimizi gözden geçirmemiz gerekebilir.`,
      });
    }

    setNewTreatyName("");
    setNewTreatyDescription("");
    setActiveModalTab("treaties");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
              <Globe size={28} />
            </div>
            Dış Politika & Uluslararası İlişkiler
          </h2>
          <p className="text-slate-400 mt-1">
            Türkiye'nin komşuları, G20 üyeleri ve küresel güçlerle olan
            diplomatik durumu.
          </p>
        </div>

        <div className="relative w-full md:w-64">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Ülke veya Bölge ara..."
            className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex border-b border-slate-700 mt-2">
        <button
          onClick={() => setActiveCategory("countries")}
          className={`px-4 py-3 text-sm font-medium transition-colors ${activeCategory === "countries" ? "text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50" : "text-slate-400 hover:text-slate-300 hover:bg-slate-800/30"}`}
        >
          Ülkeler
        </button>
        <button
          onClick={() => setActiveCategory("organizations")}
          className={`px-4 py-3 text-sm font-medium transition-colors ${activeCategory === "organizations" ? "text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50" : "text-slate-400 hover:text-slate-300 hover:bg-slate-800/30"}`}
        >
          Uluslararası Örgütler
        </button>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/80 border-b border-slate-700">
                <th
                  className="p-4 font-semibold text-slate-300 cursor-pointer hover:bg-slate-800 transition-colors"
                  onClick={() => {
                    setSortField("name");
                    setSortDirection(sortDirection === "asc" ? "desc" : "asc");
                  }}
                >
                  <div className="flex items-center gap-2">
                    {activeCategory === "countries" ? "Ülke" : "Örgüt"}{" "}
                    {sortField === "name" ? (
                      sortDirection === "asc" ? (
                        <ChevronUp size={14} />
                      ) : (
                        <ChevronDown size={14} />
                      )
                    ) : (
                      <ArrowUpDown size={14} className="text-slate-600" />
                    )}
                  </div>
                </th>
                <th
                  className="p-4 font-semibold text-slate-300 cursor-pointer hover:bg-slate-800 transition-colors hidden sm:table-cell"
                  onClick={() => {
                    setSortField("population");
                    setSortDirection(sortDirection === "asc" ? "desc" : "asc");
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Users size={14} className="text-blue-400" /> Nüfus{" "}
                    {sortField === "population" ? (
                      sortDirection === "asc" ? (
                        <ChevronUp size={14} />
                      ) : (
                        <ChevronDown size={14} />
                      )
                    ) : (
                      <ArrowUpDown size={14} className="text-slate-600" />
                    )}
                  </div>
                </th>
                <th
                  className="p-4 font-semibold text-slate-300 cursor-pointer hover:bg-slate-800 transition-colors hidden md:table-cell"
                  onClick={() => {
                    setSortField("gdp");
                    setSortDirection(sortDirection === "asc" ? "desc" : "asc");
                  }}
                >
                  <div className="flex items-center gap-2">
                    <TrendingUp size={14} className="text-emerald-400" /> GSYH{" "}
                    {sortField === "gdp" ? (
                      sortDirection === "asc" ? (
                        <ChevronUp size={14} />
                      ) : (
                        <ChevronDown size={14} />
                      )
                    ) : (
                      <ArrowUpDown size={14} className="text-slate-600" />
                    )}
                  </div>
                </th>
                <th
                  className="p-4 font-semibold text-slate-300 cursor-pointer hover:bg-slate-800 transition-colors"
                  onClick={() => {
                    setSortField("relation");
                    setSortDirection(sortDirection === "asc" ? "desc" : "asc");
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Handshake size={14} className="text-amber-400" /> İlişki
                    Durumu{" "}
                    {sortField === "relation" ? (
                      sortDirection === "asc" ? (
                        <ChevronUp size={14} />
                      ) : (
                        <ChevronDown size={14} />
                      )
                    ) : (
                      <ArrowUpDown size={14} className="text-slate-600" />
                    )}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCountries.map((country) => {
                const currentRel = getDynamicRelation(
                  country.id,
                  country.relationWithTurkey,
                );
                return (
                  <tr
                    key={country.id}
                    onClick={() => setSelectedCountry(country)}
                    className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors cursor-pointer group"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center justify-center drop-shadow-sm group-hover:scale-110 transition-transform">
                          {renderFlag(country.id, country.flag, "w-8 h-6")}
                        </span>
                        <div>
                          <h3 className="font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">
                            {country.name}
                          </h3>
                          <p className="text-xs text-slate-400">
                            {country.region}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hidden sm:table-cell text-slate-300 font-medium">
                      {country.population}
                    </td>
                    <td className="p-4 hidden md:table-cell text-slate-300 font-medium">
                      {country.gdp}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-slate-200">
                            {country.diplomaticStatus}
                          </span>
                          <span
                            className={`text-sm font-bold ${currentRel >= 60 ? "text-emerald-400" : currentRel <= 40 ? "text-red-400" : "text-amber-400"}`}
                          >
                            {currentRel}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              currentRel >= 60
                                ? "bg-emerald-500"
                                : currentRel <= 40
                                  ? "bg-red-500"
                                  : "bg-amber-500"
                            }`}
                            style={{ width: `${currentRel}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {filteredCountries.length === 0 && (
        <div className="text-center py-20 bg-slate-800/50 rounded-xl border border-slate-700 border-dashed">
          <Globe size={48} className="mx-auto text-slate-600 mb-4" />
          <p className="text-slate-400">
            Aradığınız kriterlere uygun ülke bulunamadı.
          </p>
        </div>
      )}

      {selectedCountry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className={`bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full ${activeModalTab === "propose" ? "max-w-6xl h-[90vh]" : "max-w-2xl max-h-[90vh]"} flex flex-col relative animate-in slide-in-from-bottom-4`}
          >
            <button
              onClick={() => setSelectedCountry(null)}
              className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-colors z-20"
            >
              <X size={20} />
            </button>

            <div className="p-6 md:p-8 flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="flex items-center gap-4 mb-6 shrink-0">
                <span className="flex items-center justify-center drop-shadow-md">
                  {renderFlag(selectedCountry.id, selectedCountry.flag, "w-16 h-12")}
                </span>
                <div>
                  <h2 className="text-3xl font-bold text-white mb-1">
                    {selectedCountry.name}
                  </h2>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Globe size={14} />
                    <span>{selectedCountry.region}</span>
                  </div>
                </div>
              </div>

              <div className="flex border-b border-slate-700 mb-6 shrink-0">
                <button
                  onClick={() => setActiveModalTab("overview")}
                  className={`flex-1 pb-3 text-sm font-medium transition-colors ${activeModalTab === "overview" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400 hover:text-slate-300"}`}
                >
                  Genel Bakış
                </button>
                <button
                  onClick={() => setActiveModalTab("treaties")}
                  className={`flex-1 pb-3 text-sm font-medium transition-colors ${activeModalTab === "treaties" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400 hover:text-slate-300"}`}
                >
                  Mevcut Anlaşmalar ({countryTreaties.length})
                </button>
                <button
                  onClick={() => setActiveModalTab("propose")}
                  className={`flex-1 pb-3 text-sm font-medium transition-colors ${activeModalTab === "propose" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400 hover:text-slate-300"}`}
                >
                  Yeni Teklif
                </button>
              </div>

              {activeModalTab === "overview" && (
                <div className="space-y-6 animate-in fade-in duration-300 overflow-y-auto pr-2">
                  <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 text-sm text-indigo-100 leading-relaxed flex gap-3">
                    <Info
                      className="shrink-0 text-indigo-400 mt-0.5"
                      size={18}
                    />
                    <p>{selectedCountry.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                      <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                        <BarChart size={14} className="text-blue-400" />
                        Makroekonomik Veriler
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center pb-2 border-b border-slate-700/50">
                          <span className="text-slate-300 text-sm">Nüfus</span>
                          <span className="text-white font-medium">
                            {selectedCountry.population}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-slate-700/50">
                          <span className="text-slate-300 text-sm">
                            Milli Gelir (GSYH)
                          </span>
                          <span className="text-white font-medium">
                            {selectedCountry.gdp}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300 text-sm">
                            Kişi Başı Gelir
                          </span>
                          <span className="text-white font-medium">
                            {selectedCountry.gdpPerCapita}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                      <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                        <ArrowRightLeft size={14} className="text-amber-400" />
                        Ticaret ve Ekonomi
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center pb-2 border-b border-slate-700/50">
                          <span className="text-slate-300 text-sm">
                            Türkiye ile Ticaret Hacmi
                          </span>
                          <span className="text-amber-400 font-bold">
                            {selectedCountry.tradeVolume}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-slate-700/50">
                          <span className="text-slate-300 text-sm">
                            İhracatımız
                          </span>
                          <span className="text-emerald-400 font-medium">
                            {selectedCountry.exportVolume}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300 text-sm">
                            İthalatımız
                          </span>
                          <span className="text-rose-400 font-medium">
                            {selectedCountry.importVolume}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-bl-full -z-0" />
                    <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4 flex items-center gap-2 relative z-10">
                      <ShieldCheck size={14} className="text-indigo-400" />
                      Stratejik ve Diplomatik Statü
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 relative z-10 mb-5">
                      <div>
                        <span className="block text-xs text-slate-500 mb-1">
                          Stratejik Önem
                        </span>
                        <span className="inline-flex px-2 py-1 bg-slate-900 border border-slate-700 rounded text-sm text-slate-200 font-medium">
                          {selectedCountry.strategicImportance}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-xs text-slate-500 mb-1">
                          Diplomatik Statü
                        </span>
                        <span className="inline-flex px-2 py-1 bg-slate-900 border border-slate-700 rounded text-sm text-slate-200 font-medium">
                          {selectedCountry.diplomaticStatus}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-medium text-slate-300 flex items-center gap-2">
                          <Target
                            size={16}
                            className={
                              getDynamicRelation(
                                selectedCountry.id,
                                selectedCountry.relationWithTurkey,
                              ) >= 60
                                ? "text-emerald-400"
                                : getDynamicRelation(
                                      selectedCountry.id,
                                      selectedCountry.relationWithTurkey,
                                    ) <= 40
                                  ? "text-red-400"
                                  : "text-amber-400"
                            }
                          />
                          Güncel İlişki Puanı
                        </span>
                        <span
                          className="text-2xl font-bold"
                          style={{
                            color:
                              getDynamicRelation(
                                selectedCountry.id,
                                selectedCountry.relationWithTurkey,
                              ) >= 60
                                ? "#34d399"
                                : getDynamicRelation(
                                      selectedCountry.id,
                                      selectedCountry.relationWithTurkey,
                                    ) <= 40
                                  ? "#f87171"
                                  : "#fbbf24",
                          }}
                        >
                          {getDynamicRelation(
                            selectedCountry.id,
                            selectedCountry.relationWithTurkey,
                          )}{" "}
                          <span className="text-sm text-slate-500 font-normal">
                            / 100
                          </span>
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${getDynamicRelation(selectedCountry.id, selectedCountry.relationWithTurkey)}%`,
                            backgroundColor:
                              getDynamicRelation(
                                selectedCountry.id,
                                selectedCountry.relationWithTurkey,
                              ) >= 60
                                ? "#10b981"
                                : getDynamicRelation(
                                      selectedCountry.id,
                                      selectedCountry.relationWithTurkey,
                                    ) <= 40
                                  ? "#ef4444"
                                  : "#f59e0b",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeModalTab === "treaties" && (
                <div className="space-y-6 animate-in fade-in duration-300 overflow-y-auto pr-2">
                  {countryTreaties.length > 0 ? (
                    <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                      <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4 flex items-center gap-2">
                        <FileText size={14} className="text-indigo-400" />
                        Yürürlükteki İkili Anlaşmalar
                      </h3>
                      <div className="space-y-3">
                        {countryTreaties.map((treaty) => (
                          <div
                            key={treaty.id}
                            className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50 hover:border-indigo-500/50 transition-colors"
                          >
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
                                {treaty.type === "trade" && (
                                  <TrendingUp
                                    size={14}
                                    className="text-emerald-400"
                                  />
                                )}
                                {treaty.type === "military" && (
                                  <ShieldCheck
                                    size={14}
                                    className="text-red-400"
                                  />
                                )}
                                {treaty.type === "cultural" && (
                                  <Users size={14} className="text-blue-400" />
                                )}
                                {treaty.type === "social" && (
                                  <Handshake
                                    size={14}
                                    className="text-amber-400"
                                  />
                                )}
                                {treaty.type === "political" && (
                                  <Globe
                                    size={14}
                                    className="text-indigo-400"
                                  />
                                )}
                                {treaty.type === "financial_swap" && (
                                  <BarChart
                                    size={14}
                                    className="text-pink-400"
                                  />
                                )}
                                {treaty.name}
                              </h4>
                              <div className="flex flex-col items-end gap-1">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-800 border border-slate-700 rounded text-xs text-slate-400">
                                  <Calendar size={10} />
                                  {treaty.isIndefinite
                                    ? "Süresiz"
                                    : `${treaty.remainingMonths} ay kaldı`}
                                </span>
                                {!treaty.isIndefinite &&
                                  treaty.remainingMonths <= 3 && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleRenewTreaty(treaty.id);
                                      }}
                                      className="text-[10px] bg-indigo-600 hover:bg-indigo-500 text-white px-2 py-0.5 rounded transition-colors shadow-lg shadow-indigo-900/50 flex items-center gap-1"
                                    >
                                      <RefreshCw size={10} />
                                      Uzatmaya Çalış
                                    </button>
                                  )}
                              </div>
                            </div>
                            <p className="text-xs text-slate-400 mb-2 leading-relaxed whitespace-pre-line">
                              {treaty.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-2 pt-2 border-t border-slate-800">
                              {treaty.effects.gdpGrowth && (
                                <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded">
                                  GSYH: +{treaty.effects.gdpGrowth}%
                                </span>
                              )}
                              {treaty.effects.inflation && (
                                <span className="text-[10px] px-1.5 py-0.5 bg-red-500/10 text-red-400 rounded">
                                  Enflasyon:{" "}
                                  {treaty.effects.inflation > 0 ? "+" : ""}
                                  {treaty.effects.inflation}%
                                </span>
                              )}
                              {treaty.effects.stability && (
                                <span className="text-[10px] px-1.5 py-0.5 bg-blue-500/10 text-blue-400 rounded">
                                  İstikrar: +{treaty.effects.stability}
                                </span>
                              )}
                              {treaty.effects.publicSupport && (
                                <span className="text-[10px] px-1.5 py-0.5 bg-amber-500/10 text-amber-400 rounded">
                                  Halk Desteği: +{treaty.effects.publicSupport}
                                </span>
                              )}
                              {treaty.effects.relationBonus && (
                                <span className="text-[10px] px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded">
                                  İlişki Bonusu: +{treaty.effects.relationBonus}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700 text-center">
                      <FileText
                        size={48}
                        className="mx-auto text-slate-600 mb-4"
                      />
                      <p className="text-slate-400">
                        Yürürlükte olan bir anlaşma bulunmuyor.
                      </p>
                      <button
                        onClick={() => setActiveModalTab("propose")}
                        className="mt-4 px-4 py-2 bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 rounded-lg text-sm transition-colors"
                      >
                        Yeni Anlaşma Teklif Et
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeModalTab === "propose" && (
                <div className="flex-1 flex flex-col pt-4 min-h-0 overflow-hidden">
                  <NegotiationTable
                    state={state}
                    setState={setState}
                    selectedCountry={selectedCountry}
                    onSuccess={(treatyName, message) => {
                      setProposalResult({
                        isOpen: true,
                        isAccepted: true,
                        treatyName,
                        message,
                      });
                      setActiveModalTab("treaties");
                    }}
                    onCancel={() => setActiveModalTab("overview")}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Proposal Result Modal */}
      {proposalResult && proposalResult.isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-in zoom-in-95 duration-300">
            <div
              className={`h-2 w-full ${proposalResult.isAccepted ? "bg-emerald-500" : "bg-red-500"}`}
            />
            <div className="p-8 text-center space-y-6">
              <div
                className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${proposalResult.isAccepted ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}
              >
                {proposalResult.isAccepted ? (
                  <CheckCircle size={32} />
                ) : (
                  <XCircle size={32} />
                )}
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {proposalResult.isAccepted
                    ? "Anlaşma Kabul Edildi!"
                    : "Anlaşma Reddedildi!"}
                </h3>
                <p className="text-slate-300 leading-relaxed text-sm">
                  {proposalResult.message}
                </p>
              </div>

              <button
                onClick={() => setProposalResult(null)}
                className={`w-full py-3 rounded-xl font-bold text-white transition-colors ${
                  proposalResult.isAccepted
                    ? "bg-emerald-600 hover:bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                    : "bg-red-600 hover:bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                }`}
              >
                Devam Et
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
