import { initialTaxes } from "../data/taxes";
import { getExternalInterestRate } from "../game/engine";

export const ministrySubCategories: Record<
  string,
  Record<
    string,
    {
      name: string;
      share: number;
      defaultMultiplier: number;
      readonly?: boolean;
    }
  >
> = {
  cumhurbaskanligi: {
    personel: {
      name: "Personel Giderleri",
      share: 0.18,
      defaultMultiplier: 100
    },
    temsil: {
      name: "Temsil ve Tanıtma (Devlet Protokolü)",
      share: 0.135,
      defaultMultiplier: 150
    },
    ortulu: {
      name: "Özel Ödenekler (Örtülü Ödenek)",
      share: 0.36,
      defaultMultiplier: 200
    },
    saray_bakim: {
      name: "Külliye ve Köşkler Bakım Onarım",
      share: 0.135,
      defaultMultiplier: 120
    },
    diger: {
      name: "Diğer Hizmet ve Transferler",
      share: 0.09,
      defaultMultiplier: 100
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  adalet: {
    personel: {
      name: "Hakim, Savcı ve Memur Maaşları",
      share: 0.45,
      defaultMultiplier: 75
    },
    cezaevi: {
      name: "Ceza İnfaz Kurumları İşletmesi (Yemek, Barınma)",
      share: 0.225,
      defaultMultiplier: 110
    },
    bina: {
      name: "Adliye Binaları Yapım ve Onarım",
      share: 0.135,
      defaultMultiplier: 60
    },
    bilisim: {
      name: "UYAP ve Bilişim Altyapısı",
      share: 0.09,
      defaultMultiplier: 90
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  maliye: {
    personel: {
      name: "Personel ve Denetmen Giderleri",
      share: 0.09,
      defaultMultiplier: 80
    },
    faiz: {
      name: "Borçlanma ve Faiz Giderleri",
      share: 0.45,
      defaultMultiplier: 100,
      readonly: true
    },
    transfer: {
      name: "Kurum Transferleri",
      share: 0.27,
      defaultMultiplier: 120
    },
    vergi_altyapi: {
      name: "Vergi Toplama ve Altyapı",
      share: 0.09,
      defaultMultiplier: 60
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  egitim: {
    ogretmen: {
      name: "Öğretmen ve Personel Maaşları",
      share: 0.585,
      defaultMultiplier: 75
    },
    kirtasiye: {
      name: "Okullar Kırtasiye ve Sarf Malzemesi",
      share: 0.045,
      defaultMultiplier: 30
    },
    tasimali: {
      name: "Taşımalı Eğitim ve Yemek",
      share: 0.09,
      defaultMultiplier: 65
    },
    okul_yapim: {
      name: "Yeni Okul Yapımı ve Deprem Güçlendirme",
      share: 0.18,
      defaultMultiplier: 50
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  savunma: {
    askeri_personel: {
      name: "Askeri Personel ve Operasyon Tazminatları",
      share: 0.36,
      defaultMultiplier: 100
    },
    silah_alim: {
      name: "Silah, Mühimmat ve Savunma Sanayii Alımları",
      share: 0.315,
      defaultMultiplier: 130
    },
    lojistik: {
      name: "Yakıt, Lojistik ve İaşe",
      share: 0.135,
      defaultMultiplier: 100
    },
    arg_e: {
      name: "Savunma Sanayii Ar-Ge Destekleri",
      share: 0.09,
      defaultMultiplier: 110
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  saglik: {
    doktor: {
      name: "Doktor ve Sağlık Çalışanı Maaşları",
      share: 0.405,
      defaultMultiplier: 75
    },
    ilac: {
      name: "İlaç ve Aşı Alımları (SGK Dışı)",
      share: 0.18,
      defaultMultiplier: 95
    },
    sehir_hastane: {
      name: "Şehir Hastaneleri Kullanım Bedelleri (KÖİ)",
      share: 0.225,
      defaultMultiplier: 150
    },
    tibbi_cihaz: {
      name: "Tıbbi Cihaz ve Sarf Malzemesi",
      share: 0.09,
      defaultMultiplier: 65
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  icisleri: {
    polis_jandarma: {
      name: "Polis, Bekçi ve Jandarma Maaşları",
      share: 0.495,
      defaultMultiplier: 90
    },
    arac_yakit: {
      name: "Devriye Araçları ve Yakıt Giderleri",
      share: 0.135,
      defaultMultiplier: 85
    },
    istihbarat: {
      name: "İstihbarat ve Güvenlik Ekipmanları",
      share: 0.09,
      defaultMultiplier: 120
    },
    afad: {
      name: "AFAD, Afet Yönetimi ve Göç İdaresi",
      share: 0.18,
      defaultMultiplier: 65
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  tarim_hayvancilik: {
    ciftci_destek: {
      name: "Çiftçi ve Mazot/Gübre Destekleri",
      share: 0.495,
      defaultMultiplier: 45
    },
    tarimsal_kit: {
      name: "TMO ve Tarımsal KİT Görev Zararları",
      share: 0.225,
      defaultMultiplier: 85
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.18,
      defaultMultiplier: 65
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  cevre_sehircilik: {
    orman_yangin: {
      name: "Orman Yangınlarıyla Mücadele Araçları",
      share: 0.18,
      defaultMultiplier: 40
    },
    kentsel_donusum: {
      name: "Kentsel Dönüşüm Destekleri",
      share: 0.36,
      defaultMultiplier: 60
    },
    altyapi: {
      name: "Çevre ve Altyapı Yatırımları",
      share: 0.18,
      defaultMultiplier: 50
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.18,
      defaultMultiplier: 65
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  ulastirma: {
    otoyol_garanti: {
      name: "Otoyol ve Köprü Geçiş Garantileri (KÖİ)",
      share: 0.45,
      defaultMultiplier: 160
    },
    demiryolu: {
      name: "Demiryolu ve Metro İnşaatları",
      share: 0.27,
      defaultMultiplier: 85
    },
    koy_yolu: {
      name: "Köy Yolları ve Bakım Onarım",
      share: 0.09,
      defaultMultiplier: 45
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.09,
      defaultMultiplier: 75
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  calisma_sosyal_guvenlik: {
    issizlik_fonu: {
      name: "İşsizlik Fonu Transferleri",
      share: 0.36,
      defaultMultiplier: 80
    },
    sgk_acigi: {
      name: "SGK Açığı Kapatma",
      share: 0.45,
      defaultMultiplier: 100
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.09,
      defaultMultiplier: 70
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  enerji: {
    saha_arastirma: {
      name: "Sondaj ve Saha Araştırmaları",
      share: 0.27,
      defaultMultiplier: 90
    },
    "sadeleştirme": {
      name: "Enerji Sübvansiyonları",
      share: 0.54,
      defaultMultiplier: 120
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.09,
      defaultMultiplier: 70
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  disisleri: {
    dis_temsilcilik: {
      name: "Dış Temsilcilikler ve Elçilikler",
      share: 0.63,
      defaultMultiplier: 90
    },
    kuresel_yardim: {
      name: "Uluslararası Yardımlar",
      share: 0.18,
      defaultMultiplier: 60
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.09,
      defaultMultiplier: 80
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  genclik_spor: {
    kyk_yurtlari: {
      name: "KYK Yurt Yapımı ve İşletmesi",
      share: 0.45,
      defaultMultiplier: 80
    },
    spor_tesisleri: {
      name: "Spor Tesisleri",
      share: 0.27,
      defaultMultiplier: 60
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.18,
      defaultMultiplier: 65
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  aile_sosyal: {
    sosyal_yardimlar: {
      name: "Sosyal Yardımlar",
      share: 0.72,
      defaultMultiplier: 110
    },
    kadin_siginma: {
      name: "Kadın Sığınma ve Çocuk Evleri",
      share: 0.09,
      defaultMultiplier: 50
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.09,
      defaultMultiplier: 70
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  sanayi_teknoloji: {
    ar_ge_tesvik: {
      name: "Ar-Ge ve İnovasyon Teşvikleri",
      share: 0.36,
      defaultMultiplier: 70
    },
    uzay_ajansi: {
      name: "Uzay Ajansı ve Teknoloji Geliştirme",
      share: 0.27,
      defaultMultiplier: 80
    },
    kobi_destek: {
      name: "KOBİ Destekleri",
      share: 0.18,
      defaultMultiplier: 90
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.09,
      defaultMultiplier: 75
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  kultur_turizm: {
    turizm_tanitim: {
      name: "Turizm Tanıtım Ajansı",
      share: 0.36,
      defaultMultiplier: 80
    },
    kulturel_miras: {
      name: "Kültürel Mirasın Korunması",
      share: 0.36,
      defaultMultiplier: 60
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.18,
      defaultMultiplier: 70
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  },
  ticaret: {
    ihracat_tesvik: {
      name: "İhracat Teşvikleri",
      share: 0.54,
      defaultMultiplier: 100
    },
    gumruk_modernizasyon: {
      name: "Gümrük Kapıları Modernizasyonu",
      share: 0.18,
      defaultMultiplier: 70
    },
    personel: {
      name: "Bakanlık Personeli",
      share: 0.18,
      defaultMultiplier: 75
    },
    projeler: {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    }
  }
};

export function calculateMinistryBudgets(
  state: any,
  totalYearlyRevenue: number,
) {
  let totalMinistryMonthlyCost = 0;
  const defaultTotalYearlyMinistryBudget = totalYearlyRevenue * 0.75;
  const budgetShares = [
    { id: 'cumhurbaskanligi', name: 'Cumhurbaşkanlığı', share: 0.0019, icon: 'Landmark', color: 'bg-yellow-500', textColor: 'text-yellow-500' },
    { id: 'adalet', name: 'Adalet Bakanlığı', share: 0.0210, icon: 'Scale', color: 'bg-red-500', textColor: 'text-red-500' },
    { id: 'maliye', name: 'Hazine ve Maliye Bakanlığı', share: 0.4330, icon: 'Coins', color: 'bg-emerald-500', textColor: 'text-emerald-500' },
    { id: 'egitim', name: 'Milli Eğitim Bakanlığı', share: 0.1500, icon: 'BookOpen', color: 'bg-blue-400', textColor: 'text-blue-400' },
    { id: 'savunma', name: 'Milli Savunma Bakanlığı', share: 0.0590, icon: 'Shield', color: 'bg-slate-500', textColor: 'text-slate-500' },
    { id: 'saglik', name: 'Sağlık Bakanlığı', share: 0.0940, icon: 'HeartPulse', color: 'bg-pink-500', textColor: 'text-pink-500' },
    { id: 'calisma_sosyal_guvenlik', name: 'Çalışma ve Sosyal Güvenlik Bakanlığı', share: 0.0400, icon: 'Users', color: 'bg-teal-500', textColor: 'text-teal-500' },
    { id: 'icisleri', name: 'İçişleri Bakanlığı', share: 0.0420, icon: 'Siren', color: 'bg-orange-500', textColor: 'text-orange-500' },
    { id: 'tarim_hayvancilik', name: 'Tarım ve Orman Bakanlığı', share: 0.0240, icon: 'Tractor', color: 'bg-lime-500', textColor: 'text-lime-500' },
    { id: 'cevre_sehircilik', name: 'Çevre ve Şehircilik Bakanlığı', share: 0.0200, icon: 'TreePine', color: 'bg-emerald-400', textColor: 'text-emerald-400' },
    { id: 'ulastirma', name: 'Ulaştırma ve Altyapı Bakanlığı', share: 0.0250, icon: 'Train', color: 'bg-indigo-500', textColor: 'text-indigo-500' },
    { id: 'enerji', name: 'Enerji ve Tabii Kaynaklar Bakanlığı', share: 0.0300, icon: 'Zap', color: 'bg-yellow-400', textColor: 'text-yellow-400' },
    { id: 'disisleri', name: 'Dışişleri Bakanlığı', share: 0.0100, icon: 'Globe', color: 'bg-sky-500', textColor: 'text-sky-500' },
    { id: 'genclik_spor', name: 'Gençlik ve Spor Bakanlığı', share: 0.0150, icon: 'Dumbbell', color: 'bg-rose-500', textColor: 'text-rose-500' },
    { id: 'aile_sosyal', name: 'Aile ve Sosyal Hizmetler Bakanlığı', share: 0.0200, icon: 'Heart', color: 'bg-pink-400', textColor: 'text-pink-400' },
    { id: 'sanayi_teknoloji', name: 'Sanayi ve Teknoloji Bakanlığı', share: 0.0100, icon: 'Cpu', color: 'bg-purple-500', textColor: 'text-purple-500' },
    { id: 'kultur_turizm', name: 'Kültür ve Turizm Bakanlığı', share: 0.0030, icon: 'Camera', color: 'bg-amber-500', textColor: 'text-amber-500' },
    { id: 'ticaret', name: 'Ticaret Bakanlığı', share: 0.0021, icon: 'Briefcase', color: 'bg-blue-500', textColor: 'text-blue-500' },
  ];

  const monthlyBudgets: Record<string, number> = {};
  const allocatedBudgets: Record<string, number> = {};
  const subBudgetsAmounts: Record<string, Record<string, number>> = {};

  // Calculate actual interest expenses based on game state
  const internalDebt = state.internalDebt || 0;
  const interestRate = state.interestRate || 40;
  const monthlyInterestExpense = (internalDebt * (interestRate / 100)) / 12;

  const currentCds = state.cdsScore || 450.0;
  const externalInterestRate = getExternalInterestRate(currentCds);

  let treatyExternalDebtUsd = 0;
  let treatyMonthlyInterestUsd = 0;
  (state.treaties || []).forEach((treaty: any) => {
    if (treaty.isActive && treaty.type === "financial_borrow" && treaty.loanAmountUsd) {
      treatyExternalDebtUsd += Math.abs(treaty.loanAmountUsd);
      if (treaty.loanInterestRate) {
        treatyMonthlyInterestUsd += (Math.abs(treaty.loanAmountUsd) * (treaty.loanInterestRate / 100)) / 12;
      }
    } else if (treaty.isActive && treaty.type === "financial_lend" && treaty.loanAmountUsd) {
      if (treaty.loanInterestRate) {
        treatyMonthlyInterestUsd -= (Math.abs(treaty.loanAmountUsd) * (treaty.loanInterestRate / 100)) / 12;
      }
    }
  });

  const marketExternalDebtUsd = Math.max(0, (state.externalDebt || 500.0) - treatyExternalDebtUsd);
  const marketExternalDebtTry = marketExternalDebtUsd * 1_000_000_000 * (state.exchangeRate || 30.1);
  const treatyMonthlyInterestTry = treatyMonthlyInterestUsd * 1_000_000_000 * (state.exchangeRate || 30.1);

  let monthlyExternalInterestExpense = 0;
  if ((state.reserves || 145) >= 20 && currentCds < 900) {
    monthlyExternalInterestExpense = (marketExternalDebtTry * (externalInterestRate / 100)) / 12 + treatyMonthlyInterestTry;
  }
  
  const totalYearlyInterestExpense = (monthlyInterestExpense + monthlyExternalInterestExpense) * 12;

  budgetShares.forEach((dept) => {
    const allocatedAmount = defaultTotalYearlyMinistryBudget * dept.share;
    allocatedBudgets[dept.id] = allocatedAmount / 12;

    let trueDeptBudget = 0;
    const deptSubCats = ministrySubCategories[dept.id] || {};
    subBudgetsAmounts[dept.id] = {};
    Object.entries(deptSubCats).forEach(([catId, catInfo]) => {
      let amount = 0;
      if (dept.id === 'maliye' && catId === 'faiz') {
        amount = totalYearlyInterestExpense;
      } else {
        const subMult = state.subBudgetMultipliers?.[dept.id]?.[catId] ?? catInfo.defaultMultiplier;
        amount = allocatedAmount * catInfo.share * (subMult / 100);
      }
      subBudgetsAmounts[dept.id][catId] = amount;
      trueDeptBudget += amount;
    });

    let efficiencyMultiplier = 1.0;
    if (state.ministers && state.ministers[dept.id]) {
      const minData = state.ministers[dept.id];
      const name = minData.name || "";
      
      let hash = 0;
      for (let i = 0; i < name.length; i++) {
        hash = ((hash << 5) - hash) + name.charCodeAt(i);
        hash |= 0;
      }
      const seededRandom = (seed: number) => {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
      };
      
      const competence = minData.stats?.competence || (Math.floor(seededRandom(hash + 2) * 15) + 5);
      efficiencyMultiplier = 1.0 - (competence - 12.5) * 0.02;
    }

    const monthlyCost = (trueDeptBudget * efficiencyMultiplier) / 12;
    totalMinistryMonthlyCost += monthlyCost;
    monthlyBudgets[dept.id] = monthlyCost;
  });

  return { totalMinistryMonthlyCost, defaultTotalYearlyMinistryBudget, monthlyBudgets, allocatedBudgets, subBudgetsAmounts, budgetShares };
}
export function calculateSingleTaxRevenue(
  taxId: string,
  rate: number,
): {
  projectedRevenue: number;
  effectiveRate: number;
  optimalRate: number;
  excess: number;
  isOverOptimal: boolean;
} {
  const def = initialTaxes.find((t) => t.id === taxId);
  if (!def)
    return {
      projectedRevenue: 0,
      effectiveRate: rate,
      optimalRate: rate,
      excess: 0,
      isOverOptimal: false,
    };

  const optimalRate = def.maxRate * 0.45;
  let effectiveRate = rate;
  let excess = 0;
  let isOverOptimal = false;

  if (rate > optimalRate) {
    excess = rate - optimalRate;
    isOverOptimal = true;
    const declineFactor = (excess * excess) / (def.maxRate - optimalRate || 1);
    effectiveRate = Math.max(0, optimalRate - declineFactor);
  }

  const projectedRevenue = effectiveRate * def.baseRevenuePerPercent;
  return {
    projectedRevenue,
    effectiveRate,
    optimalRate,
    excess,
    isOverOptimal,
  };
}

export function calculateTaxRevenue(currentRates: Record<string, number>, gameState?: any): {
  totalYearlyRevenue: number;
  averageTaxBurden: number;
  taxComplianceRate: number;
  shadowEconomySize: number;
} {
  let rawTotalRevenue = 0;
  let totalRates = 0;
  let optimalThresholdCount = 0;
  let effectiveTotalRevenue = 0;

  // 1. Calculate raw and determine overburden
  const taxesArray = Object.keys(currentRates || {});
  if (taxesArray.length === 0)
    return {
      totalYearlyRevenue: 0,
      averageTaxBurden: 0,
      taxComplianceRate: 85,
      shadowEconomySize: 18,
    };

  taxesArray.forEach((taxId) => {
    const rate = currentRates[taxId];
    if (rate !== undefined) {
      const def = initialTaxes.find((t) => t.id === taxId);
      if (def) {
        totalRates += rate / def.maxRate;
        const { projectedRevenue, isOverOptimal, excess } =
          calculateSingleTaxRevenue(taxId, rate);
        if (isOverOptimal) {
          optimalThresholdCount += excess / def.maxRate;
        }
        effectiveTotalRevenue += projectedRevenue;
      }
    }
  });

  // Global modifiers for macro representation
  const generalStrictness = totalRates / taxesArray.length;
  let baseShadow = 10 + generalStrictness * 30; // Base shadow economy driven by overall tax rates
  let penaltyShadow = optimalThresholdCount * 4; // Adds up quickly if many taxes are past optimal
  
  if (gameState) {
    // Economic factors that drive people into the informal economy
    
    // 1. Inflation: High inflation destroys purchasing power, making tax evasion a survival mechanism.
    const inflation = gameState.inflation || 0;
    if (inflation > 20) {
      penaltyShadow += (inflation - 20) * 0.15; // +1.5 shadow economy for every 10% inflation above 20%
    }
    
    // 2. Corruption: If corruption is high, tax evasion is easier and less punished.
    const corruption = gameState.corruption || 0;
    if (corruption > 30) {
      penaltyShadow += (corruption - 30) * 0.3;
    }
    
    // 3. Social Tension / Stability: Low stability means weak state control.
    const stability = gameState.stability || 50;
    if (stability < 50) {
      penaltyShadow += (50 - stability) * 0.25;
    }
    const socialTension = gameState.socialTension || 50;
    if (socialTension > 60) {
      penaltyShadow += (socialTension - 60) * 0.15;
    }
    
    // 4. Authority: High authority suppresses the informal economy through fear/control.
    const authority = gameState.authority || 50;
    if (authority > 60) {
      penaltyShadow -= (authority - 60) * 0.25; // Decreases shadow economy
    } else if (authority < 40) {
      penaltyShadow += (40 - authority) * 0.2; // Weak state, higher evasion
    }
    
    // 5. Income Taxes vs Consumption Taxes imbalance
    // If KDV (VAT) or OTV is extremely high, informal cash transactions skyrocket.
    const kdvRate = currentRates['kdv'] || 18;
    const otvRate = currentRates['otv'] || 20;
    const kurumlarRate = currentRates['kurumlar_vergisi'] || 20;
    const gelirRate = currentRates['gelir_vergisi'] || 15;
    const sgkRate = currentRates['sgk_primi'] || 14;
    
    if (kdvRate > 22) penaltyShadow += (kdvRate - 22) * 1.5;
    if (otvRate > 40) penaltyShadow += (otvRate - 40) * 0.5;
    
    // If corporate tax is extremely high, businesses go off the books
    if (kurumlarRate > 30) penaltyShadow += (kurumlarRate - 30) * 1.5;
    
    // If income tax is too high, wage earners move to under-the-table pay
    if (gelirRate > 35) penaltyShadow += (gelirRate - 35) * 1.2;

    // High SGK premiums cause unregistered employment (kayıt dışı istihdam)
    if (sgkRate > 20) penaltyShadow += (sgkRate - 20) * 2.0;

    // Wealth tax / Property tax causes capital flight rather than informal economy, but still reduces compliance
    const mtvRate = currentRates['mtv'] || 1.0;
    if (mtvRate > 3.0) penaltyShadow += (mtvRate - 3.0) * 2.0;

    // 6. Growth effect: Strong growth pulls people into the formal economy
    const gdpGrowth = gameState.gdpGrowth || 0;
    if (gdpGrowth > 5.0) {
      penaltyShadow -= (gdpGrowth - 5.0) * 1.5;
    } else if (gdpGrowth < 0) {
      penaltyShadow += Math.abs(gdpGrowth) * 2.0; // Recession increases informal economy
    }
  }

  const shadowMod = (gameState && gameState.shadowEconomyModifier) ? gameState.shadowEconomyModifier : 0;
  const shadowEconomySize = Math.max(5, Math.min(75, baseShadow + penaltyShadow + shadowMod));
  
  // Tax Compliance is generally inversely proportional to the shadow economy,
  // but can be modified by specific events or projects.
  const compMod = (gameState && gameState.taxComplianceModifier) ? gameState.taxComplianceModifier : 0;
  let taxComplianceRate = Math.max(10, Math.min(100, 100 - shadowEconomySize + compMod));
  
  if (gameState && gameState.taxComplianceRate) {
    // If there is an existing baseline compliance modifier, we can integrate it.
    // However, it's safer to just rely on the calculated shadow economy.
  }

  // Calculate actual revenue collected after applying compliance
  // Effective revenue is reduced if shadow economy is very high
  const complianceFactor = taxComplianceRate / 100;
  effectiveTotalRevenue = effectiveTotalRevenue * (0.5 + 0.5 * complianceFactor);

  // Multiply by 20 to scale budget to GDP reality
  effectiveTotalRevenue *= 20;

  return {
    totalYearlyRevenue: effectiveTotalRevenue,
    averageTaxBurden: generalStrictness * 100, // as percentage of max rates
    taxComplianceRate: parseFloat(taxComplianceRate.toFixed(1)),
    shadowEconomySize: parseFloat(shadowEconomySize.toFixed(1)),
  };
}
