import React, { useState } from "react";
import { GameState } from "../types";
import {
  Users,
  Shield,
  Activity,
  Star,
  Eye,
  Settings2,
  Wallet,
  RefreshCw,
  X,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  PieChart,
  ChevronDown,
  ChevronUp,
  Info
} from "lucide-react";

interface PartyViewProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

const DEFAULT_PARTY_MEMBERS = [
  { id: "vp1", title: "Başkan Yardımcısı 1", defaultName: "Ahmet Yılmaz", alternatives: ["Kemal Şahin", "Orhan Veli", "Burak Demir"] },
  { id: "vp2", title: "Başkan Yardımcısı 2", defaultName: "Ayşe Demir", alternatives: ["Zeynep Kaya", "Selin Aksoy", "Merve Yılmaz"] },
  { id: "secretary", title: "Parti Genel Sekreteri", defaultName: "Mehmet Kaya", alternatives: ["Cemal Kara", "Hasan Tahsin", "Ali Rıza"] },
  { id: "spokesperson", title: "Parti Sözcüsü", defaultName: "Fatma Şahin", alternatives: ["Buse Çelik", "Derya Yılmaz", "Elif Demir"] },
  { id: "women", title: "Kadın Kolları Başkanı", defaultName: "Elif Çelik", alternatives: ["Aslı Yılmaz", "Pelin Kara", "Ayşenur Şahin"] },
  { id: "youth", title: "Gençlik Kolları Başkanı", defaultName: "Caner Yıldız", alternatives: ["Emre Kaya", "Mert Demir", "Oğuzhan Çelik"] },
];

type TabType = "management" | "finance" | "media";

export function PartyView({ state, setState }: PartyViewProps) {
  const partyBudget = state.partyBudget ?? 50000000; // Default 50M
  const partyMembers = state.partyMembers || {};
  
  const [activeTab, setActiveTab] = useState<TabType>("management");
  const [editingMember, setEditingMember] = useState<string | null>(null);
  
  const [expandedSection, setExpandedSection] = useState<"income" | "expense" | null>(null);

  const pAlloc = state.partyBudgetAllocations || {
    reklam: 30,
    personel: 20,
    teskilat: 20,
    arge: 10,
    etkinlik: 10,
    sosyal: 10,
  };
  
  const [pendingBudgetChange, setPendingBudgetChange] = useState<{
    id: string;
    name: string;
    oldVal: number;
    newVal: number;
    oldAmount: number;
    newAmount: number;
  } | null>(null);

  const getStatsFromName = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const pseudoRandom = (seed: number) => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };
    return {
      loyalty: Math.min(20, Math.floor(pseudoRandom(hash) * 8) + 10),
      competence: Math.floor(pseudoRandom(hash + 1) * 8) + 8,
      popularity: Math.floor(pseudoRandom(hash + 2) * 8) + 8,
      vision: Math.floor(pseudoRandom(hash + 3) * 8) + 8,
    };
  };

  const getMemberData = (id: string, defaultName: string, title: string) => {
    if (partyMembers[id]) {
      return partyMembers[id];
    }
    return {
      name: defaultName,
      role: title,
      changedThisTurn: false,
      stats: getStatsFromName(defaultName),
    };
  };

  const handleChangeMember = (id: string, newName: string, title: string) => {
    setState((prev) => ({
      ...prev,
      partyMembers: {
        ...(prev.partyMembers || {}),
        [id]: {
          name: newName,
          role: title,
          changedThisTurn: true,
          stats: getStatsFromName(newName),
        },
      },
    }));
    setEditingMember(null);
  };

  const StatRow = ({
    icon: Icon,
    label,
    value,
    textClass,
    bgClass,
  }: {
    icon: any;
    label: string;
    value: number;
    textClass: string;
    bgClass: string;
  }) => (
    <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-slate-800 ${textClass}`}>
          <Icon size={18} />
        </div>
        <span className="font-medium text-slate-300">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full ${bgClass}`}
            style={{ width: `${(value / 20) * 100}%` }}
          />
        </div>
        <span className="font-bold text-white w-8 text-right">{value}/20</span>
      </div>
    </div>
  );

  const sumAlloc = Object.values(pAlloc).reduce((a,b) => a+b, 0) || 1;
  const currentPriceIndex = state.priceIndex || 1.0;
  const totalPartyExpenseMultiplier = (sumAlloc / 100) / currentPriceIndex;
  
  const basePartyExpense = partyBudget * 0.05;
  const monthlyExpense = Math.floor(basePartyExpense * totalPartyExpenseMultiplier);
  
  const fakeMonthlyTaxRevenue = 200000000000; // 200B TRY
  
  const hazineBaraji = state.lastElectionResults?.appliedHazineBaraji ?? state.politicalLaws?.partiHazineYardimiBaraji ?? 3;
  const hazineMiktari = state.lastElectionResults?.appliedHazineMiktari ?? state.politicalLaws?.partiHazineYardimiMiktari ?? 4;
  let multiplier = 0.0020 * Math.pow(1.5, hazineMiktari - 4);

  const currentVotes = state.lastElectionResults?.iktidar || 45;
  const qualifiesForHazine = currentVotes >= hazineBaraji;
  
  const hazineYardimiAmount = qualifiesForHazine ? Math.floor(fakeMonthlyTaxRevenue * multiplier) : 0;
  
  const monthlyIncome = hazineYardimiAmount + Math.floor(partyBudget * 0.01);
  const netCashFlow = monthlyIncome - monthlyExpense;

  const incomeBreakdown = [
    { name: "Hazine Yardımı", amount: hazineYardimiAmount },
    { name: "Bağışlar ve Diğer", amount: Math.floor(partyBudget * 0.01) }
  ];

  const expenseBreakdown = [
    { id: "reklam", name: "Reklam ve Kampanya", amount: Math.floor((basePartyExpense * (pAlloc.reklam / 100)) / currentPriceIndex) },
    { id: "personel", name: "Personel ve Maaşlar", amount: Math.floor((basePartyExpense * (pAlloc.personel / 100)) / currentPriceIndex) },
    { id: "teskilat", name: "İl Teşkilatları Giderleri", amount: Math.floor((basePartyExpense * (pAlloc.teskilat / 100)) / currentPriceIndex) },
    { id: "arge", name: "Genel Merkez ve Ar-Ge", amount: Math.floor((basePartyExpense * (pAlloc.arge / 100)) / currentPriceIndex) },
    { id: "etkinlik", name: "Etkinlikler ve Mitingler", amount: Math.floor((basePartyExpense * (pAlloc.etkinlik / 100)) / currentPriceIndex) },
    { id: "sosyal", name: "Sosyal Yardımlar", amount: Math.floor((basePartyExpense * (pAlloc.sosyal / 100)) / currentPriceIndex) },
  ];
  
  const handleBudgetAllocationChange = (id: string, newVal: number, name: string) => {
    const oldVal = pAlloc[id as keyof typeof pAlloc] || 0;
    const oldAmount = Math.floor((basePartyExpense * (oldVal / 100)) / currentPriceIndex);
    const newAmount = Math.floor((basePartyExpense * (newVal / 100)) / currentPriceIndex);

    setPendingBudgetChange({
      id,
      name,
      oldVal,
      newVal,
      oldAmount,
      newAmount
    });
  };

  const applyPendingBudgetChange = () => {
    if (!pendingBudgetChange) return;
    
    setState(prev => ({
      ...prev,
      partyBudgetAllocations: {
        ...(prev.partyBudgetAllocations || {
          reklam: 30, personel: 20, teskilat: 20, arge: 10, etkinlik: 10, sosyal: 10
        }),
        [pendingBudgetChange.id]: pendingBudgetChange.newVal
      }
    }));
    
    setPendingBudgetChange(null);
  };

  let totalMembers = 0;
  if (state.cityPartyMembers) {
    totalMembers = Object.values(state.cityPartyMembers).reduce((acc, curr) => acc + curr.current, 0);
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-700/50 pb-4 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            Parti Merkezi
          </h2>
          <p className="text-slate-400 mt-1">
            Partinizin finansal durumunu ve yönetim kadrosunu yönetin.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-3 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
            <Users className="text-blue-400" size={24} />
            <div>
              <div className="text-xs text-slate-400">Kayıtlı Parti Üyesi</div>
              <div className="text-lg font-bold text-white">
                {totalMembers.toLocaleString("tr-TR")}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
            <Wallet className="text-emerald-400" size={24} />
            <div>
              <div className="text-xs text-slate-400">Toplam Parti Bütçesi</div>
              <div className="text-lg font-bold text-white">
                ₺{partyBudget.toLocaleString("tr-TR")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 border-b border-slate-700/50 pb-px">
        <button
          onClick={() => setActiveTab("management")}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
            activeTab === "management"
              ? "border-blue-500 text-white"
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Yönetim Paneli
        </button>
        <button
          onClick={() => setActiveTab("finance")}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
            activeTab === "finance"
              ? "border-blue-500 text-white"
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Bütçe ve Finansman
        </button>
        <button
          onClick={() => setActiveTab("media")}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
            activeTab === "media"
              ? "border-blue-500 text-white"
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Reklam, Medya ve Propaganda
        </button>
      </div>

      {activeTab === "management" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEFAULT_PARTY_MEMBERS.map((member) => {
            const data = getMemberData(member.id, member.defaultName, member.title);
            const stats = data.stats || { loyalty: 10, competence: 10, popularity: 10, vision: 10 };

            return (
              <div
                key={member.id}
                className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <Users size={64} />
                </div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-1">
                        {member.title}
                      </h3>
                      {editingMember === member.id ? (
                        <div className="mt-2 space-y-2 relative z-20">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-slate-400">Yeni kişi seçin:</span>
                            <button
                              onClick={() => setEditingMember(null)}
                              className="text-slate-500 hover:text-slate-300"
                            >
                              <X size={16} />
                            </button>
                          </div>
                          {member.alternatives.map((alt) => {
                            const altStats = getStatsFromName(alt);
                            return (
                              <button
                                key={alt}
                                onClick={() => handleChangeMember(member.id, alt, member.title)}
                                className="w-full text-left p-3 rounded-lg bg-slate-700/50 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-400 text-sm transition-colors flex flex-col gap-2 group"
                              >
                                <div className="flex items-center justify-between w-full">
                                  <span className="font-bold text-white">{alt}</span>
                                  <CheckCircle2 size={14} className="opacity-0 group-hover:opacity-100" />
                                </div>
                                <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs text-slate-400 w-full">
                                  <div className="flex justify-between"><span>Sadakat:</span> <span className="text-emerald-400">{altStats.loyalty}</span></div>
                                  <div className="flex justify-between"><span>Yetenek:</span> <span className="text-blue-400">{altStats.competence}</span></div>
                                  <div className="flex justify-between"><span>Popülarite:</span> <span className="text-purple-400">{altStats.popularity}</span></div>
                                  <div className="flex justify-between"><span>Vizyon:</span> <span className="text-amber-400">{altStats.vision}</span></div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="text-xl font-bold text-white">{data.name}</p>
                      )}
                    </div>
                    {editingMember !== member.id && (
                      <button
                        onClick={() => setEditingMember(member.id)}
                        disabled={data.changedThisTurn}
                        className={`p-2 rounded-lg transition-colors border ${
                          data.changedThisTurn 
                            ? "bg-slate-800/50 text-slate-600 border-slate-700/30 cursor-not-allowed" 
                            : "bg-slate-800 hover:bg-blue-500/20 text-slate-500 hover:text-blue-400 border-slate-700/50"
                        }`}
                        title={data.changedThisTurn ? "Bu turda değişiklik yapıldı" : "Değiştir"}
                      >
                        <RefreshCw size={16} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2 mt-2 relative z-10">
                  <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Settings2 size={14} /> Yetkinlikler
                  </h4>
                  <StatRow
                    icon={Shield}
                    label="Sadakat"
                    value={stats.loyalty}
                    textClass="text-emerald-400"
                    bgClass="bg-emerald-400"
                  />
                  <StatRow
                    icon={Activity}
                    label="Yetenek"
                    value={stats.competence}
                    textClass="text-blue-400"
                    bgClass="bg-blue-400"
                  />
                  <StatRow
                    icon={Star}
                    label="Popülarite"
                    value={stats.popularity}
                    textClass="text-purple-400"
                    bgClass="bg-purple-400"
                  />
                  <StatRow
                    icon={Eye}
                    label="Vizyon"
                    value={stats.vision}
                    textClass="text-amber-400"
                    bgClass="bg-amber-400"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === "finance" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6">
              <div className="flex items-center gap-3 text-emerald-400 mb-2">
                <TrendingUp size={24} />
                <h3 className="font-semibold text-slate-300">Aylık Gelir</h3>
              </div>
              <p className="text-2xl font-bold text-white">₺{monthlyIncome.toLocaleString("tr-TR")}</p>
            </div>
            
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6">
              <div className="flex items-center gap-3 text-rose-400 mb-2">
                <TrendingDown size={24} />
                <h3 className="font-semibold text-slate-300">Aylık Gider</h3>
              </div>
              <p className="text-2xl font-bold text-white">₺{monthlyExpense.toLocaleString("tr-TR")}</p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6">
              <div className="flex items-center gap-3 text-blue-400 mb-2">
                <PieChart size={24} />
                <h3 className="font-semibold text-slate-300">Net Nakit Akışı</h3>
              </div>
              <p className={`text-2xl font-bold ${netCashFlow >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {netCashFlow >= 0 ? '+' : ''}₺{netCashFlow.toLocaleString("tr-TR")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Income Panel */}
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setExpandedSection(expandedSection === 'income' ? null : 'income')}
                className="w-full flex items-center justify-between p-6 hover:bg-slate-700/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
                    <TrendingUp size={20} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-white">Gelir Tablosu</h3>
                    <p className="text-sm text-slate-400">Aylık gelir kaynakları</p>
                  </div>
                </div>
                {expandedSection === 'income' ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
              </button>
              
              {expandedSection === 'income' && (
                <div className="px-6 pb-6 pt-2 space-y-3 border-t border-slate-700/50">
                  {incomeBreakdown.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                      <span className="text-slate-300 font-medium">{item.name}</span>
                      <span className="text-emerald-400 font-bold">+₺{item.amount.toLocaleString("tr-TR")}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center p-4 bg-slate-900 rounded-lg mt-4 border border-slate-700/50">
                    <span className="text-white font-bold">Toplam Gelir</span>
                    <span className="text-emerald-400 font-bold text-lg">+₺{monthlyIncome.toLocaleString("tr-TR")}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Expense Panel */}
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setExpandedSection(expandedSection === 'expense' ? null : 'expense')}
                className="w-full flex items-center justify-between p-6 hover:bg-slate-700/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-rose-500/20 text-rose-400 rounded-xl">
                    <TrendingDown size={20} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-white">Gider Tablosu</h3>
                    <p className="text-sm text-slate-400">Aylık harcama kalemleri</p>
                  </div>
                </div>
                {expandedSection === 'expense' ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
              </button>
              
              {expandedSection === 'expense' && (
                <div className="px-6 pb-6 pt-2 space-y-4 border-t border-slate-700/50">
                  {currentPriceIndex > 1.05 && (
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 flex gap-3 text-sm text-blue-200">
                      <Info size={16} className="shrink-0 mt-0.5" />
                      <p>
                        Yüksek enflasyon (%{Math.round((currentPriceIndex - 1) * 100)}) nedeniyle yatırımların etkisini korumak için 
                        bütçe oranlarını enflasyona paralel olarak artırmanız gerekmektedir. 
                        Aksi takdirde nominal bütçeniz eriyecektir.
                      </p>
                    </div>
                  )}
                  {expenseBreakdown.map((item) => (
                    <div key={item.id} className="p-4 bg-slate-900/50 rounded-lg space-y-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-300 font-medium">{item.name}</span>
                        <span className="text-rose-400 font-bold">-₺{item.amount.toLocaleString("tr-TR")}</span>
                      </div>
                      
                      <AllocationSlider
                        item={item}
                        currentRate={pAlloc[item.id as keyof typeof pAlloc] ?? 10}
                        onChange={(val) => handleBudgetAllocationChange(item.id, val, item.name)}
                      />
                    </div>
                  ))}
                  <div className="flex justify-between items-center p-4 bg-slate-900 rounded-lg mt-4 border border-slate-700/50">
                    <span className="text-white font-bold">Toplam Gider</span>
                    <span className="text-rose-400 font-bold text-lg">-₺{monthlyExpense.toLocaleString("tr-TR")}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {activeTab === "media" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-slate-800/80 rounded-2xl border border-slate-700/50 p-6">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                📢 Kampanya Vizyonu
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Partinizin söylemi ve kitle iletişim stratejisini belirleyin. Bu vizyon, anketlere ve üye kazanımına doğrudan etki eder.
              </p>
              
              <div className="space-y-3">
                {[
                  { id: "Ilımlı ve Kapsayıcı", icon: "🤝", desc: "Merkez seçmene hitap eden, kutuplaşmadan uzak bir dil." },
                  { id: "Pozitif ve Umutlu", icon: "🌅", desc: "Geleceğe dair vizyon çizen, iyimser bir yaklaşım." },
                  { id: "Agresif ve Kutuplaştırıcı", icon: "⚔️", desc: "Kendi kitlesini konsolide etmeye odaklı, sert ve muhalif dil." }
                ].map((vision) => (
                  <button
                    key={vision.id}
                    onClick={() => setState(prev => ({ ...prev, partyCampaignVision: vision.id }))}
                    className={`w-full flex items-start gap-4 p-4 rounded-xl border text-left transition-colors ${
                      state.partyCampaignVision === vision.id 
                        ? "bg-blue-500/20 border-blue-500/50 text-white" 
                        : "bg-slate-900/50 border-slate-700/50 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <div className="text-2xl">{vision.icon}</div>
                    <div>
                      <div className="font-bold mb-1">{vision.id}</div>
                      <div className={`text-sm ${state.partyCampaignVision === vision.id ? "text-blue-200" : "text-slate-400"}`}>
                        {vision.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="bg-slate-800/80 rounded-2xl border border-slate-700/50 p-6">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                💸 Reklam ve Medya Bütçesi
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Aylık reklam, miting ve medya harcamalarınızın güncel bütçe karşılığı.
              </p>
              
              <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50 flex flex-col gap-4">
                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                  <span className="text-slate-300 font-medium flex items-center gap-2">📺 Reklam ve Kampanya</span>
                  <span className="text-white font-bold">₺{expenseBreakdown.find(e => e.id === "reklam")?.amount.toLocaleString("tr-TR") || 0}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300 font-medium flex items-center gap-2">🎉 Etkinlik ve Mitingler</span>
                  <span className="text-white font-bold">₺{expenseBreakdown.find(e => e.id === "etkinlik")?.amount.toLocaleString("tr-TR") || 0}</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-4 text-center">
                * Bu değerleri değiştirmek için 'Bütçe ve Finansman' sekmesine gidiniz.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-800/80 rounded-2xl border border-slate-700/50 p-6">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                📱 Dijital Varlık ve Etkileşim
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Partinizin resmi sosyal medya hesaplarındaki takipçi/abone durumu. Stratejinize ve bütçenize göre her ay güncellenir.
              </p>

              <div className="space-y-4">
                <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50 flex items-center gap-4">
                  <div className="p-3 bg-black text-white rounded-lg border border-slate-700 flex-shrink-0">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6 h-6 fill-current"><g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></g></svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-slate-400 font-medium">X (Twitter) Takipçi</div>
                    <div className="text-2xl font-bold text-white">
                      {((state.partySocialMedia?.x || 2500000) / 1000000).toFixed(1)}M
                    </div>
                  </div>
                  <div className="text-sm font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                    + Etkileşim
                  </div>
                </div>

                <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50 flex items-center gap-4">
                  <div className="p-3 bg-[#FF0000]/10 text-[#FF0000] rounded-lg border border-[#FF0000]/20 flex-shrink-0">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-slate-400 font-medium">YouTube Abone</div>
                    <div className="text-2xl font-bold text-white">
                      {((state.partySocialMedia?.youtube || 750000) / 1000).toFixed(1)}B
                    </div>
                  </div>
                  <div className="text-sm font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                    + Etkileşim
                  </div>
                </div>

                <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50 flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-tr from-[#fd5949] to-[#d6249f] text-white rounded-lg border border-pink-500/20 flex-shrink-0">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-slate-400 font-medium">Instagram Takipçi</div>
                    <div className="text-2xl font-bold text-white">
                      {((state.partySocialMedia?.instagram || 1800000) / 1000000).toFixed(1)}M
                    </div>
                  </div>
                  <div className="text-sm font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                    + Etkileşim
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {pendingBudgetChange && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-4">Bütçe Değişikliği Onayı</h3>
            <p className="text-slate-300 mb-6 leading-relaxed">
              <strong className="text-slate-100">{pendingBudgetChange.name}</strong> için bütçe oranını{" "}
              <strong className="text-slate-100">%{pendingBudgetChange.oldVal}</strong> seviyesinden{" "}
              <strong className={pendingBudgetChange.newVal > pendingBudgetChange.oldVal ? "text-rose-400" : "text-emerald-400"}>
                %{pendingBudgetChange.newVal}
              </strong> seviyesine çekmek üzeresiniz.
            </p>
            
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 mb-6">
              <div className="text-xs text-slate-500 mb-1">Maliyet Değişimi</div>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">₺{pendingBudgetChange.oldAmount.toLocaleString("tr-TR")}</span>
                <span className="text-slate-500">→</span>
                <span className={`font-bold ${pendingBudgetChange.newAmount > pendingBudgetChange.oldAmount ? 'text-rose-400' : 'text-emerald-400'}`}>
                  ₺{pendingBudgetChange.newAmount.toLocaleString("tr-TR")}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setPendingBudgetChange(null)}
                className="px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors font-medium"
              >
                İptal Et
              </button>
              <button
                onClick={applyPendingBudgetChange}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-bold"
              >
                Uygula
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AllocationSlider({
  item,
  currentRate,
  onChange,
}: {
  item: any;
  currentRate: number;
  onChange: (val: number) => void;
}) {
  const [val, setVal] = useState(currentRate);

  React.useEffect(() => {
    setVal(currentRate);
  }, [currentRate]);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <input
          type="range"
          min="0"
          max="500"
          value={val}
          onChange={(e) => setVal(parseInt(e.target.value))}
          className="flex-1 accent-rose-500 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
        />
        <span className="text-sm font-bold text-slate-300 w-12 text-right">
          %{val}
        </span>
      </div>
      <div className="flex justify-end h-7">
        {val !== currentRate && (
          <button
            onClick={() => onChange(val)}
            className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded shadow-sm transition-colors animate-in fade-in"
          >
            Uygula
          </button>
        )}
      </div>
    </div>
  );
}

