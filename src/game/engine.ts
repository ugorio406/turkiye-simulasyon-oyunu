import { GameState } from "../types";
import { initialTaxes } from "../data/taxes";
import { TR_CITIES } from "../data/ministryProjects";
import {
  generateInflationNews,
  generateUnemploymentNews,
} from "./newsGenerators";
import { calculateSociologyEffects } from "./sociologyEngine";
import { calculateStatisticsEffects } from "./statisticsEngine";
import { generateColumnistNews } from "./columnists";
import { getActiveScenariosInfo } from "./scenarios";
import { ministrySubCategories } from "../utils/taxesUtils";
import { getFactoryCount, getStateFactoryCount, factoryTypes } from "../utils/factoryUtils";

export function getExternalInterestRate(cdsScore: number): number {
  if (cdsScore < 200) return 3.5;
  if (cdsScore < 300) return 4.5;
  if (cdsScore < 400) return 6.0;
  if (cdsScore < 600) return 8.5;
  if (cdsScore < 800) return 12.0;
  return 18.0;
}

export function getCreditRating(cdsScore: number): string {
  if (cdsScore < 200) return "A";
  if (cdsScore < 300) return "BBB";
  if (cdsScore < 400) return "BB";
  if (cdsScore < 600) return "B";
  if (cdsScore < 800) return "CCC";
  return "D (Temerrüt)";
}

export function calculateMonthlyEffects(
  prevState: GameState,
): Partial<GameState> {
  let deltaInflation = 0;
  let deltaUnemployment = 0;
  let deltaGdpGrowth = 0;
  let deltaPublicSupport = 0;
  let deltaStability = 0;
  let deltaCorruption = 0;
  let deltaSocialTension = 0;
  let deltaAuthority = 0;

  // Process gradual effects
  let updatedGradualEffects = (prevState.gradualEffects || []).map(g => ({...g}));
  let extraBudgetDelta = 0;
  let extraReservesDelta = 0;
  let extraSociologyDelta: Record<string, number> = {};
  let extraPsychologyDelta: Record<string, number> = {};

  updatedGradualEffects = updatedGradualEffects.filter(g => g.remainingMonths > 0).map(g => {
    const eff = g.effects || {};
    if (eff.publicSupport) deltaPublicSupport += eff.publicSupport;
    if (eff.stability) deltaStability += eff.stability;
    if (eff.socialTension) deltaSocialTension += eff.socialTension;
    if (eff.inflation) deltaInflation += eff.inflation;
    if (eff.gdpGrowth) deltaGdpGrowth += eff.gdpGrowth;
    if (eff.authority) deltaAuthority += eff.authority;
    if (eff.corruption) deltaCorruption += eff.corruption;
    if (eff.unemployment) deltaUnemployment += eff.unemployment;
    if (eff.budget) extraBudgetDelta += eff.budget;
    if (eff.reserves) extraReservesDelta += eff.reserves;
    
    if (eff.sociologyDelta) {
      Object.entries(eff.sociologyDelta).forEach(([k, v]) => {
        extraSociologyDelta[k] = (extraSociologyDelta[k] || 0) + Number(v);
      });
    }
    if (eff.psychologyDelta) {
      Object.entries(eff.psychologyDelta).forEach(([k, v]) => {
        extraPsychologyDelta[k] = (extraPsychologyDelta[k] || 0) + Number(v);
      });
    }
    
    return { ...g, remainingMonths: g.remainingMonths - 1 };
  });

  // Minister effects
  const getMinisterStats = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = ((hash << 5) - hash) + name.charCodeAt(i);
      hash |= 0;
    }
    const seededRandom = (seed: number) => {
      const x = Math.sin(seed) * 10000;
      return x - Math.floor(x);
    };
    return {
      loyalty: Math.floor(seededRandom(hash + 1) * 11) + 10,
      competence: Math.floor(seededRandom(hash + 2) * 15) + 5,
      popularity: Math.floor(seededRandom(hash + 3) * 15) + 5,
      vision: Math.floor(seededRandom(hash + 4) * 15) + 5,
    };
  };

  if (prevState.ministers) {
    for (const minId of Object.keys(prevState.ministers)) {
      const minData = prevState.ministers[minId];
      const stats = minData.stats || getMinisterStats(minData.name);
      
      const compBonus = (stats.competence - 12.5) / 10; // -0.75 to +0.75
      const loyalBonus = (stats.loyalty - 15) / 10; // -0.5 to +0.5
      
      switch (minId) {
        case 'maliye':
          deltaGdpGrowth += compBonus * 0.2;
          deltaInflation -= compBonus * 0.5;
          break;
        case 'icisleri':
          deltaStability += compBonus * 0.5;
          deltaSocialTension -= compBonus * 0.5;
          break;
        case 'savunma':
          deltaAuthority += compBonus * 0.3;
          deltaStability += compBonus * 0.2;
          break;
        case 'adalet':
          deltaCorruption -= compBonus * 0.5;
          deltaSocialTension -= compBonus * 0.3;
          break;
        case 'egitim':
          deltaPublicSupport += compBonus * 0.2;
          break;
        case 'saglik':
          deltaPublicSupport += compBonus * 0.3;
          break;
        case 'tarim_hayvancilik':
          deltaInflation -= compBonus * 0.2; // food prices
          break;
        case 'cevre_sehircilik':
          deltaPublicSupport += compBonus * 0.1;
          break;
        case 'calisma_sosyal_guvenlik':
          deltaSocialTension -= compBonus * 0.2;
          break;
        case 'enerji':
          deltaGdpGrowth += compBonus * 0.15;
          break;
        case 'ulastirma':
          deltaGdpGrowth += compBonus * 0.1;
          break;
        case 'disisleri':
          deltaStability += compBonus * 0.2;
          break;
      }
      
      // Popularity affects public support
      const popBonus = (stats.popularity - 12.5) / 10; // -0.75 to +0.75
      deltaPublicSupport += popBonus * 0.1;

      // Loyalty affects stability directly slightly
      deltaStability += loyalBonus * 0.1;
    }
  }

  // Effects from Statistics
  if (prevState.statistics) {
    const stats = prevState.statistics;

    // Safety & Justice
    if (stats.crimeRate > 8) {
      deltaStability -= 0.5;
      deltaSocialTension += 0.5;
    }
    if (stats.justiceEfficiency < 30) {
      deltaGdpGrowth -= 0.2;
      deltaStability -= 0.3;
    } else if (stats.justiceEfficiency > 60) {
      deltaGdpGrowth += 0.2;
      deltaStability += 0.5;
    }

    // Corruption & Economy
    if (stats.transparencyIndex < 30) {
      deltaCorruption += 1.0;
      deltaGdpGrowth -= 0.2;
    }
    if (stats.innovationIndex < 20) {
      deltaGdpGrowth -= 0.1;
    }

    // Social & Inequality
    if (stats.socialTrust < 30) {
      deltaCorruption += 0.5;
      deltaSocialTension += 0.5;
    }
    if (stats.civicParticipation < 20) {
      deltaSocialTension += 0.5;
    }
    if (stats.housingAffordability < 30) {
      deltaSocialTension += 1.0;
      deltaInflation += 0.5;
    }
    if (stats.genderEqualityIndex < 40) {
      deltaSocialTension += 0.5;
      deltaPublicSupport -= 0.5;
    }

    // Education & Future
    if (stats.universityQualityIndex < 30) {
      deltaGdpGrowth -= 0.1;
    }
    if (stats.pressFreedomIndex > 60) {
      deltaGdpGrowth += 0.1;
    }
    if (stats.humanDevelopmentIndex < 0.6) {
      deltaInflation += 0.3;
    }
    if (stats.sportingSuccess < 20) {
      deltaStability -= 0.1;
    }
    if (stats.culturalConsumption < 20) {
      deltaSocialTension += 0.2;
      deltaStability -= 0.2;
    }
  }

  // --- Ordu (Army) & Emniyet (Police) Policy Effects ---
  const activePolicies = prevState.implementedPolicyIds || [];

  // Ordu (Army) Policies
  if (activePolicies.includes("yor-29") || activePolicies.includes("or-3")) { // Mavi Vatan / Güçlü Savunma
    deltaAuthority += 0.5;
    deltaStability += 0.2;
  }
  if (activePolicies.includes("yor-4") || activePolicies.includes("yor-14")) { // Sol/Çevreci ordu politikaları
    deltaAuthority -= 0.3;
    deltaSocialTension -= 0.2;
    deltaPublicSupport += 0.1;
  }
  if (activePolicies.includes("yor-1") || activePolicies.includes("or-4")) { // Savunma Sanayii
    deltaGdpGrowth += 0.2;
    deltaPublicSupport += 0.3;
  }
  if (activePolicies.includes("yor-22") || activePolicies.includes("or-2")) { // Sınır ötesi operasyonlar / Agresif
    deltaStability += 0.3;
    deltaSocialTension += 0.2;
    deltaAuthority += 0.4;
  }

  // Emniyet (Police) Policies
  if (activePolicies.includes("emn-yeni-karma-1") || activePolicies.includes("po-7")) { // Siber güvenlik
    deltaStability += 0.2;
    deltaCorruption -= 0.1;
  }
  if (activePolicies.includes("emn-yeni-sag-1") || activePolicies.includes("po-6")) { // Agresif anti-terör / sert polisye
    deltaAuthority += 0.6;
    deltaSocialTension += 0.4;
    deltaStability += 0.2;
  }
  if (activePolicies.includes("emn-yeni-sol-5") || activePolicies.includes("po-2")) { // Toplum destekli polislik / insan hakları
    deltaAuthority -= 0.2;
    deltaSocialTension -= 0.5;
    deltaPublicSupport += 0.2;
  }
  if (activePolicies.includes("po-1")) { // KGYS / kameralar
    deltaAuthority += 0.2;
    deltaStability += 0.2;
  }

  // Natural recovery / regression to mean
  deltaInflation += (40 - prevState.inflation) * 0.02; // slowly trends to 40%
  deltaUnemployment += (10 - prevState.unemployment) * 0.05; // slowly trends to 10%
  deltaGdpGrowth += (3 - prevState.gdpGrowth) * 0.05; // slowly trends to 3%

  // New mechanics base trends
  deltaCorruption += (30 - (prevState.corruption || 45)) * 0.01; // defaults slow improvement if things are quiet
  deltaSocialTension += (35 - (prevState.socialTension || 60)) * 0.02;
  deltaAuthority += (60 - (prevState.authority || 55)) * 0.02;

  // Money Printing (Emisyon) effects
  const moneyPrinted = prevState.monthlyMoneyPrinting || 0;
  // We'll calculate the printed amount relative to 100 Billion per month
  if (moneyPrinted > 0) {
    // If printing 2 Trillion yearly, moneyPrinted is ~166 Billion monthly
    // 166B / 100B = 1.66
    const printingRatio = moneyPrinted / 100000000000; // measured in 100 Billions
    deltaInflation += printingRatio * 2.5; // ~166B gives ~4.1% monthly inflation increase -> ~50% yearly
    deltaGdpGrowth += printingRatio * 0.2; // temporary fake growth
    deltaStability -= printingRatio * 1.5;
    deltaCorruption += printingRatio * 0.5; // easy money breeds corruption
    deltaSocialTension += printingRatio * 1.0; // inequality from inflation
  }

  const taxRates = prevState.taxRates || {};

  // --- Ministry Budget Effects ---
  const subBudgets = prevState.subBudgetMultipliers || {};

  // Custom logic for critical ministries
  // Egitim (Education)
  const egitimOkul =
    subBudgets["egitim"]?.["okul_yapim"] ??
    ministrySubCategories["egitim"]["okul_yapim"].defaultMultiplier;
  const egitimOgretmen =
    subBudgets["egitim"]?.["ogretmen"] ??
    ministrySubCategories["egitim"]["ogretmen"].defaultMultiplier;
  // Dropping school construction hurts GDP and slightly hurts support
  if (egitimOkul < 50) {
    deltaGdpGrowth -= 0.02;
    deltaPublicSupport -= 0.05;
  } else if (egitimOkul > 60) {
    deltaGdpGrowth += 0.02;
    deltaPublicSupport += 0.05;
  }
  if (egitimOgretmen < 75) {
    deltaUnemployment += 0.02;
    deltaPublicSupport -= 0.1;
  }

  // Adalet (Justice)
  const adaletBina =
    subBudgets["adalet"]?.["bina"] ??
    ministrySubCategories["adalet"]["bina"].defaultMultiplier;
  const adaletPersonel =
    subBudgets["adalet"]?.["personel"] ??
    ministrySubCategories["adalet"]["personel"].defaultMultiplier;
  if (adaletPersonel < 75) {
    deltaStability -= 0.2;
    deltaPublicSupport -= 0.05;
    deltaAuthority -= 0.5;
  } else if (adaletPersonel > 110) {
    deltaAuthority += 0.3;
    deltaSocialTension += 0.2;
  } // excessive justice spending might be seen as authoritarian

  // Saglik (Health)
  const saglikDoktor =
    subBudgets["saglik"]?.["doktor"] ??
    ministrySubCategories["saglik"]["doktor"].defaultMultiplier;
  const saglikIlac =
    subBudgets["saglik"]?.["ilac"] ??
    ministrySubCategories["saglik"]["ilac"].defaultMultiplier;
  const saglikHastaneler =
    subBudgets["saglik"]?.["sehir_hastane"] ??
    ministrySubCategories["saglik"]["sehir_hastane"].defaultMultiplier;
  if (saglikDoktor < 75) {
    deltaPublicSupport -= 0.15;
    deltaStability -= 0.05;
    deltaSocialTension += 0.3;
  }
  if (saglikIlac < 95) {
    deltaPublicSupport -= 0.1;
    deltaSocialTension += 0.2;
  }
  if (saglikHastaneler < 150) {
    /* KÖİ garantileri ödenmezse güvensizlik */ deltaStability -= 0.1;
  } else if (saglikHastaneler > 160) {
    /* gereksiz lüks ödemeler enflasyonu ufak tetikleyebilir */ deltaInflation += 0.02;
    deltaCorruption += 0.2;
    deltaSocialTension += 0.1;
  } // crony capitalism tension

  // Ulastirma (Transportation)
  const ulasimKoyYollari =
    subBudgets["ulastirma"]?.["koy_yolu"] ??
    ministrySubCategories["ulastirma"]["koy_yolu"].defaultMultiplier;
  const ulasimOtoyolGaranti =
    subBudgets["ulastirma"]?.["otoyol_garanti"] ??
    ministrySubCategories["ulastirma"]["otoyol_garanti"].defaultMultiplier;
  if (ulasimKoyYollari > 60) {
    deltaPublicSupport += 0.1;
    deltaGdpGrowth += 0.01;
  } else if (ulasimKoyYollari < 40) {
    deltaPublicSupport -= 0.1;
  }
  if (ulasimOtoyolGaranti > 170) {
    deltaInflation += 0.03;
    deltaPublicSupport -= 0.05;
    deltaCorruption += 0.4;
  } // garanti ödemesi israfı kızdırıyor

  // Tarim (Agriculture)
  const tarimCiftci =
    subBudgets["tarim_hayvancilik"]?.["ciftci_destek"] ??
    ministrySubCategories["tarim_hayvancilik"]["ciftci_destek"].defaultMultiplier;
  if (tarimCiftci < 45) {
    deltaInflation += 0.05;
    /* gıda enflasyonu */ deltaPublicSupport -= 0.1;
    deltaSocialTension += 0.2;
  } else if (tarimCiftci > 60) {
    deltaInflation -= 0.02;
    deltaPublicSupport += 0.1;
    deltaGdpGrowth += 0.02;
  }

  // Icisleri (Interior)
  const icisleriPolis =
    subBudgets["icisleri"]?.["polis_jandarma"] ??
    ministrySubCategories["icisleri"]["polis_jandarma"].defaultMultiplier;
  if (icisleriPolis < 90) {
    deltaStability -= 0.2;
    deltaPublicSupport -= 0.1;
    deltaAuthority -= 0.6;
  } // güvenlik zaafiyeti
  else if (icisleriPolis > 110) {
    deltaStability += 0.1;
    deltaPublicSupport += 0.05;
    deltaAuthority += 0.5;
    deltaSocialTension += 0.3;
  } // police state tension

  // Maliye (Finance)
  const maliyeAltyapi =
    subBudgets["maliye"]?.["vergi_altyapi"] ??
    ministrySubCategories["maliye"]["vergi_altyapi"].defaultMultiplier;
  if (maliyeAltyapi > 80) {
    deltaStability += 0.05;
    deltaGdpGrowth += 0.01;
    deltaCorruption -= 0.2;
    deltaAuthority += 0.2;
  } // better tax infrastructure reduces shadow economy

  // --- End Ministry Budget Effects ---

  // --- Active Treaties Effects ---
  const activeTreaties = prevState.treaties || [];
  activeTreaties.forEach((treaty) => {
    if (treaty.isActive && treaty.remainingMonths > 0) {
      if (treaty.effects.gdpGrowth) deltaGdpGrowth += treaty.effects.gdpGrowth;
      if (treaty.effects.inflation) deltaInflation += treaty.effects.inflation;
      if (treaty.effects.stability) deltaStability += treaty.effects.stability;
      if (treaty.effects.publicSupport)
        deltaPublicSupport += treaty.effects.publicSupport;
      if (treaty.effects.corruption)
        deltaCorruption += treaty.effects.corruption;
      if (treaty.effects.socialTension)
        deltaSocialTension += treaty.effects.socialTension;
      if (treaty.effects.authority) deltaAuthority += treaty.effects.authority;
    }
  });

  // Consumption taxes (KDV, ÖTV, Akaryakıt)
  // High consumption taxes increase inflation, decrease GDP growth, hurt public support fast
  const kdvDelta = (taxRates["tax-kdv"] || 20) - 20;
  const otvDelta = (taxRates["tax-otv"] || 20) - 20;
  const gasDelta = (taxRates["tax-akaryakit"] || 35) - 35;

  deltaInflation += kdvDelta * 0.2 + otvDelta * 0.1 + gasDelta * 0.15;
  deltaGdpGrowth -= (kdvDelta + otvDelta + gasDelta) * 0.02;
  deltaPublicSupport -= kdvDelta * 0.3 + otvDelta * 0.15 + gasDelta * 0.2;
  deltaSocialTension += kdvDelta * 0.2 + otvDelta * 0.1 + gasDelta * 0.3; // High consumption taxes anger people

  // Corporate & Income taxes (Kurumlar, Gelir)
  // Higher corporate tax hurts employment and GDP growth, but helps stabilize inflation (reduced demand)
  const corpDelta = (taxRates["tax-kurumlar"] || 25) - 25;
  const incDelta = (taxRates["tax-gelir"] || 15) - 15;

  deltaUnemployment += corpDelta * 0.08 + incDelta * 0.02;
  deltaGdpGrowth -= corpDelta * 0.05 + incDelta * 0.03;
  deltaInflation -= (corpDelta + incDelta) * 0.05; // Reduces demand, cooling inflation
  deltaPublicSupport -= incDelta * 0.2 + corpDelta * 0.05;
  deltaSocialTension += incDelta * 0.1;
  if (corpDelta > 5) {
    deltaCorruption += corpDelta * 0.1; // Corporations trying to evade high taxes
  }

  // Wealth & Property (Emlak, MTV)
  // Slower effects on economy, moderately hurts public support
  const wealthDelta =
    (taxRates["tax-emlak"] || 1) - 1 + ((taxRates["tax-mtv"] || 5) - 5);
  deltaPublicSupport -= wealthDelta * 0.1;
  deltaGdpGrowth -= wealthDelta * 0.01;
  deltaSocialTension -= wealthDelta * 0.05; // Wealth taxes slightly reduce inequality tension

  // Stability effects
  // High inflation hurts stability
  if (prevState.inflation > 50) {
    deltaStability -= (prevState.inflation - 50) * 0.05;
    deltaSocialTension += (prevState.inflation - 50) * 0.05;
  }
  // High unemployment hurts stability
  if (prevState.unemployment > 12) {
    deltaStability -= (prevState.unemployment - 12) * 0.1;
    deltaSocialTension += (prevState.unemployment - 12) * 0.15;
  }

  // GDP Growth effects on unemployment and support
  deltaUnemployment -= prevState.gdpGrowth * 0.1;
  deltaPublicSupport += prevState.gdpGrowth * 0.5;
  deltaSocialTension -= prevState.gdpGrowth * 0.2;

  // --- Active Projects Effects ---
  let activeProjectsCount = 0;
  Object.values(prevState.ministryProjects || {}).forEach((projects: any) => {
    projects.forEach((p: any) => {
      if (p.status === 'active') activeProjectsCount++;
    });
  });
  
  if (activeProjectsCount > 0) {
    deltaUnemployment -= (activeProjectsCount * 0.05); // Istihdam artar (issizlik duser)
    deltaGdpGrowth += (activeProjectsCount * 0.02);
  }

  // --- Factory & Industry Effects ---
  let totalPrivateFactories = 0;
  let totalStateFactories = 0;
  
  let heavyInd = 0;
  let techInd = 0;
  let foodInd = 0;
  let defInd = 0;
  let energyInd = 0;
  let logisticsInd = 0;

  for (let i = 1; i <= 81; i++) {
    const c = { plateNumber: i, name: "City" };
    for (const type of factoryTypes) {
      const pCount = getFactoryCount(c, type);
      const sCount = getStateFactoryCount(c, type);
      totalPrivateFactories += pCount;
      totalStateFactories += sCount;
      
      if (type === "Demir Çelik Fabrikası" || type === "Çimento ve Yapı Malzemeleri" || type === "Makine ve Ekipman Üretimi" || type === "Otomotiv Fabrikası") heavyInd += pCount + sCount;
      if (type === "Teknoloji ve Elektronik Tesisi" || type === "İlaç ve Tıbbi Cihaz Tesisi" || type === "Kimya ve Plastik Fabrikası") techInd += pCount + sCount;
      if (type === "Gıda Fabrikası" || type === "Tekstil Fabrikası" || type === "Mobilya ve Orman Ürünleri Fabrikası") foodInd += pCount + sCount;
      if (type === "Savunma Sanayii Kompleksi") defInd += pCount + sCount;
      if (type === "Enerji Santrali (Fosil/Yenilenebilir)") energyInd += pCount + sCount;
      if (type === "Lojistik ve Depolama Merkezi") logisticsInd += pCount + sCount;
    }
  }

  // Equilibrium shifts based on industrial capacity
  deltaGdpGrowth += (totalPrivateFactories * 0.00001) + (totalStateFactories * 0.00002); 
  deltaUnemployment -= (totalPrivateFactories * 0.00005) + (totalStateFactories * 0.00008);
  
  if (techInd > 0) {
    deltaGdpGrowth += (techInd * 0.0001);
  }
  if (heavyInd > 0) {
    deltaGdpGrowth += (heavyInd * 0.00005);
    deltaUnemployment -= (heavyInd * 0.0001);
  }
  if (foodInd > 0) {
    deltaInflation -= (foodInd * 0.00005);
    deltaPublicSupport += (foodInd * 0.0001);
  }
  if (defInd > 0) {
    deltaStability += (defInd * 0.0005);
    deltaPublicSupport += (defInd * 0.0002);
  }
  if (energyInd > 0) {
    deltaInflation -= (energyInd * 0.0001); // cheaper energy
    deltaGdpGrowth += (energyInd * 0.00005);
  }
  if (logisticsInd > 0) {
    deltaGdpGrowth += (logisticsInd * 0.00008); // trade and transport efficiency
  }

  // --- Policy Effects (Macro) ---
  const implementedPolicies = prevState.implementedPolicyIds || [];
  const getPolicyMult = (id: string) => {
    if (!implementedPolicies.includes(id)) return 0;
    return (prevState.policyFundingLevels?.[id] ?? 100) / 100;
  };

  // --- RADICAL POLICIES EFFECTS ---
  { const mult_rad_1 = getPolicyMult("rad-1"); if (mult_rad_1 > 0) { // Tam Devletleştirme
    deltaGdpGrowth -= (2.0 * mult_rad_1); deltaUnemployment -= (1.0 * mult_rad_1); deltaStability -= (1.0 * mult_rad_1); deltaInflation += (1.0 * mult_rad_1);
  } }
  { const mult_rad_2 = getPolicyMult("rad-2"); if (mult_rad_2 > 0) { // Tevhid-i Tedrisat'ın Kaldırılması
    deltaStability -= (1.0 * mult_rad_2); deltaSocialTension += (1.5 * mult_rad_2); deltaAuthority -= (0.5 * mult_rad_2);
  } }
  { const mult_rad_3 = getPolicyMult("rad-3"); if (mult_rad_3 > 0) { // Sağlığın Tamamen Özelleştirilmesi
    deltaPublicSupport -= (2.0 * mult_rad_3); deltaSocialTension += (2.0 * mult_rad_3); deltaGdpGrowth += (0.5 * mult_rad_3);
  } }
  { const mult_rad_4 = getPolicyMult("rad-4"); if (mult_rad_4 > 0) { // İdam Cezasının Geri Getirilmesi
    deltaAuthority += (1.5 * mult_rad_4); deltaStability += (0.5 * mult_rad_4); deltaSocialTension += (1.0 * mult_rad_4);
  } }
  { const mult_rad_5 = getPolicyMult("rad-5"); if (mult_rad_5 > 0) { // Sivil Silahlanma Hakkının Genişletilmesi
    deltaAuthority -= (1.0 * mult_rad_5); deltaStability -= (1.5 * mult_rad_5); deltaSocialTension += (1.5 * mult_rad_5); deltaCorruption += (0.5 * mult_rad_5);
  } }
  { const mult_rad_6 = getPolicyMult("rad-6"); if (mult_rad_6 > 0) { // Fosil Yakıtların ve Benzinli Araçların Tamamen Yasaklanması
    deltaGdpGrowth -= (2.5 * mult_rad_6); deltaInflation += (2.0 * mult_rad_6); deltaPublicSupport -= (1.0 * mult_rad_6); deltaSocialTension += (0.5 * mult_rad_6);
  } }
  { const mult_rad_7 = getPolicyMult("rad-7"); if (mult_rad_7 > 0) { // NATO'dan Çıkış
    deltaStability -= (2.0 * mult_rad_7); deltaAuthority += (1.0 * mult_rad_7); deltaSocialTension += (1.0 * mult_rad_7); deltaInflation += (1.5 * mult_rad_7);
  } }
  { const mult_rad_8 = getPolicyMult("rad-8"); if (mult_rad_8 > 0) { // Tam Özerklik ve Eyalet Sistemi
    deltaAuthority -= (3.0 * mult_rad_8); deltaStability -= (2.0 * mult_rad_8); deltaSocialTension += (2.5 * mult_rad_8);
  } }
  { const mult_rad_9 = getPolicyMult("rad-9"); if (mult_rad_9 > 0) { // Bireysel Araç Sahipliğine Ekstra Kısıtlamalar
    deltaSocialTension += (1.5 * mult_rad_9); deltaInflation += (0.5 * mult_rad_9); deltaGdpGrowth -= (0.5 * mult_rad_9);
  } }
  { const mult_rad_10 = getPolicyMult("rad-10"); if (mult_rad_10 > 0) { // Tarihi Mirasın Tamamen Tasfiyesi
    deltaStability -= (1.5 * mult_rad_10); deltaSocialTension += (2.0 * mult_rad_10); deltaPublicSupport -= (2.0 * mult_rad_10);
  } }
  { const mult_rad_11 = getPolicyMult("rad-11"); if (mult_rad_11 > 0) { // Sınırsız Evrensel Temel Gelir
    deltaInflation += (3.0 * mult_rad_11); deltaUnemployment += (1.0 * mult_rad_11); deltaPublicSupport += (2.5 * mult_rad_11); deltaGdpGrowth += (1.0 * mult_rad_11);
  } }
  { const mult_rad_12 = getPolicyMult("rad-12"); if (mult_rad_12 > 0) { // Toprak Reformu ve Kolektifleştirme
    deltaStability -= (1.0 * mult_rad_12); deltaGdpGrowth -= (1.5 * mult_rad_12); deltaSocialTension -= (0.5 * mult_rad_12);
  } }
  { const mult_rad_13 = getPolicyMult("rad-13"); if (mult_rad_13 > 0) { // Tam Gözetim Toplumu
    deltaAuthority += (3.0 * mult_rad_13); deltaStability += (2.0 * mult_rad_13); deltaSocialTension += (2.5 * mult_rad_13); deltaPublicSupport -= (2.0 * mult_rad_13);
  } }
  { const mult_rad_14 = getPolicyMult("rad-14"); if (mult_rad_14 > 0) { // Otomasyon Vergisi ve Endüstri 4.0 Freni
    deltaGdpGrowth -= (2.0 * mult_rad_14); deltaUnemployment -= (1.5 * mult_rad_14); deltaInflation += (1.0 * mult_rad_14);
  } }
  { const mult_rad_15 = getPolicyMult("rad-15"); if (mult_rad_15 > 0) { // Nükleer Enerjinin Kalıcı Olarak Yasaklanması
    deltaInflation += (1.0 * mult_rad_15); deltaGdpGrowth -= (0.5 * mult_rad_15);
  } }
  { const mult_rad_16 = getPolicyMult("rad-16"); if (mult_rad_16 > 0) { // Profesyonel Sporun Yasaklanıp Amatörleştirilmesi
    deltaSocialTension += (1.0 * mult_rad_16); deltaPublicSupport -= (1.0 * mult_rad_16);
  } }
  { const mult_rad_17 = getPolicyMult("rad-17"); if (mult_rad_17 > 0) { // Kapalı Sınır Turizmi ve İzole Ülke Modeli
    deltaGdpGrowth -= (1.5 * mult_rad_17); deltaUnemployment += (1.0 * mult_rad_17); deltaAuthority += (1.0 * mult_rad_17);
  } }
  { const mult_rad_18 = getPolicyMult("rad-18"); if (mult_rad_18 > 0) { // Zorunlu Gençlik Kampları ve Devlet Hizmeti
    deltaAuthority += (1.5 * mult_rad_18); deltaUnemployment -= (1.0 * mult_rad_18); deltaSocialTension += (1.5 * mult_rad_18);
  } }
  { const mult_rad_19 = getPolicyMult("rad-19"); if (mult_rad_19 > 0) { // Geleneksel Olmayan Aile Modellerinin Tamamen Yasaklanması
    deltaSocialTension += (2.0 * mult_rad_19); deltaAuthority += (1.0 * mult_rad_19); deltaPublicSupport -= (1.0 * mult_rad_19);
  } }
  { const mult_rad_20 = getPolicyMult("rad-20"); if (mult_rad_20 > 0) { // Büyükşehirlerin Kısmen Boşaltılması
    deltaGdpGrowth -= (2.5 * mult_rad_20); deltaSocialTension += (3.0 * mult_rad_20); deltaStability -= (2.0 * mult_rad_20);
  } }
  { const mult_rad_21 = getPolicyMult("rad-21"); if (mult_rad_21 > 0) { // Askeriyenin Tamamen Özelleştirilmesi
    deltaAuthority -= (2.5 * mult_rad_21); deltaStability -= (2.0 * mult_rad_21); deltaCorruption += (1.5 * mult_rad_21);
  } }
  { const mult_rad_22 = getPolicyMult("rad-22"); if (mult_rad_22 > 0) { // Sıfır Saat Sözleşmeleri ve Sınırsız Esneklik
    deltaUnemployment -= (1.5 * mult_rad_22); deltaGdpGrowth += (1.0 * mult_rad_22); deltaSocialTension += (2.5 * mult_rad_22); deltaPublicSupport -= (1.5 * mult_rad_22);
  } }
  { const mult_rad_23 = getPolicyMult("rad-23"); if (mult_rad_23 > 0) { // Kripto Paranın Tek Yasal Para Birimi İlan Edilmesi
    deltaInflation += (4.0 * mult_rad_23); deltaStability -= (2.5 * mult_rad_23); deltaAuthority -= (1.0 * mult_rad_23); deltaCorruption += (2.0 * mult_rad_23);
  } }
  { const mult_rad_24 = getPolicyMult("rad-24"); if (mult_rad_24 > 0) { // Otarşi (Kapalı Ekonomi)
    deltaGdpGrowth -= (4.0 * mult_rad_24); deltaInflation += (3.0 * mult_rad_24); deltaStability -= (2.0 * mult_rad_24); deltaAuthority += (1.5 * mult_rad_24);
  } }
  { const mult_rad_25 = getPolicyMult("rad-25"); if (mult_rad_25 > 0) { // Medyada Tek Ses
    deltaAuthority += (2.0 * mult_rad_25); deltaStability += (1.0 * mult_rad_25); deltaCorruption += (1.5 * mult_rad_25); deltaSocialTension += (1.0 * mult_rad_25);
  } }
  { const mult_rad_26 = getPolicyMult("rad-26"); if (mult_rad_26 > 0) { // Ahlaki Arınma Yasası
    deltaSocialTension += (2.5 * mult_rad_26); deltaGdpGrowth -= (0.5 * mult_rad_26); deltaAuthority += (1.0 * mult_rad_26);
  } }
  { const mult_rad_27 = getPolicyMult("rad-27"); if (mult_rad_27 > 0) { // Meclisin Kapatılıp Tek Adam/Yapay Zeka
    deltaAuthority += (4.0 * mult_rad_27); deltaStability -= (1.5 * mult_rad_27); deltaSocialTension += (2.0 * mult_rad_27); deltaCorruption -= (1.0 * mult_rad_27);
  } }
  { const mult_rad_28 = getPolicyMult("rad-28"); if (mult_rad_28 > 0) { // Resmi Din İlanı ve Teokrasi
    deltaAuthority += (2.0 * mult_rad_28); deltaSocialTension += (2.5 * mult_rad_28); deltaStability -= (1.5 * mult_rad_28);
  } }
  { const mult_rad_29 = getPolicyMult("rad-29"); if (mult_rad_29 > 0) { // Her Vatandaş Askerdir Projesi
    deltaAuthority -= (1.0 * mult_rad_29); deltaStability -= (1.0 * mult_rad_29); deltaSocialTension += (1.0 * mult_rad_29); deltaPublicSupport += (0.5 * mult_rad_29);
  } }
  { const mult_rad_30 = getPolicyMult("rad-30"); if (mult_rad_30 > 0) { // Polis Teşkilatının Lağvedilip Yerel Milislere Devri
    deltaAuthority -= (3.0 * mult_rad_30); deltaStability -= (2.5 * mult_rad_30); deltaSocialTension += (2.0 * mult_rad_30); deltaCorruption += (1.5 * mult_rad_30);
  } }
  { const mult_rad_31 = getPolicyMult("rad-31"); if (mult_rad_31 > 0) { // Yapay Zeka Hakimler
    deltaCorruption -= (3.0 * mult_rad_31); deltaAuthority += (1.5 * mult_rad_31); deltaStability += (1.0 * mult_rad_31); deltaSocialTension += (1.5 * mult_rad_31);
  } }
  { const mult_rad_32 = getPolicyMult("rad-32"); if (mult_rad_32 > 0) { // Tüm Sığınmacıların 24 Saatte Sınırdışı Edilmesi
    deltaSocialTension -= (1.0 * mult_rad_32); deltaStability -= (1.0 * mult_rad_32); deltaPublicSupport += (1.5 * mult_rad_32); deltaAuthority += (1.0 * mult_rad_32);
  } }
  { const mult_rad_33 = getPolicyMult("rad-33"); if (mult_rad_33 > 0) { // %100 Servet Müsaderesi Vergisi
    deltaGdpGrowth -= (3.0 * mult_rad_33); deltaStability -= (2.0 * mult_rad_33); deltaSocialTension -= (1.0 * mult_rad_33); deltaAuthority += (1.5 * mult_rad_33);
  } }

  { const mult_yal_20 = getPolicyMult("yal-20"); if (mult_yal_20 > 0) {
    // Konut Haktır
    deltaSocialTension -= (0.5 * mult_yal_20);
  } }
  { const mult_yal_11 = getPolicyMult("yal-11"); if (mult_yal_11 > 0) {
    // Ev İçi Emeğin Ücretlendirilmesi
    deltaSocialTension -= (0.2 * mult_yal_11);
    deltaInflation += (0.5 * mult_yal_11); // huge state burden
  } }
  { const mult_yeg_24 = getPolicyMult("yeg-24"); if (mult_yeg_24 > 0) {
    // Özelleştirme İptalleri
    deltaAuthority += (1.0 * mult_yeg_24);
    deltaCorruption -= (0.2 * mult_yeg_24);
  } }
  { const mult_yeg_21 = getPolicyMult("yeg-21"); if (mult_yeg_21 > 0) {
    // Tarım Reformu
    deltaSocialTension -= (0.5 * mult_yeg_21); // Kırsal kesim rahatladı
  } }

  // --- Mevcut Ekonomi Politikaları ---
  { const mult_eko_mevcut_1 = getPolicyMult("eko-mevcut-1"); if (mult_eko_mevcut_1 > 0) {
    // KKM
    deltaInflation -= (0.5 * mult_eko_mevcut_1); // Döviz talebini baskılar
    deltaSocialTension -= (0.2 * mult_eko_mevcut_1);
    deltaStability += (0.5 * mult_eko_mevcut_1);
  } }
  { const mult_eko_mevcut_2 = getPolicyMult("eko-mevcut-2"); if (mult_eko_mevcut_2 > 0) {
    // TVF
    deltaAuthority += (1.0 * mult_eko_mevcut_2);
    deltaCorruption += (0.3 * mult_eko_mevcut_2); // Denetim dışı alan
  } }
  { const mult_eko_mevcut_3 = getPolicyMult("eko-mevcut-3"); if (mult_eko_mevcut_3 > 0) {
    // İhracat Reeskont
    deltaGdpGrowth += (0.2 * mult_eko_mevcut_3);
    deltaUnemployment -= (0.1 * mult_eko_mevcut_3);
  } }
  { const mult_eko_mevcut_4 = getPolicyMult("eko-mevcut-4"); if (mult_eko_mevcut_4 > 0) {
    // BES
    deltaInflation -= (0.2 * mult_eko_mevcut_4); // Tasarruf artışı
  } }
  { const mult_eko_mevcut_5 = getPolicyMult("eko-mevcut-5"); if (mult_eko_mevcut_5 > 0) {
    // Asgari Ücret Vergi Muafiyeti
    deltaPublicSupport += (0.5 * mult_eko_mevcut_5);
    deltaSocialTension -= (0.5 * mult_eko_mevcut_5);
  } }
  { const mult_eko_mevcut_6 = getPolicyMult("eko-mevcut-6"); if (mult_eko_mevcut_6 > 0) {
    // KGF
    deltaGdpGrowth += (0.5 * mult_eko_mevcut_6); // Kredi genişlemesi
    deltaInflation += (0.5 * mult_eko_mevcut_6); // Para arzı artışı
  } }
  { const mult_eko_mevcut_7 = getPolicyMult("eko-mevcut-7"); if (mult_eko_mevcut_7 > 0) {
    // Bölgesel Yatırım
    deltaUnemployment -= (0.2 * mult_eko_mevcut_7);
    deltaSocialTension -= (0.3 * mult_eko_mevcut_7);
  } }
  { const mult_eko_mevcut_8 = getPolicyMult("eko-mevcut-8"); if (mult_eko_mevcut_8 > 0) {
    // Kamu İhaleleri Yerli Malı
    deltaGdpGrowth += (0.1 * mult_eko_mevcut_8);
    deltaCorruption += (0.2 * mult_eko_mevcut_8);
  } }
  { const mult_eko_mevcut_9 = getPolicyMult("eko-mevcut-9"); if (mult_eko_mevcut_9 > 0) {
    // Döviz Kazandırıcı Hizmet İhracatı
    deltaGdpGrowth += (0.1 * mult_eko_mevcut_9);
  } }
  { const mult_eko_mevcut_10 = getPolicyMult("eko-mevcut-10"); if (mult_eko_mevcut_10 > 0) {
    // Altın Tahvili
    deltaInflation -= (0.1 * mult_eko_mevcut_10); // Yastık altı sisteme girer
  } }
  { const mult_eko_mevcut_11 = getPolicyMult("eko-mevcut-11"); if (mult_eko_mevcut_11 > 0) {
    // Esnaf Kredi
    deltaPublicSupport += (0.5 * mult_eko_mevcut_11);
    deltaUnemployment -= (0.1 * mult_eko_mevcut_11);
  } }
  { const mult_eko_mevcut_12 = getPolicyMult("eko-mevcut-12"); if (mult_eko_mevcut_12 > 0) {
    // Fiyat İstikrarı Komitesi
    deltaInflation -= (0.8 * mult_eko_mevcut_12); // Yapay baskılama
    deltaGdpGrowth -= (0.2 * mult_eko_mevcut_12); // İhracat yasakları, kısıtlamalar
    deltaAuthority += (0.5 * mult_eko_mevcut_12);
  } }

  // --- YENİ EKONOMİ POLİTİKALARI (KARMA) ---
  { const mult_eko_yeni_karma_1 = getPolicyMult("eko-yeni-karma-1"); if (mult_eko_yeni_karma_1 > 0) {
    // Karbon Vergisi
    deltaInflation += (0.3 * mult_eko_yeni_karma_1); // Maliyet enflasyonu
    deltaPublicSupport -= (0.2 * mult_eko_yeni_karma_1); // İş dünyası tepkisi
  } }
  { const mult_eko_yeni_karma_2 = getPolicyMult("eko-yeni-karma-2"); if (mult_eko_yeni_karma_2 > 0) {
    // Dijital TL
    deltaCorruption -= (0.5 * mult_eko_yeni_karma_2); // Kayıt dışı daralır
    deltaStability += (0.2 * mult_eko_yeni_karma_2);
  } }
  { const mult_eko_yeni_karma_3 = getPolicyMult("eko-yeni-karma-3"); if (mult_eko_yeni_karma_3 > 0) {
    // İnovasyon Vadileri
    deltaGdpGrowth += (0.5 * mult_eko_yeni_karma_3);
    deltaUnemployment -= (0.1 * mult_eko_yeni_karma_3);
  } }
  { const mult_eko_yeni_karma_4 = getPolicyMult("eko-yeni-karma-4"); if (mult_eko_yeni_karma_4 > 0) {
    // Akıllı Sözleşmeler
    deltaInflation -= (0.3 * mult_eko_yeni_karma_4); // Gıda fiyat istikrarı
    deltaSocialTension -= (0.2 * mult_eko_yeni_karma_4); // Çiftçi rahatlar
  } }
  { const mult_eko_yeni_karma_5 = getPolicyMult("eko-yeni-karma-5"); if (mult_eko_yeni_karma_5 > 0) {
    // MB Bağımsızlığı
    deltaStability += (0.5 * mult_eko_yeni_karma_5);
    deltaInflation -= (0.5 * mult_eko_yeni_karma_5); // Kredibilite artışı
    deltaAuthority -= (0.5 * mult_eko_yeni_karma_5);
  } }
  { const mult_eko_yeni_karma_6 = getPolicyMult("eko-yeni-karma-6"); if (mult_eko_yeni_karma_6 > 0) {
    // Vergi Tabanı
    deltaSocialTension -= (0.2 * mult_eko_yeni_karma_6); // Dolaylı vergi azalır
    deltaPublicSupport += (0.3 * mult_eko_yeni_karma_6);
  } }
  { const mult_eko_yeni_karma_7 = getPolicyMult("eko-yeni-karma-7"); if (mult_eko_yeni_karma_7 > 0) {
    // Melek Yatırım
    deltaGdpGrowth += (0.2 * mult_eko_yeni_karma_7);
    deltaUnemployment -= (0.1 * mult_eko_yeni_karma_7);
  } }
  { const mult_eko_yeni_karma_8 = getPolicyMult("eko-yeni-karma-8"); if (mult_eko_yeni_karma_8 > 0) {
    // Emeklilik Fonları Altyapı
    deltaGdpGrowth += (0.4 * mult_eko_yeni_karma_8);
    deltaStability += (0.1 * mult_eko_yeni_karma_8);
  } }
  { const mult_eko_yeni_karma_9 = getPolicyMult("eko-yeni-karma-9"); if (mult_eko_yeni_karma_9 > 0) {
    // Kadın Kredi
    deltaSocialTension -= (0.3 * mult_eko_yeni_karma_9);
    deltaUnemployment -= (0.2 * mult_eko_yeni_karma_9);
  } }
  { const mult_eko_yeni_karma_10 = getPolicyMult("eko-yeni-karma-10"); if (mult_eko_yeni_karma_10 > 0) {
    // Tech Visa
    deltaGdpGrowth += (0.2 * mult_eko_yeni_karma_10);
    deltaSocialTension += (0.1 * mult_eko_yeni_karma_10); // Yabancı çalışan tepkisi
  } }

  // --- YENİ EKONOMİ POLİTİKALARI (SOL) ---
  { const mult_eko_yeni_sol_1 = getPolicyMult("eko-yeni-sol-1"); if (mult_eko_yeni_sol_1 > 0) {
    // Servet Vergisi
    deltaSocialTension -= (0.5 * mult_eko_yeni_sol_1);
    deltaPublicSupport += (0.5 * mult_eko_yeni_sol_1); // Alt gelir grubu destekler
    deltaStability -= (0.3 * mult_eko_yeni_sol_1); // Sermaye kaçışı riski
  } }
  { const mult_eko_yeni_sol_2 = getPolicyMult("eko-yeni-sol-2"); if (mult_eko_yeni_sol_2 > 0) {
    // Yeniden Kamulaştırma
    deltaAuthority += (0.8 * mult_eko_yeni_sol_2);
    deltaStability -= (0.5 * mult_eko_yeni_sol_2); // Yatırımcı güveni sarsılır
    deltaSocialTension -= (0.4 * mult_eko_yeni_sol_2); // Halka ucuz hizmet
  } }
  { const mult_eko_yeni_sol_3 = getPolicyMult("eko-yeni-sol-3"); if (mult_eko_yeni_sol_3 > 0) {
    // Fiyat Tavanı
    deltaInflation -= (1.0 * mult_eko_yeni_sol_3); // Kısa vadede yapay düşüş
    deltaGdpGrowth -= (0.4 * mult_eko_yeni_sol_3); // Üretim durabilir, karaborsa riski
  } }
  { const mult_eko_yeni_sol_4 = getPolicyMult("eko-yeni-sol-4"); if (mult_eko_yeni_sol_4 > 0) {
    // Ko-Determinasyon
    deltaSocialTension -= (0.6 * mult_eko_yeni_sol_4); // İşçi barışı
    deltaStability += (0.2 * mult_eko_yeni_sol_4);
  } }
  { const mult_eko_yeni_sol_5 = getPolicyMult("eko-yeni-sol-5"); if (mult_eko_yeni_sol_5 > 0) {
    // Rant Vergisi
    deltaCorruption -= (0.6 * mult_eko_yeni_sol_5);
    deltaStability += (0.2 * mult_eko_yeni_sol_5);
  } }
  { const mult_eko_yeni_sol_6 = getPolicyMult("eko-yeni-sol-6"); if (mult_eko_yeni_sol_6 > 0) {
    // Tobin Vergisi (KKM İptal)
    deltaInflation += (0.5 * mult_eko_yeni_sol_6); // Kura baskı
    deltaStability += (0.3 * mult_eko_yeni_sol_6); // Hazine yükü kalkar
  } }
  { const mult_eko_yeni_sol_7 = getPolicyMult("eko-yeni-sol-7"); if (mult_eko_yeni_sol_7 > 0) {
    // KÖİ İptali
    deltaPublicSupport += (0.6 * mult_eko_yeni_sol_7);
    deltaStability -= (0.5 * mult_eko_yeni_sol_7); // Uluslararası tahkim krizleri
  } }
  { const mult_eko_yeni_sol_8 = getPolicyMult("eko-yeni-sol-8"); if (mult_eko_yeni_sol_8 > 0) {
    // Asgari Ücret Endeks
    deltaSocialTension -= (0.8 * mult_eko_yeni_sol_8);
    deltaInflation += (0.8 * mult_eko_yeni_sol_8); // Fiyat-ücret sarmalı
  } }
  { const mult_eko_yeni_sol_9 = getPolicyMult("eko-yeni-sol-9"); if (mult_eko_yeni_sol_9 > 0) {
    // Korumacı Gümrük
    deltaGdpGrowth += (0.3 * mult_eko_yeni_sol_9); // İç pazar canlanır
    deltaInflation += (0.4 * mult_eko_yeni_sol_9); // İthal ikamesi pahalılaşır
  } }
  { const mult_eko_yeni_sol_10 = getPolicyMult("eko-yeni-sol-10"); if (mult_eko_yeni_sol_10 > 0) {
    // Kooperatif Bankası
    deltaUnemployment -= (0.3 * mult_eko_yeni_sol_10);
    deltaSocialTension -= (0.3 * mult_eko_yeni_sol_10);
  } }

  // --- YENİ EKONOMİ POLİTİKALARI (SAĞ) ---
  { const mult_eko_yeni_sag_1 = getPolicyMult("eko-yeni-sag-1"); if (mult_eko_yeni_sag_1 > 0) {
    // Yabancı Mülkiyet (Golden Visa)
    deltaStability += (0.3 * mult_eko_yeni_sag_1); // Döviz girişi
    deltaSocialTension += (0.6 * mult_eko_yeni_sag_1); // Yabancılaşma tepkisi
    deltaInflation += (0.2 * mult_eko_yeni_sag_1); // Konut fiyatları artar
  } }
  { const mult_eko_yeni_sag_2 = getPolicyMult("eko-yeni-sag-2"); if (mult_eko_yeni_sag_2 > 0) {
    // Flat Tax
    deltaGdpGrowth += (0.8 * mult_eko_yeni_sag_2); // Sermaye birikimi artar
    deltaSocialTension += (0.5 * mult_eko_yeni_sag_2); // Gelir adaletsizliği algısı
  } }
  { const mult_eko_yeni_sag_3 = getPolicyMult("eko-yeni-sag-3"); if (mult_eko_yeni_sag_3 > 0) {
    // Serbest Piyasa
    deltaInflation += (0.5 * mult_eko_yeni_sag_3); // Serbest bırakılan fiyatlar artar
    deltaGdpGrowth += (0.3 * mult_eko_yeni_sag_3); // Arz artar
  } }
  { const mult_eko_yeni_sag_4 = getPolicyMult("eko-yeni-sag-4"); if (mult_eko_yeni_sag_4 > 0) {
    // KÖİ Muafiyet
    deltaGdpGrowth += (0.5 * mult_eko_yeni_sag_4); // Altyapı hızlanır
    deltaCorruption += (0.4 * mult_eko_yeni_sag_4); // Kayırma iddiaları
  } }
  { const mult_eko_yeni_sag_5 = getPolicyMult("eko-yeni-sag-5"); if (mult_eko_yeni_sag_5 > 0) {
    // Tam Dalgalı Kur
    deltaStability -= (0.3 * mult_eko_yeni_sag_5); // Kur şokları
    deltaInflation += (0.4 * mult_eko_yeni_sag_5); // Kur geçişkenliği
  } }
  { const mult_eko_yeni_sag_6 = getPolicyMult("eko-yeni-sag-6"); if (mult_eko_yeni_sag_6 > 0) {
    // Kripto Cenneti
    deltaGdpGrowth += (0.2 * mult_eko_yeni_sag_6);
    deltaCorruption += (0.3 * mult_eko_yeni_sag_6); // Kara para aklama riski
  } }
  { const mult_eko_yeni_sag_7 = getPolicyMult("eko-yeni-sag-7"); if (mult_eko_yeni_sag_7 > 0) {
    // Kıdem Fonu
    deltaGdpGrowth += (0.4 * mult_eko_yeni_sag_7); // İşletmeler rahatlar
    deltaSocialTension += (0.8 * mult_eko_yeni_sag_7); // Sendikalı tepki
  } }
  { const mult_eko_yeni_sag_8 = getPolicyMult("eko-yeni-sag-8"); if (mult_eko_yeni_sag_8 > 0) {
    // Endüstriyel Tarım
    deltaInflation -= (0.4 * mult_eko_yeni_sag_8); // Verimli üretim
    deltaSocialTension += (0.4 * mult_eko_yeni_sag_8); // Köylü mülksüzleşmesi
  } }
  { const mult_eko_yeni_sag_9 = getPolicyMult("eko-yeni-sag-9"); if (mult_eko_yeni_sag_9 > 0) {
    // Yabancı Banka
    deltaStability += (0.2 * mult_eko_yeni_sag_9);
    deltaAuthority -= (0.2 * mult_eko_yeni_sag_9); // Finansal egemenlik kaybı
  } }
  { const mult_eko_yeni_sag_10 = getPolicyMult("eko-yeni-sag-10"); if (mult_eko_yeni_sag_10 > 0) {
    // TVF Halka Arz
    deltaStability += (0.6 * mult_eko_yeni_sag_10); // Yüksek döviz girişi
    deltaPublicSupport -= (0.3 * mult_eko_yeni_sag_10); // Ulusal şirketlerin satışı
  } }

  // --- YENİ EMNİYET POLİTİKALARI (KARMA) ---
  { const mult_emn_yeni_karma_1 = getPolicyMult("emn-yeni-karma-1"); if (mult_emn_yeni_karma_1 > 0) {
    // Siber Güvenlik
    deltaStability += (0.4 * mult_emn_yeni_karma_1);
    deltaCorruption -= (0.2 * mult_emn_yeni_karma_1);
  } }
  { const mult_emn_yeni_karma_2 = getPolicyMult("emn-yeni-karma-2"); if (mult_emn_yeni_karma_2 > 0) {
    // Polis Yaka Kamerası
    deltaCorruption -= (0.8 * mult_emn_yeni_karma_2);
    deltaSocialTension -= (0.4 * mult_emn_yeni_karma_2);
    deltaPublicSupport += (0.3 * mult_emn_yeni_karma_2);
  } }
  { const mult_emn_yeni_karma_3 = getPolicyMult("emn-yeni-karma-3"); if (mult_emn_yeni_karma_3 > 0) {
    // Psikolojik Destek
    deltaSocialTension -= (0.2 * mult_emn_yeni_karma_3);
    deltaStability += (0.1 * mult_emn_yeni_karma_3);
  } }
  { const mult_emn_yeni_karma_4 = getPolicyMult("emn-yeni-karma-4"); if (mult_emn_yeni_karma_4 > 0) {
    // Büyük Veri
    deltaStability += (0.5 * mult_emn_yeni_karma_4);
    deltaSocialTension -= (0.1 * mult_emn_yeni_karma_4);
  } }
  { const mult_emn_yeni_karma_5 = getPolicyMult("emn-yeni-karma-5"); if (mult_emn_yeni_karma_5 > 0) {
    // Bağımsız Kolluk Gözetim
    deltaCorruption -= (0.6 * mult_emn_yeni_karma_5);
    deltaAuthority -= (0.2 * mult_emn_yeni_karma_5);
    deltaPublicSupport += (0.4 * mult_emn_yeni_karma_5);
  } }
  { const mult_emn_yeni_karma_6 = getPolicyMult("emn-yeni-karma-6"); if (mult_emn_yeni_karma_6 > 0) {
    // MASAK Entegrasyonu
    deltaCorruption -= (0.9 * mult_emn_yeni_karma_6);
    deltaStability += (0.3 * mult_emn_yeni_karma_6);
  } }
  { const mult_emn_yeni_karma_7 = getPolicyMult("emn-yeni-karma-7"); if (mult_emn_yeni_karma_7 > 0) {
    // Hayvan Polisliği
    deltaPublicSupport += (0.2 * mult_emn_yeni_karma_7);
  } }
  { const mult_emn_yeni_karma_8 = getPolicyMult("emn-yeni-karma-8"); if (mult_emn_yeni_karma_8 > 0) {
    // Dijital Trafik Denetimi
    deltaCorruption -= (0.5 * mult_emn_yeni_karma_8);
    deltaSocialTension += (0.2 * mult_emn_yeni_karma_8); // Sürekli ceza yazılması tepki çeker
  } }
  { const mult_emn_yeni_karma_9 = getPolicyMult("emn-yeni-karma-9"); if (mult_emn_yeni_karma_9 > 0) {
    // Müzakereci Ağ
    deltaSocialTension -= (0.3 * mult_emn_yeni_karma_9);
  } }
  { const mult_emn_yeni_karma_10 = getPolicyMult("emn-yeni-karma-10"); if (mult_emn_yeni_karma_10 > 0) {
    // PAK Afet Programı
    deltaStability += (0.4 * mult_emn_yeni_karma_10);
  } }

  // --- YENİ EMNİYET POLİTİKALARI (SOL) ---
  { const mult_emn_yeni_sol_1 = getPolicyMult("emn-yeni-sol-1"); if (mult_emn_yeni_sol_1 > 0) {
    // Belediye Polisi
    deltaAuthority -= (1.0 * mult_emn_yeni_sol_1);
    deltaCorruption += (0.3 * mult_emn_yeni_sol_1); // Yerel güç yozlaşması
    deltaStability -= (0.2 * mult_emn_yeni_sol_1);
  } }
  { const mult_emn_yeni_sol_2 = getPolicyMult("emn-yeni-sol-2"); if (mult_emn_yeni_sol_2 > 0) {
    // TOMA Yasak
    deltaSocialTension -= (0.6 * mult_emn_yeni_sol_2);
    deltaStability -= (0.5 * mult_emn_yeni_sol_2); // Toplumsal olaylarda kontrol zorlaşır
    deltaAuthority -= (0.6 * mult_emn_yeni_sol_2);
  } }
  { const mult_emn_yeni_sol_3 = getPolicyMult("emn-yeni-sol-3"); if (mult_emn_yeni_sol_3 > 0) {
    // Çatışmasızlık İletişimi
    deltaSocialTension -= (0.5 * mult_emn_yeni_sol_3);
    deltaPublicSupport += (0.3 * mult_emn_yeni_sol_3);
  } }
  { const mult_emn_yeni_sol_4 = getPolicyMult("emn-yeni-sol-4"); if (mult_emn_yeni_sol_4 > 0) {
    // Polis Sendikası
    deltaSocialTension -= (0.2 * mult_emn_yeni_sol_4);
    deltaAuthority -= (0.5 * mult_emn_yeni_sol_4);
  } }
  { const mult_emn_yeni_sol_5 = getPolicyMult("emn-yeni-sol-5"); if (mult_emn_yeni_sol_5 > 0) {
    // Sivil Ölümleri (Silah Yetkisi Kısıtı)
    deltaSocialTension -= (0.4 * mult_emn_yeni_sol_5);
    deltaStability -= (0.4 * mult_emn_yeni_sol_5); // Polisin inisiyatif alması zorlaşır
  } }
  { const mult_emn_yeni_sol_6 = getPolicyMult("emn-yeni-sol-6"); if (mult_emn_yeni_sol_6 > 0) {
    // STK Denetimi
    deltaCorruption -= (0.8 * mult_emn_yeni_sol_6);
    deltaAuthority -= (0.4 * mult_emn_yeni_sol_6);
  } }
  { const mult_emn_yeni_sol_7 = getPolicyMult("emn-yeni-sol-7"); if (mult_emn_yeni_sol_7 > 0) {
    // Yüz Tanıma Yasak
    deltaSocialTension -= (0.4 * mult_emn_yeni_sol_7);
    deltaStability -= (0.3 * mult_emn_yeni_sol_7); // Suç tespiti zayıflar
    deltaAuthority -= (0.5 * mult_emn_yeni_sol_7);
  } }
  { const mult_emn_yeni_sol_8 = getPolicyMult("emn-yeni-sol-8"); if (mult_emn_yeni_sol_8 > 0) {
    // Ayrımcılık Karşıtı Eğitim
    deltaSocialTension -= (0.3 * mult_emn_yeni_sol_8);
  } }
  { const mult_emn_yeni_sol_9 = getPolicyMult("emn-yeni-sol-9"); if (mult_emn_yeni_sol_9 > 0) {
    // Üst Arama Yasak
    deltaSocialTension -= (0.5 * mult_emn_yeni_sol_9);
    deltaStability -= (0.3 * mult_emn_yeni_sol_9);
  } }
  { const mult_emn_yeni_sol_10 = getPolicyMult("emn-yeni-sol-10"); if (mult_emn_yeni_sol_10 > 0) {
    // Defund the Police
    deltaSocialTension -= (0.8 * mult_emn_yeni_sol_10);
    deltaStability -= (0.8 * mult_emn_yeni_sol_10);
    deltaAuthority -= (1.2 * mult_emn_yeni_sol_10);
  } }

  // --- YENİ EMNİYET POLİTİKALARI (SAĞ) ---
  { const mult_emn_yeni_sag_1 = getPolicyMult("emn-yeni-sag-1"); if (mult_emn_yeni_sag_1 > 0) {
    // Ağır Silah Çevik Kuvvet
    deltaAuthority += (0.8 * mult_emn_yeni_sag_1);
    deltaStability += (0.4 * mult_emn_yeni_sag_1);
    deltaSocialTension += (0.7 * mult_emn_yeni_sag_1); // Korku iklimi
  } }
  { const mult_emn_yeni_sag_2 = getPolicyMult("emn-yeni-sag-2"); if (mult_emn_yeni_sag_2 > 0) {
    // Kamera Kaldırılması
    deltaAuthority += (0.4 * mult_emn_yeni_sag_2);
    deltaCorruption += (0.6 * mult_emn_yeni_sag_2); // Şeffaflık biter
    deltaSocialTension += (0.5 * mult_emn_yeni_sag_2);
  } }
  { const mult_emn_yeni_sag_3 = getPolicyMult("emn-yeni-sag-3"); if (mult_emn_yeni_sag_3 > 0) {
    // Vur Emri Dokunulmazlık
    deltaAuthority += (1.2 * mult_emn_yeni_sag_3);
    deltaStability += (0.5 * mult_emn_yeni_sag_3);
    deltaSocialTension += (1.0 * mult_emn_yeni_sag_3);
  } }
  { const mult_emn_yeni_sag_4 = getPolicyMult("emn-yeni-sag-4"); if (mult_emn_yeni_sag_4 > 0) {
    // Gözaltı Uzatma
    deltaAuthority += (0.7 * mult_emn_yeni_sag_4);
    deltaSocialTension += (0.6 * mult_emn_yeni_sag_4);
  } }
  { const mult_emn_yeni_sag_5 = getPolicyMult("emn-yeni-sag-5"); if (mult_emn_yeni_sag_5 > 0) {
    // Dur Ara Serbesti
    deltaAuthority += (0.6 * mult_emn_yeni_sag_5);
    deltaStability += (0.3 * mult_emn_yeni_sag_5); // Suç oranı düşebilir
    deltaSocialTension += (0.8 * mult_emn_yeni_sag_5); // Günlük yaşam kısıtlanır
  } }
  { const mult_emn_yeni_sag_6 = getPolicyMult("emn-yeni-sag-6"); if (mult_emn_yeni_sag_6 > 0) {
    // Kitlesel Yüz Tanıma
    deltaAuthority += (1.0 * mult_emn_yeni_sag_6);
    deltaStability += (0.8 * mult_emn_yeni_sag_6);
    deltaSocialTension += (0.9 * mult_emn_yeni_sag_6); // Fişlenme korkusu
  } }
  { const mult_emn_yeni_sag_7 = getPolicyMult("emn-yeni-sag-7"); if (mult_emn_yeni_sag_7 > 0) {
    // Özel Güvenlik Yetki
    deltaAuthority -= (0.3 * mult_emn_yeni_sag_7); // Devlet tekeli kırılır
    deltaStability -= (0.2 * mult_emn_yeni_sag_7); // Gruplar arası çatışma
  } }
  { const mult_emn_yeni_sag_8 = getPolicyMult("emn-yeni-sag-8"); if (mult_emn_yeni_sag_8 > 0) {
    // Yarı Askeri Araç
    deltaAuthority += (0.8 * mult_emn_yeni_sag_8);
    deltaSocialTension += (0.6 * mult_emn_yeni_sag_8);
  } }
  { const mult_emn_yeni_sag_9 = getPolicyMult("emn-yeni-sag-9"); if (mult_emn_yeni_sag_9 > 0) {
    // Silahlı Bekçi
    deltaAuthority += (0.5 * mult_emn_yeni_sag_9);
    deltaCorruption += (0.3 * mult_emn_yeni_sag_9); // Liyakatsiz kadrolaşma
    deltaSocialTension += (0.4 * mult_emn_yeni_sag_9);
  } }
  { const mult_emn_yeni_sag_10 = getPolicyMult("emn-yeni-sag-10"); if (mult_emn_yeni_sag_10 > 0) {
    // Muhbir Ağı
    deltaAuthority += (0.9 * mult_emn_yeni_sag_10);
    deltaCorruption += (0.5 * mult_emn_yeni_sag_10); // İftira artar
    deltaSocialTension += (1.2 * mult_emn_yeni_sag_10); // Toplumsal paranoya
  } }

  // --- Scenario-Based Macro Effects ---
  const currentInterest = prevState.interestRate || 50;
  const currentDebt = prevState.internalDebt || 3500000000000;
  const activeScenarios = getActiveScenariosInfo(prevState);
  const activeScenarioIds = activeScenarios.map((s) => s.id);

  if (activeScenarioIds.includes("debt_crisis")) {
    deltaStability -= ((currentDebt - 4500000000000) / 1000000000000) * 0.5;
    deltaInflation += 0.5;
    deltaGdpGrowth -= 0.5;
    deltaSocialTension += 1.0;
  }
  if (activeScenarioIds.includes("hyperinflation")) {
    deltaInflation += 2.0;
    deltaGdpGrowth -= 0.5;
    deltaUnemployment += 0.2;
    deltaStability -= 1.0;
    deltaSocialTension += 2.0;
    deltaCorruption += 1.0; // Barter, karaborsa
  }
  if (activeScenarioIds.includes("heavy_tax")) {
    deltaGdpGrowth -= 0.8;
    deltaUnemployment += 0.3;
    deltaSocialTension += 0.8;
  }
  if (activeScenarioIds.includes("tax_haven")) {
    deltaGdpGrowth += 1.0;
    deltaInflation += 0.5;
    deltaCorruption += 0.5; // Vergi cenneti olmak denetimi azaltır
  }
  if (activeScenarioIds.includes("austerity")) {
    deltaUnemployment += 1.0;
    deltaGdpGrowth -= 1.5;
    deltaInflation -= 1.5;
    deltaSocialTension += 0.5;
  }
  if (activeScenarioIds.includes("credit_crunch")) {
    deltaUnemployment += 1.5;
    deltaGdpGrowth -= 1.2;
  }
  if (activeScenarioIds.includes("employment_miracle")) {
    deltaInflation += 0.5; // wage pressure
    deltaPublicSupport += 1.0;
    deltaSocialTension -= 1.5;
  }
  if (activeScenarioIds.includes("education_boom")) {
    deltaGdpGrowth += 0.2; // long term structural growth
    deltaCorruption -= 0.5; // Eğitimli nesil liyakat ister
  }
  if (activeScenarioIds.includes("golden_age")) {
    deltaPublicSupport += 1.5;
    deltaStability += 0.5;
    deltaSocialTension -= 2.0;
  }
  if (activeScenarioIds.includes("political_turbulence")) {
    deltaGdpGrowth -= 1.0;
    deltaSocialTension += 1.5;
    deltaAuthority -= 1.0;
  }
  if (activeScenarioIds.includes("social_collapse")) {
    deltaStability -= 1.5;
    deltaGdpGrowth -= 1.5;
    deltaSocialTension += 3.0;
    deltaAuthority -= 2.0;
  }
  if (activeScenarioIds.includes("rural_awakening")) {
    deltaGdpGrowth += 0.5;
    deltaInflation -= 0.5; // Food inflation drops
  }
  if (activeScenarioIds.includes("urban_collapse")) {
    deltaStability -= 1.0;
    deltaInflation += 0.5; // Housing/rent inflation spikes
    deltaSocialTension += 1.0;
  }
  if (activeScenarioIds.includes("brain_drain")) {
    deltaGdpGrowth -= 0.8; // Loss of high-skilled labor
    deltaStability -= 0.5;
    deltaCorruption += 0.5; // Liyakatli kesim gidince çürüme artar
  }

  // Hyperinflation / Low Interest Rate Trap (Not a formal named scenario, but important mechanics)
  if (currentInterest < prevState.inflation - 15) {
    deltaInflation += Math.abs(prevState.inflation - currentInterest) * 0.15;
    deltaGdpGrowth += 0.3;
    deltaStability -= 0.5;
    deltaSocialTension += 0.5;
  }

  const newInflation = Math.max(0, prevState.inflation + deltaInflation);

  // Interest rate dynamics (Merkez Bankası Faizi)
  const cbMode = prevState.centralBankMode || "manual";
  let newInterestRate = currentInterest;

  if (cbMode !== "manual") {
    const riskPremium =
      currentDebt > 6000000000000 ? 15 : currentDebt > 4500000000000 ? 7 : 0;
    let interestRateTarget = currentInterest;

    if (cbMode === "independent") {
      // Rasyonel: Enflasyona, risk primine ve büyümeye bakar
      interestRateTarget =
        newInflation +
        riskPremium +
        (prevState.budget < 0 ? 5 : 0) -
        (prevState.gdpGrowth < 1 ? 5 : 0);
    } else if (cbMode === "growth") {
      // Büyüme odaklı: Faizi her fırsatta düşürür, enflasyonu umursamaz. Hedef tek hane.
      interestRateTarget = 9.0;
    } else if (cbMode === "anti-inflation") {
      // Anti-enflasyon: Faizi her şartta enflasyonun +%10 veya daha üstünde tutar
      interestRateTarget = newInflation + 15 + riskPremium;
    }

    // Merkez bankasının uyum hızı
    let deltaInterestRate = (interestRateTarget - currentInterest) * 0.25;

    // Ani vergi şoklarının piyasa faizine dolaylı yansıması (kredi sıkışması/risk)
    if (cbMode === "independent" || cbMode === "anti-inflation") {
      if (kdvDelta > 5 || otvDelta > 10) {
        deltaInterestRate += 1.5;
      } else if (kdvDelta < -5) {
        deltaInterestRate -= 1.0;
      }
    }

    newInterestRate = Math.max(
      1,
      Math.min(150, currentInterest + deltaInterestRate),
    );
  }

  // --- FAİZİN EKONOMİK ETKİLERİ VE OLASILIKLAR ---
  // %1, %15, %30, %50, %70, %100+ seviyelerine göre rastgele şoklar ve kesin etkiler
  const rand = Math.random();
  let faizSokuInflation = 0;
  let faizSokuGrowth = 0;

  if (newInterestRate <= 5) {
    // Aşırı Düşük Faiz (%1-%5)
    faizSokuGrowth += 1.0; // Ucuz kredi büyümeyi coşturur
    faizSokuInflation += 3.0; // Ama enflasyonu tetikler
    if (rand < 0.8)
      faizSokuInflation += 5.0; // %80 ihtimalle kur/enflasyon patlaması
    else faizSokuGrowth += 0.5; // %20 ihtimalle piyasa mucizevi şekilde krediye doyar
  } else if (newInterestRate > 5 && newInterestRate <= 20) {
    // Düşük Faiz (%5-%20)
    faizSokuGrowth += 0.5;
    faizSokuInflation += 1.5;
    if (rand < 0.6) {
      // %60 ihtimalle kur şoku veya ithalat patlaması
      faizSokuInflation += 2.0;
    }
  } else if (newInterestRate > 40 && newInterestRate <= 60) {
    // Yüksek Faiz (%40-%60)
    faizSokuGrowth -= 0.5;
    faizSokuInflation -= 1.0;
    if (rand < 0.7) {
      // %70 ihtimalle işsizlik ve daralma şoku
      deltaUnemployment += 0.2;
      faizSokuGrowth -= 0.5;
    }
  } else if (newInterestRate > 60 && newInterestRate <= 100) {
    // Çok Yüksek Faiz (%60-%100)
    faizSokuGrowth -= 1.5; // Krediler durdu, ekonomi soğudu
    faizSokuInflation -= 3.0; // Enflasyon hızla kırılıyor
    deltaUnemployment += 0.4;
    if (rand < 0.9) {
      // %90 ihtimalle şirket iflasları (büyüme çakılır)
      faizSokuGrowth -= 1.0;
      deltaUnemployment += 0.3;
    } else {
      // %10 ihtimalle sıcak para girişi (enflasyonu ekstra düşürür)
      faizSokuInflation -= 5.0;
    }
  } else if (newInterestRate > 100) {
    // Hiper Faiz (>%100)
    faizSokuGrowth -= 3.0; // Ekonomi komada
    faizSokuInflation -= 5.0;
    deltaUnemployment += 1.0;
    if (rand < 0.95) {
      // %95 ihtimalle tam çöküş veya borç sarmalı
      faizSokuGrowth -= 2.0;
      deltaStability -= 1.0;
    }
  }

  // Effect injection
  const finalInflation = Math.max(0, newInflation + faizSokuInflation);

  // 1. Negatif/Pozitif Reel Faiz ve Büyüme (GDP) Algoritması Güncellemesi
  // (Panik Tüketim Çarpanı / Panic Consumption Multiplier)
  let panicConsumptionGrowth = 0;
  let tightMonetaryDebuff = 0;
  if (finalInflation > newInterestRate) {
    const realRateDiff = finalInflation - newInterestRate;
    if (finalInflation < 100) {
      // Enflasyondan kaçış öne çekilmiş tüketim yaratır (Suni büyüme/istikrar)
      panicConsumptionGrowth = realRateDiff * 0.15;
    } else {
      // Hiperenflasyon (>%100): Sistem çöker, tedarik zinciri kırılır, büyüme çakılır
      panicConsumptionGrowth = -((finalInflation - 100) * 0.2);
    }
  } else {
    // POZİTİF REEL FAİZ (Sıkı Para Politikası)
    const positiveRealRateDiff = newInterestRate - finalInflation;
    if (positiveRealRateDiff > 0) {
      // Krediler aşırı pahalı, yatırımlar durur, tüketim bıçak gibi kesilir
      tightMonetaryDebuff = -(positiveRealRateDiff * 0.3); // Aggressive debuff
      deltaUnemployment += positiveRealRateDiff * 0.15; // Aggressive unemployment increase
    }
  }

  const rawGrowth =
    prevState.gdpGrowth +
    deltaGdpGrowth +
    faizSokuGrowth +
    panicConsumptionGrowth +
    tightMonetaryDebuff;
  const finalGrowth = Math.max(-15, Math.min(12, rawGrowth)); // Büyüme aşırı uçuk rakamlara gitmesin diye limitliyoruz.

  let rawUnemployment = Math.max(0, prevState.unemployment + deltaUnemployment);
  let finalUnemployment = rawUnemployment;

  // 1. İşsizlik Oranı İçin Üst Sınır (Hard Ceiling/Clamp)
  if (rawUnemployment > 28.0) {
    const excessUnemployment = rawUnemployment - 28.0;
    finalUnemployment = 28.0;
    // The excess goes into stability/support penalty heavily
    deltaStability -= excessUnemployment * 1.5;
    deltaPublicSupport -= excessUnemployment * 2.0;
  }

  // 2. Sosyolojik Değişkenlerin Ekonomiye Bağlanması (Dependency & Decay Function)
  // İşsizlik artışı halk desteğini düşürür
  const unemploymentIncrease = finalUnemployment - prevState.unemployment;
  if (unemploymentIncrease > 0) {
    deltaPublicSupport -= unemploymentIncrease * 1.5;
  }

  // Enflasyon artışı istikrarı düşürür
  const inflationIncrease = finalInflation - prevState.inflation;
  if (inflationIncrease > 0) {
    deltaStability -= inflationIncrease * 0.8;
  }

  // Resesyon (Negatif Büyüme) sürekli halk desteği ve istikrar kanatır
  if (finalGrowth < 0) {
    deltaPublicSupport -= Math.abs(finalGrowth) * 1.2;
    deltaStability -= Math.abs(finalGrowth) * 0.8;
  }

  const inflationNews = generateInflationNews(
    prevState,
    finalInflation,
    deltaInflation + faizSokuInflation,
  );
  const unemploymentNews = generateUnemploymentNews(
    prevState,
    finalUnemployment,
    deltaUnemployment,
  );
  const columnistNews = generateColumnistNews({
    ...prevState,
    inflation: finalInflation,
    unemployment: finalUnemployment,
    gdpGrowth: finalGrowth,
  });

  let news = [...inflationNews, ...unemploymentNews, ...columnistNews];

  const socEffects = calculateSociologyEffects({
    ...prevState,
    inflation: finalInflation,
    gdpGrowth: finalGrowth,
  });
  const statEffects = calculateStatisticsEffects({
    ...prevState,
    inflation: finalInflation,
    gdpGrowth: finalGrowth,
    unemployment: finalUnemployment,
  });

  // Exchange rate logic:
  // Inflation drives it up, interest rate drives it down. Stability drives it down. Money printing causes a shock.
  const currentExchange = prevState.exchangeRate || 30.1;
  let deltaExchange =
    finalInflation * 0.05 -
    (newInterestRate - 50) * 0.02 -
    (Math.max(0, Math.min(100, prevState.stability + deltaStability)) - 50) *
      0.01;
  if (moneyPrinted > 0) {
    // Direct shock to exchange rate: 100 Billion per month adds 0.5 TRY to the exchange rate, on top of inflation effect
    deltaExchange += (moneyPrinted / 100000000000) * 0.5;
  }
  if (
    activeScenarioIds.includes("hyperinflation") ||
    activeScenarioIds.includes("debt_crisis")
  )
    deltaExchange += 1.5;

  // Reserves logic:
  // Exports, budget surplus grow it. Imports, debt spiral drain it.
  const currentReserves =
    prevState.reserves !== undefined ? prevState.reserves : 145.0;
  let swapReserveBoost = 0;
  let loanMonthlyInterestEffects = 0;
  (prevState.treaties || []).forEach((treaty) => {
    if (treaty.isActive && treaty.remainingMonths > 0) {
      if (treaty.type === "financial_swap") {
        swapReserveBoost += 1.0; // Her aktif swap anlaşması rezervlere aylık +1 milyar dolar pozitif etki yapar
      }
      if (treaty.loanAmountUsd && treaty.loanInterestRate) {
        const monthlyInterest =
          (Math.abs(treaty.loanAmountUsd) * (treaty.loanInterestRate / 100)) /
          12;
        if (treaty.type === "financial_borrow") {
          loanMonthlyInterestEffects -= monthlyInterest; // Biz borç aldık, faiz ödüyoruz
        } else if (treaty.type === "financial_lend") {
          loanMonthlyInterestEffects += monthlyInterest; // Biz borç verdik, faiz alıyoruz
        }
      }
    }
  });

  let deltaReserves = swapReserveBoost + loanMonthlyInterestEffects; // "Sihirli Diriliş" fix: No auto-refill based on budget/growth. Only swap boost or explicit policy.
  if (
    activeScenarioIds.includes("hyperinflation") ||
    activeScenarioIds.includes("debt_crisis")
  )
    deltaReserves -= 5.0;

  // Reserve Policy logic
  let reservePolicy = prevState.reservePolicy || "rational";
  let adjustedFinalInflation = finalInflation;
  let adjustedFinalGrowth = finalGrowth;

  // Hard Zero Rule Check
  if (currentReserves <= 0 && reservePolicy === "aggressive_defense") {
    reservePolicy = "free_floating";
    deltaExchange += currentExchange * (0.5 + Math.random() * 0.3); // Ödemeler Dengesi Şoku (%50-%80 artış)
    adjustedFinalInflation += 15.0;
    deltaStability -= 15.0;
    deltaPublicSupport -= 10.0;
    news.push({
      id: `news-reserve-collapse-${Date.now()}`,
      title: "ÖDEMELER DENGESİ ŞOKU!",
      message:
        "Rezervler Tükendi! Kur savunması çöktü, zorunlu serbest dalgalanmaya geçildi. Döviz patladı!",
      type: "error",
    });
  }

  if (reservePolicy === "aggressive_defense") {
    // Kur sabit kalır, rezervler erir (aylık -5 ila -15)
    const defenseCost = 5.0 + Math.random() * 10.0;
    deltaReserves -= defenseCost;
    deltaExchange = Math.min(-0.2, deltaExchange - 1.0); // Kuru baskıla
    adjustedFinalInflation = Math.max(0, finalInflation - 4.0); // Enflasyon geçici baskılanır
    deltaPublicSupport += 1.0;
  } else if (reservePolicy === "exporter") {
    // Piyasaya TL sürüp döviz toplar (aylık +3 ila +8)
    deltaReserves += 3.0 + Math.random() * 5.0;
    deltaExchange += 1.5 + Math.random() * 1.5; // Kur düzenli yükselir
    adjustedFinalGrowth += 1.5; // İhracat artar, büyüme pozitif
    adjustedFinalInflation += 2.0; // İthal mallar pahalılaştığı için enflasyon artar
  } else if (reservePolicy === "free_floating") {
    // Rezerv sabit (Sadece swap vs etkiler), kur faiz ve enflasyona göre dalgalanır
    // Faiz yüksekse kur düşer, faiz düşükse uçar
    deltaExchange +=
      (adjustedFinalInflation - newInterestRate) * 0.05 +
      (Math.random() * 0.5 - 0.25);
  } else if (reservePolicy === "rational") {
    // Bağımsız Rasyonel Yönetim
    deltaStability += 2.0; // Güven artar
    deltaReserves += 1.0 + Math.random() * 2.0; // Yabancı sermaye girişiyle sağlıklı rezerv artışı
  } else if (reservePolicy === "manual") {
    // Tamamen Manuel Yönetim
    deltaStability -= 3.0; // Güven çöker
    deltaCorruption += 5.0; // Kurumsal Bütünlük hızla çöker
    deltaReserves -= 8.0 + Math.random() * 8.0; // Yabancı kaçışı ve arka kapı satışları (Agresiften daha hızlı erir)
    deltaExchange += 0.5; // Kur hafif artar ama patlamaya hazırlanır
    adjustedFinalInflation += 3.0; // Hiperenflasyon zemini

    const intervention = prevState.manualReserveIntervention || 0;
    if (intervention > 0) {
      deltaExchange += intervention * 0.1;
      adjustedFinalGrowth += intervention * 0.05;
      adjustedFinalInflation += intervention * 0.1;
    } else if (intervention < 0) {
      deltaExchange += intervention * 0.15;
      adjustedFinalInflation += intervention * 0.1;
      deltaPublicSupport -= intervention * 0.1;
    }
  }

  // 3. Emisyon (Para Basma) ve Enflasyon Zemin Değeri (Floor Value)
  if (moneyPrinted > 0) {
    const printingRatio = moneyPrinted / 100000000000; // 1 birim = Aylık 100 Milyar TL basım
    const inflationFloor = 10.0 + printingRatio * 30.0;
    // Karşılıksız para basılıyorsa enflasyon hiçbir politikanın indiremeyeceği matematiksel bir tabana (floor) oturur.
    adjustedFinalInflation = Math.max(adjustedFinalInflation, inflationFloor);
  }

  const newExchangeRate = Math.max(1.0, currentExchange + deltaExchange);
  let newReserves = currentReserves + deltaReserves;

  // 2. GSYH (Milli Gelir) Gerçek Büyüme Çarpanı (Reel Küçülme Düzeltmesi)
  const prevGdp = prevState.gdp || 35000000000000;
  // Sadece Reel Büyüme Oranı (aylık)
  const monthlyRealGrowthRate = adjustedFinalGrowth / 100 / 12;

  // Adım 1: Her döngüde TL bazındaki GSYH değerini al ve üzerine sadece reel büyüme/küçülme oranını uygula.
  // (Enflasyon şişkinliği eklenmiyor)
  const newGdp = prevGdp * (1 + monthlyRealGrowthRate);

  const pop = 85000000; // Nüfus sabit

  // Adım 2: Daraltılmış/Gerçek TL hacmini güncel döviz kuruna bölerek USD GSYH bul.
  const newGdpPerCapita = newGdp / newExchangeRate / pop;

  // Update Price Index (Nominal Endeksleme)
  const currentPriceIndex = prevState.priceIndex || 1.0;
  const newPriceIndex =
    currentPriceIndex * (1 + adjustedFinalInflation / 100 / 12);

  let expiredLoanPrincipalToPay = 0;
  let expiredLoanPrincipalToReceive = 0;
  let expiredSwapUsdToPay = 0;
  let expiredSwapTryToReceive = 0;

  // Update Treaties durations
  let updatedTreaties = activeTreaties.map((t) => {
    if (t.isActive && !t.isIndefinite && t.remainingMonths > 0) {
      const newRemaining = t.remainingMonths - 1;

      if (newRemaining === 3) {
        news.push({
          id: `news-treaty-expiring-${t.id}-${Date.now()}`,
          title: `DİKKAT: Anlaşma Sona Eriyor (${t.name})`,
          message: `${t.name} anlaşmasının bitmesine 3 ay kaldı. Eğer uzatmak istiyorsanız, lütfen dışişleri panelinden yeniden müzakere edin.`,
          type: "warning",
          date: prevState.currentDate,
          sentiment: "negative",
          impact: "medium",
          source: "Dışişleri Bakanlığı",
        });
      }

      if (newRemaining === 0) {
        news.push({
          id: `news-treaty-expired-${t.id}-${Date.now()}`,
          title: `Anlaşma Sona Erdi: ${t.name}`,
          message: `${t.name} anlaşmasının süresi resmen doldu ve yürürlükten kalktı.`,
          type: "error",
          date: prevState.currentDate,
          sentiment: "negative",
          impact: "medium",
          source: "Dışişleri",
        });

        if (t.type === "financial_borrow" && t.loanAmountUsd) {
          expiredLoanPrincipalToPay += Math.abs(t.loanAmountUsd);
          news.push({
            id: `news-loan-payback-${t.id}-${Date.now()}`,
            title: `Dış Borç Geri Ödemesi: ${t.name}`,
            message: `${t.name} kapsamındaki $${Math.abs(t.loanAmountUsd)} Milyar tutarındaki ana para rezervlerden ödendi.`,
            type: "warning",
            date: prevState.currentDate,
            sentiment: "negative",
            impact: "high",
            source: "Hazine",
          });
        } else if (t.type === "financial_lend" && t.loanAmountUsd) {
          expiredLoanPrincipalToReceive += Math.abs(t.loanAmountUsd);
          news.push({
            id: `news-loan-receive-${t.id}-${Date.now()}`,
            title: `Borç Tahsilatı: ${t.name}`,
            message: `${t.name} kapsamındaki $${Math.abs(t.loanAmountUsd)} Milyar tutarındaki borç ana parası kasaya girdi.`,
            type: "success",
            date: prevState.currentDate,
            sentiment: "positive",
            impact: "high",
            source: "Hazine",
          });
        } else if (
          t.type === "financial_swap" &&
          t.swapAmountUsd &&
          t.swapAmountTry
        ) {
          expiredSwapUsdToPay += t.swapAmountUsd;
          expiredSwapTryToReceive += t.swapAmountTry;
          news.push({
            id: `news-swap-expire-${t.id}-${Date.now()}`,
            title: `Swap Anlaşması Sona Erdi: ${t.name}`,
            message: `${t.name} kapsamındaki $${t.swapAmountUsd} Milyar swap iade edildi, karşılığında ${t.swapAmountTry} Milyar TL geri alındı.`,
            type: "warning",
            date: prevState.currentDate,
            sentiment: "negative",
            impact: "high",
            source: "Merkez Bankası",
          });
        }

        return { ...t, remainingMonths: 0, isActive: false };
      }

      return { ...t, remainingMonths: newRemaining };
    }
    return t;
  });

  // Helper to clamp max change per turn to +/- 5
  const clampChange = (prev: number, next: number, maxChange: number = 5) => {
    return Math.max(prev - maxChange, Math.min(prev + maxChange, next));
  };

  const finalPublicSupport = clampChange(
    prevState.publicSupport,
    Math.max(0, Math.min(100, prevState.publicSupport + deltaPublicSupport)),
  );

  if (finalUnemployment > 10.0) {
    deltaStability -= (finalUnemployment - 10.0) * 1.5;
  }
  if (finalUnemployment > 20.0) {
    const crisisU = finalUnemployment - 20.0;
    deltaStability -= crisisU * crisisU * 0.5;
  }
  if (adjustedFinalGrowth < 0) {
    deltaStability -= Math.abs(adjustedFinalGrowth) * 1.5;
  }

  const actualInflationChange = adjustedFinalInflation - prevState.inflation;
  const actualUnemploymentChange = finalUnemployment - prevState.unemployment;

  if (actualInflationChange < 0 && actualUnemploymentChange > 0.5) {
    deltaStability -= actualUnemploymentChange * 3.0;
  }

  let rawStability = Math.max(
    0,
    Math.min(100, prevState.stability + deltaStability),
  );
  const maxStabilityCap = finalPublicSupport + 20.0;
  const finalStability = clampChange(
    prevState.stability,
    Math.min(rawStability, maxStabilityCap),
  );

  const finalCorruption = clampChange(
    prevState.corruption || 45,
    Math.max(0, Math.min(100, (prevState.corruption || 45) + deltaCorruption)),
  );
  const finalSocialTension = clampChange(
    prevState.socialTension || 60,
    Math.max(
      0,
      Math.min(100, (prevState.socialTension || 60) + deltaSocialTension),
    ),
  );
  const finalAuthority = clampChange(
    prevState.authority || 55,
    Math.max(0, Math.min(100, (prevState.authority || 55) + deltaAuthority)),
  );

  // --- External Debt Mechanics (Cari Açık / Fazla, Refinansman, Mega Projeler) ---
  let monthlyTradeBalance = -3.0; // Base deficit
  // Exchange rate effect: Devalued TRY improves exports
  monthlyTradeBalance += ((prevState.exchangeRate || 30.1) - 30.1) * 0.1;
  // Growth effect: High growth increases imports
  monthlyTradeBalance -= (prevState.gdpGrowth - 3.0) * 0.3;

  // Austerity / Shrinkage Mechanics (İthalat Daralması)
  if (prevState.gdpGrowth < 0) {
    monthlyTradeBalance += Math.abs(prevState.gdpGrowth) * 0.5;
  }
  if (activeScenarioIds.includes("austerity")) {
    monthlyTradeBalance += 2.0;
  }

  // Mevcut Ekonomi Politikaları İhracat Etkileri
  { const mult_eko_mevcut_3 = getPolicyMult("eko-mevcut-3"); if (mult_eko_mevcut_3 > 0) {
    // İhracat Reeskont
    monthlyTradeBalance += (0.5 * mult_eko_mevcut_3);
  } }
  { const mult_eko_mevcut_9 = getPolicyMult("eko-mevcut-9"); if (mult_eko_mevcut_9 > 0) {
    // Döviz Kazandırıcı Hizmet
    monthlyTradeBalance += (0.5 * mult_eko_mevcut_9);
  } }

  // Yeni Ekonomi Politikaları Dış Ticaret Etkileri
  { const mult_eko_yeni_sol_9 = getPolicyMult("eko-yeni-sol-9"); if (mult_eko_yeni_sol_9 > 0) {
    // Korumacı Gümrük
    monthlyTradeBalance += (1.5 * mult_eko_yeni_sol_9); // İthalat azalır
  } }
  { const mult_eko_yeni_karma_10 = getPolicyMult("eko-yeni-karma-10"); if (mult_eko_yeni_karma_10 > 0) {
    // Tech Visa
    monthlyTradeBalance += (0.3 * mult_eko_yeni_karma_10); // Hizmet ihracatı
  } }
  { const mult_eko_yeni_sag_5 = getPolicyMult("eko-yeni-sag-5"); if (mult_eko_yeni_sag_5 > 0) {
    // Tam Dalgalı Kur
    monthlyTradeBalance += (0.5 * mult_eko_yeni_sag_5); // İhracat rekabeti
  } }

  let externalDebtUsd = prevState.externalDebt || 500.0;

  { const mult_eko_yeni_sag_10 = getPolicyMult("eko-yeni-sag-10"); if (mult_eko_yeni_sag_10 > 0) {
    // TVF Halka Arz
    newReserves += (2.0 * mult_eko_yeni_sag_10); // Aylık 2 Milyar Dolar döviz girişi
  } }
  { const mult_eko_yeni_sag_1 = getPolicyMult("eko-yeni-sag-1"); if (mult_eko_yeni_sag_1 > 0) {
    // Yabancı Mülkiyet (Golden Visa)
    newReserves += (1.0 * mult_eko_yeni_sag_1); // Aylık 1 Milyar Dolar döviz girişi
  } }

  let updatedBudget = prevState.budget + extraBudgetDelta;
  newReserves += extraReservesDelta;

  // Apply expired loan principals
  if (expiredLoanPrincipalToPay > 0) {
    newReserves -= expiredLoanPrincipalToPay;
    externalDebtUsd = Math.max(0, externalDebtUsd - expiredLoanPrincipalToPay);
    updatedBudget -=
      expiredLoanPrincipalToPay * newExchangeRate * 1_000_000_000;
  }
  if (expiredLoanPrincipalToReceive > 0) {
    newReserves += expiredLoanPrincipalToReceive;
    updatedBudget +=
      expiredLoanPrincipalToReceive * newExchangeRate * 1_000_000_000;
  }
  if (expiredSwapUsdToPay > 0) {
    newReserves -= expiredSwapUsdToPay;
  }
  if (expiredSwapTryToReceive > 0) {
    updatedBudget += expiredSwapTryToReceive * 1_000_000_000;
  }

  // Cari Açık -> Dış Borca Eklenir, Cari Fazla -> Rezervlere Eklenir
  if (monthlyTradeBalance < 0) {
    externalDebtUsd += Math.abs(monthlyTradeBalance);
  } else {
    newReserves += monthlyTradeBalance; // Cari fazla her ay rezervlere eklenir
  }

  // Refinansman Maliyeti (Vadesi Gelen Dış Borç)
  const currentCds = prevState.cdsScore || 450.0;
  const currentExternalInterestRate = getExternalInterestRate(currentCds);

  // Calculate how much of the external debt is from specific treaties to avoid double-charging interest
  let treatyExternalDebtUsd = 0;
  (prevState.treaties || []).forEach((treaty) => {
    if (
      treaty.isActive &&
      treaty.type === "financial_borrow" &&
      treaty.loanAmountUsd
    ) {
      treatyExternalDebtUsd += Math.abs(treaty.loanAmountUsd);
    }
  });

  const marketExternalDebtUsd = Math.max(
    0,
    externalDebtUsd - treatyExternalDebtUsd,
  );
  const monthlyExternalInterestUsd =
    (marketExternalDebtUsd * (currentExternalInterestRate / 100)) / 12;

  if (newReserves < 20) {
    // Kasada döviz yok -> Borcu borçla çevir (Toplam Dış Borca ekle)
    externalDebtUsd += monthlyExternalInterestUsd;
  } else {
    // Kasada döviz var -> Merkez Bankası rezervlerinden ödenir
    newReserves -= monthlyExternalInterestUsd;
  }

  // Döviz Garantili Altyapı Projeleri
  const altSaglikHastaneler = subBudgets["saglik"]?.["sehir_hastane"] ?? 100;
  const altUlasimOtoyol = subBudgets["ulastirma"]?.["otoyol_garanti"] ?? 100;
  if (altSaglikHastaneler > 120) {
    externalDebtUsd += (altSaglikHastaneler - 120) * 0.05;
  }
  if (altUlasimOtoyol > 120) {
    externalDebtUsd += (altUlasimOtoyol - 120) * 0.05;
  }

  // Kur Baskılama Maliyeti
  if (reservePolicy === "aggressive_defense" && newReserves < 30) {
    externalDebtUsd += 2.0; // Gizli arka kapı borçlanmaları
  }

  let deltaCds = 0;
  if (reservePolicy === "manual")
    deltaCds += 50; // Kredi notu çöp seviyesine iner
  else if (reservePolicy === "rational")
    deltaCds -= 30; // Dış borçlanma faizleri düşer
  else if (reservePolicy === "free_floating") deltaCds -= 15;
  else if (reservePolicy === "aggressive_defense") deltaCds += 15;

  if (prevState.inflation > 20) {
    deltaCds += (prevState.inflation - 20) * 0.5;
  }
  if (prevState.stability < 40) deltaCds += 10;
  if (prevState.publicSupport < 30) deltaCds += 10;

  if (newReserves < 40 && newReserves >= 0) {
    deltaCds += (40 - newReserves) * 5;
  } else if (newReserves < 0) {
    // Eksi Rezerv Krizi: Sistem rezervleri otomatik doldurmaz.
    // Dış borç faizleri (CDS) katlanır, kur krizi başlar.
    deltaCds += Math.abs(newReserves) * 20;
    deltaExchange += Math.abs(newReserves) * 0.5; // Dev kur şoku
    adjustedFinalInflation += Math.abs(newReserves) * 2.0;
    deltaStability -= Math.abs(newReserves) * 1.0;
  } else if (newReserves > 100) {
    deltaCds -= (newReserves - 100) * 0.5;
  }

  let finalCdsScore = Math.max(
    100,
    Math.min(1000, (prevState.cdsScore || 450) + deltaCds),
  );

  let isDefault = false;
  let finalExchangeRate = newExchangeRate;
  let finalFinalInflation = adjustedFinalInflation;

  let gdpUsd = newGdp / finalExchangeRate / 1000000000;

  if (
    (finalCdsScore >= 900 && newReserves <= 10) ||
    (externalDebtUsd > gdpUsd * 0.8 && newReserves <= 0)
  ) {
    isDefault = true;
    finalExchangeRate = finalExchangeRate * 2.5; // 150% jump
    finalFinalInflation += 40;
    deltaStability -= 40;
    deltaSocialTension += 40;
    deltaCorruption += 20;

    externalDebtUsd = externalDebtUsd * 0.7; // 30% Haircut
    finalCdsScore = 1000; // Uluslararası Kredi Notu sıfırlanmalı (en kötü not)
    adjustedFinalGrowth = -20.0; // Büyüme %-20 kilit

    // Swap iptali
    updatedTreaties = updatedTreaties.map((t) => {
      if (t.type === "financial_swap" && t.isActive) {
        return { ...t, isActive: false };
      }
      return t;
    });

    news.push({
      id: `news-default-${Date.now()}`,
      title: `TEMERRÜT: Devlet İflas Etti!`,
      message: `Dış borç ödemeleri durduruldu. Ülke uluslararası piyasalarda temerrüde düştü. Dış borcun bir kısmı yeniden yapılandırma (Haircut) ile silindi ancak kredi notu çöktü, ithalat durdu ve büyüme çakıldı! Tüm swap anlaşmaları iptal edildi.`,
      type: "error",
      impact: "high",
      sentiment: "negative",
      source: "Ekonomi Bakanlığı",
    });
  }

  let gameOver = prevState.gameOver || false;
  let gameOverReason = prevState.gameOverReason;

  // Şimdilik game over kapalı
  /*
  if (finalPublicSupport <= 0) {
      gameOver = true;
      gameOverReason = "Halk Desteği sıfıra indi! Dev halk protestoları ve erken seçim çağrıları sonucunda hükümet düştü.";
  } else if (finalStability <= 0) {
      gameOver = true;
      gameOverReason = "Ülkedeki İstikrar tamamen çöktü! Ekonomik kriz, sokak olayları ve genel kaos nedeniyle yönetim istifa etmek zorunda kaldı.";
  }
  */

  if (socEffects && socEffects.sociology) {
    Object.entries(extraSociologyDelta).forEach(([k, v]) => {
      (socEffects.sociology as any)[k] = Math.max(0, ((socEffects.sociology as any)[k] || 0) + v);
    });
  }
  if (socEffects && socEffects.psychology) {
    Object.entries(extraPsychologyDelta).forEach(([k, v]) => {
      (socEffects.psychology as any)[k] = Math.max(0, Math.min(100, ((socEffects.psychology as any)[k] || 0) + v));
    });
  }

  // Calculate Market Data
  const prevMarketData = prevState.marketData || {
    bist100: 9500,
    sp500: 5100,
    goldOunceUsd: 2050,
    euroRate: (prevState.exchangeRate || 30.1) * 1.08,
  };

  let bistGrowthNominal = (finalFinalInflation / 12) / 100;
  bistGrowthNominal += (adjustedFinalGrowth / 12) / 100;
  bistGrowthNominal += (finalStability - 50) * 0.0005;
  bistGrowthNominal -= ((newInterestRate - 25) / 100) * 0.01;
  bistGrowthNominal -= ((finalCdsScore - 300) / 100) * 0.005;
  bistGrowthNominal += (Math.random() - 0.5) * 0.03; 
  let newBist100 = Math.max(100, prevMarketData.bist100 * (1 + bistGrowthNominal));

  let sp500Growth = 0.006 + (Math.random() - 0.5) * 0.02;
  let newSp500 = Math.max(100, prevMarketData.sp500 * (1 + sp500Growth));

  let goldGrowth = 0.003 + (Math.random() - 0.5) * 0.04;
  let newGoldOunceUsd = Math.max(100, prevMarketData.goldOunceUsd * (1 + goldGrowth));

  let eurUsd = 1.08 + (Math.random() - 0.5) * 0.05;
  let newEuroRate = parseFloat((finalExchangeRate * eurUsd).toFixed(2));

  return {
    gradualEffects: updatedGradualEffects,
    inflation: finalFinalInflation,
    unemployment: finalUnemployment,
    gdpGrowth: adjustedFinalGrowth,
    gdp: newGdp,
    gdpPerCapita: newGdpPerCapita,
    priceIndex: newPriceIndex,
    budget: updatedBudget,
    interestRate: parseFloat(newInterestRate.toFixed(2)),
    exchangeRate: parseFloat(finalExchangeRate.toFixed(2)),
    reserves: parseFloat(newReserves.toFixed(2)),
    marketData: {
      bist100: Math.floor(newBist100),
      sp500: Math.floor(newSp500),
      goldOunceUsd: parseFloat(newGoldOunceUsd.toFixed(2)),
      euroRate: newEuroRate,
    },
    activeScenarios: activeScenarioIds,
    publicSupport: finalPublicSupport,
    stability: finalStability,
    corruption: finalCorruption,
    socialTension: finalSocialTension,
    authority: finalAuthority,
    cdsScore: finalCdsScore,
    externalDebt: parseFloat(externalDebtUsd.toFixed(2)),
    ...socEffects,
    ...statEffects,
    notifications: news,
    treaties: updatedTreaties,
    reservePolicy: reservePolicy,
    manualReserveIntervention: 0,
    gameOver,
    gameOverReason,
  };
}
