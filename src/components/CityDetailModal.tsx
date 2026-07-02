import React, { useState } from "react";
import { X, Map, Users, TrendingUp, Building2, ShieldAlert, Landmark, Hammer, Plus, Minus, Crown, Vote, Factory, Flag } from "lucide-react";
import { CityType } from "turkey-map-react";
import { CityDetailedData } from "../utils/cityDataGenerator";
import { 
  getFactoryCount, 
  getStateFactoryCount, 
  getFactoryEmoji,
  getFactoryPrice,
  factoryTypes, 
  MARMARA_PLATES, 
  EGE_PLATES, 
  AKDENIZ_PLATES, 
  KARADENIZ_PLATES, 
  IC_ANADOLU_PLATES, 
  GUNEYDOGU_PLATES, 
  DOGU_ANADOLU_PLATES 
} from "../utils/factoryUtils";
import { MINISTRY_STRUCTURES } from "../data/ministryProjects";
import { initialMinistersData } from "../data/ministers";
import { PARTY_STRUCTURES } from "../data/partyStructures";
import { calculateTaxRevenue, calculateMinistryBudgets } from "../utils/taxesUtils";
import { GameState } from "../types";

interface CityDetailModalProps {
  city: CityType;
  data: CityDetailedData;
  onClose: () => void;
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

type TabType = 'valilik' | 'belediye' | 'parti' | 'demografi' | 'ekonomi' | 'altyapi' | 'yapilar' | 'belediye_yapilari' | 'insaatlar' | 'ozel_sektor';

export function CityDetailModal({ city, data, onClose, state, setState }: CityDetailModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('valilik');
  const [selectedFactoryType, setSelectedFactoryType] = useState(factoryTypes[0]);
  const [showNewProjectForm, setShowNewProjectForm] = useState(false);
  const [showFundTransfer, setShowFundTransfer] = useState(false);
  const [showMayorFundTransfer, setShowMayorFundTransfer] = useState(false);
  const [showPartyFundTransfer, setShowPartyFundTransfer] = useState(false);
  const [fundInput, setFundInput] = useState<string>('500');
  const [partyFundInput, setPartyFundInput] = useState<string>('100');
  const [fundUnit, setFundUnit] = useState<number>(1000000);
  const [privatizeFactoryType, setPrivatizeFactoryType] = useState<string | null>(null);
  const [privatizeQuantity, setPrivatizeQuantity] = useState<number>(1);
  const [nationalizeFactoryType, setNationalizeFactoryType] = useState<string | null>(null);
  const [nationalizeQuantity, setNationalizeQuantity] = useState<number>(1);
  const [localFeedback, setLocalFeedback] = useState<{message: string, type: 'success'|'error'} | null>(null);
  const [partyStructureToRemove, setPartyStructureToRemove] = useState<string | null>(null);
  const [partyStructureToBuild, setPartyStructureToBuild] = useState<string | null>(null);

  const [newProjectForm, setNewProjectForm] = useState<{
    ministryId: string;
    structureId: string;
    targetLevel: number;
    buildType: 'scratch' | 'upgrade';
    sourceLevel: number;
    accelerated: boolean;
  }>({
    ministryId: '',
    structureId: '',
    targetLevel: 1,
    buildType: 'scratch',
    sourceLevel: 1,
    accelerated: false
  });

  const tabs = [
    { id: 'valilik', label: 'Valilik', icon: Crown },
    { id: 'belediye', label: 'Belediye', icon: Vote },
    { id: 'demografi', label: 'Demografi', icon: Users },
    { id: 'ekonomi', label: 'Ekonomi', icon: TrendingUp },
    { id: 'altyapi', label: 'Altyapı ve Coğrafya', icon: Building2 },
    { id: 'parti', label: 'Parti Teşkilatı', icon: Flag },
    { id: 'yapilar', label: 'Bakanlık Yapıları', icon: Landmark },
    { id: 'belediye_yapilari', label: 'Belediye Yapıları', icon: Building2 },
    { id: 'ozel_sektor', label: 'Fabrikalar ve Yatırımlar', icon: Factory },
    { id: 'insaatlar', label: 'Devam Eden İnşaatlar', icon: Hammer },
  ] as const;

  const handleBuildStateFactory = (type: string) => {
    if (state.constructionBan) {
      setLocalFeedback({ message: "İnşaat yasağı aktif! Yeni devlet yatırımı yapılamaz.", type: 'error' });
      setTimeout(() => setLocalFeedback(null), 3000);
      return;
    }
    const cost = 1500000000; // 1.5 Milyar ₺
    
    // Check state construction capacity
    const cityPopNum = parseInt(data.population.replace(/\./g, ''));
    const maxConstructions = Math.max(1, Math.floor(cityPopNum / 100000));
    const currentActive = data.activeConstructions.length;
    
    if (currentActive >= maxConstructions) {
      setLocalFeedback({ message: `Şehir devlet inşaat kapasitesi dolu! (${currentActive}/${maxConstructions})`, type: 'error' });
      setTimeout(() => setLocalFeedback(null), 3000);
      return;
    }

    // Determine monthly budget capacity for governor? They don't have a specific sub-budget, just use general state budget for total cost divided by duration.
    // Wait, the UI just subtracted it completely.
    // Let's just create an active project that takes a few months and consumes budget monthly, but wait, do governors have a monthly project fund? No. Let's just deduct it immediately or put it as a project.
    // To match Ministry Projects structure, they deduct budget monthly from a sub-budget. But governor has no sub-budget. We can just deduct total cost now, or deduct from general budget monthly?
    // Let's just deduct it directly from main budget now, and put a project with 0 budget remaining, OR create a special ministryId for governor "valilik".
    // Actually, deducting monthly from general budget is fine if we check. But to keep it simple, let's just make it a "valilik" project.
    
    if (state.budget < cost) {
      setLocalFeedback({ message: "Yetersiz Bütçe: 1.5 Milyar ₺ gerekiyor.", type: 'error' });
      setTimeout(() => setLocalFeedback(null), 3000);
      return;
    }
    
    const duration = 6; // 6 months for a state factory

    setLocalFeedback({ message: `${type} inşası başlatıldı. (Süre: ${duration} Ay)`, type: 'success' });
    setTimeout(() => setLocalFeedback(null), 3000);

    setState(prev => {
      const newProj: any = {
        id: `proj_valilik_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        name: `${city.name} ${type} (Devlet)`,
        status: 'active',
        budget: cost,
        progress: 0,
        duration: duration,
        city: city.name,
        structureType: 'state_factory',
        targetLevel: 1,
        isUpgrade: false,
        factoryType: type // custom field
      };

      const existing = prev.ministryProjects?.['valilik'] || [];
      return {
        ...prev,
        budget: prev.budget - cost,
        ministryProjects: {
          ...(prev.ministryProjects || {}),
          ['valilik']: [...existing, { ...newProj, paidByGovernor: false }]
        },
        notifications: [
          {
            id: `factory-started-${Date.now()}`,
            title: "Yeni Devlet Tesisi Yatırımı",
            message: `${city.name} Valiliği tarafından ${type} inşası başlatıldı.`,
            type: "info"
          },
          ...prev.notifications
        ]
      };
    });
  };

  const handleBuildPartyStructure = (structureId: string) => {
    const structure = PARTY_STRUCTURES[structureId];
    const currentPartyBudget = state.partyBudget ?? 50000000;
    
    // Check limit
    const cityStructures = state.cityPartyStructures?.[city.name] || {};
    let currentCount = cityStructures[structureId] || 0;
    
    const ongoingProjects = state.ministryProjects?.['parti']?.filter(p => p.city === city.name && p.status === 'active') || [];
    const ongoingCountOfThisType = ongoingProjects.filter(p => p.structureType === structureId).length;
    const ongoingTotalCount = ongoingProjects.length;

    if (structure.maxCount && (currentCount + ongoingCountOfThisType) >= structure.maxCount) {
      setLocalFeedback({ message: `Bu yapıdan en fazla ${structure.maxCount} adet olabilir.`, type: 'error' });
      setTimeout(() => setLocalFeedback(null), 3000);
      return;
    }
    
    const maxSimultaneous = Math.max(1, Math.floor(parseInt(data.population.replace(/\./g, '')) / 100000));
    if (ongoingTotalCount >= maxSimultaneous) {
      setLocalFeedback({ message: `Bu şehirde aynı anda en fazla ${maxSimultaneous} teşkilat yatırımı yapılabilir.`, type: 'error' });
      setTimeout(() => setLocalFeedback(null), 3000);
      return;
    }
    
    if (currentPartyBudget < structure.cost) {
      setLocalFeedback({ message: "Yetersiz parti bütçesi.", type: 'error' });
      setTimeout(() => setLocalFeedback(null), 3000);
      return;
    }

    setState(prev => {
      const existing = prev.ministryProjects?.['parti'] || [];
      const newProj = {
        id: `proj_parti_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        name: `${city.name} ${structure.name}`,
        status: 'active' as const,
        budget: structure.cost,
        progress: 0,
        duration: structure.baseDuration || 3,
        city: city.name,
        structureType: structure.id,
        targetLevel: 1,
        isUpgrade: false
      };
      
      return {
        ...prev,
        partyBudget: (prev.partyBudget ?? 50000000) - structure.cost,
        ministryProjects: {
          ...prev.ministryProjects,
          ['parti']: [...existing, newProj]
        }
      };
    });

    setLocalFeedback({ message: `${structure.name} projesi başlatıldı.`, type: 'success' });
    setTimeout(() => setLocalFeedback(null), 3000);
  };

  const handleRemovePartyStructure = (structureId: string) => {
    setState(prev => {
      const cityStructures = prev.cityPartyStructures?.[city.name] || {};
      let currentCount = cityStructures[structureId] || 0;
      
      if (currentCount <= 0) return prev;
      
      const newCityStructures = {
        ...cityStructures,
        [structureId]: currentCount - 1
      };

      return {
        ...prev,
        cityPartyStructures: {
          ...(prev.cityPartyStructures || {}),
          [city.name]: newCityStructures
        }
      };
    });
    
    setLocalFeedback({ message: `Yapı kaldırıldı.`, type: 'success' });
    setTimeout(() => setLocalFeedback(null), 3000);
  };

  const handleFundTransfer = (target: 'governor' | 'mayor' | 'party') => {
    const inputStr = target === 'party' ? partyFundInput : fundInput;
    const inputValue = parseFloat(inputStr);
    if (isNaN(inputValue) || inputValue <= 0) return;
    const amount = inputValue * fundUnit;
    
    const currentPartyBudget = state.partyBudget ?? 50000000;
    if (target === 'party') {
      if (currentPartyBudget < amount) {
        setLocalFeedback({ message: "Yetersiz parti bütçesi.", type: 'error' });
        setTimeout(() => setLocalFeedback(null), 3000);
        return;
      }
    } else {
      if (state.budget < amount) {
        setLocalFeedback({ message: "Yetersiz hazine bütçesi.", type: 'error' });
        setTimeout(() => setLocalFeedback(null), 3000);
        return;
      }
    }

    setState(prev => {
      let currentFunds = 0;
      let newFundsState = {};
      
      if (target === 'governor') {
        currentFunds = prev.cityGovernorFunds?.[city.name] || 0;
        newFundsState = { cityGovernorFunds: { ...(prev.cityGovernorFunds || {}), [city.name]: currentFunds + amount } };
      } else if (target === 'mayor') {
        currentFunds = prev.cityMayorFunds?.[city.name] || 0;
        newFundsState = { cityMayorFunds: { ...(prev.cityMayorFunds || {}), [city.name]: currentFunds + amount } };
      } else if (target === 'party') {
        currentFunds = prev.cityPartyFunds?.[city.name] || 0;
        newFundsState = { cityPartyFunds: { ...(prev.cityPartyFunds || {}), [city.name]: currentFunds + amount } };
      }

      const title = target === 'governor' ? `${city.name} Valiliği` : target === 'mayor' ? `${city.name} Belediyesi` : `${city.name} İl Başkanlığı`;
      const message = target === 'governor' 
        ? `Valiliğe ${amount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })} özel ödenek aktarıldı.`
        : target === 'mayor' ? `Belediyeye ${amount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })} özel ödenek aktarıldı.`
        : `İl Başkanlığına ${amount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })} kampanya ödeneği aktarıldı.`;

      const nextBudget = target === 'party' ? prev.budget : prev.budget - amount;
      const nextPartyBudget = target === 'party' ? (prev.partyBudget ?? 50000000) - amount : (prev.partyBudget ?? 50000000);
      const stabilityBoost = target === 'governor' ? 0.5 : target === 'mayor' ? 0.8 : 0.2;
      const popBoost = target === 'party' ? 0.5 : 0; // Local party fund increases overall popularity slightly

      return {
        ...prev,
        budget: nextBudget,
        partyBudget: nextPartyBudget,
        stability: Math.min(100, prev.stability + stabilityBoost),
        publicSupport: Math.min(100, prev.publicSupport + popBoost),
        ...newFundsState,
        notifications: [
          ...prev.notifications,
          {
            id: `${target}-fund-${Date.now()}`,
            title,
            message,
            type: "success"
          }
        ]
      };
    });
    
    setLocalFeedback({ message: target === 'governor' ? `Valiliğe ${amount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })} aktarıldı.` : target === 'mayor' ? `Belediyeye ${amount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })} aktarıldı.` : `Teşkilata ${amount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })} aktarıldı.`, type: 'success' });
    setTimeout(() => setLocalFeedback(null), 3000);
    if (target === 'governor') {
      setShowFundTransfer(false);
    } else if (target === 'mayor') {
      setShowMayorFundTransfer(false);
    } else {
      setShowPartyFundTransfer(false);
    }
  };

  const handlePrivatizeConfirm = () => {
    if (!privatizeFactoryType || privatizeQuantity <= 0) return;
    
    const count = getStateFactoryCount(city, privatizeFactoryType, state);
    if (privatizeQuantity > count) {
      setLocalFeedback({ message: "Geçersiz miktar.", type: 'error' });
      setTimeout(() => setLocalFeedback(null), 3000);
      return;
    }
    
    const sellValue = getFactoryPrice(privatizeFactoryType) * privatizeQuantity;
    
    setState(prev => {
      const newStateFactories = JSON.parse(JSON.stringify(prev.stateFactories || {}));
      const newPrivateFactories = JSON.parse(JSON.stringify(prev.privateFactories || {}));
      
      if (!newStateFactories[city.name]) newStateFactories[city.name] = {};
      if (newStateFactories[city.name][privatizeFactoryType] >= privatizeQuantity) {
        newStateFactories[city.name][privatizeFactoryType] -= privatizeQuantity;
      }
      
      if (!newPrivateFactories[city.name]) newPrivateFactories[city.name] = {};
      if (!newPrivateFactories[city.name][privatizeFactoryType]) newPrivateFactories[city.name][privatizeFactoryType] = 0;
      newPrivateFactories[city.name][privatizeFactoryType] += privatizeQuantity;
      
      return {
        ...prev,
        budget: prev.budget + sellValue,
        authority: Math.max(0, prev.authority - (0.5 * privatizeQuantity)), // Devletin doğrudan kontrolü azalır
        corruption: Math.max(0, prev.corruption - (0.3 * privatizeQuantity)), // Devlet bürokrasisi ve hantal giderler azalır
        stability: Math.max(0, prev.stability - (0.2 * privatizeQuantity)), // Serbest piyasaya geçişte hafif dalgalanma
        stateFactories: newStateFactories,
        privateFactories: newPrivateFactories,
        notifications: [
          ...prev.notifications,
          {
            id: `privatize-${Date.now()}`,
            title: "Tesis Özelleştirildi",
            message: `${city.name} ilindeki devlete ait ${privatizeQuantity} adet ${privatizeFactoryType} ${sellValue.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })} bedelle özel sektöre satıldı.`,
            type: "info"
          }
        ]
      };
    });
    
    setLocalFeedback({ message: `${privatizeQuantity} adet ${privatizeFactoryType} özelleştirildi!`, type: 'success' });
    setTimeout(() => setLocalFeedback(null), 3000);
    setPrivatizeFactoryType(null);
    setPrivatizeQuantity(1);
  };

  const handleNationalizeConfirm = () => {
    if (!nationalizeFactoryType || nationalizeQuantity <= 0) return;
    
    const count = getFactoryCount(city, nationalizeFactoryType, state);
    if (nationalizeQuantity > count) {
      setLocalFeedback({ message: "Geçersiz miktar.", type: 'error' });
      setTimeout(() => setLocalFeedback(null), 3000);
      return;
    }
    
    // Kamulaştırma cost is 1.5x the market price
    const costValue = getFactoryPrice(nationalizeFactoryType) * 1.5 * nationalizeQuantity;
    
    if (state.budget < costValue) {
      setLocalFeedback({ message: `Kamulaştırma için yeterli bütçe yok (${costValue.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })} gerekli).`, type: 'error' });
      setTimeout(() => setLocalFeedback(null), 3000);
      return;
    }
    
    setState(prev => {
      const newStateFactories = JSON.parse(JSON.stringify(prev.stateFactories || {}));
      const newPrivateFactories = JSON.parse(JSON.stringify(prev.privateFactories || {}));
      
      // Decrease private factory count
      if (!newPrivateFactories[city.name]) newPrivateFactories[city.name] = {};
      if (newPrivateFactories[city.name][nationalizeFactoryType] === undefined) {
        // Since getFactoryCount calculates base count, we might have to store a negative delta 
        // to correctly offset the base calculation.
        // The base calculation always returns a minimum. We need to decrease the actual stored amount.
        newPrivateFactories[city.name][nationalizeFactoryType] = -nationalizeQuantity;
      } else {
        newPrivateFactories[city.name][nationalizeFactoryType] -= nationalizeQuantity;
      }
      
      // Increase state factory count
      if (!newStateFactories[city.name]) newStateFactories[city.name] = {};
      if (!newStateFactories[city.name][nationalizeFactoryType]) newStateFactories[city.name][nationalizeFactoryType] = 0;
      newStateFactories[city.name][nationalizeFactoryType] += nationalizeQuantity;
      
      return {
        ...prev,
        budget: prev.budget - costValue,
        authority: Math.min(100, prev.authority + (1.0 * nationalizeQuantity)), // Devletin ekonomik otoritesi artar
        unemployment: Math.max(0, prev.unemployment - (0.1 * nationalizeQuantity)), // Devlet yeni personel alımları yapar
        corruption: Math.min(100, prev.corruption + (0.4 * nationalizeQuantity)), // Bürokrasi ve devlet harcamaları artar
        stability: Math.min(100, prev.stability + (0.3 * nationalizeQuantity)), // İş güvencesi artar, halk memnuniyeti yükselebilir
        stateFactories: newStateFactories,
        privateFactories: newPrivateFactories,
        notifications: [
          ...prev.notifications,
          {
            id: `nationalize-${Date.now()}`,
            title: "Tesis Kamulaştırıldı",
            message: `${city.name} ilindeki ${nationalizeQuantity} adet ${nationalizeFactoryType} ${costValue.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })} bedelle kamulaştırılarak devlete geçti.`,
            type: "info"
          }
        ]
      };
    });
    
    setLocalFeedback({ message: `${nationalizeQuantity} adet ${nationalizeFactoryType} kamulaştırıldı!`, type: 'success' });
    setTimeout(() => setLocalFeedback(null), 3000);
    setNationalizeFactoryType(null);
    setNationalizeQuantity(1);
  };

  const handleInteraction = (action: string, type: 'governor' | 'mayor') => {
    setState(prev => {
      let newBudget = prev.budget;
      let newStability = prev.stability;
      let newAuthority = prev.authority;
      let newCorruption = prev.corruption;

      if (action === "Emniyet Tedbirlerini Artırma") {
          newBudget -= 100000000;
          newAuthority += 1.0;
          newStability += 0.2;
      } else if (action === "Özel Talimat Verme") {
          newAuthority += 0.5;
      } else if (action === "Ortak Proje Teklifi") {
          newBudget -= 1000000000;
          newStability += 1.0;
      } else if (action === "Belediye Denetimi") {
          newAuthority += 1.0;
          newCorruption -= 0.5;
          newStability -= 0.2;
      } else if (action === "Yerel Seçim Çalışması") {
          newBudget -= 200000000;
          newStability += 0.5;
      }

      return {
        ...prev,
        budget: newBudget,
        stability: Math.min(100, Math.max(0, newStability)),
        authority: Math.min(100, Math.max(0, newAuthority)),
        corruption: Math.min(100, Math.max(0, newCorruption)),
        notifications: [
          ...prev.notifications,
          {
            id: Math.random().toString(36).substr(2, 9),
            title: type === 'governor' ? `${city.name} Valiliği` : `${city.name} Belediyesi`,
            message: `${action} aksiyonu gerçekleştirildi. Etkileri önümüzdeki ay görülecek.`,
            type: "success"
          }
        ]
      };
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-6xl h-[85vh] bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300 slide-in-from-bottom-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-3xl border border-blue-500/30">
              {city.plateNumber.toString().padStart(2, '0')}
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">{city.name}</h2>
              <p className="text-slate-400 font-medium mt-1 flex items-center gap-2">
                <Map size={16} /> {data.region} Bölgesi • {data.adminStatus}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            <X size={28} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
          {/* Navigation Sidebar/Tabs */}
          <div className="md:w-44 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/30 shrink-0 overflow-x-auto md:overflow-y-auto hide-scrollbar">
            <div className="flex flex-row md:flex-col p-4 md:p-6 gap-2 min-w-max md:min-w-0">
              {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all text-left text-sm ${
                      isActive 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                        : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
                    }`}
                  >
                    <Icon size={18} className="shrink-0" />
                    <span className="whitespace-nowrap md:whitespace-normal">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8">

          {activeTab === 'valilik' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/80">
                <div className="flex items-start gap-6">
                  <div className="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center shrink-0 shadow-lg border border-slate-600">
                    <span className="text-3xl">🏛️</span>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{data.governor?.name}</h3>
                      <p className="text-blue-400 font-medium">{city.name} Valisi</p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Yaş</div>
                        <div className="font-semibold text-slate-200">{data.governor?.age}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Karakter</div>
                        <div className="font-semibold text-slate-200">{data.governor?.trait}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Sadakat</div>
                        <div className="font-semibold text-emerald-400">% {data.governor?.loyalty}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Aylık Ödenek</div>
                        <div className="font-semibold text-blue-400">
                          {((data.governor?.budget || 0) + (state.cityGovernorFunds?.[city.name] || 0)).toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-4">
                      <h4 className="text-sm font-medium text-slate-300">Yetenekler</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Yönetim</span><span className="text-slate-200">{data.governor?.skills.management}/10</span></div>
                          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-blue-500" style={{ width: `${(data.governor?.skills.management || 0) * 10}%` }}></div></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Ekonomi</span><span className="text-slate-200">{data.governor?.skills.economy}/10</span></div>
                          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-amber-500" style={{ width: `${(data.governor?.skills.economy || 0) * 10}%` }}></div></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Halkla İlişkiler</span><span className="text-slate-200">{data.governor?.skills.publicRelations}/10</span></div>
                          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{ width: `${(data.governor?.skills.publicRelations || 0) * 10}%` }}></div></div>
                        </div>
                      </div>
                    </div>
                    
                    {showFundTransfer ? (
                      <div className="pt-4 border-t border-slate-700 animate-in fade-in zoom-in-95 duration-200">
                        <h4 className="text-sm font-medium text-slate-300 mb-3">Özel Ödenek Miktarı (₺)</h4>
                        <div className="flex gap-2">
                          <input
                            type="number"
                            min="1"
                            className="w-24 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none"
                            value={fundInput}
                            onChange={(e) => setFundInput(e.target.value)}
                          />
                          <select
                            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none"
                            value={fundUnit.toString()}
                            onChange={(e) => setFundUnit(Number(e.target.value))}
                          >
                            <option value="1000000">Milyon ₺</option>
                            <option value="1000000000">Milyar ₺</option>
                          </select>
                          <button
                            onClick={() => handleFundTransfer('governor')}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors font-medium text-sm whitespace-nowrap"
                          >
                            Onayla
                          </button>
                          <button
                            onClick={() => setShowFundTransfer(false)}
                            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-medium text-sm whitespace-nowrap"
                          >
                            İptal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-4 border-t border-slate-700 flex gap-3">
                        <button 
                          onClick={() => setShowFundTransfer(true)}
                          className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded-xl transition-colors font-medium text-sm flex-1"
                        >
                          Özel Ödenek Ayır
                        </button>
                        <button 
                          onClick={() => handleInteraction("Emniyet Tedbirlerini Artırma", 'governor')}
                          className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl transition-colors font-medium text-sm flex-1"
                        >
                          Emniyet Tedbirlerini Artır
                        </button>
                        <button 
                          onClick={() => handleInteraction("Özel Talimat Verme", 'governor')}
                          className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl transition-colors font-medium text-sm flex-1"
                        >
                          Talimat Ver
                        </button>
                      </div>
                    )}

                    <div className="pt-4 border-t border-slate-700 mt-4">
                      <h4 className="text-sm font-medium text-slate-300 mb-3">Devlet Tesisi İnşaat Agresifliği</h4>
                      <div className="flex gap-2 mb-4">
                        <select
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200"
                          value={state.cityStateFactoryAggressiveness?.[city.name] || 'auto'}
                          onChange={(e) => {
                            const val = e.target.value as 'low' | 'medium' | 'high' | 'auto';
                            setState(prev => ({
                              ...prev,
                              cityStateFactoryAggressiveness: {
                                ...(prev.cityStateFactoryAggressiveness || {}),
                                [city.name]: val
                              }
                            }));
                          }}
                        >
                          <option value="auto">Otomatik (Vali Kararı)</option>
                          <option value="low">Düşük Seviye (Sadece Gerekliyse)</option>
                          <option value="medium">Orta Seviye (Dengeli Büyüme)</option>
                          <option value="high">Yüksek Seviye (Agresif Yatırım)</option>
                        </select>
                      </div>
                      
                      <h4 className="text-sm font-medium text-slate-300 mb-3">Manuel Devlet Tesisi Yatırımı Yap</h4>
                      <div className="flex gap-2">
                        <select 
                          className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200"
                          value={selectedFactoryType}
                          onChange={(e) => setSelectedFactoryType(e.target.value)}
                        >
                          {factoryTypes.map(ft => (
                             <option key={ft} value={ft}>
                               {getFactoryEmoji(ft)} {ft}
                             </option>
                          ))}
                        </select>
                        <button 
                          onClick={() => handleBuildStateFactory(selectedFactoryType)}
                          className="px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 rounded-xl font-medium text-sm transition-colors flex items-center gap-2 shrink-0"
                        >
                          <Hammer size={16} /> İnşa Et (1.5 Milyar ₺)
                        </button>
                      </div>
                      {localFeedback && (
                        <div className={`mt-2 p-2 rounded-lg text-sm font-medium border ${
                          localFeedback.type === 'success' 
                            ? 'bg-emerald-900/40 text-emerald-300 border-emerald-700/50' 
                            : 'bg-red-900/40 text-red-300 border-red-700/50'
                        }`}>
                          {localFeedback.message}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'belediye' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/80">
                <div className="flex items-start gap-6">
                  <div className="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center shrink-0 shadow-lg border border-slate-600">
                    <span className="text-3xl">🏙️</span>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{data.mayor?.name}</h3>
                      <p className="text-amber-400 font-medium">{city.name} Belediye Başkanı</p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Yaş</div>
                        <div className="font-semibold text-slate-200">{data.mayor?.age}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Parti</div>
                        <div className="font-semibold text-slate-200">{data.mayor?.party}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Karakter</div>
                        <div className="font-semibold text-slate-200">{data.mayor?.trait}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Halk Desteği</div>
                        <div className="font-semibold text-emerald-400">% {data.mayor?.approval}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Yıllık Bütçe</div>
                        <div className="font-semibold text-blue-400">{data.mayor?.budget?.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}</div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-4">
                      <h4 className="text-sm font-medium text-slate-300">Yetenekler</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Yönetim</span><span className="text-slate-200">{data.mayor?.skills.management}/10</span></div>
                          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-blue-500" style={{ width: `${(data.mayor?.skills.management || 0) * 10}%` }}></div></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Ekonomi</span><span className="text-slate-200">{data.mayor?.skills.economy}/10</span></div>
                          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-amber-500" style={{ width: `${(data.mayor?.skills.economy || 0) * 10}%` }}></div></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Halkla İlişkiler</span><span className="text-slate-200">{data.mayor?.skills.publicRelations}/10</span></div>
                          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{ width: `${(data.mayor?.skills.publicRelations || 0) * 10}%` }}></div></div>
                        </div>
                      </div>
                    </div>
                    
                    {showMayorFundTransfer ? (
                      <div className="pt-4 border-t border-slate-700 animate-in fade-in zoom-in-95 duration-200">
                        <h4 className="text-sm font-medium text-slate-300 mb-3">Özel Ödenek Miktarı (₺)</h4>
                        <div className="flex gap-2">
                          <input
                            type="number"
                            min="1"
                            className="w-24 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none"
                            value={fundInput}
                            onChange={(e) => setFundInput(e.target.value)}
                          />
                          <select
                            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none"
                            value={fundUnit.toString()}
                            onChange={(e) => setFundUnit(Number(e.target.value))}
                          >
                            <option value="1000000">Milyon ₺</option>
                            <option value="1000000000">Milyar ₺</option>
                          </select>
                          <button
                            onClick={() => handleFundTransfer('mayor')}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors font-medium text-sm whitespace-nowrap"
                          >
                            Onayla
                          </button>
                          <button
                            onClick={() => setShowMayorFundTransfer(false)}
                            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-medium text-sm whitespace-nowrap"
                          >
                            İptal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-4 border-t border-slate-700 flex gap-3">
                        <button 
                          onClick={() => setShowMayorFundTransfer(true)}
                          className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-xl transition-colors font-medium text-sm flex-1"
                        >
                          Özel Ödenek Ayır
                        </button>
                        <button 
                          onClick={() => handleInteraction("Belediye Denetimi", 'mayor')}
                          className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl transition-colors font-medium text-sm flex-1"
                        >
                          Belediyeyi Denetle
                        </button>
                        <button 
                          onClick={() => handleInteraction("Yerel Seçim Çalışması", 'mayor')}
                          className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl transition-colors font-medium text-sm flex-1"
                        >
                          Seçim Çalışması Yap
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'parti' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              {/* Party Projects */}
              {(() => {
                const partyProjects = (state.ministryProjects?.['parti'] || []).filter(p => p.city === city.name && p.status !== 'completed' && p.status !== 'cancelled');
                if (partyProjects.length === 0) return null;
                return (
                  <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/80 mb-6">
                    <h3 className="text-xl font-bold text-white mb-4">Devam Eden Teşkilat Çalışmaları</h3>
                    <div className="grid gap-3">
                      {partyProjects.map(proj => {
                        const structEmoji = proj.structureType ? PARTY_STRUCTURES[proj.structureType]?.emoji : null;
                        return (
                        <div key={proj.id} className="bg-slate-900/40 p-4 rounded-xl border border-slate-700 flex flex-col gap-3">
                          <div className="flex justify-between items-center">
                            <h4 className="font-semibold text-slate-200 flex items-center gap-2">
                               {structEmoji && <span className="text-lg">{structEmoji}</span>}
                               {proj.name}
                            </h4>
                            <span className="text-xs px-2 py-1 bg-slate-800 rounded-lg text-slate-400">
                              Kalan: {Math.max(1, proj.duration - Math.floor((proj.progress / 100) * proj.duration))} ay
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${proj.status === 'paused' ? 'bg-amber-500' : 'bg-indigo-500'} transition-all`}
                                style={{ width: `${proj.progress}%` }}
                              />
                            </div>
                            <span className="text-xs font-mono text-slate-400">{Math.floor(proj.progress)}%</span>
                          </div>
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => {
                                setState(prev => {
                                  const prjs = [...(prev.ministryProjects?.['parti'] || [])];
                                  const idx = prjs.findIndex(p => p.id === proj.id);
                                  if (idx >= 0) {
                                    prjs[idx] = { ...prjs[idx], status: proj.status === 'paused' ? 'active' : 'paused' };
                                  }
                                  return { ...prev, ministryProjects: { ...prev.ministryProjects, ['parti']: prjs } };
                                });
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${proj.status === 'paused' ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30' : 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'}`}
                            >
                              {proj.status === 'paused' ? 'Devam Ettir' : 'Durdur'}
                            </button>
                            <button
                              onClick={() => {
                                setState(prev => {
                                  const prjs = [...(prev.ministryProjects?.['parti'] || [])];
                                  const idx = prjs.findIndex(p => p.id === proj.id);
                                  if (idx >= 0) {
                                    prjs[idx] = { ...prjs[idx], status: 'cancelled' };
                                  }
                                  return { ...prev, ministryProjects: { ...prev.ministryProjects, ['parti']: prjs } };
                                });
                              }}
                              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                            >
                              İptal
                            </button>
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/80 mb-6">
                <div className="flex items-start gap-6">
                  <div className="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center shrink-0 shadow-lg border border-slate-600">
                    <span className="text-3xl">👥</span>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{data.partyChairman?.name || "Bilinmiyor"}</h3>
                      <p className="text-indigo-400 font-medium">{city.name} İktidar Partisi İl Başkanı</p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Yaş</div>
                        <div className="font-semibold text-slate-200">{data.partyChairman?.age}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Parti Üyeleri</div>
                        <div className="font-semibold text-slate-200">{(state.cityPartyMembers?.[city.name]?.current || 0).toLocaleString()}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Aylık Ödenek</div>
                        <div className="font-semibold text-blue-400">{(data.partyChairman?.budget || 0).toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}</div>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-400 mb-1">Karakter</div>
                        <div className="font-semibold text-slate-200">{data.partyChairman?.trait}</div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-4">
                      <h4 className="text-sm font-medium text-slate-300">Yetenekler</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Teşkilatlanma</span><span className="text-slate-200">{data.partyChairman?.skills?.management || 0}/10</span></div>
                          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-blue-500" style={{ width: `${(data.partyChairman?.skills?.management || 0) * 10}%` }}></div></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Kampanya</span><span className="text-slate-200">{data.partyChairman?.skills?.publicRelations || 0}/10</span></div>
                          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-indigo-500" style={{ width: `${(data.partyChairman?.skills?.publicRelations || 0) * 10}%` }}></div></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Sadakat</span><span className="text-slate-200">{data.partyChairman?.skills?.economy || 0}/10</span></div>
                          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-pink-500" style={{ width: `${(data.partyChairman?.skills?.economy || 0) * 10}%` }}></div></div>
                        </div>
                      </div>
                    </div>

                    {showPartyFundTransfer ? (
                      <div className="pt-4 border-t border-slate-700 animate-in fade-in zoom-in-95 duration-200">
                        <h4 className="text-sm font-medium text-slate-300 mb-3">Parti Teşkilatı Ödenek Miktarı (₺)</h4>
                        <div className="flex gap-2">
                          <input
                            type="number"
                            min="1"
                            className="w-24 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none"
                            value={partyFundInput}
                            onChange={(e) => setPartyFundInput(e.target.value)}
                          />
                          <select
                            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none"
                            value={fundUnit.toString()}
                            onChange={(e) => setFundUnit(Number(e.target.value))}
                          >
                            <option value="1000000">Milyon ₺</option>
                            <option value="1000000000">Milyar ₺</option>
                          </select>
                          <button
                            onClick={() => handleFundTransfer('party')}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors whitespace-nowrap shadow-md shadow-indigo-900/20"
                          >
                            Onayla
                          </button>
                          <button
                            onClick={() => setShowPartyFundTransfer(false)}
                            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-4 border-t border-slate-700">
                        <button
                          onClick={() => setShowPartyFundTransfer(true)}
                          className="w-full py-2.5 bg-slate-900/50 hover:bg-slate-800 text-indigo-400 font-medium rounded-xl border border-slate-700 hover:border-slate-600 transition-colors flex items-center justify-center gap-2"
                        >
                          <Landmark size={18} />
                          Parti Kasasından Ödenek Aktar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/80 mb-6">
                <h3 className="text-xl font-bold text-white mb-6">Parti Üye Durumu</h3>
                {(() => {
                  const memberData = state.cityPartyMembers?.[city.name];
                  if (!memberData) return <div className="text-slate-400">Veri bulunamadı.</div>;
                  
                  const current = memberData.current;
                  const history = memberData.history;
                  const threeMonthsAgo = history.length >= 3 ? history[history.length - 3] : history[0] || current;
                  const oneYearAgo = history.length >= 12 ? history[history.length - 12] : history[0] || current;
                  
                  const change3M = threeMonthsAgo > 0 ? ((current - threeMonthsAgo) / threeMonthsAgo) * 100 : 0;
                  const change1Y = oneYearAgo > 0 ? ((current - oneYearAgo) / oneYearAgo) * 100 : 0;
                  
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-slate-900/40 border border-slate-700 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                         <span className="text-sm text-slate-400 mb-1">Kayıtlı Üye Sayısı</span>
                         <span className="text-3xl font-bold text-white">{current.toLocaleString('tr-TR')}</span>
                      </div>
                      <div className="bg-slate-900/40 border border-slate-700 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                         <span className="text-sm text-slate-400 mb-1">Son 3 Ay Değişim</span>
                         <span className={`text-2xl font-bold ${change3M > 0 ? 'text-emerald-400' : change3M < 0 ? 'text-red-400' : 'text-slate-300'}`}>
                            {change3M > 0 ? '+' : ''}{change3M.toFixed(1)}%
                         </span>
                      </div>
                      <div className="bg-slate-900/40 border border-slate-700 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                         <span className="text-sm text-slate-400 mb-1">Son 1 Yıl Değişim</span>
                         <span className={`text-2xl font-bold ${change1Y > 0 ? 'text-emerald-400' : change1Y < 0 ? 'text-red-400' : 'text-slate-300'}`}>
                            {change1Y > 0 ? '+' : ''}{change1Y.toFixed(1)}%
                         </span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/80">
                <h3 className="text-xl font-bold text-white mb-6">Parti Teşkilat Yapılanması</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {Object.entries(PARTY_STRUCTURES).map(([structureId, structure]) => {
                    const count = state.cityPartyStructures?.[city.name]?.[structureId] || 0;
                      
                    return (
                      <div key={structureId} className="bg-slate-900/40 border border-slate-700 p-4 rounded-xl flex flex-col justify-between gap-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex-1">
                            <h4 className="text-white font-semibold flex items-center gap-2">
                              {structure.emoji && <span className="text-xl">{structure.emoji}</span>}
                              {structure.name}
                              {count > 0 && <span className="bg-indigo-500/20 text-indigo-400 text-xs px-2 py-0.5 rounded-full">{count} Adet</span>}
                            </h4>
                            <p className="text-xs text-slate-400 mt-1">{structure.description}</p>
                            <div className="text-xs text-slate-500 mt-2 font-mono">
                              Maliyet: {(structure.cost / 1000000).toFixed(1)}M ₺
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {partyStructureToRemove === structureId ? (
                              <div className="flex flex-col gap-2 items-end">
                                <span className="text-xs text-amber-400 font-medium text-right">
                                  Emin misiniz? {structure.name} kaldırılacak.<br/>
                                  <span className="text-emerald-400">Aylık {(structure.monthlyCost / 1000).toFixed(0)}B ₺ tasarruf sağlanacak.</span>
                                </span>
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => {
                                      handleRemovePartyStructure(structureId);
                                      setPartyStructureToRemove(null);
                                    }}
                                    className="px-3 py-1.5 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg transition-colors border border-red-500/30 text-xs font-medium"
                                  >
                                    Kaldır
                                  </button>
                                  <button
                                    onClick={() => setPartyStructureToRemove(null)}
                                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors border border-slate-700 text-xs font-medium"
                                  >
                                    İptal
                                  </button>
                                </div>
                              </div>
                            ) : partyStructureToBuild === structureId ? (
                              <div className="flex flex-col gap-2 items-end">
                                <span className="text-xs text-indigo-400 font-medium text-right">
                                  Emin misiniz? {structure.name} inşa edilecek.<br/>
                                  <span className="text-slate-300">Maliyet: {(structure.cost / 1000000).toFixed(1)}M ₺</span>
                                </span>
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => {
                                      handleBuildPartyStructure(structureId);
                                      setPartyStructureToBuild(null);
                                    }}
                                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors border border-indigo-500 shadow-md shadow-indigo-900/20 text-xs font-medium"
                                  >
                                    İnşa Et
                                  </button>
                                  <button
                                    onClick={() => setPartyStructureToBuild(null)}
                                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors border border-slate-700 text-xs font-medium"
                                  >
                                    İptal
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <button
                                  onClick={() => setPartyStructureToRemove(structureId)}
                                  disabled={count <= 0}
                                  className={`shrink-0 p-2 rounded-lg transition-colors border ${count > 0 ? 'bg-red-600/20 hover:bg-red-600/40 text-red-400 border-red-500/30' : 'bg-slate-800 text-slate-600 border-slate-700 cursor-not-allowed'}`}
                                  title="Kaldır"
                                >
                                  <Minus size={20} />
                                </button>
                                <button
                                  onClick={() => setPartyStructureToBuild(structureId)}
                                  disabled={(state.partyBudget ?? 50000000) < structure.cost}
                                  className={`shrink-0 p-2 rounded-lg transition-colors border ${(state.partyBudget ?? 50000000) >= structure.cost ? 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-500 shadow-md shadow-indigo-900/20' : 'bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed'}`}
                                  title="İnşa Et"
                                >
                                  <Plus size={20} />
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'demografi' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Toplam Nüfus" value={data.population} trend={data.trends?.["Toplam Nüfus"]} />
                <StatCard title="Aktif İş Gücü" value={data.activeWorkforce} trend={data.trends?.["Aktif İş Gücü"]} />
                <StatCard title="Bakmakla Yükümlü" value={data.dependents} />
                <StatCard title="Tarımsal Nüfus" value={data.agriculturalPop} />
                <StatCard title="İşsizlik Durumu" value={data.unemployment} trend={data.trends?.["İşsizlik Durumu"]} subValue={data.newJobsCreated && data.newJobsCreated > 0 ? `+${data.newJobsCreated.toLocaleString("tr-TR")} yeni istihdam` : undefined} />
                <StatCard title="Okuryazarlık / Eğitim" value={data.literacyRate} />
                <StatCard title="Meslek Dağılımı" value={data.occupationalDistribution} />
                <StatCard title="Yaşam Standardı" value={data.welfareStandard} />
              </div>
            </div>
          )}

          {activeTab === 'ekonomi' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <StatCard title="İl GSYH'si" value={data.gdp} highlight trend={data.trends?.["İl GSYH'si"]} />
                <StatCard title="Ülke Ekonomisine Katkı" value={data.economyContribution} highlight />
                <StatCard title="Vergi Toplama Kapasitesi" value={data.taxCapacity} trend={data.trends?.["Vergi Toplama Kapasitesi"]} />
                <StatCard title="Kayıt Dışı / Vergi Kaybı" value={data.informalEconomy} trend={data.trends?.["Kayıt Dışı / Vergi Kaybı"]} />
                <StatCard title="Şirket Nakit Rezervleri" value={data.corporateReserves} />
                <StatCard title="Şirket Kârlılık Durumu" value={data.corporateProfitability} trend={data.trends?.["Şirket Kârlılık Durumu"]} />
              </div>
            </div>
          )}

          {activeTab === 'altyapi' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <StatCard title="Ulaşım & Altyapı" value={data.infrastructureCapacity} />
                <StatCard title="Lojistik Ağlara Erişim" value={data.logisticsAccess} />
                <StatCard title="Coğrafi Özellikler" value={data.geoFeatures} />
                <StatCard title="Mevcut Doğal Kaynaklar" value={data.naturalResources} />
                <StatCard title="Çevre Kirliliği Endeksi" value={data.pollutionIndex} trend={data.trends?.["Çevre Kirliliği Endeksi"]} />
                <StatCard title="Göç Hızı ve Çekicilik" value={data.migrationRate} trend={data.trends?.["Göç Hızı ve Çekicilik"]} />
                <StatCard title="Asayiş / Suç Oranı" value={data.crimeRate} trend={data.trends?.["Asayiş / Suç Oranı"]} />
                <StatCard title="Kültürel Dağılım" value={data.ethnicStructure} />
              </div>
            </div>
          )}

          {activeTab === 'yapilar' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.completedStructuresByMinistry.map((ministry, idx) => (
                  <div key={idx} className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4">
                    <h4 className="text-lg font-bold text-blue-300 border-b border-slate-700/50 pb-2">{ministry.ministryId}</h4>
                    <div className="space-y-3">
                      {ministry.structures.map((s, sIdx) => (
                        <div key={sIdx} className="flex items-center justify-between gap-2">
                          <span className="text-slate-300 text-sm">{s.name}</span>
                          <span className="bg-slate-900 text-slate-400 font-mono text-xs px-2 py-1 rounded border border-slate-800 shrink-0">
                            {s.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'belediye_yapilari' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4">
                    <h4 className="text-lg font-bold text-amber-300 border-b border-slate-700/50 pb-2">Belediye Hizmet Birimleri</h4>
                    <div className="space-y-3">
                      {data.completedMunicipalStructures.structures.map((s, sIdx) => (
                        <div key={sIdx} className="flex items-center justify-between gap-2">
                          <span className="text-slate-300 text-sm">{s.name}</span>
                          <span className="bg-slate-900 text-slate-400 font-mono text-xs px-2 py-1 rounded border border-slate-800 shrink-0">
                            {s.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
              </div>
            </div>
          )}

          {activeTab === 'insaatlar' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Devam Eden Yatırımlar</h3>
                <button 
                  onClick={() => setShowNewProjectForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors font-medium shadow-lg shadow-blue-900/20"
                >
                  <Plus size={18} />
                  Yeni Devlet İnşaatı Başlat
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Devlet İnşaatları */}
                <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4">
                  <h4 className="text-lg font-bold text-blue-300 border-b border-slate-700/50 pb-2 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2"><Landmark size={18} /> Devlet İnşaatları</span>
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">{data.activeConstructions.length} / {Math.max(1, Math.floor(parseInt(data.population.replace(/\./g, '')) / 100000))} Hak</span>
                  </h4>
                  
                  {data.activeConstructions.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 text-slate-500 bg-slate-800/20 rounded-xl border border-slate-800 border-dashed">
                      <p className="text-sm">Şu anda devam eden bir devlet yatırımı bulunmuyor.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {data.activeConstructions.map((proj, idx) => (
                        <div key={idx} className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 flex flex-col gap-3 relative overflow-hidden">
                          <div className="absolute top-0 left-0 h-1 bg-slate-700 w-full">
                            <div 
                              className="h-full bg-blue-500 transition-all duration-1000" 
                              style={{ width: `${proj.progress}%` }}
                            />
                          </div>
                          
                          <div className="flex items-start justify-between gap-2 mt-1">
                            <h5 className="text-base font-bold text-white leading-tight">{proj.name}</h5>
                            <span className={`font-mono text-[10px] px-2 py-0.5 rounded border whitespace-nowrap ${
                              proj.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                              proj.status === 'paused' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                              'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            }`}>
                              {proj.status === 'active' ? 'Devam Ediyor' : proj.status === 'paused' ? 'Duraklatıldı' : 'İptal Edildi'}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-2 mt-1 text-xs">
                            <div className="flex flex-col">
                              <span className="text-slate-500">Maliyet</span>
                              <span className="text-slate-300 font-medium">{proj.totalBudget}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-slate-500">Kalan</span>
                              <span className="text-rose-400 font-medium">{proj.remainingBudget}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-slate-500">İlerleme</span>
                              <span className="text-blue-400 font-medium">%{(proj.progress).toFixed(0)}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-slate-500">Süre</span>
                              <span className="text-slate-300 font-medium">{proj.duration} Ay</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Özel Sektör İnşaatları */}
                <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4">
                  <h4 className="text-lg font-bold text-orange-300 border-b border-slate-700/50 pb-2 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2"><Factory size={18} /> Özel Sektör İnşaatları</span>
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">{data.activePrivateConstructions?.length || 0} / {Math.max(1, Math.floor(parseInt(data.population.replace(/\./g, '')) / 100000))} Hak</span>
                  </h4>

                  {!data.activePrivateConstructions || data.activePrivateConstructions.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 text-slate-500 bg-slate-800/20 rounded-xl border border-slate-800 border-dashed">
                      <p className="text-sm">Şu anda devam eden bir özel sektör yatırımı bulunmuyor.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {data.activePrivateConstructions.map((proj, idx) => (
                        <div key={idx} className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 flex flex-col gap-3 relative overflow-hidden">
                          <div className="absolute top-0 left-0 h-1 bg-slate-700 w-full">
                            <div 
                              className="h-full bg-orange-500 transition-all duration-1000" 
                              style={{ width: `${proj.progress}%` }}
                            />
                          </div>
                          
                          <div className="flex items-start justify-between gap-2 mt-1">
                            <div>
                              <h5 className="text-base font-bold text-white leading-tight">{proj.name}</h5>
                              {proj.holdingName && (
                                <p className="text-xs text-indigo-400 mt-1 flex items-center gap-1">
                                  <Building2 size={12} /> {proj.holdingName}
                                </p>
                              )}
                            </div>
                            <span className={`font-mono text-[10px] px-2 py-0.5 rounded border whitespace-nowrap ${
                              proj.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                              proj.status === 'paused' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                              'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            }`}>
                              {proj.status === 'active' ? 'Devam Ediyor' : proj.status === 'paused' ? 'Duraklatıldı' : 'İptal Edildi'}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-2 mt-1 text-xs">
                            <div className="flex flex-col">
                              <span className="text-slate-500">Maliyet</span>
                              <span className="text-slate-300 font-medium">{proj.totalBudget}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-slate-500">Tür</span>
                              <span className="text-orange-400 font-medium">{proj.factoryType}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-slate-500">İlerleme</span>
                              <span className="text-blue-400 font-medium">%{(proj.progress).toFixed(0)}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-slate-500">Süre</span>
                              <span className="text-slate-300 font-medium">{proj.duration} Ay</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ozel_sektor' && (() => {
            return (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400">
                    <Factory size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white leading-tight">Fabrikalar ve Yatırımlar</h3>
                    <p className="text-sm text-slate-400 mt-1">
                      {city.name} ilindeki devlete ve özel sektöre ait sanayi ve teknoloji tesisleri.
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4">
                    <h4 className="text-lg font-bold text-blue-300 border-b border-slate-700/50 pb-2 flex items-center gap-2">
                      <Landmark size={18} /> Devlet Tesisleri
                    </h4>
                    <div className="space-y-3">
                      {factoryTypes.map((type, idx) => {
                        const count = getStateFactoryCount(city, type, state);
                        return (
                          <div key={idx} className="flex flex-col gap-2 p-3 bg-slate-800/60 rounded-xl border border-slate-700/30 transition-colors hover:bg-slate-800/80">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-slate-300 text-sm">{getFactoryEmoji(type)} {type}</span>
                              <div className="flex items-center gap-3">
                                {count > 0 && privatizeFactoryType !== type && (
                                  <button
                                    onClick={() => setPrivatizeFactoryType(type)}
                                    className="text-xs text-orange-400 hover:text-orange-300 font-medium px-2 py-1 bg-orange-500/10 rounded transition-colors"
                                  >
                                    Özelleştir
                                  </button>
                                )}
                                <span className="bg-slate-900 text-blue-400 font-mono text-sm px-3 py-1 rounded border border-slate-700 shrink-0">
                                  {count}
                                </span>
                              </div>
                            </div>
                            
                            {privatizeFactoryType === type && count > 0 && (
                              <div className="mt-2 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg animate-in fade-in zoom-in-95 duration-200">
                                <p className="text-xs text-orange-200 mb-3 leading-relaxed">
                                  <input 
                                    type="number" 
                                    min="1" 
                                    max={count} 
                                    value={privatizeQuantity} 
                                    onChange={(e) => setPrivatizeQuantity(Math.min(count, Math.max(1, parseInt(e.target.value) || 1)))}
                                    className="w-16 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs outline-none inline-block mr-1"
                                  /> 
                                  <strong>{type}</strong> özelleştirilecek ve özel sektöre geçecek. <br/>
                                  Hazineye <strong className="text-orange-400">{(getFactoryPrice(type) * privatizeQuantity).toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })}</strong> gelir sağlanacak. Devlet bürokrasisi ve otorite azalacak, geçiş süreci stabiliteyi etkileyebilir. Onaylıyor musunuz?
                                </p>
                                <div className="flex gap-2">
                                  <button
                                    onClick={handlePrivatizeConfirm}
                                    className="flex-1 px-3 py-1.5 bg-orange-600 hover:bg-orange-500 text-white text-xs font-medium rounded-md transition-colors"
                                  >
                                    Satışı Onayla
                                  </button>
                                  <button
                                    onClick={() => { setPrivatizeFactoryType(null); setPrivatizeQuantity(1); }}
                                    className="flex-1 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-medium rounded-md transition-colors"
                                  >
                                    İptal
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4">
                    <h4 className="text-lg font-bold text-orange-300 border-b border-slate-700/50 pb-2 flex items-center gap-2">
                      <Factory size={18} /> Özel Sektör Tesisleri
                    </h4>
                    <div className="space-y-3">
                      {factoryTypes.map((type, idx) => {
                        const count = getFactoryCount(city, type, state);
                        return (
                          <div key={idx} className="flex flex-col gap-2 p-3 bg-slate-800/60 rounded-xl border border-slate-700/30 transition-colors hover:bg-slate-800/80">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-slate-300 text-sm">{getFactoryEmoji(type)} {type}</span>
                              <div className="flex items-center gap-3">
                                {count > 0 && nationalizeFactoryType !== type && (
                                  <button
                                    onClick={() => setNationalizeFactoryType(type)}
                                    className="text-xs text-emerald-400 hover:text-emerald-300 font-medium px-2 py-1 bg-emerald-500/10 rounded transition-colors"
                                  >
                                    Kamulaştır
                                  </button>
                                )}
                                <span className="bg-slate-900 text-orange-400 font-mono text-sm px-3 py-1 rounded border border-slate-700 shrink-0">
                                  {count}
                                </span>
                              </div>
                            </div>

                            {nationalizeFactoryType === type && count > 0 && (
                              <div className="mt-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg animate-in fade-in zoom-in-95 duration-200">
                                <p className="text-xs text-emerald-200 mb-3 leading-relaxed">
                                  <input 
                                    type="number" 
                                    min="1" 
                                    max={count} 
                                    value={nationalizeQuantity} 
                                    onChange={(e) => setNationalizeQuantity(Math.min(count, Math.max(1, parseInt(e.target.value) || 1)))}
                                    className="w-16 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs outline-none inline-block mr-1"
                                  /> 
                                  <strong>{type}</strong> kamulaştırılacak ve devlete geçecek. <br/>
                                  Hazineye maliyeti <strong className="text-emerald-400">{(getFactoryPrice(type) * 1.5 * nationalizeQuantity).toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })}</strong> olacak. Yeni personel alımlarıyla işsizlik azalacak ve otorite artacak, ancak bürokrasi yükü ve devlet harcamaları (yolsuzluk potansiyeli) yükselecek. Onaylıyor musunuz?
                                </p>
                                <div className="flex gap-2">
                                  <button
                                    onClick={handleNationalizeConfirm}
                                    className="flex-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-md transition-colors"
                                  >
                                    Kamulaştır
                                  </button>
                                  <button
                                    onClick={() => { setNationalizeFactoryType(null); setNationalizeQuantity(1); }}
                                    className="flex-1 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-medium rounded-md transition-colors"
                                  >
                                    İptal
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 bg-slate-800/30 border border-slate-700/50 p-5 rounded-2xl">
                    <h4 className="font-semibold text-slate-300 mb-2">Bölgesel Analiz</h4>
                    <p className="text-sm text-slate-400">
                      {MARMARA_PLATES.includes(city.plateNumber) 
                        ? "Marmara bölgesi teşvikleri ve lojistik avantajları sayesinde bu şehirde özel sektör yatırımları Türkiye ortalamasının üzerindedir. Endüstri 4.0 dönüşümü için ek fonlar ayrılabilir."
                        : EGE_PLATES.includes(city.plateNumber)
                        ? "Ege Bölgesi'nin geniş tarım alanları, turizm kapasitesi ve liman bağlantıları sayesinde şehirde gıda, tütün ve tekstil sanayisi oldukça güçlüdür. Yenilenebilir enerji yatırımları desteklenebilir."
                        : AKDENIZ_PLATES.includes(city.plateNumber)
                        ? "Akdeniz Bölgesi'ndeki bu şehir, iklimi ve jeopolitik konumu sayesinde tarıma dayalı sanayide, tekstilde ve yer yer ağır sanayide (örn. demir-çelik) stratejik öneme sahiptir."
                        : KARADENIZ_PLATES.includes(city.plateNumber)
                        ? "Karadeniz Bölgesi'nin zorlu coğrafyasına rağmen orman ürünleri, çay-fındık gibi tarıma dayalı gıda sanayisi ve demir-çelik gibi ağır sanayi tesisleri bölge ekonomisinin omurgasını oluşturur."
                        : IC_ANADOLU_PLATES.includes(city.plateNumber)
                        ? "İç Anadolu Bölgesi tahıl ağırlıklı gıda sanayisinin merkezidir. Ayrıca savunma sanayi, mobilya ve otomotiv yan sanayi alanlarında hızla büyüyen yatırım hacmine sahiptir."
                        : GUNEYDOGU_PLATES.includes(city.plateNumber)
                        ? "Güneydoğu Anadolu Bölgesi, GAP projesinin katkılarıyla tarıma dayalı sanayi ve tekstil yatırımlarında büyük bir ivme kazanmış ve bölgesel bir cazibe merkezi olmuştur."
                        : DOGU_ANADOLU_PLATES.includes(city.plateNumber)
                        ? "Doğu Anadolu Bölgesi'nde ağırlıklı olarak hayvancılığa ve tarıma dayalı gıda sanayisi öne çıkmakta olup bölgesel kalkınma teşvikleriyle yatırımlar desteklenmektedir."
                        : "Bu şehirdeki özel sektör sanayi yatırımlarını artırmak için bölgesel kalkınma planlarına öncelik verilmeli ve lojistik altyapı güçlendirilmelidir."}
                    </p>
                </div>
              </div>
            );
          })()}

        </div>
        </div>
      </div>

      {/* New Project Form Modal */}
      {showNewProjectForm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md overflow-hidden relative p-6">
            <button 
              onClick={() => {
                setShowNewProjectForm(false);
                setNewProjectForm({ ministryId: '', structureId: '', targetLevel: 1, buildType: "scratch", sourceLevel: 0, accelerated: false });
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
            
            <h3 className="text-xl font-bold text-white mb-6">Yeni İnşaat Başlat</h3>
            <p className="text-slate-400 text-sm mb-6">
              {city.name} ili için yeni bir inşaat projesi başlatın.
            </p>

            {(() => {
              const cityPopNum = parseInt(data.population.replace(/\./g, '')) || 0;
              const maxConstructions = Math.max(1, Math.floor(cityPopNum / 100000));
              const currentActive = data.activeConstructions.length;
              const isFull = currentActive >= maxConstructions;

              return (
                <>
                  {isFull && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl mb-4 text-sm">
                      Bu şehir kapasitesine ulaştı. (Kapasite: {currentActive} / {maxConstructions} inşaat). Yeni bir inşaat başlatmak için mevcut inşaatların bitmesini veya iptal edilmesini bekleyin. 100.000 nüfusa 1 inşaat düşmektedir.
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Bakanlık Seçin</label>
                      <select 
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                        value={newProjectForm.ministryId}
                        onChange={e => setNewProjectForm({...newProjectForm, ministryId: e.target.value, structureId: '', targetLevel: 1, buildType: 'scratch'})}
                        disabled={isFull}
                      >
                        <option value="">Bakanlık Seçiniz...</option>
                        {Object.keys(MINISTRY_STRUCTURES).map(minId => {
                          const minTitle = initialMinistersData.find(m => m.id === minId)?.title.replace(' Bakanı', ' Bakanlığı') || minId;
                          return (
                            <option key={minId} value={minId}>
                              {minTitle}
                            </option>
                          )
                        })}
                      </select>
                    </div>

              {newProjectForm.ministryId && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">İnşaat Türü</label>
                    <div className="flex gap-2 mb-4">
                      <button
                        type="button"
                        onClick={() => setNewProjectForm(p => ({ ...p, buildType: 'scratch', structureId: '', targetLevel: 1 }))}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors ${newProjectForm.buildType === 'scratch' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
                      >
                        Sıfırdan İnşa Et
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewProjectForm(p => ({ ...p, buildType: 'upgrade', structureId: '', targetLevel: 2 }))}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors ${newProjectForm.buildType === 'upgrade' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
                      >
                        Mevcut Yapıyı Geliştir
                      </button>
                    </div>
                  </div>

                  {newProjectForm.buildType === 'scratch' && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Yapı Türü</label>
                      <select 
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                        value={newProjectForm.structureId}
                        onChange={e => setNewProjectForm({...newProjectForm, structureId: e.target.value, targetLevel: 1})}
                      >
                        <option value="">Proje/Yapı Seçiniz...</option>
                        {MINISTRY_STRUCTURES[newProjectForm.ministryId]?.map(struct => (
                          <option key={struct.id} value={struct.id}>
                            {struct.name} (₺{((struct.baseCost * (state.priceIndex || 1.0)) / 1000000000).toFixed(2)} Milyar)
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {newProjectForm.buildType === 'upgrade' && (() => {
                     let upgradableStructures: { id: string, name: string, structDef: any, lvl: number, count: number }[] = [];
                     const minStructures = MINISTRY_STRUCTURES[newProjectForm.ministryId] || [];
                     for (const s of minStructures) {
                        if (s.maxLevel && s.maxLevel > 1) {
                            for (let i = 1; i < s.maxLevel; i++) {
                                const lvlName = s.levelNames?.[i - 1] || `${s.name} (Seviye ${i})`;
                                let count = 0;
                                for (const min of data.completedStructuresByMinistry) {
                                    const found = min.structures.find(cs => cs.name === lvlName);
                                    if (found) count += found.count;
                                }
                                if (count > 0) {
                                    upgradableStructures.push({ id: s.id, name: lvlName, structDef: s, lvl: i, count });
                                }
                            }
                        }
                     }

                     if (upgradableStructures.length === 0) {
                        return <div className="text-sm text-amber-400 p-3 bg-amber-400/10 rounded-xl border border-amber-400/20">Bu şehirde geliştirilebilecek mevcut bir yapı bulunmuyor.</div>;
                     }

                     return (
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-1">Geliştirilecek Yapı</label>
                          <select 
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-blue-500 transition-colors"
                            value={newProjectForm.structureId ? `${newProjectForm.structureId}|${newProjectForm.sourceLevel}` : ""}
                            onChange={e => {
                                const val = e.target.value;
                                if (!val) {
                                    setNewProjectForm(p => ({...p, structureId: '', sourceLevel: 1, targetLevel: 2}));
                                    return;
                                }
                                const [sId, sLvl] = val.split('|');
                                setNewProjectForm(p => ({...p, structureId: sId, sourceLevel: parseInt(sLvl), targetLevel: parseInt(sLvl) + 1}));
                            }}
                          >
                            <option value="">-- Yapı Seçin --</option>
                            {upgradableStructures.map(us => (
                              <option key={`${us.id}|${us.lvl}`} value={`${us.id}|${us.lvl}`}>
                                  {us.name} ({us.count} adet)
                              </option>
                            ))}
                          </select>
                        </div>
                     );
                  })()}
                </>
              )}

              {newProjectForm.structureId && (() => {
                const struct = MINISTRY_STRUCTURES[newProjectForm.ministryId]?.find(s => s.id === newProjectForm.structureId);
                if (!struct) return null;
                
                return (
                  <>
                    {struct.maxLevel && struct.maxLevel > 1 && (() => {
                      return (
                      <div className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl space-y-4 mt-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-2">Hedef Seviye</label>
                          <div className="flex gap-2">
                            {Array.from({ length: struct.maxLevel }).map((_, i) => {
                              const lvl = i + 1;
                              const levelName = struct.levelNames?.[i] || `Seviye ${lvl}`;
                              const isDisabled = newProjectForm.buildType === 'upgrade' && lvl <= newProjectForm.sourceLevel;
                              return (
                                <button
                                  type="button"
                                  key={lvl}
                                  disabled={isDisabled}
                                  onClick={() => setNewProjectForm(p => ({ ...p, targetLevel: lvl }))}
                                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors disabled:opacity-30 ${newProjectForm.targetLevel === lvl ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
                                >
                                  {levelName}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                      );
                    })()}
                  </>
                );
              })()}

              {newProjectForm.structureId && (
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-2">
                    <input 
                      type="checkbox" 
                      id="accelerated_modal" 
                      className="rounded bg-slate-800 border-slate-700"
                      checked={newProjectForm.accelerated}
                      onChange={e => setNewProjectForm({...newProjectForm, accelerated: e.target.checked})}
                    />
                    <label htmlFor="accelerated_modal" className="text-sm font-medium text-white cursor-pointer">
                      Hızlandırılmış Proje (2x Maliyet, Yarı Süre)
                    </label>
                  </div>
                  {(() => {
                    const struct = MINISTRY_STRUCTURES[newProjectForm.ministryId]?.find(s => s.id === newProjectForm.structureId);
                    if (!struct) return null;
                    
                    let costMultiplier = 1;
                    if (struct.maxLevel && struct.maxLevel > 1) {
                      if (newProjectForm.buildType === 'upgrade') {
                        let totalUpgradeCost = 0;
                        for (let i = newProjectForm.sourceLevel; i < newProjectForm.targetLevel; i++) {
                           totalUpgradeCost += struct.upgradeCostMultipliers?.[i] || 1;
                        }
                        costMultiplier = totalUpgradeCost;
                      } else {
                        costMultiplier = struct.levelCostMultipliers?.[newProjectForm.targetLevel - 1] || 1;
                      }
                    }
                    
                    let finalCost = struct.baseCost * costMultiplier * (state.priceIndex || 1.0);
                    if (newProjectForm.accelerated) finalCost *= 2;
                    const finalDuration = newProjectForm.accelerated ? Math.max(1, Math.floor(struct.baseDuration / 2)) : struct.baseDuration;
                    
                    return (
                      <div className="text-sm text-slate-400 mt-2 space-y-1">
                        <div className="flex justify-between">
                          <span>Süre:</span>
                          <span className="text-white">{finalDuration} Ay</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Toplam Maliyet:</span>
                          <span className="text-rose-400 font-bold">₺{(finalCost / 1000000000).toFixed(2)} Milyar</span>
                        </div>
                        <div className="flex justify-between border-t border-slate-700 pt-1 mt-1">
                          <span>Aylık Taksit:</span>
                          <span className="text-slate-300 font-bold">₺{((finalCost / finalDuration) / 1000000000).toFixed(2)} Milyar</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              <button
                disabled={!newProjectForm.ministryId || !newProjectForm.structureId}
                onClick={() => {
                  if (state.constructionBan) {
                    setLocalFeedback({ message: "İnşaat yasağı aktif! Yeni bir proje başlatılamaz.", type: 'error' });
                    setTimeout(() => setLocalFeedback(null), 3000);
                    return;
                  }
                  
                  const struct = MINISTRY_STRUCTURES[newProjectForm.ministryId]?.find(s => s.id === newProjectForm.structureId);
                  if (!struct) return;
                  
                  let costMultiplier = 1;
                  if (struct.maxLevel && struct.maxLevel > 1) {
                    if (newProjectForm.buildType === 'upgrade') {
                      let totalUpgradeCost = 0;
                      for (let i = newProjectForm.sourceLevel; i < newProjectForm.targetLevel; i++) {
                         totalUpgradeCost += struct.upgradeCostMultipliers?.[i] || 1;
                      }
                      costMultiplier = totalUpgradeCost;
                    } else {
                      costMultiplier = struct.levelCostMultipliers?.[newProjectForm.targetLevel - 1] || 1;
                    }
                  }
                  
                  let finalCost = struct.baseCost * costMultiplier * (state.priceIndex || 1.0);
                  if (newProjectForm.accelerated) finalCost *= 2;
                  const finalDuration = newProjectForm.accelerated ? Math.max(1, Math.floor(struct.baseDuration / 2)) : struct.baseDuration;
                  
                  const taxResults = calculateTaxRevenue(state.taxRates || {}, state);
                  const currentPriceIndex = state.priceIndex || 1.0;
                  const totalYearlyRevenue = taxResults.totalYearlyRevenue * currentPriceIndex;
                  const { subBudgetsAmounts } = calculateMinistryBudgets(state, totalYearlyRevenue);
                  
                  const projelerYearly = subBudgetsAmounts[newProjectForm.ministryId]?.['projeler'] || 0;
                  const projelerMonthly = projelerYearly / 12;

                  const ministryProjs = state.ministryProjects?.[newProjectForm.ministryId] || [];
                  const ministryActiveCost = ministryProjs.reduce((acc, p) => p.status === 'active' ? acc + (p.budget / p.duration) : acc, 0);
                  const ministryRemaining = projelerMonthly - ministryActiveCost;
                  
                  const canAfford = ministryRemaining >= (finalCost / finalDuration);
                  if (!canAfford) {
                    setState(prev => ({
                      ...prev,
                      notifications: [...(prev.notifications || []), {
                        id: Math.random().toString(),
                        message: "Aylık taksit ödemesi için bakanlığın proje fonu yetersiz!",
                        type: "error"
                      }]
                    }));
                    return;
                  }

                  const projName = `${city.name} ${struct.levelNames ? struct.levelNames[newProjectForm.targetLevel - 1] : struct.name}${newProjectForm.buildType === 'upgrade' ? ' (Geliştirme)' : ''}`;

                  const newProj = {
                    id: `proj_${newProjectForm.ministryId}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                    name: projName,
                    status: 'active' as const,
                    budget: finalCost,
                    progress: 0,
                    duration: finalDuration,
                    city: city.name,
                    structureType: struct.id,
                    accelerated: newProjectForm.accelerated,
                    targetLevel: newProjectForm.targetLevel,
                    isUpgrade: newProjectForm.buildType === 'upgrade',
                    sourceLevel: newProjectForm.buildType === 'upgrade' ? newProjectForm.sourceLevel : undefined
                  };

                  setState(prev => {
                    const existing = prev.ministryProjects?.[newProjectForm.ministryId] || [];
                    return {
                      ...prev,
                      ministryProjects: {
                        ...(prev.ministryProjects || {}),
                        [newProjectForm.ministryId]: [...existing, newProj]
                      }
                    };
                  });

                  setShowNewProjectForm(false);
                  setNewProjectForm({ ministryId: '', structureId: '', targetLevel: 1, buildType: "scratch", sourceLevel: 0, accelerated: false });
                  
                  // Also refresh local data? The parent CitiesView should ideally re-generate data, but wait, data is generated via props.
                  // Generating city data relies on state. ministryProjects is in state. Once state updates, data will be updated!
                }}
                className={`w-full py-3 rounded-xl font-bold transition-colors mt-2 ${
                  (!newProjectForm.ministryId || !newProjectForm.structureId) 
                    ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                    : 'bg-blue-600 hover:bg-blue-500 text-white'
                }`}
              >
                Projeyi Başlat
              </button>
            </div>
            </>
          );
        })()}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, highlight = false, trend, subValue }: { title: string; value: string; highlight?: boolean, trend?: { value: string, type: 'positive' | 'negative' }, subValue?: string }) {
  return (
    <div className={`p-5 rounded-2xl border flex flex-col justify-center h-full ${highlight ? 'bg-blue-900/10 border-blue-800/30' : 'bg-slate-800/30 border-slate-700/50'}`}>
      <div className="text-sm font-medium text-slate-400 mb-2">{title}</div>
      <div className="flex items-center gap-2">
        <div className={`text-lg font-bold ${highlight ? 'text-blue-300' : 'text-slate-200'} leading-tight`}>{value}</div>
        {trend && (
          <div className={`text-xs font-semibold px-2 py-0.5 rounded-full ${trend.type === 'positive' ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'}`}>
            {trend.value}
          </div>
        )}
      </div>
      {subValue && (
        <div className="text-xs text-emerald-400 mt-1 font-medium">{subValue}</div>
      )}
    </div>
  );
}
