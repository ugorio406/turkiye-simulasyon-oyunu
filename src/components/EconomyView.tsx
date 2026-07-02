import React, { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  ComposedChart,
} from "recharts";

// Fallback initial data
const fallbackHistory = [
  {
    month: "Eyl 25",
    budget: 2000,
    gelir: 500,
    gider: 650,
    export: 22,
    import: 29,
    inflation: 61,
    unemployment: 9.1,
    gdpGrowth: 5.5,
    interestRate: 50,
    internalDebt: 3400,
    exchangeRate: 28.1,
    reserves: 122,
  },
  {
    month: "Eki 25",
    budget: 2000,
    gelir: 550,
    gider: 600,
    export: 23,
    import: 28,
    inflation: 62,
    unemployment: 9.0,
    gdpGrowth: 5.6,
    interestRate: 50,
    internalDebt: 3450,
    exchangeRate: 28.8,
    reserves: 128,
  },
  {
    month: "Kas 25",
    budget: 2000,
    gelir: 600,
    gider: 800,
    export: 24,
    import: 31,
    inflation: 64.7,
    unemployment: 8.8,
    gdpGrowth: 5.2,
    interestRate: 50,
    internalDebt: 3480,
    exchangeRate: 29.2,
    reserves: 135,
  },
  {
    month: "Ara 25",
    budget: 2000,
    gelir: 700,
    gider: 650,
    export: 21,
    import: 27,
    inflation: 65,
    unemployment: 8.9,
    gdpGrowth: 4.5,
    interestRate: 50,
    internalDebt: 3500,
    exchangeRate: 29.8,
    reserves: 141,
  },
];

const sectorData = [
  { name: "Hizmet", value: 55 },
  { name: "Sanayi", value: 25 },
  { name: "Tarım", value: 10 },
  { name: "İnşaat", value: 10 },
];
const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  FileWarning,
  Percent,
  Globe,
  Users,
  Building,
  ChevronDown,
  ChevronUp,
  Handshake,
  Gift,
  Scale,
  AlertTriangle,
  Search,
  ThumbsUp,
  ThumbsDown,
  Banknote
} from "lucide-react";
import { initialPolicies, getPolicyCost } from "../data/policies";
import { initialTaxes } from "../data/taxes";
import { foreignCountries } from "../data/countries";
import {
  calculateTaxRevenue,
  calculateMinistryBudgets,
  calculateSingleTaxRevenue,
} from "../utils/taxesUtils";
import { getCreditRating, getExternalInterestRate } from "../game/engine";
import { initialMinistersData } from "../data/ministers";

import { topHoldings } from "../data/privateSector";
import { renderFlag } from "../utils/flagUtils";

export function EconomyView({
  state,
  setState,
}: {
  state: any;
  setState: React.Dispatch<React.SetStateAction<any>>;
}) {
  const [pendingMoneyPrinting, setPendingMoneyPrinting] = useState<
    number | null
  >(null);
  const [showPrintingDialog, setShowPrintingDialog] = useState(false);
  const [pendingIntervention, setPendingIntervention] = useState<number | null>(
    null,
  );
  const [showInterventionDialog, setShowInterventionDialog] = useState(false);
  const [activeTab, setActiveTab] = useState<"ozet" | "merkez" | "finansman" | "ozel" | "borsa">(
    "ozet",
  );
  const [detailsModal, setDetailsModal] = useState<"income" | "expense" | null>(null);
  const [expandedDetailItems, setExpandedDetailItems] = useState<string[]>([]);
  const [expandedHolding, setExpandedHolding] = useState<string | null>(null);
  const [grantHoldingId, setGrantHoldingId] = useState<string | null>(null);
  const [grantAmount, setGrantAmount] = useState<number>(100);
  const [grantUnit, setGrantUnit] = useState<'million' | 'billion'>('million');
  const [holdingPage, setHoldingPage] = useState(1);
  const holdingsPerPage = 20;

  const currentMonthLabel = state.currentDate.toLocaleDateString("tr-TR", {
    month: "short",
    year: "2-digit",
  });

  const currentGDPUsd = (state.gdp || 35000000000000) / (state.exchangeRate || 30.1);
  const initialGDPUsd = 35000000000000 / 30.1;
  const gdpRatio = currentGDPUsd / initialGDPUsd;
  const monthIndex = state.currentDate.getMonth() + state.currentDate.getFullYear() * 12;

  const dynamicHoldings = useMemo(() => {
    return topHoldings.map(holding => {
      const randomFactor = 1 + (Math.sin(holding.rank * monthIndex) * 0.05);
      const currentMarketCap = holding.marketCap * gdpRatio * randomFactor;
      return {
        ...holding,
        currentMarketCap,
        randomFactor
      };
    }).sort((a, b) => b.currentMarketCap - a.currentMarketCap)
      .slice(0, 100)
      .map((h, i) => ({ ...h, displayRank: i + 1 }));
  }, [state.gdp, state.exchangeRate, state.currentDate]);

  const handleHoldingInteraction = (holdingId: string, action: 'tax_exemption' | 'tax_break' | 'investigation' | 'fine' | 'improve_relations' | 'worsen_relations' | 'grant', payload?: any) => {
    setState((prev: any) => {
      const holding = topHoldings.find(h => h.id === holdingId);
      if (!holding) return prev;

      const currentTurn = prev.currentDate.getTime();
      const actions = prev.holdingActions || {};
      const holdingAction = actions[holdingId] || {};

      if (action === 'fine' && holdingAction.lastFineDate === currentTurn) {
        return prev;
      }
      if (action === 'investigation' && holdingAction.lastInvestigationDate === currentTurn) {
        return prev;
      }

      const currentRelations = prev.holdingRelations || {};
      const currentRelation = currentRelations[holdingId] ?? holding.relationWithGovernment;
      let newRelation = currentRelation;
      let budgetChange = 0;
      let notification = null;
      let publicSupportChange = 0;

      // Base amounts for visual interactions (could be scaled with holding market cap in a full sim)
      // 5 Billion TRY base
      const baseAmount = 5000000000 * (holding.marketCap / 10); 

      let newHoldingAction = { ...holdingAction };

      if (action === 'grant') {
        const amountTRY = payload?.amount || 0;
        const impact = Math.min(20, (amountTRY / 1000000000) * 2); // 2 relations point per billion, max 20 per grant
        newRelation = Math.min(100, currentRelation + impact);
        budgetChange = -amountTRY;
        publicSupportChange = -(impact * 0.1);
        notification = {
          id: Date.now().toString(),
          title: "Hibe Verildi",
          message: `${holding.name} şirketine teşvik ve hibe sağlandı. Şirketle ilişkiler güçlendi.`,
          type: "success"
        };
      } else if (action === 'tax_exemption') {
        if (newHoldingAction.taxExempted) {
          newHoldingAction.taxExempted = false;
          newRelation = Math.max(0, currentRelation - 5);
          notification = {
            id: Date.now().toString(),
            title: "Vergi Muafiyeti İptal Edildi",
            message: `${holding.name} için sağlanan vergi muafiyeti geri alındı.`,
            type: "info"
          };
        } else {
          newHoldingAction.taxExempted = true;
          newRelation = Math.min(100, currentRelation + 15);
          budgetChange = -baseAmount;
          publicSupportChange = -1.5;
          notification = {
            id: Date.now().toString(),
            title: "Vergi Muafiyeti Sağlandı",
            message: `${holding.name} için vergi muafiyeti onaylandı. Holding ile ilişkiler güçlendi ancak bütçeden feragat edildi ve halktan tepki çekti.`,
            type: "info"
          };
        }
      } else if (action === 'tax_break') {
        if (newHoldingAction.taxBreak) {
          newHoldingAction.taxBreak = false;
          newRelation = Math.max(0, currentRelation - 3);
          notification = {
            id: Date.now().toString(),
            title: "Vergi İndirimi İptal Edildi",
            message: `${holding.name} için sağlanan vergi indirimi iptal edildi.`,
            type: "info"
          };
        } else {
          newHoldingAction.taxBreak = true;
          newRelation = Math.min(100, currentRelation + 8);
          budgetChange = -(baseAmount * 0.4);
          publicSupportChange = -0.8;
          notification = {
            id: Date.now().toString(),
            title: "Vergi İndirimi Verildi",
            message: `${holding.name} için özel vergi indirimi uygulandı. Şirketin hükümetle ilişkileri olumlu etkilendi.`,
            type: "info"
          };
        }
      } else if (action === 'investigation') {
        newRelation = Math.max(0, currentRelation - 15);
        publicSupportChange = +1.0;
        newHoldingAction.lastInvestigationDate = currentTurn;
        notification = {
          id: Date.now().toString(),
          title: "Soruşturma Başlatıldı",
          message: `${holding.name} hakkında rekabet ve vergi usulsüzlüğü şüphesiyle geniş çaplı soruşturma başlatıldı.`,
          type: "warning"
        };
      } else if (action === 'fine') {
        newRelation = Math.max(0, currentRelation - 25);
        budgetChange = baseAmount * 0.8;
        publicSupportChange = 2.0;
        newHoldingAction.lastFineDate = currentTurn;
        notification = {
          id: Date.now().toString(),
          title: "Ceza Kesildi",
          message: `${holding.name} hesaplarında usulsüzlük tespitiyle ağır ceza kesildi. Hazineye gelir sağlandı ve halk nezdinde destek buldu.`,
          type: "success"
        };
      } else if (action === 'improve_relations') {
        if (newHoldingAction.relationFocus === 'improve') {
          newHoldingAction.relationFocus = null;
          notification = {
            id: Date.now().toString(),
            title: "İlişki Geliştirme İptal Edildi",
            message: `${holding.name} ile olan özel PR çalışmaları durduruldu.`,
            type: "info"
          };
        } else {
          newHoldingAction.relationFocus = 'improve';
          notification = {
            id: Date.now().toString(),
            title: "İlişkiler Geliştiriliyor",
            message: `${holding.name} ile ilişkileri düzeltmek için çalışmalara başlandı (Aylık bütçe ve düzenli iyileşme).`,
            type: "info"
          };
        }
      } else if (action === 'worsen_relations') {
        if (newHoldingAction.relationFocus === 'worsen') {
          newHoldingAction.relationFocus = null;
          notification = {
            id: Date.now().toString(),
            title: "Karşıt Tutum Bırakıldı",
            message: `${holding.name} hakkında sürdürülen sert tutumdan vazgeçildi.`,
            type: "info"
          };
        } else {
          newHoldingAction.relationFocus = 'worsen';
          notification = {
            id: Date.now().toString(),
            title: "İlişkiler Kötüleştiriliyor",
            message: `${holding.name} şirketine karşı sistemli eleştiri kampanyası başlatıldı.`,
            type: "warning"
          };
        }
      }

      return {
        ...prev,
        budget: prev.budget + budgetChange,
        publicSupport: Math.max(0, Math.min(100, prev.publicSupport + publicSupportChange)),
        holdingRelations: {
          ...currentRelations,
          [holdingId]: newRelation
        },
        holdingActions: {
          ...actions,
          [holdingId]: newHoldingAction
        },
        notifications: [notification, ...(prev.notifications || [])].slice(0, 10)
      };
    });
  };

  // Use history data, prepend fallbacks if history is short
  const combinedHistory = [...fallbackHistory, ...(state.history || [])];

  // Map to distinct chart variables
  const budgetData = combinedHistory.map((h) => ({
    month: h.month,
    gelir: h.gelir,
    gider: h.gider,
  }));
  const tradeData = combinedHistory.map((h) => ({
    month: h.month,
    export: h.export,
    import: h.import,
  }));

  const inflationData = combinedHistory.map((h) => ({
    month: h.month,
    value: Number(h.inflation.toFixed(1)),
  }));

  // Add current state to the very end of inflation/unemployment to show the real current moment
  if (
    !state.history ||
    state.history.length === 0 ||
    state.history[state.history.length - 1].month !== currentMonthLabel
  ) {
    inflationData.push({
      month: currentMonthLabel,
      value: Number(state.inflation.toFixed(1)),
    });
  }

  const unemploymentData = combinedHistory.map((h) => ({
    month: h.month,
    value: Number(h.unemployment.toFixed(1)),
  }));
  if (
    !state.history ||
    state.history.length === 0 ||
    state.history[state.history.length - 1].month !== currentMonthLabel
  ) {
    unemploymentData.push({
      month: currentMonthLabel,
      value: Number(state.unemployment.toFixed(1)),
    });
  }

  const growthData = combinedHistory
    .map((h, i) => ({
      quarter: h.month,
      value: Number(h.gdpGrowth.toFixed(1)),
    }))
    .filter((v, i) => i % 3 === 0)
    .slice(-4);
  if (
    !state.history ||
    state.history.length === 0 ||
    state.history[state.history.length - 1].month !== currentMonthLabel
  ) {
    growthData.push({
      quarter: "Güncel",
      value: Number((state.gdpGrowth || 0).toFixed(1)),
    });
  }

  const exchangeRateData = combinedHistory.map((h) => ({
    month: h.month,
    value: Number((h.exchangeRate || 30.1).toFixed(2)),
  }));
  if (
    !state.history ||
    state.history.length === 0 ||
    state.history[state.history.length - 1].month !== currentMonthLabel
  ) {
    exchangeRateData.push({
      month: currentMonthLabel,
      value: Number((state.exchangeRate || 30.1).toFixed(2)),
    });
  }

  const reservesData = combinedHistory.map((h) => ({
    month: h.month,
    value: Number((h.reserves || 145.0).toFixed(1)),
  }));
  if (
    !state.history ||
    state.history.length === 0 ||
    state.history[state.history.length - 1].month !== currentMonthLabel
  ) {
    reservesData.push({
      month: currentMonthLabel,
      value: Number((state.reserves || 145.0).toFixed(1)),
    });
  }

  const internalDebt = state.internalDebt || 0;
  const interestRate = state.interestRate || 50;

  interface DetailItem {
    name: string;
    amount: number;
    subItems?: { name: string; amount: number }[];
  }

  const currentPriceIndex = state.priceIndex || 1.0;

  let rawMonthlyPolicyExpense = 0;
  let rawMonthlyPolicyIncome = 0;
  const policyExpenseSubItems: { name: string; amount: number }[] = [];
  const policyIncomeSubItems: { name: string; amount: number }[] = [];

  if (state.implementedPolicyIds) {
    state.implementedPolicyIds.forEach(id => {
      if (id.startsWith('tax-')) return;
      const pol = initialPolicies.find((p) => p.id === id);
      if (pol?.costType === "Tek Seferlik") return;
      const baseCost = (getPolicyCost(id) * (state.priceIndex || 1.0)) / 12;
      const fundingRatio = (state.policyFundingLevels?.[id] ?? 100) / 100;
      const cost = baseCost * fundingRatio;
      if (cost > 0) {
        rawMonthlyPolicyExpense += cost;
        policyExpenseSubItems.push({ name: pol?.title || id, amount: cost * currentPriceIndex });
      } else if (cost < 0) {
        rawMonthlyPolicyIncome += Math.abs(cost);
        policyIncomeSubItems.push({ name: pol?.title || id, amount: Math.abs(cost) * currentPriceIndex });
      }
    });
  }

  const policyExpense = rawMonthlyPolicyExpense * currentPriceIndex;
  const policyIncome = rawMonthlyPolicyIncome * currentPriceIndex;

  const taxResults = calculateTaxRevenue(state.taxRates || {}, state);
  const totalYearlyRevenue = taxResults.totalYearlyRevenue * currentPriceIndex;
  let monthlyTaxRevenue = totalYearlyRevenue / 12;
  if (
    state.implementedPolicyIds &&
    state.implementedPolicyIds.includes("eko-1")
  ) {
    monthlyTaxRevenue *= 0.9;
  }

  const ministryResults = calculateMinistryBudgets(state, totalYearlyRevenue);
  const totalMinistryMonthlyCost = ministryResults.totalMinistryMonthlyCost;

  const monthlyInterestExpense = (internalDebt * (interestRate / 100)) / 12;

  const currentCds = state.cdsScore || 450.0;
  const externalInterestRate = getExternalInterestRate(currentCds);

  // Calculate how much of the external debt is from specific treaties to avoid double-charging interest
  let treatyExternalDebtUsd = 0;
  let treatyMonthlyInterestUsd = 0;
  (state.treaties || []).forEach((treaty: any) => {
    if (
      treaty.isActive &&
      treaty.type === "financial_borrow" &&
      treaty.loanAmountUsd
    ) {
      treatyExternalDebtUsd += Math.abs(treaty.loanAmountUsd);
      if (treaty.loanInterestRate) {
        treatyMonthlyInterestUsd +=
          (Math.abs(treaty.loanAmountUsd) * (treaty.loanInterestRate / 100)) /
          12;
      }
    } else if (
      treaty.isActive &&
      treaty.type === "financial_lend" &&
      treaty.loanAmountUsd
    ) {
      if (treaty.loanInterestRate) {
        treatyMonthlyInterestUsd -=
          (Math.abs(treaty.loanAmountUsd) * (treaty.loanInterestRate / 100)) /
          12;
      }
    }
  });

  const marketExternalDebtUsd = Math.max(
    0,
    (state.externalDebt || 500.0) - treatyExternalDebtUsd,
  );
  const marketExternalDebtTry =
    marketExternalDebtUsd * 1_000_000_000 * (state.exchangeRate || 30.1);
  const treatyMonthlyInterestTry =
    treatyMonthlyInterestUsd * 1_000_000_000 * (state.exchangeRate || 30.1);

  let monthlyExternalInterestExpense = 0;
  if ((state.reserves || 145) >= 20 && currentCds < 900) {
    monthlyExternalInterestExpense =
      (marketExternalDebtTry * (externalInterestRate / 100)) / 12 +
      treatyMonthlyInterestTry;
  }

  const moneyPrinted = state.monthlyMoneyPrinting || 0;
  const totalMonthlyIncome = monthlyTaxRevenue + policyIncome + moneyPrinted;
  const totalMonthlyExpenses = policyExpense + totalMinistryMonthlyCost;
  const netMonthlyChange = totalMonthlyIncome - totalMonthlyExpenses;

  // Detailed Income List
  const incomeDetails: DetailItem[] = [];
  
  // Breakdown taxes
  if (state.taxRates) {
    let sumTaxesBeforeScaling = 0;
    const taxRevenues = initialTaxes.map(tax => {
        const rate = state.taxRates[tax.id] || 0;
        const revenue = calculateSingleTaxRevenue(tax.id, rate).projectedRevenue;
        sumTaxesBeforeScaling += revenue;
        return { name: tax.name, amount: revenue };
    }).filter(t => t.amount > 0);

    const scale = sumTaxesBeforeScaling > 0 ? (totalYearlyRevenue / sumTaxesBeforeScaling) : 1;
    
    const taxSubItems: { name: string; amount: number }[] = [];
    taxRevenues.forEach(t => {
       const finalAmt = (t.amount * scale * currentPriceIndex) / 12;
       incomeDetails.push({ name: t.name, amount: finalAmt });
    });
  }

  if (policyIncome > 0) {
    incomeDetails.push({ name: "Politika Gelirleri", amount: policyIncome, subItems: policyIncomeSubItems.sort((a,b) => b.amount - a.amount) });
  }
  if (moneyPrinted > 0) {
    incomeDetails.push({ name: "Para Basımı (Emisyon)", amount: moneyPrinted });
  }
  incomeDetails.sort((a, b) => b.amount - a.amount);

  // Detailed Expense List
  const expenseDetails: DetailItem[] = [];
  if (policyExpense > 0) {
    expenseDetails.push({ name: "Politika ve Teşvik Giderleri", amount: policyExpense, subItems: policyExpenseSubItems.sort((a,b) => b.amount - a.amount) });
  }
  if (totalMinistryMonthlyCost > 0) {
    const ministrySubItems = Object.entries(ministryResults.monthlyBudgets || {}).map(([id, amount]) => {
      const dept = initialMinistersData.find((d: any) => d.id === id);
      return { name: dept?.title || id, amount: amount as number };
    }).sort((a, b) => b.amount - a.amount);
    expenseDetails.push({ name: "Bakanlık Bütçeleri (Kamu Giderleri)", amount: totalMinistryMonthlyCost, subItems: ministrySubItems });
  }
  expenseDetails.sort((a, b) => b.amount - a.amount);

  const getMarketChanges = (key: "bist100" | "sp500" | "goldOunceUsd" | "exchangeRate" | "euroRate", currentValue: number, className: string = "") => {
    if (!state.history || state.history.length === 0) return null;

    const renderChange = (months: number, label: string) => {
      const pastIndex = Math.max(0, state.history!.length - months);
      const pastValue = state.history![pastIndex][key];
      if (!pastValue) return null;
      
      const change = ((currentValue - pastValue) / pastValue) * 100;

      const isPositive = change >= 0.05;
      const isNegative = change <= -0.05;
      
      let colorClass = "text-slate-400 border-slate-700/50 bg-slate-900/40";
      let text = `%0.0 değişmedi`;
      let Icon = null;
      
      if (isPositive) {
        colorClass = "text-emerald-400 border-emerald-900/50 bg-emerald-900/20";
        text = `%${change.toFixed(1)} arttı`;
        Icon = TrendingUp;
      } else if (isNegative) {
        colorClass = "text-red-400 border-red-900/50 bg-red-900/20";
        text = `%${Math.abs(change).toFixed(1)} düştü`;
        Icon = TrendingDown;
      }
      
      return (
        <div key={label} className={`flex items-center justify-between gap-2 text-xs font-bold px-2 py-1 rounded-md border ${colorClass}`}>
          <span>{label}</span>
          <div className="flex items-center">
            {Icon && <Icon size={14} className="mr-1" />}
            {text}
          </div>
        </div>
      );
    };

    return (
      <div className={`flex flex-col gap-1 w-full max-w-[180px] ${className}`}>
        {renderChange(3, "Son 3 Ay")}
        {state.history.length > 3 && renderChange(12, "Son 1 Yıl")}
      </div>
    );
  };

  // Icons

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Makroekonomik Göstergeler
        </h2>
        <div className="text-slate-400 text-sm">
          {currentMonthLabel} Tahmini Veriler
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-slate-700">
        <button
          onClick={() => setActiveTab("ozet")}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            activeTab === "ozet"
              ? "bg-indigo-600 text-white"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200"
          }`}
        >
          Genel Göstergeler
        </button>
        <button
          onClick={() => setActiveTab("merkez")}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            activeTab === "merkez"
              ? "bg-indigo-600 text-white"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200"
          }`}
        >
          Merkez Bankası & Para Politikası
        </button>
        <button
          onClick={() => setActiveTab("finansman")}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            activeTab === "finansman"
              ? "bg-indigo-600 text-white"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200"
          }`}
        >
          Hazine & Dış Finansman
        </button>
        <button
          onClick={() => setActiveTab("borsa")}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            activeTab === "borsa"
              ? "bg-indigo-600 text-white"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200"
          }`}
        >
          Borsa & Piyasalar
        </button>
        <button
          onClick={() => setActiveTab("ozel")}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            activeTab === "ozel"
              ? "bg-indigo-600 text-white"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200"
          }`}
        >
          Özel Sektör
        </button>
      </div>

      {activeTab === "ozet" && (
        <div className="space-y-6 animate-in fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* Hazine Bakiyesi */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">
                  Hazine Bakiyesi
                </p>
                <h3 className="text-3xl font-bold text-emerald-400">
                  ₺{(state.budget / 1000000000).toFixed(2)} Milyar
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Net Değişim:{" "}
                  <span
                    className={
                      netMonthlyChange >= 0
                        ? "text-emerald-400"
                        : "text-red-400"
                    }
                  >
                    {netMonthlyChange >= 0 ? "+" : "-"}₺
                    {(Math.abs(netMonthlyChange) / 1000000000).toFixed(2)} Mr/Ay
                  </span>
                </p>
                <p className="text-[9px] text-slate-600 mt-2 italic">
                  Formül: (Aylık Toplam Gelir) - (Aylık Toplam Gider + Mevcut
                  Faize Göre Aylık Yük)
                </p>
              </div>
              <div className="bg-emerald-500/10 p-4 rounded-full text-emerald-400 shrink-0">
                <Wallet size={32} />
              </div>
            </div>

            {/* Aylık Toplam Gelir */}
            <div 
              onClick={() => setDetailsModal('income')}
              className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex items-center justify-between cursor-pointer hover:bg-slate-700 transition-colors">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">
                  Aylık Toplam Gelir (Detaylar İçin Tıklayın)
                </p>
                <h3 className="text-3xl font-bold text-emerald-400">
                  +₺{(totalMonthlyIncome / 1000000000).toFixed(2)} Milyar
                </h3>
                <p className="text-xs text-slate-500 mt-1 text-emerald-500/70">
                  Toplanan Vergiler + Politikalar + Emisyon
                </p>
              </div>
              <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-400 shrink-0">
                <PiggyBank size={32} />
              </div>
            </div>

            {/* Aylık Toplam Giderler */}
            <div 
              onClick={() => setDetailsModal('expense')}
              className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex items-center justify-between cursor-pointer hover:bg-slate-700 transition-colors">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">
                  Aylık Toplam Giderler (Detaylar İçin Tıklayın)
                </p>
                <h3 className="text-3xl font-bold text-blue-400">
                  -₺
                  {(
                    totalMonthlyExpenses /
                    1000000000
                  ).toFixed(2)}{" "}
                  Milyar
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Bakanlıklar, Altyapı, Politikalar, Borç Faizi (
                  <span className="text-red-400 text-[10px]">
                    Dış Faiz: -₺
                    {(monthlyExternalInterestExpense / 1000000000).toFixed(
                      1,
                    )}{" "}
                    Mr
                  </span>
                  )
                </p>
              </div>
              <div className="p-4 rounded-full bg-blue-500/10 text-blue-400 shrink-0">
                <TrendingDown size={32} />
              </div>
            </div>

            {/* İç Borç */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">
                  Toplam İç Borç
                </p>
                <h3 className="text-3xl font-bold text-red-400">
                  ₺{Math.round(internalDebt / 1000000000)} Milyar
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Mevcut Faize Göre Aylık Yük:{" "}
                  <span className="text-red-400">
                    -₺{Math.round(monthlyInterestExpense / 1000000000)} Mr/Ay
                  </span>
                </p>
              </div>
              <div className="p-4 rounded-full bg-red-500/10 text-red-500 shrink-0">
                <FileWarning size={32} />
              </div>
            </div>

            {/* GSYH */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">
                  Gayrisafi Yurt İçi Hasıla (Milli Gelir)
                </p>
                <h3 className="text-3xl font-bold text-white">
                  $
                  {(
                    (state.gdp || 35000000000000) /
                    (state.exchangeRate || 30.1) /
                    1000000000000
                  )
                    .toFixed(2)
                    .replace(".", ",")}{" "}
                  Trilyon
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  TL Cinsinden:{" "}
                  <span className="text-slate-400">
                    ₺
                    {((state.gdp || 35000000000000) / 1000000000000)
                      .toFixed(2)
                      .replace(".", ",")}{" "}
                    Trilyon
                  </span>
                </p>
              </div>
              <div className="p-4 rounded-full bg-blue-500/10 text-blue-400 shrink-0">
                <TrendingUp size={32} />
              </div>
            </div>

            {/* Kişi Başına GSYH */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">
                  Kişi Başına Düşen GSYH
                </p>
                <h3 className="text-3xl font-bold text-white">
                  $
                  {Math.round(state.gdpPerCapita || 13679).toLocaleString(
                    "tr-TR",
                  )}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Nüfus: ~85 Milyon (Sabit Alınmıştır)
                </p>
              </div>
              <div className="p-4 rounded-full bg-indigo-500/10 text-indigo-400 shrink-0">
                <Users size={32} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* Chart 1: Enflasyon */}
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl">
              <h3 className="text-sm font-medium text-slate-300 mb-4">
                TÜFE Yıllık Enflasyon (%)
              </h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={inflationData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickMargin={8}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      fontSize={11}
                      domain={["dataMin - 5", "dataMax + 5"]}
                      tickFormatter={(v) => Number(v).toFixed(1)}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "none",
                        borderRadius: "8px",
                        color: "#f8fafc",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#ef4444"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#ef4444", strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: İşsizlik */}
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl">
              <h3 className="text-sm font-medium text-slate-300 mb-4">
                İşsizlik Oranı (%)
              </h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={unemploymentData}>
                    <defs>
                      <linearGradient id="colorU" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="#f59e0b"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#f59e0b"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickMargin={8}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      fontSize={11}
                      domain={["dataMin - 1", "dataMax + 1"]}
                      tickFormatter={(v) => Number(v).toFixed(1)}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "none",
                        borderRadius: "8px",
                        color: "#f8fafc",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#f59e0b"
                      fillOpacity={1}
                      fill="url(#colorU)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 7: Büyüme (GDP) */}
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl md:col-span-2">
              <h3 className="text-sm font-medium text-slate-300 mb-4">
                GSYH Büyüme Oranı (%)
              </h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthData}>
                    <defs>
                      <linearGradient id="colorG" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="#8b5cf6"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#8b5cf6"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="quarter"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickMargin={8}
                    />
                    <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 8]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "none",
                        borderRadius: "8px",
                        color: "#f8fafc",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#8b5cf6"
                      fillOpacity={1}
                      fill="url(#colorG)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 8: Sektörel Dağılım (Pie) */}
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl md:col-span-2 xl:col-span-4">
              <h3 className="text-sm font-medium text-slate-300 mb-4">
                Ekonominin Sektörel Dağılımı
              </h3>
              <div className="h-48 flex justify-center items-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sectorData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      labelLine={false}
                    >
                      {sectorData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "none",
                        borderRadius: "8px",
                        color: "#f8fafc",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "merkez" && (
        <div className="space-y-6 animate-in fade-in">
          {/* Merkez Bankası Politikaları */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
              <Building size={24} className="text-blue-400" />
              <h2 className="text-xl font-bold text-white">
                Merkez Bankası Yönetimi
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Kolon 1: Faiz Politikası */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-300">
                    Faiz Politikası
                  </h3>
                  <div className="p-2 rounded-full bg-orange-500/10 text-orange-400 shrink-0">
                    <Percent size={18} />
                  </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400 mb-1">
                    Mevcut Politika Faizi
                  </p>
                  <h4 className="text-2xl font-bold text-orange-400 mb-4">
                    %{interestRate.toFixed(2)}
                  </h4>

                  <label className="block text-xs text-slate-400 mb-1">
                    Yönetim Modeli
                  </label>
                  <select
                    value={state.centralBankMode || "manual"}
                    onChange={(e) =>
                      setState((s: any) => ({
                        ...s,
                        centralBankMode: e.target.value,
                      }))
                    }
                    className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none mb-3 text-sm"
                  >
                    <option value="independent">
                      Bağımsız Yönetim (Rasyonel)
                    </option>
                    <option value="growth">Düşük Faiz (Büyüme Odaklı)</option>
                    <option value="anti-inflation">
                      Anti-Enflasyon (Sıkı Para)
                    </option>
                    <option value="manual">Tamamen Manuel</option>
                  </select>

                  {(state.centralBankMode || "manual") === "manual" && (
                    <div className="pt-2 border-t border-slate-700">
                      <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                        <span>Min: %1</span>
                        <span>Sizin Seçiminiz: %{interestRate.toFixed(2)}</span>
                        <span>Maks: %300</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="300"
                        step="0.5"
                        value={interestRate}
                        onChange={(e) =>
                          setState((s: any) => ({
                            ...s,
                            interestRate: parseFloat(e.target.value),
                          }))
                        }
                        className="w-full accent-orange-500"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Kolon 2: Rezerv Yönetimi */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-300">
                    Rezerv Yönetimi
                  </h3>
                  <div className="p-2 rounded-full bg-blue-500/10 text-blue-400 shrink-0">
                    <Globe size={18} />
                  </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400 mb-1">
                    Mevcut Brüt Rezerv
                  </p>
                  <h4 className="text-2xl font-bold text-blue-400 mb-4">
                    ${state.reserves?.toFixed(1) || 0} Mr
                  </h4>

                  <label className="block text-xs text-slate-400 mb-1">
                    Müdahale Politikası
                  </label>
                  <select
                    value={state.reservePolicy || "rational"}
                    onChange={(e) =>
                      setState((s: any) => ({
                        ...s,
                        reservePolicy: e.target.value,
                      }))
                    }
                    className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none mb-3"
                  >
                    <option value="rational">1. Bağımsız Rasyonel</option>
                    <option value="aggressive_defense">
                      2. Agresif Kur Savunması
                    </option>
                    <option value="exporter">3. İhracatçı Modeli</option>
                    <option value="free_floating">4. Serbest Dalgalanma</option>
                    <option value="manual">5. Tamamen Manuel</option>
                  </select>

                  {/* Info texts for reserve policy */}
                  {state.reservePolicy === "aggressive_defense" && (
                    <p className="text-[10px] text-amber-400 mt-1">
                      Kur sabit tutulur, rezerv hızla erir.
                    </p>
                  )}
                  {state.reservePolicy === "exporter" && (
                    <p className="text-[10px] text-emerald-400 mt-1">
                      Kur bilerek yükseltilir, rezerv artar.
                    </p>
                  )}
                  {state.reservePolicy === "free_floating" && (
                    <p className="text-[10px] text-indigo-400 mt-1">
                      Rezervlere dokunulmaz. Kur dalgalanır.
                    </p>
                  )}
                  {(!state.reservePolicy ||
                    state.reservePolicy === "rational") && (
                    <p className="text-[10px] text-slate-500 mt-1">
                      Uzmanlar optimum müdahale eder.
                    </p>
                  )}

                  {state.reservePolicy === "manual" && (
                    <div className="pt-3 border-t border-slate-700 mt-3 space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] text-emerald-400 block mb-1">
                            Piyasadan Döviz Al
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              min="0"
                              max="100"
                              step="0.5"
                              value={
                                pendingIntervention !== null &&
                                pendingIntervention > 0
                                  ? pendingIntervention
                                  : ""
                              }
                              onChange={(e) => {
                                const val = parseFloat(e.target.value) || 0;
                                setPendingIntervention(val > 0 ? val : null);
                              }}
                              placeholder="0"
                              className="w-full bg-slate-950 border border-emerald-900/50 text-emerald-300 rounded p-1.5 pl-6 text-sm focus:border-emerald-500 outline-none"
                            />
                            <span className="absolute left-2 top-1.5 text-emerald-500/50 text-sm">
                              $
                            </span>
                          </div>
                        </div>
                        <div>
                          <label className="text-[10px] text-red-400 block mb-1">
                            Piyasaya Döviz Sat
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              min="0"
                              max="100"
                              step="0.5"
                              value={
                                pendingIntervention !== null &&
                                pendingIntervention < 0
                                  ? Math.abs(pendingIntervention)
                                  : ""
                              }
                              onChange={(e) => {
                                const val = parseFloat(e.target.value) || 0;
                                setPendingIntervention(val > 0 ? -val : null);
                              }}
                              placeholder="0"
                              className="w-full bg-slate-950 border border-red-900/50 text-red-300 rounded p-1.5 pl-6 text-sm focus:border-red-500 outline-none"
                            />
                            <span className="absolute left-2 top-1.5 text-red-500/50 text-sm">
                              $
                            </span>
                          </div>
                        </div>
                      </div>

                      {showInterventionDialog ? (
                        <div className="bg-slate-950 p-2 rounded border border-indigo-500/50 text-center">
                          <p className="text-[10px] text-slate-300 mb-2">
                            {pendingIntervention! > 0
                              ? `${pendingIntervention} Mr $ ALIM yapmak istiyor musunuz? (Kur yükselir)`
                              : `${Math.abs(pendingIntervention!)} Mr $ SATIM yapmak istiyor musunuz? (Rezerv düşer, kur baskılanır)`}
                          </p>
                          <div className="flex gap-1 justify-center">
                            <button
                              onClick={() => {
                                setState((s: any) => {
                                  const actualIntervention =
                                    (pendingIntervention || 0) < 0
                                      ? Math.max(
                                          pendingIntervention || 0,
                                          -(s.reserves || 0),
                                        )
                                      : pendingIntervention || 0;
                                  return {
                                    ...s,
                                    reserves: Math.max(
                                      0,
                                      (s.reserves || 0) + actualIntervention,
                                    ),
                                    manualReserveIntervention:
                                      (s.manualReserveIntervention || 0) +
                                      actualIntervention,
                                  };
                                });
                                setShowInterventionDialog(false);
                                setPendingIntervention(null);
                              }}
                              className="px-2 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-[10px]"
                            >
                              Onayla
                            </button>
                            <button
                              onClick={() => {
                                setShowInterventionDialog(false);
                                setPendingIntervention(null);
                              }}
                              className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded text-[10px]"
                            >
                              İptal
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            if (
                              pendingIntervention !== null &&
                              pendingIntervention !== 0
                            ) {
                              setShowInterventionDialog(true);
                            }
                          }}
                          disabled={
                            pendingIntervention === null ||
                            pendingIntervention === 0
                          }
                          className="w-full py-1.5 bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed rounded text-[10px] uppercase font-bold tracking-wide transition-colors"
                        >
                          Müdahaleyi Uygula
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Kolon 3: Emisyon */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-300">
                    Emisyon (Para Basma)
                  </h3>
                  <div className="p-2 rounded-full bg-emerald-500/10 text-emerald-400 shrink-0">
                    <TrendingUp size={18} />
                  </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400 mb-1">
                    Yıllık Hedeflenen Emisyon
                  </p>
                  <h4 className="text-2xl font-bold text-emerald-400 mb-4">
                    ₺
                    {(
                      ((state.monthlyMoneyPrinting || 0) * 12) /
                      1000000000
                    ).toFixed(1)}{" "}
                    Mr
                  </h4>

                  <p className="text-[10px] text-slate-400 mb-3">
                    Piyasaya karşılıksız likidite enjekte eder. Bütçeyi
                    ferahlatır ancak ciddi enflasyon yaratır.
                  </p>

                  <div className="pt-2 border-t border-slate-700">
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                      <span>₺0</span>
                      <span>₺2 Trilyon/Yıl</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="2000000000000"
                      step="10000000000"
                      value={
                        pendingMoneyPrinting !== null
                          ? pendingMoneyPrinting
                          : (state.monthlyMoneyPrinting || 0) * 12
                      }
                      onChange={(e) =>
                        setPendingMoneyPrinting(Number(e.target.value))
                      }
                      onMouseUp={() => setShowPrintingDialog(true)}
                      onTouchEnd={() => setShowPrintingDialog(true)}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Chart 3: Dolar Kuru */}
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl">
              <h3 className="text-sm font-medium text-slate-300 mb-4">
                USD/TRY Kuru
              </h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={exchangeRateData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickMargin={8}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      fontSize={11}
                      domain={["dataMin - 1", "dataMax + 1"]}
                      tickFormatter={(v) => Number(v).toFixed(1)}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "none",
                        borderRadius: "8px",
                        color: "#f8fafc",
                      }}
                    />
                    <Line
                      type="stepAfter"
                      dataKey="value"
                      stroke="#22c55e"
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 4: TCMB Rezervler */}
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl">
              <h3 className="text-sm font-medium text-slate-300 mb-4">
                TCMB Brüt Rezervler (Milyar $)
              </h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={reservesData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickMargin={8}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      fontSize={11}
                      domain={["dataMin - 20", "dataMax + 10"]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "none",
                        borderRadius: "8px",
                        color: "#f8fafc",
                      }}
                      cursor={{ fill: "#334155" }}
                    />
                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "finansman" && (
        <div className="space-y-6 animate-in fade-in">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
            {/* Dış Borç ve Kredi Notu Yönetimi */}
            <div>
              <h4 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
                <Building size={24} className="text-red-400" />
                Dış Borç ve Kredi Notu Yönetimi
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Kredi Notu */}
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">
                      Uluslararası Kredi Notu
                    </p>
                    <div className="flex items-center gap-4 mb-2">
                      <h4
                        className={`text-4xl font-bold ${
                          (state.cdsScore || 450) < 300
                            ? "text-emerald-400"
                            : (state.cdsScore || 450) < 600
                              ? "text-amber-400"
                              : "text-red-500"
                        }`}
                      >
                        {getCreditRating(state.cdsScore || 450)}
                      </h4>
                      <div className="flex flex-col">
                        <span className="text-xs text-slate-400">
                          CDS (Risk Primi)
                        </span>
                        <span className="text-lg font-bold text-slate-200">
                          {(state.cdsScore || 450).toFixed(0)}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400">
                      CDS 900'ü aşar ve rezervler tükenirse ülke temerrüde
                      düşer.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-700 mt-3">
                    <p className="text-xs text-slate-400 flex justify-between">
                      <span>Güncel Dış Borçlanma Maliyeti:</span>
                      <span className="font-bold text-red-400">
                        %{" "}
                        {getExternalInterestRate(state.cdsScore || 450).toFixed(
                          1,
                        )}{" "}
                        / Yıl
                      </span>
                    </p>
                  </div>
                </div>

                {/* Dış Borç */}
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">
                      Toplam Dış Borç
                    </p>
                    <h4 className="text-2xl font-bold text-red-400 mb-2">
                      ${(state.externalDebt || 500).toFixed(1)} Mr
                    </h4>
                    <p className="text-[10px] text-slate-400 mb-2">
                      Mevcut kur ile TL karşılığı:{" "}
                      <span className="font-bold text-slate-300">
                        ₺
                        {(
                          ((state.externalDebt || 500) *
                            (state.exchangeRate || 30.1)) /
                          1000
                        ).toFixed(2)}{" "}
                        Trilyon
                      </span>
                      .
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium">
                      Mevcut Faize Göre Aylık Yük:{" "}
                      <span className="text-red-400">
                        -₺
                        {Math.round(
                          monthlyExternalInterestExpense / 1000000000,
                        )}{" "}
                        Mr/Ay
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Merkez Bankası Rezervleri ve Swap Anlaşmaları */}
            <div className="mt-8 border-t border-slate-700 pt-6">
              <h4 className="text-md font-bold text-slate-200 mb-4 flex items-center gap-2">
                <Globe size={18} className="text-indigo-400" />
                Uluslararası Finansal Swap ve Rezerv Anlaşmaları
              </h4>

              {(() => {
                const swapTreaties = (state.treaties || []).filter(
                  (t) =>
                    t.isActive &&
                    t.remainingMonths > 0 &&
                    t.type === "financial_swap",
                );

                if (swapTreaties.length === 0) {
                  return (
                    <p className="text-sm text-slate-400">
                      Şu anda aktif bir finansal swap anlaşması bulunmamaktadır.
                    </p>
                  );
                }

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {swapTreaties.map((treaty) => {
                      const country = foreignCountries.find(
                        (c) => c.id === treaty.countryId,
                      );
                      return (
                        <div
                          key={treaty.id}
                          className="bg-slate-900/50 p-4 rounded-lg border border-slate-700"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
                              {renderFlag(country?.id, country?.flag, "w-6 h-4")}
                              {country?.name || treaty.countryId}
                            </h5>
                            <span className="text-xs text-slate-400">
                              {treaty.remainingMonths} ay kaldı
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mb-3 whitespace-pre-line">
                            {treaty.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                              Enflasyon Etkisi: {treaty.effects.inflation}%
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Chart 5: Bütçe */}
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl">
              <h3 className="text-sm font-medium text-slate-300 mb-4">
                Merkezi Yönetim Bütçesi (Milyar TL)
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={budgetData}
                    margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickMargin={8}
                    />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "none",
                        borderRadius: "8px",
                        color: "#f8fafc",
                      }}
                      cursor={{ fill: "#334155" }}
                    />
                    <Legend
                      iconType="circle"
                      wrapperStyle={{ fontSize: "12px" }}
                    />
                    <Bar
                      dataKey="gelir"
                      fill="#10b981"
                      name="Gelir"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="gider"
                      fill="#ef4444"
                      name="Gider"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 6: İhracat/İthalat */}
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl">
              <h3 className="text-sm font-medium text-slate-300 mb-4">
                Dış Ticaret Dengesi (Milyar $)
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={tradeData}
                    margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickMargin={8}
                    />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "none",
                        borderRadius: "8px",
                        color: "#f8fafc",
                      }}
                      cursor={{ fill: "#334155" }}
                    />
                    <Legend
                      iconType="circle"
                      wrapperStyle={{ fontSize: "12px" }}
                    />
                    <Bar
                      dataKey="export"
                      fill="#3b82f6"
                      name="İhracat"
                      radius={[4, 4, 0, 0]}
                      barSize={30}
                    />
                    <Bar
                      dataKey="import"
                      fill="#f43f5e"
                      name="İthalat"
                      radius={[4, 4, 0, 0]}
                      barSize={30}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "ozel" && (
        <div className="space-y-6 animate-in fade-in">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <Building className="text-indigo-400" size={24} />
              <h3 className="text-xl font-bold text-slate-200">Türkiye'nin En Büyük Holdingleri</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="text-xs uppercase bg-slate-900/50 text-slate-400 border-b border-slate-700/50">
                  <tr>
                    <th scope="col" className="px-4 py-3">Sıra</th>
                    <th scope="col" className="px-4 py-3">Holding Adı</th>
                    <th scope="col" className="px-4 py-3">Ana Sektörler</th>
                    <th scope="col" className="px-4 py-3">Piyasa Değeri</th>
                    <th scope="col" className="px-4 py-3">Çalışan Sayısı</th>
                    <th scope="col" className="px-4 py-3">İlişki Durumu</th>
                  </tr>
                </thead>
                <tbody>
                  {dynamicHoldings.slice((holdingPage - 1) * holdingsPerPage, holdingPage * holdingsPerPage).map((holding) => {
                    const currentMarketCap = holding.currentMarketCap.toFixed(2);
                    const currentEmployees = Math.floor(holding.employees * (1 + (gdpRatio - 1) * 0.5));
                    const isExpanded = expandedHolding === holding.id;
                    const relation = state.holdingRelations?.[holding.id] ?? holding.relationWithGovernment;

                    const getRelationColor = (rel: number) => {
                      if (rel >= 80) return "text-emerald-400 bg-emerald-950/50 border-emerald-500/30";
                      if (rel >= 60) return "text-indigo-400 bg-indigo-950/50 border-indigo-500/30";
                      if (rel >= 40) return "text-amber-400 bg-amber-950/50 border-amber-500/30";
                      return "text-red-400 bg-red-950/50 border-red-500/30";
                    };

                    const getRelationLabel = (rel: number) => {
                      if (rel >= 80) return "Mükemmel";
                      if (rel >= 60) return "İyi";
                      if (rel >= 40) return "Mesafeli";
                      return "Gergin";
                    };

                    return (
                      <React.Fragment key={holding.id}>
                        <tr 
                          onClick={() => setExpandedHolding(isExpanded ? null : holding.id)}
                          className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors cursor-pointer"
                        >
                          <td className="px-4 py-3 font-medium text-slate-200">#{holding.displayRank}</td>
                          <td className="px-4 py-3 font-bold text-indigo-300 flex items-center justify-between">
                            {holding.name}
                            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </td>
                          <td className="px-4 py-3">{holding.sector}</td>
                          <td className="px-4 py-3 text-emerald-400 font-medium">${currentMarketCap} Mr</td>
                          <td className="px-4 py-3">{currentEmployees.toLocaleString("tr-TR")}</td>
                          <td className="px-4 py-3">
                            <span className={`text-xs px-2 py-1 rounded-full border ${getRelationColor(relation)}`}>
                              {getRelationLabel(relation)} (%{Math.round(relation)})
                            </span>
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr className="bg-slate-900/50 border-b border-slate-700/50">
                            <td colSpan={6} className="p-0">
                              <div className="p-6 animate-in slide-in-from-top-2 duration-300 flex flex-col md:flex-row gap-6">
                                <div className="flex-1 space-y-4">
                                  <div className="bg-slate-800 p-4 rounded border border-slate-700/50">
                                    <h5 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
                                      <Handshake size={16} className="text-indigo-400" /> Hükümetle İlişkiler
                                    </h5>
                                    <p className="text-sm text-slate-400 leading-relaxed mb-3">{holding.description}</p>
                                    
                                    <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                                      <div 
                                        className={`h-full rounded-full transition-all duration-500 ${relation >= 60 ? 'bg-emerald-500' : relation >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                                        style={{ width: `${relation}%` }}
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div className="md:w-1/3 flex flex-col gap-2">
                                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Aksiyonlar</p>
                                  <button 
                                    onClick={() => handleHoldingInteraction(holding.id, 'tax_exemption')}
                                    className={`w-full flex items-center gap-2 p-3 rounded text-sm transition-colors ${state.holdingActions?.[holding.id]?.taxExempted ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-900/20' : 'bg-indigo-900/30 hover:bg-indigo-900/50 border border-indigo-700/30 text-indigo-300'}`}
                                  >
                                    <Gift size={16} /> {state.holdingActions?.[holding.id]?.taxExempted ? 'Muafiyeti İptal Et' : 'Vergi Muafiyeti Sun'}
                                  </button>
                                  <button 
                                    onClick={() => handleHoldingInteraction(holding.id, 'tax_break')}
                                    className={`w-full flex items-center gap-2 p-3 rounded text-sm transition-colors ${state.holdingActions?.[holding.id]?.taxBreak ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-900/20' : 'bg-blue-900/30 hover:bg-blue-900/50 border border-blue-700/30 text-blue-300'}`}
                                  >
                                    <Percent size={16} /> {state.holdingActions?.[holding.id]?.taxBreak ? 'İndirimi İptal Et' : 'Vergi İndirimi Ver'}
                                  </button>
                                  
                                  {grantHoldingId === holding.id ? (
                                    <div className="w-full bg-slate-800 p-3 rounded border border-slate-600 animate-in fade-in duration-200">
                                      <div className="flex items-center gap-2 mb-2">
                                        <input 
                                          type="number" 
                                          value={grantAmount} 
                                          onChange={(e) => setGrantAmount(Math.max(1, parseInt(e.target.value) || 1))}
                                          className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-sm text-slate-200 outline-none focus:border-emerald-500"
                                        />
                                        <select 
                                          value={grantUnit} 
                                          onChange={(e) => setGrantUnit(e.target.value as 'million' | 'billion')}
                                          className="bg-slate-900 border border-slate-700 rounded p-1.5 text-sm text-slate-200 outline-none focus:border-emerald-500"
                                        >
                                          <option value="million">Milyon ₺</option>
                                          <option value="billion">Milyar ₺</option>
                                        </select>
                                      </div>
                                      <div className="flex gap-2">
                                        <button 
                                          onClick={() => setGrantHoldingId(null)}
                                          className="flex-1 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-xs text-slate-200 transition-colors"
                                        >
                                          İptal
                                        </button>
                                        <button 
                                          onClick={() => {
                                            const multiplier = grantUnit === 'million' ? 1000000 : 1000000000;
                                            handleHoldingInteraction(holding.id, 'grant', { amount: grantAmount * multiplier });
                                            setGrantHoldingId(null);
                                          }}
                                          className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 rounded text-xs text-white transition-colors"
                                        >
                                          Onayla
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <button 
                                      onClick={() => {
                                        setGrantHoldingId(holding.id);
                                        setGrantAmount(100);
                                        setGrantUnit('million');
                                      }}
                                      className="w-full flex items-center gap-2 p-3 rounded text-sm transition-colors bg-emerald-900/30 hover:bg-emerald-900/50 border border-emerald-700/30 text-emerald-300"
                                    >
                                      <Banknote size={16} /> Hibe Ver
                                    </button>
                                  )}

                                  <button 
                                    onClick={() => handleHoldingInteraction(holding.id, 'investigation')}
                                    disabled={state.holdingActions?.[holding.id]?.lastInvestigationDate === state.currentDate.getTime()}
                                    className={`w-full flex items-center gap-2 p-3 rounded text-sm transition-colors ${state.holdingActions?.[holding.id]?.lastInvestigationDate === state.currentDate.getTime() ? 'bg-slate-800 text-slate-600 border border-slate-700 cursor-not-allowed' : 'bg-orange-900/30 hover:bg-orange-900/50 border border-orange-700/30 text-orange-300'}`}
                                  >
                                    <Search size={16} /> Soruşturma Başlat
                                  </button>
                                  <button 
                                    onClick={() => handleHoldingInteraction(holding.id, 'fine')}
                                    disabled={state.holdingActions?.[holding.id]?.lastFineDate === state.currentDate.getTime()}
                                    className={`w-full flex items-center gap-2 p-3 rounded text-sm transition-colors ${state.holdingActions?.[holding.id]?.lastFineDate === state.currentDate.getTime() ? 'bg-slate-800 text-slate-600 border border-slate-700 cursor-not-allowed' : 'bg-red-900/30 hover:bg-red-900/50 border border-red-700/30 text-red-300'}`}
                                  >
                                    <AlertTriangle size={16} /> Ceza Kes / İnceleme
                                  </button>
                                  <button 
                                    onClick={() => handleHoldingInteraction(holding.id, 'improve_relations')}
                                    disabled={state.holdingActions?.[holding.id]?.relationFocus === 'worsen'}
                                    className={`w-full flex items-center gap-2 p-3 rounded text-sm transition-colors ${state.holdingActions?.[holding.id]?.relationFocus === 'worsen' ? 'bg-slate-800 text-slate-600 border border-slate-700 cursor-not-allowed' : state.holdingActions?.[holding.id]?.relationFocus === 'improve' ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-900/20' : 'bg-teal-900/30 hover:bg-teal-900/50 border border-teal-700/30 text-teal-300'}`}
                                  >
                                    <ThumbsUp size={16} /> {state.holdingActions?.[holding.id]?.relationFocus === 'improve' ? 'İlişkiler Geliştiriliyor' : 'İlişkileri Geliştir'}
                                  </button>
                                  <button 
                                    onClick={() => handleHoldingInteraction(holding.id, 'worsen_relations')}
                                    disabled={state.holdingActions?.[holding.id]?.relationFocus === 'improve'}
                                    className={`w-full flex items-center gap-2 p-3 rounded text-sm transition-colors ${state.holdingActions?.[holding.id]?.relationFocus === 'improve' ? 'bg-slate-800 text-slate-600 border border-slate-700 cursor-not-allowed' : state.holdingActions?.[holding.id]?.relationFocus === 'worsen' ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-900/20' : 'bg-rose-900/30 hover:bg-rose-900/50 border border-rose-700/30 text-rose-300'}`}
                                  >
                                    <ThumbsDown size={16} /> {state.holdingActions?.[holding.id]?.relationFocus === 'worsen' ? 'İlişkiler Kötüleştiriliyor' : 'İlişkileri Kötüleştir'}
                                  </button>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {dynamicHoldings.length > holdingsPerPage && (
              <div className="mt-6 flex items-center justify-between border-t border-slate-700 pt-4">
                <div className="text-sm text-slate-400">
                  Toplam <span className="font-medium text-slate-200">{dynamicHoldings.length}</span> holding gösteriliyor
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setHoldingPage(p => Math.max(1, p - 1))}
                    disabled={holdingPage === 1}
                    className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed rounded text-sm text-slate-200 transition-colors"
                  >
                    Önceki
                  </button>
                  <div className="px-3 py-1 text-sm text-slate-300 bg-slate-900/50 rounded border border-slate-700/50">
                    {holdingPage} / {Math.ceil(dynamicHoldings.length / holdingsPerPage)}
                  </div>
                  <button
                    onClick={() => setHoldingPage(p => Math.min(Math.ceil(dynamicHoldings.length / holdingsPerPage), p + 1))}
                    disabled={holdingPage >= Math.ceil(dynamicHoldings.length / holdingsPerPage)}
                    className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed rounded text-sm text-slate-200 transition-colors"
                  >
                    Sonraki
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {detailsModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 shadow-2xl p-6 rounded-2xl max-w-lg w-full animate-in fade-in zoom-in-95 duration-200 max-h-[80vh] flex flex-col">
            <h3 className="text-xl font-bold text-slate-200 mb-4 border-b border-slate-700 pb-2">
              {detailsModal === 'income' ? 'Aylık Gelir Detayları' : 'Aylık Gider Detayları'}
            </h3>
            
            <div className="overflow-y-auto pr-2 space-y-2 flex-1 mb-4">
              {(detailsModal === 'income' ? incomeDetails : expenseDetails).map((item, idx) => {
                const isExpanded = expandedDetailItems.includes(item.name);
                const hasSubItems = item.subItems && item.subItems.length > 0;
                return (
                  <div key={idx} className="flex flex-col rounded bg-slate-900/50 border border-slate-700/50 overflow-hidden">
                    <div 
                      className={`flex justify-between items-center p-3 ${hasSubItems ? 'cursor-pointer hover:bg-slate-800/50' : ''}`}
                      onClick={() => {
                        if (!hasSubItems) return;
                        if (isExpanded) {
                          setExpandedDetailItems(prev => prev.filter(i => i !== item.name));
                        } else {
                          setExpandedDetailItems(prev => [...prev, item.name]);
                        }
                      }}
                    >
                      <div className="flex items-center gap-2">
                        {hasSubItems && (
                          <span className="text-slate-500 text-xs w-4">
                            {isExpanded ? '▼' : '▶'}
                          </span>
                        )}
                        <span className="text-slate-300 font-medium">{item.name}</span>
                      </div>
                      <span className={`font-bold ${detailsModal === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                        {detailsModal === 'income' ? '+' : '-'}₺{(item.amount / 1000000000).toFixed(2)} Mr
                      </span>
                    </div>
                    {isExpanded && hasSubItems && (
                      <div className="bg-slate-900 border-t border-slate-800 p-2 space-y-1">
                        {item.subItems!.map((sub, sIdx) => (
                          <div key={sIdx} className="flex justify-between items-center py-1 px-2 text-sm rounded hover:bg-slate-800">
                            <span className="text-slate-400">{sub.name}</span>
                            <span className={`font-medium ${detailsModal === 'income' ? 'text-emerald-500/70' : 'text-red-500/70'}`}>
                              {detailsModal === 'income' ? '+' : '-'}₺{(sub.amount / 1000000000).toFixed(2)} Mr
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                setDetailsModal(null);
                setExpandedDetailItems([]);
              }}
              className="w-full px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors"
            >
              Kapat
            </button>
          </div>
        </div>
      )}

      {activeTab === "borsa" && (
        <div className="space-y-6 animate-in fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <TrendingUp className="text-emerald-400" size={24} />
                  <h3 className="text-xl font-bold text-slate-200">Türkiye Borsası (BIST 100)</h3>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-3xl font-black text-emerald-400">
                    {state.marketData?.bist100.toLocaleString("tr-TR", { maximumFractionDigits: 0 })}
                  </div>
                  {getMarketChanges("bist100", state.marketData?.bist100 || 0, "mt-1")}
                </div>
              </div>
              
              <div className="h-64 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={state.history || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickMargin={10} />
                    <YAxis stroke="#94a3b8" fontSize={12} domain={['auto', 'auto']} tickFormatter={(v) => v.toLocaleString()} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "8px" }}
                      itemStyle={{ color: "#34d399" }}
                    />
                    <Line type="monotone" dataKey="bist100" name="BIST 100" stroke="#34d399" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-sm text-slate-400 mt-4 text-center">Ana hisse senedi piyasası endeksi. Enflasyon, GSYH ve iç dengeye bağlı olarak değişir.</p>
            </div>
            
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Globe className="text-blue-400" size={24} />
                  <h3 className="text-xl font-bold text-slate-200">Dünya Borsası (S&P 500)</h3>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-3xl font-black text-blue-400">
                    {state.marketData?.sp500.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                  </div>
                  {getMarketChanges("sp500", state.marketData?.sp500 || 0, "mt-1")}
                </div>
              </div>
              
              <div className="h-64 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={state.history || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickMargin={10} />
                    <YAxis stroke="#94a3b8" fontSize={12} domain={['auto', 'auto']} tickFormatter={(v) => v.toLocaleString()} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "8px" }}
                      itemStyle={{ color: "#60a5fa" }}
                    />
                    <Line type="monotone" dataKey="sp500" name="S&P 500" stroke="#60a5fa" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-sm text-slate-400 mt-4 text-center">Küresel piyasa eğilimlerini yansıtır. CDS priminize ve dış borçlanma faizinize dolaylı etki eder.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <TrendingUp size={64} />
              </div>
              <h4 className="text-slate-400 text-sm font-medium mb-3 relative z-10">Altın (ONS)</h4>
              <div className="text-4xl font-bold text-yellow-400 mb-2 relative z-10">
                ${state.marketData?.goldOunceUsd.toLocaleString("en-US", { maximumFractionDigits: 2 })}
              </div>
              {getMarketChanges("goldOunceUsd", state.marketData?.goldOunceUsd || 0, "relative z-10 mb-2")}
              <div className="text-sm text-slate-300 mt-2 border-t border-slate-700/50 pt-3 w-full text-center relative z-10">
                Gram Altın: <span className="font-bold text-yellow-500">₺{((state.marketData?.goldOunceUsd || 0) / 31.1 * (state.exchangeRate || 0)).toLocaleString("tr-TR", { maximumFractionDigits: 2 })}</span>
              </div>
            </div>
            
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <TrendingUp size={64} />
              </div>
              <h4 className="text-slate-400 text-sm font-medium mb-3 relative z-10">Dolar / TL</h4>
              <div className="text-4xl font-bold text-emerald-400 mb-2 relative z-10">
                ₺{state.exchangeRate?.toFixed(2)}
              </div>
              {getMarketChanges("exchangeRate", state.exchangeRate || 0, "relative z-10 mb-2")}
              <div className="text-sm text-slate-400 mt-2 border-t border-slate-700/50 pt-3 w-full text-center relative z-10">
                Türkiye Cumhuriyet Merkez Bankası Kuru
              </div>
            </div>
            
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <TrendingUp size={64} />
              </div>
              <h4 className="text-slate-400 text-sm font-medium mb-3 relative z-10">Euro / TL</h4>
              <div className="text-4xl font-bold text-indigo-400 mb-2 relative z-10">
                ₺{state.marketData?.euroRate.toFixed(2)}
              </div>
              {getMarketChanges("euroRate", state.marketData?.euroRate || 0, "relative z-10 mb-2")}
              <div className="text-sm text-slate-400 mt-2 border-t border-slate-700/50 pt-3 w-full text-center relative z-10">
                Uluslararası Serbest Piyasa Kuru
              </div>
            </div>
          </div>
        </div>
      )}

      {showPrintingDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 shadow-2xl p-6 rounded-2xl max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-slate-100 mb-2">
              Para Basımını Onayla
            </h3>
            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
              Yıllık hedeflenen emisyon miktarını
              <strong className="text-emerald-400 font-bold mx-1 whitespace-nowrap">
                ₺
                {(
                  ((state.monthlyMoneyPrinting || 0) * 12) /
                  1000000000
                ).toFixed(1)}{" "}
                Milyar
              </strong>
              seviyesinden
              <strong className="text-emerald-400 font-bold mx-1 whitespace-nowrap">
                ₺{((pendingMoneyPrinting || 0) / 1000000000).toFixed(1)} Milyar
              </strong>
              seviyesine değiştirmek üzeresiniz.
            </p>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 mb-6">
              <p className="text-xs text-amber-500/90 font-medium">
                Bu işlem piyasadaki enflasyon ve kur dengelerini doğrudan
                etkileyecektir!
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowPrintingDialog(false);
                  setPendingMoneyPrinting(null);
                }}
                className="flex-1 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl text-sm font-medium transition-colors"
              >
                İptal
              </button>
              <button
                onClick={() => {
                  if (pendingMoneyPrinting !== null) {
                    setState((s: any) => ({
                      ...s,
                      monthlyMoneyPrinting: pendingMoneyPrinting / 12,
                    }));
                  }
                  setShowPrintingDialog(false);
                  setPendingMoneyPrinting(null);
                }}
                className="flex-1 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-medium transition-colors border border-emerald-500/50"
              >
                Onayla
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
