import React from "react";
import { GameState } from "../types";
import {
  Landmark,
  MapPin,
  TrendingUp,
  BookOpen,
  Settings,
  Menu,
  Bell,
  Search,
  LayoutDashboard,
  ChevronRight,
  X,
} from "lucide-react";
import { DashboardView } from "./DashboardView";
import { NewsView } from "./NewsView";
import { EconomyView } from "./EconomyView";
import { EconomyHubView } from "./EconomyHubView";
import { ParliamentView } from "./ParliamentView";
import { CitiesView } from "./CitiesView";
import { TaxesView } from "./TaxesView";
import { BudgetsView } from "./BudgetsView";
import { CabinetView } from "./CabinetView";
import { ForeignPolicyView } from "./ForeignPolicyView";
import { StatisticsView } from "./StatisticsView";
import { PartyView } from "./PartyView";
import YearlyDecisionsModal from "./YearlyDecisionsModal";
import { ElectionModal } from "./ElectionModal";
import { SettingsModal } from "./SettingsModal";
import { PARTY_STRUCTURES } from "../data/partyStructures";
import { Users, Calculator, Globe, FileWarning, BarChart, Newspaper, Flag } from "lucide-react";
import { initialPolicies, getPolicyCost } from "../data/policies";
import { initialTaxes } from "../data/taxes";
import {
  calculateTaxRevenue,
  calculateMinistryBudgets,
} from "../utils/taxesUtils";
import {
  calculateMonthlyEffects,
  getExternalInterestRate,
} from "../game/engine";
import {
  generateWorkerNewspaperNews,
  generateDoguNewspaperNews,
} from "../game/newsGenerators";
import { generatePersonnelNews, generateProjectCompletionNews } from "../game/personnelNews";
import { getEventMinisterId, getMinisterChoiceForEvent, applyEventChoice } from "../utils/eventUtils";
import { CRISIS_EVENTS } from "../data/crisisEvents";
import { getTuikSurveys } from "../utils/tuikSurveys";
import { TR_CITIES, MINISTRY_STRUCTURES, MUNICIPAL_STRUCTURES } from "../data/ministryProjects";
import { getCityCapacity, generateCityData } from "../utils/cityDataGenerator";
import { calculateEmploymentImpact } from "../utils/employmentEngine";
import { topHoldings } from "../data/privateSector";

interface LayoutProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

export function Layout({ state, setState }: LayoutProps) {
  const [showSettings, setShowSettings] = React.useState(false);
  
  if (state.gameOver) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-xl w-full bg-slate-900 border border-red-900/50 rounded-2xl p-8 text-center shadow-2xl shadow-red-900/20">
          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileWarning size={40} className="text-red-500" />
          </div>
          <h1 className="text-4xl font-black text-white mb-2 uppercase tracking-widest">Oyun Bitti</h1>
          <h2 className="text-xl text-red-400 font-bold mb-6 uppercase tracking-wider">Hükümet Düştü</h2>
          
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 mb-8">
            <p className="text-slate-300 leading-relaxed text-lg">
              {state.gameOverReason || "Ülke yönetilemez hale geldi veya seçimleri kaybettiniz."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8 text-left">
             <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-sm text-slate-400 mb-1">Final Enflasyon</p>
                <p className="text-2xl font-bold text-red-400">%{state.inflation.toFixed(1)}</p>
             </div>
             <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-sm text-slate-400 mb-1">Final İşsizlik</p>
                <p className="text-2xl font-bold text-red-400">%{state.unemployment.toFixed(1)}</p>
             </div>
             <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-sm text-slate-400 mb-1">Halk Desteği</p>
                <p className="text-2xl font-bold text-amber-400">%{state.publicSupport.toFixed(1)}</p>
             </div>
             <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-sm text-slate-400 mb-1">İstikrar</p>
                <p className="text-2xl font-bold text-amber-400">%{state.stability.toFixed(1)}</p>
             </div>
          </div>

          <button 
            onClick={() => window.location.reload()}
            className="w-full py-4 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold uppercase tracking-widest transition-colors"
          >
            Yeniden Başla
          </button>
        </div>
      </div>
    );
  }

  const handleAdvanceTime = () => {
    setState((stateAtStart) => {
      let prev = { ...stateAtStart };
      
      // Process pending choices first
      if (prev.activeEventIds && prev.activeEventIds.length > 0) {
        // Need to iterate safely because applyEventChoice removes processed IDs
        const currentActive = [...prev.activeEventIds];
        currentActive.forEach(eventId => {
           const ev = CRISIS_EVENTS[eventId];
           if (!ev) return;
           
           let chosenId = prev.selectedEventChoices?.[eventId];
           
           if (!chosenId) {
             const minId = getEventMinisterId(eventId);
             if (minId) {
               const delegation = prev.ministryDelegation?.[minId];
               const settings = prev.ministryDelegationSettings?.[minId];
               if (delegation === 'full' || (delegation === 'partial' && settings?.eventAuthority === 'minister')) {
                 chosenId = getMinisterChoiceForEvent(eventId) || undefined;
               }
             }
           }
           
           if (chosenId) {
             const choice = ev.choices.find((c: any) => c.id === chosenId);
             if (choice) {
               prev = applyEventChoice(prev, choice, eventId);
             }
           }
        });
      }

      const newDate = new Date(prev.currentDate);
      newDate.setMonth(newDate.getMonth() + 1);
      
      let currentPriceIndex = prev.priceIndex || 1.0;
      if (newDate.getMonth() === 0 && newDate.getFullYear() >= 2027) {
        currentPriceIndex = currentPriceIndex * (1 + ((prev.inflation || 65) / 100));
      }

      const newImplementedIds = [...prev.implementedPolicyIds];
      const newImplementedDates = { ...(prev.implementedPolicyDates || {}) };
      const newNotifications = [...prev.notifications];
      let newInboxMails = [...(prev.inboxMails || [])];

      const newActivePolicies: any[] = [];

      // Calculate Monthly Finances
      const taxResults = calculateTaxRevenue(prev.taxRates || {}, prev);
      // Endeksleme: Vergi gelirleri enflasyon oranında artar
      const totalYearlyRevenue =
        taxResults.totalYearlyRevenue * currentPriceIndex;

      const { totalMinistryMonthlyCost, allocatedBudgets, monthlyBudgets, subBudgetsAmounts } = calculateMinistryBudgets(
        prev,
        totalYearlyRevenue,
      ); // Bakanlık bütçeleri gelire oranlı olduğu için otomatik endekslenir

      let newReserves = prev.reserves !== undefined ? prev.reserves : 145.0;
      let newExternalDebt = prev.externalDebt || 500.0;

      if (
        newImplementedIds.includes("eko-1") &&
        !prev.implementedPolicyIds.includes("eko-1")
      ) {
        newReserves += 15.0;
        newExternalDebt = Math.max(0, newExternalDebt - 15.0);
      }

      let monthlyTaxRevenue = totalYearlyRevenue / 12;
      if (prev.implementedPolicyIds.includes("eko-1")) {
        monthlyTaxRevenue *= 0.9; // Özelleştirme nedeniyle devletin aylık gelirleri kalıcı olarak %10 azalır
      }
      // Endeksleme: Politika giderleri/gelirleri de enflasyon oranında artar
      let rawMonthlyPolicyExpense = 0;
      let rawMonthlyPolicyIncome = 0;

      if (newImplementedIds) {
        newImplementedIds.forEach(id => {
          if (id.startsWith('tax-')) return;
          const pol = initialPolicies.find((p) => p.id === id);
          if (pol?.costType === "Tek Seferlik") return;
          const baseCost = (getPolicyCost(id) * currentPriceIndex) / 12;
          const fundingRatio = (prev.policyFundingLevels?.[id] ?? 100) / 100;
          const cost = baseCost * fundingRatio;
          if (cost > 0) {
            rawMonthlyPolicyExpense += cost;
          } else {
            rawMonthlyPolicyIncome += Math.abs(cost);
          }
        });
      }

      const policyExpense = rawMonthlyPolicyExpense * currentPriceIndex;
      const policyIncome = rawMonthlyPolicyIncome * currentPriceIndex;

      const monthlyInterestExpense =
        (prev.internalDebt * (prev.interestRate / 100)) / 12;

      const currentCds = prev.cdsScore || 450.0;
      const externalInterestRate = getExternalInterestRate(currentCds);
      // Calculate how much of the external debt is from specific treaties to avoid double-charging interest
      let treatyExternalDebtUsd = 0;
      let treatyMonthlyInterestUsd = 0;
      (prev.treaties || []).forEach((treaty) => {
        if (
          treaty.isActive &&
          treaty.type === "financial_borrow" &&
          treaty.loanAmountUsd
        ) {
          treatyExternalDebtUsd += Math.abs(treaty.loanAmountUsd);
          if (treaty.loanInterestRate) {
            treatyMonthlyInterestUsd +=
              (Math.abs(treaty.loanAmountUsd) *
                (treaty.loanInterestRate / 100)) /
              12;
          }
        } else if (
          treaty.isActive &&
          treaty.type === "financial_lend" &&
          treaty.loanAmountUsd
        ) {
          if (treaty.loanInterestRate) {
            treatyMonthlyInterestUsd -=
              (Math.abs(treaty.loanAmountUsd) *
                (treaty.loanInterestRate / 100)) /
              12;
          }
        }
      });

      const marketExternalDebtUsd = Math.max(
        0,
        newExternalDebt - treatyExternalDebtUsd,
      );
      const marketExternalDebtTry =
        marketExternalDebtUsd * 1_000_000_000 * (prev.exchangeRate || 30.1);
      const treatyMonthlyInterestTry =
        treatyMonthlyInterestUsd * 1_000_000_000 * (prev.exchangeRate || 30.1);

      let monthlyExternalInterestExpense = 0;
      if (newReserves >= 20 && currentCds < 900) {
        monthlyExternalInterestExpense =
          (marketExternalDebtTry * (externalInterestRate / 100)) / 12 +
          treatyMonthlyInterestTry;
      }

      const moneyPrinted = prev.monthlyMoneyPrinting ?? 0;

      const newMinistryProjects: Record<string, any[]> = {};
      Object.keys(prev.ministryProjects || {}).forEach(minId => {
        newMinistryProjects[minId] = (prev.ministryProjects![minId] || []).map(p => ({...p}));
      });
      
      let aggregatedProjectEffects: any = {
        publicSupport: 0,
        gdpGrowth: 0,
        inflation: 0,
        unemployment: 0,
        stability: 0,
        socialTension: 0,
        corruption: 0,
        authority: 0,
        taxComplianceRate: 0,
        shadowEconomySize: 0,
        sociology: {
          birthRate: 0, womenEmployment: 0, traditionalMarriageRate: 0, divorceRate: 0, avgHouseholdSize: 0, ruralPopulation: 0,
          educationLevels: { middleSchoolAndBelow: 0, highSchool: 0, university: 0 }
        },
        psychology: {
          generalHappiness: 0, futureHope: 0, stressLevel: 0, politicalPolarization: 0, trustInJustice: 0, youthAnxiety: 0, socialMediaAddiction: 0
        }
      };

      const newLastTurnMultipliers: Record<string, Record<string, number>> = {};
      const personnelCategories = ['personel', 'ogretmen', 'polis_jandarma', 'doktor', 'askeri_personel'];

      Object.keys(prev.ministers || {}).forEach(minId => {
        newLastTurnMultipliers[minId] = { ...(prev.subBudgetMultipliers?.[minId] || {}) };
        
        personnelCategories.forEach(cat => {
           const currentMult = prev.subBudgetMultipliers?.[minId]?.[cat];
           const lastMult = prev.lastTurnMultipliers?.[minId]?.[cat];
           
           if (currentMult !== undefined && lastMult !== undefined && currentMult !== lastMult) {
              if (currentMult < lastMult) {
                 newNotifications.push(generatePersonnelNews(minId, prev.ministers[minId].name, 'decrease'));
                 aggregatedProjectEffects.unemployment += (lastMult - currentMult) * 0.05;
              } else if (currentMult > lastMult) {
                 newNotifications.push(generatePersonnelNews(minId, prev.ministers[minId].name, 'increase'));
                 aggregatedProjectEffects.unemployment -= (currentMult - lastMult) * 0.03;
              }
           }
        });

        if (!newMinistryProjects[minId]) {
          newMinistryProjects[minId] = [];
        }
        
        const projects = newMinistryProjects[minId];
        
        let currentProjectCost = 0;
        projects.forEach(p => {
          if (p.status === 'active') {
            currentProjectCost += p.budget / (p.duration || 1);
          }
        });

        const projelerYearly = subBudgetsAmounts[minId]?.['projeler'] || 0;
        const projelerMonthly = projelerYearly / 12;
        const availableBudgetForProjects = projelerMonthly - currentProjectCost;
        
        // Auto-create logic based on delegation
        const delegation = prev.ministryDelegation?.[minId] || 'full';
        const settings = prev.ministryDelegationSettings?.[minId] || { partialThreshold: 1000000000, fullAggressiveness: 'auto' };
        
        let targetBudgetRatio = 1.0; // auto
        if (delegation === 'full') {
          if (settings.fullAggressiveness === 'low') targetBudgetRatio = 0.25;
          else if (settings.fullAggressiveness === 'medium') targetBudgetRatio = 0.50;
          else if (settings.fullAggressiveness === 'high') targetBudgetRatio = 1.0;
        }

        const currentCostRatio = currentProjectCost / (projelerMonthly || 1);
        const ministerCompetence = prev.ministers?.[minId]?.stats?.competence || 50;
        const competenceMultiplier = ministerCompetence / 50;
        
        if (currentCostRatio < targetBudgetRatio && Math.random() < 0.3 * competenceMultiplier) {
          const availableStructures = MINISTRY_STRUCTURES[minId] || [];
          if (availableStructures.length > 0) {
            const randomStruct = availableStructures[Math.floor(Math.random() * availableStructures.length)];
            const randomCity = TR_CITIES[Math.floor(Math.random() * TR_CITIES.length)];
            
            let targetLevel = 1;
            let isUpgrade = false;
            
            if (randomStruct.maxLevel && randomStruct.maxLevel > 1) {
              const cityObj = { name: randomCity, plateNumber: TR_CITIES.indexOf(randomCity) + 1 };
              const cityData = generateCityData(cityObj as any, prev);
              const possibleUpgrades = [];
              for (let lvl = 1; lvl < randomStruct.maxLevel; lvl++) {
                const lvlName = randomStruct.levelNames?.[lvl - 1] || `${randomStruct.name} (Seviye ${lvl})`;
                for (const min of cityData.completedStructuresByMinistry) {
                  const found = min.structures.find(s => s.name === lvlName);
                  if (found && found.count > 0) {
                     possibleUpgrades.push(lvl);
                  }
                }
              }
              
              if (possibleUpgrades.length > 0 && Math.random() > 0.3) {
                // Do an upgrade 70% of the time if possible
                const lvlToUpgrade = possibleUpgrades[Math.floor(Math.random() * possibleUpgrades.length)];
                targetLevel = lvlToUpgrade + 1;
                isUpgrade = true;
              } else {
                // Build from scratch, pick random level
                targetLevel = Math.floor(Math.random() * randomStruct.maxLevel) + 1;
              }
            }

            let costMultiplier = 1;
            let sourceLevel = 1;
            if (randomStruct.maxLevel && randomStruct.maxLevel > 1) {
              if (isUpgrade) {
                sourceLevel = targetLevel - 1; // It upgrades to the next level
                costMultiplier = randomStruct.upgradeCostMultipliers?.[targetLevel - 1] || 1;
              } else {
                costMultiplier = randomStruct.levelCostMultipliers?.[targetLevel - 1] || 1;
              }
            }

            const actualCost = randomStruct.baseCost * costMultiplier * currentPriceIndex;
            const projectMonthlyCost = actualCost / (randomStruct.baseDuration || 1);
            
            const cityCap = getCityCapacity(randomCity, prev);
            const isCityFull = cityCap.stateCurrent >= cityCap.stateMax;

            // Sadece bütçe elveriyorsa ve şehir kapasitesi dolmamışsa projeyi değerlendir
            if (availableBudgetForProjects >= projectMonthlyCost && !isCityFull) {
              const projName = `${randomCity} ${randomStruct.levelNames ? randomStruct.levelNames[targetLevel - 1] : randomStruct.name}${isUpgrade ? ' (Geliştirme)' : ''}`;
              
              if (delegation === 'full') {
              projects.push({
                id: `proj_${minId}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                name: projName,
                status: 'active',
                budget: actualCost,
                progress: 0,
                duration: randomStruct.baseDuration,
                city: randomCity,
                structureType: randomStruct.id,
                accelerated: false,
                targetLevel,
                isUpgrade,
                sourceLevel: isUpgrade ? sourceLevel : undefined
              });
              newNotifications.push({
                id: Math.random().toString(),
                message: `${prev.ministers[minId]?.name} (${minId}) yeni bir proje başlattı: ${projName}`,
                type: 'info'
              });
            } else if (delegation === 'partial') {
              const threshold = settings.partialThreshold || 1000000000;
              if (actualCost >= threshold) {
                // Create an inbox mail for approval
                newInboxMails.push({
                  id: `proj_req_${minId}_${Date.now()}`,
                  sender: prev.ministers[minId]?.name || "Bakan",
                  subject: `Yeni Proje Önerisi: ${projName}`,
                  preview: `Efendim, bütçemiz elveriyorsa ${randomCity} şehrimize yeni bir ${projName} projesi başlatmak istiyoruz...`,
                  date: newDate,
                  isRead: false,
                  message: `Sayın Cumhurbaşkanım,\n\nYaptığımız değerlendirmeler sonucunda ${randomCity} ilimizde yeni bir yatırıma ihtiyaç duyulmaktadır. Bakanlığımız bütçesinden ₺${(actualCost / 1000000000).toFixed(2)} Milyar ayrılarak ${randomStruct.baseDuration} ay sürecek olan "${projName}" projesini başlatmak için onayınızı arz ederim.\n\nEğer onaylıyorsanız lütfen Kabine ve Altyapı sekmesinden ilgili bakanlığın projeler bölümünden kendiniz manuel olarak projeyi başlatınız.\n\nSaygılarımla,\n${prev.ministers[minId]?.name}`,
                  type: 'info'
                });
              } else {
                // Auto start because it's below the threshold
                projects.push({
                  id: `proj_${minId}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                  name: projName,
                  status: 'active',
                  budget: actualCost,
                  progress: 0,
                  duration: randomStruct.baseDuration,
                  city: randomCity,
                  structureType: randomStruct.id,
                  accelerated: false,
                  targetLevel,
                  isUpgrade,
                  sourceLevel: isUpgrade ? sourceLevel : undefined
                });
              }
            }
            }
          }
        }
        
        projects.forEach(p => {
          if (p.status === 'active') {
            const monthlyCost = p.budget / (p.duration || 1);
            
            const progressIncrement = 100 / (p.duration || 1);
            p.progress += progressIncrement;
            
            const structDefForEmp = MINISTRY_STRUCTURES[minId]?.find(s => s.id === p.structureType);
            if (structDefForEmp) {
              const empImpact = calculateEmploymentImpact(structDefForEmp, progressIncrement, p.targetLevel || 1);
              aggregatedProjectEffects.unemployment -= empImpact.unemploymentDropRate;
            }

            if (p.progress >= 100) {
              p.progress = 100;
              p.status = 'completed';

              const structDef = MINISTRY_STRUCTURES[minId]?.find(s => s.id === p.structureType);
              if (structDef) {
                let effectMultiplier = 1;
                const targetLvl = p.targetLevel || 1;
                
                if (structDef.levelEffectsMultipliers && structDef.levelEffectsMultipliers.length >= targetLvl) {
                  const currentEff = structDef.levelEffectsMultipliers[targetLvl - 1];
                  const previousEff = (p.isUpgrade && targetLvl > 1) ? structDef.levelEffectsMultipliers[(p.sourceLevel || (targetLvl - 1)) - 1] : 0;
                  effectMultiplier = currentEff - previousEff;
                }

                if (structDef.effects) {
                  const eff = structDef.effects;
                  if (eff.publicSupport) aggregatedProjectEffects.publicSupport += eff.publicSupport * effectMultiplier;
                  if (eff.gdpGrowth) aggregatedProjectEffects.gdpGrowth += eff.gdpGrowth * effectMultiplier;
                  if (eff.inflation) aggregatedProjectEffects.inflation += eff.inflation * effectMultiplier;
                  // Employment is handled progressively by Istihdam Etki Motoru (calculateEmploymentImpact)
                  // if (eff.unemployment) aggregatedProjectEffects.unemployment += eff.unemployment * effectMultiplier;
                  if (eff.stability) aggregatedProjectEffects.stability += eff.stability * effectMultiplier;
                  if (eff.socialTension) aggregatedProjectEffects.socialTension += eff.socialTension * effectMultiplier;
                  if (eff.corruption) aggregatedProjectEffects.corruption += eff.corruption * effectMultiplier;
                  if (eff.authority) aggregatedProjectEffects.authority += eff.authority * effectMultiplier;
                  if (eff.taxComplianceRate) aggregatedProjectEffects.taxComplianceRate += eff.taxComplianceRate * effectMultiplier;
                  if (eff.shadowEconomySize) aggregatedProjectEffects.shadowEconomySize += eff.shadowEconomySize * effectMultiplier;
                  
                  if (eff.sociology) {
                    for (const [k, v] of Object.entries(eff.sociology)) {
                      if (typeof v === 'number') {
                        aggregatedProjectEffects.sociology[k] += v * effectMultiplier;
                      } else if (typeof v === 'object' && v !== null && k === 'educationLevels') {
                        for (const [eduK, eduV] of Object.entries(v)) {
                           if (typeof eduV === 'number') {
                             aggregatedProjectEffects.sociology.educationLevels[eduK] += eduV * effectMultiplier;
                           }
                        }
                      }
                    }
                  }
                  
                  if (eff.psychology) {
                    for (const [k, v] of Object.entries(eff.psychology)) {
                      if (typeof v === 'number') {
                        aggregatedProjectEffects.psychology[k] += v * effectMultiplier;
                      }
                    }
                  }
                }
              }

              newNotifications.push(generateProjectCompletionNews(p.name, minId, prev.ministers[minId].name));
            }
          }
        });
        
        newMinistryProjects[minId] = projects.filter(p => p.status !== 'cancelled');
      });

      // Belediye projeleri simülasyonu
      if (!newMinistryProjects['belediyeler']) {
        newMinistryProjects['belediyeler'] = [];
      }
      
      const totalMunicipalBudgetNational = totalYearlyRevenue * 0.15;

      // Party monthly funds
      let newCityPartyFunds = JSON.parse(JSON.stringify(prev.cityPartyFunds || {}));
      
      TR_CITIES.forEach((cityName, idx) => {
         const cityPlate = idx + 1;
         const isBigger = [34, 6, 35, 16, 7, 1, 42, 27, 41, 21].includes(cityPlate);
         const isIstanbul = cityPlate === 34;
         const cityGDPShare = isIstanbul ? 0.31 : (isBigger ? 0.04 : 0.01); 
         const baseMayorBudgetYearly = totalMunicipalBudgetNational * cityGDPShare;
         
         // Ne kadar çok bütçe varsa, o kadar yüksek proje başlatma şansı
         const currentCityProjects = newMinistryProjects['belediyeler'].filter(p => p.city === cityName && p.status === 'active');
         const currentCityProjectsCost = currentCityProjects.reduce((acc, p) => acc + (p.budget / (p.duration || 1)), 0);
         
         // Eğer aylık proje gideri, aylık bütçenin %40'ından az ise yeni proje başlatma şansı var
         const monthlyMayorBudget = baseMayorBudgetYearly / 12;

         if (currentCityProjectsCost < (monthlyMayorBudget * 0.4) && Math.random() < 0.15) {
            const availableStructures = MUNICIPAL_STRUCTURES;
            if (availableStructures.length > 0) {
               // Bütçeye uygun yapıyı seç
               const affordableStructures = availableStructures.filter(s => ((s.baseCost * currentPriceIndex) / s.baseDuration) <= (monthlyMayorBudget * 0.4 - currentCityProjectsCost));
               const candidates = affordableStructures.length > 0 ? affordableStructures : availableStructures; // Fallback to all if none affordable just in case (will cause them to deficit)
               
               const randomStruct = candidates[Math.floor(Math.random() * candidates.length)];
               let targetLevel = 1;
               let isUpgrade = false;
               if (randomStruct.maxLevel && randomStruct.maxLevel > 1) {
                   targetLevel = Math.floor(Math.random() * randomStruct.maxLevel) + 1;
                   if (targetLevel > 1) {
                      isUpgrade = true;
                   }
               }
               const costMultiplier = isUpgrade ? (randomStruct.upgradeCostMultipliers?.[targetLevel - 1] || 1) : (randomStruct.levelCostMultipliers?.[targetLevel - 1] || 1);
               const actualCost = randomStruct.baseCost * costMultiplier * currentPriceIndex;
               const projName = randomStruct.levelNames ? randomStruct.levelNames[targetLevel - 1] : randomStruct.name;

               // Yine de toplam maliyet bütçenin belli bir kısmını aşmasın
               if ((actualCost / randomStruct.baseDuration) <= (monthlyMayorBudget * 0.6)) {
                   newMinistryProjects['belediyeler'].push({
                       id: `proj_bel_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                       name: `[Belediye] ${projName}${isUpgrade ? ' (Geliştirme)' : ''}`,
                       status: 'active',
                       budget: actualCost,
                       progress: 0,
                       duration: randomStruct.baseDuration,
                       city: cityName,
                       structureType: randomStruct.id,
                       accelerated: false,
                       targetLevel,
                       isUpgrade,
                       sourceLevel: isUpgrade ? targetLevel - 1 : undefined
                   });
               }
            }
         }
         
         // Party Teşkilat Auto Investment
         const popShare = isIstanbul ? 0.18 : (isBigger ? 0.04 : 0.01);
         const partyShare = (popShare * 0.5) + (cityGDPShare * 0.5);
         const currentPartyBudget2 = prev.partyBudget ?? 50000000;
         const pAlloc2 = prev.partyBudgetAllocations || { teskilat: 20 };
         const basePartyExpense2 = currentPartyBudget2 * 0.05;
         const totalTeskilatExpenseMonthly = (basePartyExpense2 * ((pAlloc2.teskilat || 20) / 100)) / currentPriceIndex;
         const yearlyPartyAllowance = Math.floor(totalTeskilatExpenseMonthly * 12 * partyShare);
         
         if (!newMinistryProjects['parti']) newMinistryProjects['parti'] = [];
         
         const explicitPartyBudget = newCityPartyFunds[cityName] || 0;
         const finalPartyBudget = yearlyPartyAllowance + explicitPartyBudget;
         
         const ongoingPartyProjects = newMinistryProjects['parti'].filter(p => p.city === cityName && p.status === 'active');
         
         const maxSimultaneous = isIstanbul ? 150 : (isBigger ? 25 : 5);

         if (ongoingPartyProjects.length < maxSimultaneous && Math.random() < 0.05) {
                const structures = Object.values(PARTY_STRUCTURES);
                const affordable = structures.filter(s => s.cost <= finalPartyBudget);
                if (affordable.length > 0) {
                    const randomStruct = affordable[Math.floor(Math.random() * affordable.length)];
                    const currentCount = prev.cityPartyStructures?.[cityName]?.[randomStruct.id] || 0;
                    const ongoingCount = ongoingPartyProjects.filter(p => p.structureType === randomStruct.id).length;
                    
                    if (!randomStruct.maxCount || (currentCount + ongoingCount) < randomStruct.maxCount) {
                        newMinistryProjects['parti'].push({
                           id: `proj_parti_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                           name: `${cityName} ${randomStruct.name}`,
                           status: 'active',
                           budget: randomStruct.cost,
                           progress: 0,
                           duration: randomStruct.baseDuration || 3,
                           city: cityName,
                           structureType: randomStruct.id,
                           targetLevel: 1,
                           isUpgrade: false
                        });
                        
                        // Deduct
                        newCityPartyFunds[cityName] = Math.max(0, (newCityPartyFunds[cityName] || 0) - randomStruct.cost);
                        
                        newNotifications.push({
                          id: `party-struct-start-${Date.now()}-${cityName}-${Math.floor(Math.random() * 1000)}`,
                          title: "Teşkilat Yatırımı",
                          message: `${cityName} İl Başkanlığı kendi ödeneğiyle ${randomStruct.name} inşasına başladı.`,
                          type: "info"
                        });
                    }
                }
         }
      });

      newMinistryProjects['belediyeler'].forEach(p => {
         if (p.status === 'active') {
            const progressIncrement = 100 / (p.duration || 1);
            p.progress += progressIncrement;
            
            if (p.progress >= 100) {
                p.progress = 100;
                p.status = 'completed';
                
                const structDef = MUNICIPAL_STRUCTURES.find(s => s.id === p.structureType);
                if (structDef && structDef.effects) {
                    let effectMultiplier = 1;
                    const targetLvl = p.targetLevel || 1;
                    
                    if (structDef.levelEffectsMultipliers && structDef.levelEffectsMultipliers.length >= targetLvl) {
                      const currentEff = structDef.levelEffectsMultipliers[targetLvl - 1];
                      const previousEff = (p.isUpgrade && targetLvl > 1) ? structDef.levelEffectsMultipliers[(p.sourceLevel || (targetLvl - 1)) - 1] : 0;
                      effectMultiplier = currentEff - previousEff;
                    }

                    const eff = structDef.effects;
                    if (eff.publicSupport) aggregatedProjectEffects.publicSupport += eff.publicSupport * effectMultiplier;
                    if (eff.gdpGrowth) aggregatedProjectEffects.gdpGrowth += eff.gdpGrowth * effectMultiplier;
                    if (eff.inflation) aggregatedProjectEffects.inflation += eff.inflation * effectMultiplier;
                    if (eff.unemployment) aggregatedProjectEffects.unemployment += eff.unemployment * effectMultiplier;
                    if (eff.stability) aggregatedProjectEffects.stability += eff.stability * effectMultiplier;
                    if (eff.socialTension) aggregatedProjectEffects.socialTension += eff.socialTension * effectMultiplier;
                    if (eff.corruption) aggregatedProjectEffects.corruption += eff.corruption * effectMultiplier;
                    
                    if (eff.psychology) {
                        for (const [k, v] of Object.entries(eff.psychology)) {
                            if (typeof v === 'number') {
                                aggregatedProjectEffects.psychology[k] += v * effectMultiplier;
                            }
                        }
                    }
                }
            }
         }
      });
      newMinistryProjects['belediyeler'] = newMinistryProjects['belediyeler'].filter(p => p.status !== 'cancelled');

      // Valilik (State Factory) Projects Auto-Investment Logic
      const factoryTypes = [
        "Demir Çelik Fabrikası",
        "Gıda Fabrikası",
        "Otomotiv Fabrikası",
        "Mobilya Fabrikası",
        "Kimya Fabrikası",
        "Savunma Sanayi Tesisi"
      ];
      
      const aggLevel = prev.cityStateFactoryAggressiveness || {};
      if (!newMinistryProjects['valilik']) newMinistryProjects['valilik'] = [];
      const newCityGovernorFunds = JSON.parse(JSON.stringify(prev.cityGovernorFunds || {}));
      
      TR_CITIES.forEach(city => {
        const level = aggLevel[city] || 'auto';
        let chance = 0;
        let minBudget = 0;
        
        if (level === 'low') {
          chance = 0.01;
          minBudget = 100_000_000_000;
        } else if (level === 'medium') {
          chance = 0.05;
          minBudget = 20_000_000_000;
        } else if (level === 'high') {
          chance = 0.15;
          minBudget = 5_000_000_000;
        } else if (level === 'auto') {
          chance = 0.03;
          minBudget = 50_000_000_000;
        }

        const cityCap = getCityCapacity(city, prev);
        const cost = 1_500_000_000;
        
        const hasGovernorFunds = (newCityGovernorFunds[city] || 0) >= cost;

        if ((hasGovernorFunds || prev.budget > minBudget) && Math.random() < chance && cityCap.stateCurrent < cityCap.stateMax) {
          const randomFactory = factoryTypes[Math.floor(Math.random() * factoryTypes.length)];
          const duration = 6;
          
          if (hasGovernorFunds) {
            newCityGovernorFunds[city] -= cost;
          }

          newMinistryProjects['valilik'].push({
            id: `proj_valilik_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
            name: `${city} ${randomFactory} (Devlet)`,
            status: 'active',
            budget: cost,
            progress: 0,
            duration: duration,
            city: city,
            structureType: 'state_factory',
            targetLevel: 1,
            isUpgrade: false,
            factoryType: randomFactory,
            paidByGovernor: hasGovernorFunds
          });
          
          newNotifications.push({
            id: `gov-fac-start-${Date.now()}-${city}-${Math.floor(Math.random() * 1000)}`,
            title: "Valilik Yatırımı",
            message: `${city} Valiliği, ${hasGovernorFunds ? 'kendi ödeneğiyle' : 'devlet bütçesiyle'} yeni bir ${randomFactory} inşasına başladı.`,
            type: "info"
          });
        }
      });

      // Valilik (State Factory) Projects Logic
      let newStateFactories = JSON.parse(JSON.stringify(prev.stateFactories || {}));
      let newPrivateFactories = JSON.parse(JSON.stringify(prev.privateFactories || {}));
      let newCityPartyStructures = JSON.parse(JSON.stringify(prev.cityPartyStructures || {}));
      
      if (!newMinistryProjects['valilik']) newMinistryProjects['valilik'] = [];
      newMinistryProjects['valilik'].forEach(p => {
         if (p.status === 'active') {
            const progressIncrement = 100 / (p.duration || 1);
            p.progress += progressIncrement;
            
            aggregatedProjectEffects.unemployment -= 0.01;

            if (p.progress >= 100) {
                p.progress = 100;
                p.status = 'completed';
                
                if (p.city && p.factoryType) {
                    if (!newStateFactories[p.city]) newStateFactories[p.city] = {};
                    newStateFactories[p.city][p.factoryType] = (newStateFactories[p.city][p.factoryType] || 0) + 1;
                    
                    let gdpBoost = 0.05;
                    let unempDrop = 0.05;
                    
                    if (p.factoryType === 'Demir Çelik Fabrikası') { gdpBoost = 0.15; unempDrop = 0.08; }
                    else if (p.factoryType === 'Savunma Sanayi Tesisi') { gdpBoost = 0.12; unempDrop = 0.06; aggregatedProjectEffects.publicSupport += 0.02; }
                    else if (p.factoryType === 'Otomotiv Fabrikası') { gdpBoost = 0.10; unempDrop = 0.07; }
                    else if (p.factoryType === 'Teknoloji ve Elektronik Tesisi') { gdpBoost = 0.12; unempDrop = 0.04; }
                    
                    aggregatedProjectEffects.gdpGrowth += gdpBoost; 
                    aggregatedProjectEffects.unemployment -= unempDrop;
                }
            }
         }
      });
      newMinistryProjects['valilik'] = newMinistryProjects['valilik'].filter(p => p.status !== 'cancelled');

      // Private Sector Projects Logic
      const newPrivateSectorProjects: Record<string, any[]> = {};
      Object.keys(prev.privateSectorProjects || {}).forEach(city => {
        newPrivateSectorProjects[city] = (prev.privateSectorProjects![city] || []).map(p => ({...p}));
      });
      
      // Party Projects Logic
      if (!newMinistryProjects['parti']) newMinistryProjects['parti'] = [];
      newMinistryProjects['parti'].forEach(p => {
         if (p.status === 'active') {
            const progressIncrement = 100 / (p.duration || 1);
            p.progress += progressIncrement;
            
            if (p.progress >= 100) {
                p.progress = 100;
                p.status = 'completed';
                
                if (p.city && p.structureType) {
                    if (!newCityPartyStructures[p.city]) newCityPartyStructures[p.city] = {};
                    newCityPartyStructures[p.city][p.structureType] = (newCityPartyStructures[p.city][p.structureType] || 0) + 1;
                    
                    aggregatedProjectEffects.publicSupport += 0.01;
                    
                    newNotifications.push({
                      id: `party-struct-${Date.now()}-${p.city}-${Math.floor(Math.random() * 1000)}`,
                      title: "Parti Teşkilatı",
                      message: `${p.city} ilinde yeni bir parti teşkilat binası açıldı.`,
                      type: "success"
                    });
                }
            }
         }
      });
      newMinistryProjects['parti'] = newMinistryProjects['parti'].filter(p => p.status !== 'cancelled');

      const privateFactoryTypes = [
        "Tekstil Fabrikası",
        "Gıda Fabrikası",
        "Otomotiv Fabrikası",
        "Mobilya Fabrikası",
        "Kimya Fabrikası",
        "Makine Parça Tesisi",
        "Yazılım Geliştirme Merkezi",
        "Lojistik Merkezi"
      ];

      TR_CITIES.forEach(city => {
        if (!newPrivateSectorProjects[city]) newPrivateSectorProjects[city] = [];
        
        // Progress existing
        newPrivateSectorProjects[city].forEach(p => {
          if (p.status === 'active') {
            const progressIncrement = 100 / (p.duration || 1);
            p.progress += progressIncrement;
            
            // Generate some employment while building
            aggregatedProjectEffects.unemployment -= 0.01;
            
            if (p.progress >= 100) {
              p.progress = 100;
              p.status = 'completed';
              
              if (p.city && p.factoryType) {
                  if (!newPrivateFactories[p.city]) newPrivateFactories[p.city] = {};
                  newPrivateFactories[p.city][p.factoryType] = (newPrivateFactories[p.city][p.factoryType] || 0) + 1;
                  
                  let gdpBoost = 0.04;
                  let unempDrop = 0.04;
                  
                  if (p.factoryType === 'Otomotiv Fabrikası') { gdpBoost = 0.08; unempDrop = 0.06; }
                  else if (p.factoryType === 'Yazılım Geliştirme Merkezi') { gdpBoost = 0.10; unempDrop = 0.02; }
                  else if (p.factoryType === 'Lojistik Merkezi') { gdpBoost = 0.06; unempDrop = 0.05; }
                  else if (p.factoryType === 'Tekstil Fabrikası') { gdpBoost = 0.03; unempDrop = 0.08; }
                  else if (p.factoryType === 'Gıda Fabrikası') { gdpBoost = 0.03; unempDrop = 0.06; }
                  
                  aggregatedProjectEffects.gdpGrowth += gdpBoost; 
                  aggregatedProjectEffects.unemployment -= unempDrop;
              }
            }
          }
        });

        // Spawn new projects
        // Limit: Math.max(1, Math.floor(cityPop / 100000))
        // We need city population. It's approximately 85M * share
        // Using getCityCapacity instead of calculating manually? No, we don't have GameState here easily but we can approximate or use getCityCapacity if imported.
        // We imported getCityCapacity!
        const cap = getCityCapacity(city, prev);
        const activePrivateCount = newPrivateSectorProjects[city].filter(p => p.status === 'active').length;
        
        if (activePrivateCount < cap.privateMax) {
          // Chance to spawn based on GDP Growth, Stability, etc.
          const spawnChance = Math.max(0.01, 0.05 + (prev.gdpGrowth / 100) + ((prev.stability - 50) / 500));
          if (Math.random() < spawnChance) {
            const randomFactory = privateFactoryTypes[Math.floor(Math.random() * privateFactoryTypes.length)];
            const budget = Math.floor(Math.random() * 500000000) + 100000000; // 100M - 600M
            const duration = Math.floor(Math.random() * 6) + 3; // 3 to 8 months
            
            // Assign holding based on sector
            const mapping: Record<string, string[]> = {
              "Tekstil Fabrikası": ["Tekstil", "Giyim", "Halı"],
              "Gıda Fabrikası": ["Gıda", "Tarım", "İçecek"],
              "Otomotiv Fabrikası": ["Otomotiv", "Savunma"],
              "Mobilya Fabrikası": ["Mobilya", "Orman", "İnşaat", "Yapı"],
              "Kimya Fabrikası": ["Kimya", "Boya", "Plastik", "Enerji"],
              "Makine Parça Tesisi": ["Makine", "Metal", "Demir Çelik", "Çelik", "Sanayi"],
              "Yazılım Geliştirme Merkezi": ["Teknoloji", "Medya", "Telekom"],
              "Lojistik Merkezi": ["Lojistik", "Denizcilik", "Taşımacılık", "Havacılık", "Perakende"]
            };
            const keywords = mapping[randomFactory] || [];
            let eligibleHoldings = topHoldings.filter(h => keywords.some(k => h.sector.includes(k)));
            if (eligibleHoldings.length === 0) eligibleHoldings = topHoldings;
            const chosenHolding = eligibleHoldings[Math.floor(Math.random() * eligibleHoldings.length)];

            newPrivateSectorProjects[city].push({
              id: `priv_${city}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
              name: `${chosenHolding.name} ${randomFactory} Yatırımı`,
              status: 'active',
              totalBudget: budget,
              progress: 0,
              duration: duration,
              city: city,
              factoryType: randomFactory,
              holdingId: chosenHolding.id,
              holdingName: chosenHolding.name
            });
            
            // 5% chance to announce in news if we want, but let's keep it quiet to avoid spam
          }
        }
      });

      Object.keys(newPrivateSectorProjects).forEach(city => {
        const active = newPrivateSectorProjects[city].filter((p: any) => p.status === 'active' || p.status === 'paused');
        const completed = newPrivateSectorProjects[city].filter((p: any) => p.status === 'completed').slice(-10);
        newPrivateSectorProjects[city] = [...active, ...completed];
      });

      // Also clean up ministryProjects to prevent infinite growth
      Object.keys(newMinistryProjects).forEach(key => {
        const active = newMinistryProjects[key].filter((p: any) => p.status === 'active' || p.status === 'paused');
        const completed = newMinistryProjects[key].filter((p: any) => p.status === 'completed').slice(-20);
        newMinistryProjects[key] = [...active, ...completed];
      });

      // --- Holding Relations Logic ---
      let monthlyHoldingExpense = 0;
      let newHoldingRelations = { ...(prev.holdingRelations || {}) };
      
      if (prev.holdingActions) {
        Object.entries(prev.holdingActions).forEach(([holdingId, actions]) => {
          const holding = topHoldings.find(h => h.id === holdingId);
          if (!holding) return;
          
          const baseAmount = 5000000000 * (holding.marketCap / 10) * (currentPriceIndex || 1);
          const currentRelation = newHoldingRelations[holdingId] ?? holding.relationWithGovernment;
          let relationChange = 0;
          
          // Apply active expenses
          if ((actions as any).taxExempted) {
            monthlyHoldingExpense += baseAmount / 12; // Yearly cost spread to monthly
          }
          if ((actions as any).taxBreak) {
            monthlyHoldingExpense += (baseAmount * 0.4) / 12;
          }
          
          // Apply ongoing relation focus
          if ((actions as any).relationFocus === 'improve') {
            relationChange += 1.5; // +1.5% per turn
            monthlyHoldingExpense += (baseAmount * 0.1) / 12; // Small ongoing PR cost
          } else if ((actions as any).relationFocus === 'worsen') {
            relationChange -= 1.5; // -1.5% per turn
          }
          
          if (relationChange !== 0) {
            newHoldingRelations[holdingId] = Math.min(100, Math.max(0, currentRelation + relationChange));
          }
        });
      }
      // --- End Holding Relations Logic ---

      // --- Party Finance Logic ---
      const hazineBaraji = prev.lastElectionResults?.appliedHazineBaraji ?? prev.politicalLaws?.partiHazineYardimiBaraji ?? 3;
      const hazineMiktari = prev.lastElectionResults?.appliedHazineMiktari ?? prev.politicalLaws?.partiHazineYardimiMiktari ?? 4;
      const hazineMultiplier = 0.0020 * Math.pow(1.5, hazineMiktari - 4);
      const currentVotes = prev.lastElectionResults?.iktidar || 45;
      const qualifiesForHazine = currentVotes >= hazineBaraji;
      const monthlyPartyAid = qualifiesForHazine ? (monthlyTaxRevenue * hazineMultiplier) : 0;
      
      // Calculate Party Expenses based on allocations
      const pAlloc = prev.partyBudgetAllocations || {
        reklam: 30,
        personel: 20,
        teskilat: 20,
        arge: 10,
        etkinlik: 10,
        sosyal: 10,
      };
      
      const sumAlloc = (Object.values(pAlloc) as number[]).reduce((a: number,b: number) => a+b, 0) || 1;
      // Divide by currentPriceIndex so that if inflation goes up, leaving sliders at 100 means the real value melts.
      const totalPartyExpenseMultiplier = (sumAlloc / 100) / currentPriceIndex;
      const currentPartyBudget = prev.partyBudget ?? 50000000;
      const basePartyExpense = currentPartyBudget * 0.05;
      
      // Calculate structures cost and effects
      let structuresMonthlyCost = 0;
      let structureEffects = { publicSupport: 0, stability: 0 };
      
      if (prev.cityPartyStructures) {
        Object.values(prev.cityPartyStructures).forEach(cityStructs => {
          Object.entries(cityStructs).forEach(([structId, count]) => {
            if (count > 0) {
              const def = PARTY_STRUCTURES[structId];
              if (def) {
                structuresMonthlyCost += (def.monthlyCost || 0) * count;
                // Apply effects dynamically depending on the structure definition
                if (structId === 'il_baskanligi') structureEffects.publicSupport += 0.005 * count;
                else if (structId === 'genclik_kollari') structureEffects.publicSupport += 0.002 * count;
                else if (structId === 'kadin_kollari') structureEffects.publicSupport += 0.002 * count;
                else if (structId === 'secim_koordinasyon') structureEffects.publicSupport += 0.005 * count;
                else if (structId === 'parti_okulu') structureEffects.stability += 0.002 * count;
                else if (structId === 'mahalle_teskilati') structureEffects.publicSupport += 0.0005 * count;
                else if (structId === 'sosyal_yardim') structureEffects.publicSupport += 0.003 * count;
                else if (structId === 'medya_iletisim') {
                  structureEffects.publicSupport += 0.002 * count;
                  structureEffects.stability += 0.002 * count;
                }
              }
            }
          });
        });
      }
      
      const monthlyPartyExpense = (basePartyExpense * totalPartyExpenseMultiplier) + structuresMonthlyCost;
      
      let newPartyBudget = currentPartyBudget + monthlyPartyAid + (currentPartyBudget * 0.01) - monthlyPartyExpense; 
      
      // If we are broke, we suffer a penalty on these effects because we can't maintain the structures
      if (newPartyBudget < 0) {
        newPartyBudget = 0;
        structureEffects.publicSupport /= 2;
        structureEffects.stability /= 2;
      }
      
      // Aggregate structural effects into project effects so they are applied globally
      aggregatedProjectEffects.publicSupport += structureEffects.publicSupport;
      aggregatedProjectEffects.stability += structureEffects.stability;
      
      // Calculate real values by dividing the nominal slider values by currentPriceIndex
      const reklamVal = (pAlloc.reklam || 0) / currentPriceIndex;
      const argeVal = (pAlloc.arge || 0) / currentPriceIndex;
      const sosyalVal = (pAlloc.sosyal || 0) / currentPriceIndex;
      const etkinlikVal = (pAlloc.etkinlik || 0) / currentPriceIndex;
      const teskilatVal = (pAlloc.teskilat || 0) / currentPriceIndex;
      const personelVal = (pAlloc.personel || 0) / currentPriceIndex;
      // --- End Party Finance Logic ---

      // If ministries cost less than monthlyTaxRevenue, we build surplus, else deficit.
      // Tax compliance and shadow economy are already affecting monthlyTaxRevenue.
      const monthlyNetIncome =
        monthlyTaxRevenue +
        policyIncome +
        moneyPrinted -
        policyExpense -
        monthlyInterestExpense -
        monthlyExternalInterestExpense -
        monthlyPartyAid -
        totalMinistryMonthlyCost -
        monthlyHoldingExpense;
      let newBudget = prev.budget + monthlyNetIncome;
      let newInternalDebt = prev.internalDebt;

      if (moneyPrinted > 50000000000) {
        // Only warn if printing exceptionally high amounts
        newNotifications.push({
          id: Math.random().toString(),
          message: `Piyasaya devasa emisyon: ₺${(moneyPrinted / 1000000000).toFixed(1)} Milyar. Enflasyon ve kur şoku devrede!`,
          type: "warning",
        });
      }

      if (newBudget < 0) {
        newInternalDebt += Math.abs(newBudget);
        newBudget = 0;
        newNotifications.push({
          id: Math.random().toString(),
          message: `Hazine açığı iç borç ile finanse edildi. İç borç arttı.`,
          type: "error",
        });
      } else if (newBudget > 500000000000) {
        const surplus = newBudget - 500000000000;
        if (newInternalDebt > surplus) {
          newInternalDebt -= surplus;
          newBudget = 500000000000;
        } else if (newInternalDebt > 0) {
          newBudget -= newInternalDebt;
          newInternalDebt = 0;
        }
      }

      const macroEffects = calculateMonthlyEffects({
        ...prev,
        budget: newBudget,
        reserves: newReserves,
        externalDebt: newExternalDebt,
      });

      // Party budget effects - more granular and transparent
      let currentPop = macroEffects.publicSupport ?? prev.publicSupport;
      let currentStab = macroEffects.stability ?? prev.stability;

      // Base impacts compared to defaults (reklam: 30, sosyal: 10, etkinlik: 10, teskilat: 20, arge: 10, personel: 20)
      let popImpact = 0;
      let stabImpact = 0;

      if (reklamVal > 35) popImpact += 0.2 * ((reklamVal - 30) / 10);
      else if (reklamVal < 25) popImpact -= 0.2 * ((30 - reklamVal) / 10);

      if (sosyalVal > 15) popImpact += 0.15 * ((sosyalVal - 10) / 10);
      else if (sosyalVal < 5) popImpact -= 0.1;

      if (etkinlikVal > 15) popImpact += 0.1 * ((etkinlikVal - 10) / 10);
      else if (etkinlikVal < 5) popImpact -= 0.1;

      if (teskilatVal > 25) stabImpact += 0.15 * ((teskilatVal - 20) / 10);
      else if (teskilatVal < 15) stabImpact -= 0.15 * ((20 - teskilatVal) / 10);

      if (argeVal > 15) stabImpact += 0.1 * ((argeVal - 10) / 10);
      else if (argeVal < 5) stabImpact -= 0.1;

      if (personelVal > 25) stabImpact += 0.05 * ((personelVal - 20) / 10);
      else if (personelVal < 15) stabImpact -= 0.1;
      
      // Scale by overall party budget to give massive spending real power
      // Default base expense is 2.5 million. If they spend 25 million, effects are 10x!
      // But we shouldn't make it absolutely game-breaking. Let's cap the multiplier at 5x.
      const budgetMultiplier = Math.min(5, Math.max(0.5, basePartyExpense / 2500000)); 
      
      popImpact *= budgetMultiplier;
      stabImpact *= budgetMultiplier;

      // Campaign Vision Impact
      const vision = prev.partyCampaignVision || "Ilımlı ve Kapsayıcı";
      if (vision === "Ilımlı ve Kapsayıcı") {
        popImpact += 0.3 * budgetMultiplier; // Merkez seçmen, yavaş ama istikrarlı büyüme
        stabImpact += 0.2 * budgetMultiplier; // Daha az kutuplaşma, istikrarlı parti içi yapı
      } else if (vision === "Pozitif ve Umutlu") {
        popImpact += 0.5 * budgetMultiplier; // Seçmene umut verir, oyları artırır
        stabImpact += 0.1 * budgetMultiplier;
      } else if (vision === "Agresif ve Kutuplaştırıcı") {
        popImpact -= 0.2 * budgetMultiplier; // Merkez seçmeni uzaklaştırabilir
        stabImpact -= 0.5 * budgetMultiplier; // Kutuplaşma genel istikrarı bozar
      }

      currentPop = Math.max(0, Math.min(100, currentPop + popImpact));
      currentStab = Math.max(0, Math.min(100, currentStab + stabImpact));
      
      // Notifications for significant impacts
      if (popImpact > 0.8) {
        newNotifications.push({
          id: Math.random().toString(),
          message: "Parti merkezinin devasa reklam ve sosyal yardım harcamaları halk nezdinde ciddi karşılık buldu. Oylar artıyor.",
          type: "success",
        });
      } else if (popImpact < -0.8) {
        newNotifications.push({
          id: Math.random().toString(),
          message: "Parti görünürlüğünün düşmesi ve mitinglerin azalması tabanda rahatsızlık yarattı. Oylar düşüşte.",
          type: "warning",
        });
      }

      if (stabImpact > 0.8) {
        newNotifications.push({
          id: Math.random().toString(),
          message: "Teşkilatlara ve parti içi AR-GE'ye yapılan dev bütçe aktarımları parti içi istikrarı zirveye taşıdı.",
          type: "success",
        });
      } else if (stabImpact < -0.8) {
        newNotifications.push({
          id: Math.random().toString(),
          message: "Teşkilat ödeneklerinin ve personel maaşlarının yetersizliği parti içinde çatlak sesleri artırdı. İstikrar düşüyor.",
          type: "error",
        });
      }

      macroEffects.publicSupport = currentPop;
      macroEffects.stability = currentStab;

      // Update Social Media Followers based on Vision and Budget
      let newSocialMedia = { ...(prev.partySocialMedia || { x: 2500000, youtube: 750000, instagram: 1800000 }) };
      const mediaBudgetMod = Math.min(3, Math.max(0.5, (reklamVal / 30) * budgetMultiplier)); // How much we spend on ads
      const baseGrowth = 0.005; // 0.5% base growth
      
      let xGrowth = baseGrowth * mediaBudgetMod;
      let ytGrowth = baseGrowth * mediaBudgetMod;
      let igGrowth = baseGrowth * mediaBudgetMod;

      // Vision effects on specific platforms
      if (vision === "Ilımlı ve Kapsayıcı") {
        xGrowth += 0.002; igGrowth += 0.003;
      } else if (vision === "Pozitif ve Umutlu") {
        igGrowth += 0.005; ytGrowth += 0.002;
      } else if (vision === "Agresif ve Kutuplaştırıcı") {
        xGrowth += 0.008; igGrowth -= 0.002;
      }
      
      // Additional small randomized volatility
      xGrowth += (Math.random() - 0.5) * 0.005;
      ytGrowth += (Math.random() - 0.5) * 0.005;
      igGrowth += (Math.random() - 0.5) * 0.005;

      newSocialMedia.x = Math.floor(newSocialMedia.x * (1 + xGrowth));
      newSocialMedia.youtube = Math.floor(newSocialMedia.youtube * (1 + ytGrowth));
      newSocialMedia.instagram = Math.floor(newSocialMedia.instagram * (1 + igGrowth));

      const newMinisters = { ...prev.ministers };
      Object.keys(newMinisters).forEach((id) => {
        newMinisters[id] = { ...newMinisters[id], changedThisTurn: false };
      });

      const newPartyMembers = { ...(prev.partyMembers || {}) };
      Object.keys(newPartyMembers).forEach((id) => {
        newPartyMembers[id] = { ...newPartyMembers[id], changedThisTurn: false };
      });

      const historySnapshot = {
        month: newDate.toLocaleDateString("tr-TR", {
          month: "short",
          year: "2-digit",
        }),
        date: newDate,
        gelir: (monthlyTaxRevenue + policyIncome + moneyPrinted) / 1000000000,
        gider:
          (totalMinistryMonthlyCost + policyExpense + monthlyInterestExpense) /
          1000000000,
        budget: newBudget / 1000000000,
        internalDebt: newInternalDebt / 1000000000,
        inflation: macroEffects.inflation ?? prev.inflation,
        unemployment: macroEffects.unemployment ?? prev.unemployment,
        gdpGrowth: macroEffects.gdpGrowth ?? prev.gdpGrowth,
        exchangeRate: macroEffects.exchangeRate ?? prev.exchangeRate,
        reserves: macroEffects.reserves ?? prev.reserves,
        publicSupport: macroEffects.publicSupport ?? prev.publicSupport,
        export:
          20 + (macroEffects.gdpGrowth ?? prev.gdpGrowth) / 2 + Math.random(), // base mock logic for exports
        import:
          25 + (macroEffects.gdpGrowth ?? prev.gdpGrowth) / 2 + Math.random(),
        soc: macroEffects.sociology ?? prev.sociology,
        psy: macroEffects.psychology ?? prev.psychology,
        bist100: macroEffects.marketData?.bist100 ?? prev.marketData?.bist100,
        sp500: macroEffects.marketData?.sp500 ?? prev.marketData?.sp500,
        goldOunceUsd: macroEffects.marketData?.goldOunceUsd ?? prev.marketData?.goldOunceUsd,
        euroRate: macroEffects.marketData?.euroRate ?? prev.marketData?.euroRate,
      };

      let newActiveScreen = prev.activeScreen;
      let extraNotifications = [];
      let pendingYearlyDecisions = prev.pendingYearlyDecisions;

      if (newDate.getMonth() === 0 && newDate.getFullYear() >= 2027) {
        pendingYearlyDecisions = true;
        extraNotifications.push({
          id: Math.random().toString(),
          title: "Gözler Yeni Yıl Zamlarında",
          message:
            "Yeni yılın girmesiyle birlikte milyonların gözü kulağı asgari ücret, memur ve emekli maaşlarına yapılacak zam oranlarına çevrildi.",
          type: "warning",
        });
      }

      // Seçim Algoritması
      let nextElec = prev.nextElectionDate;
      if (!nextElec) {
        nextElec = new Date(2028, 5, 1); // 2028 Haziran
      }
      
      let showElectionScreen = prev.showElectionScreen;
      let lastElectionResults = prev.lastElectionResults;

      if (newDate.getFullYear() === nextElec.getFullYear() && newDate.getMonth() === nextElec.getMonth()) {
        const genelSecimSuresi = prev.politicalLaws?.genelSecimSuresi || 5;
        if (prev.gameSettings?.disableElections) {
          nextElec.setFullYear(nextElec.getFullYear() + genelSecimSuresi);
        } else {
          showElectionScreen = true;
          
          let baseSupport = macroEffects.publicSupport ?? prev.publicSupport;
          let iktidarVote = Math.max(0, Math.min(100, baseSupport + (Math.random() * 4 - 2)));
          
          if (prev.gameSettings?.winAllElections && iktidarVote <= 50) {
            iktidarVote = 51 + Math.random() * 5;
          }
          
          let remaining = 100 - iktidarVote;
          const rFactor = Math.random();
          let cumhuriyetVote = remaining * (0.55 + rFactor * 0.1); 
          let milliyetciVote = remaining - cumhuriyetVote;
          
          const baraj = prev.politicalLaws?.secimBaraji ?? 7;
          let iktidarRate = iktidarVote >= baraj ? iktidarVote : 0;
          let anamuhalefetRate = cumhuriyetVote >= baraj ? cumhuriyetVote : 0;
          let ucuncuRate = milliyetciVote >= baraj ? milliyetciVote : 0;

          const totalValidRate = iktidarRate + anamuhalefetRate + ucuncuRate;
          const totalSeats = prev.politicalLaws?.meclisUyeSayisi || 600;
          
          let iktidarSeats = 0;
          let anamuhalefetSeats = 0;
          let ucuncuSeats = 0;
          let digerSeats = 0;

          if (totalValidRate > 0) {
            const system = prev.politicalLaws?.secimSistemi || "D'Hondt";
            let iMultiplier = 1;
            let aMultiplier = 1;
            let uMultiplier = 1;

            if (system === "D'Hondt") {
              iMultiplier = 1.05;
              aMultiplier = 0.98;
              uMultiplier = 0.95;
            } else if (system === "Dar Bölge") {
              iMultiplier = 1.20;
              aMultiplier = 0.90;
              uMultiplier = 0.70;
            } else if (system === "Daraltılmış Bölge") {
              iMultiplier = 1.10;
              aMultiplier = 0.95;
              uMultiplier = 0.85;
            }

            const iRaw = iktidarRate * iMultiplier;
            const aRaw = anamuhalefetRate * aMultiplier;
            const uRaw = ucuncuRate * uMultiplier;
            const totalRaw = iRaw + aRaw + uRaw;

            iktidarSeats = Math.round((iRaw / totalRaw) * totalSeats);
            anamuhalefetSeats = Math.round((aRaw / totalRaw) * totalSeats);
            ucuncuSeats = Math.round((uRaw / totalRaw) * totalSeats);
            digerSeats = totalSeats - (iktidarSeats + anamuhalefetSeats + ucuncuSeats);
            
            if (digerSeats < 0) {
              if (iktidarSeats > anamuhalefetSeats) iktidarSeats += digerSeats;
              else anamuhalefetSeats += digerSeats;
              digerSeats = 0;
            }
          } else {
            digerSeats = totalSeats;
          }

          lastElectionResults = {
            iktidar: iktidarVote,
            cumhuriyet: cumhuriyetVote,
            milliyetci: milliyetciVote,
            iktidarSeats,
            cumhuriyetSeats: anamuhalefetSeats,
            milliyetciSeats: ucuncuSeats,
            digerSeats,
            appliedHazineBaraji: prev.politicalLaws?.partiHazineYardimiBaraji ?? 3,
            appliedHazineMiktari: prev.politicalLaws?.partiHazineYardimiMiktari ?? 4,
            appliedMeclisUyeSayisi: prev.politicalLaws?.meclisUyeSayisi ?? 600,
          };
          
          extraNotifications.push({
            id: Math.random().toString(),
            title: "Türkiye Sandık Başındaydı",
            message: "Genel seçimlerde oy verme işlemi tamamlandı, ilk sonuçlar gelmeye başladı.",
            type: "info"
          });
        }
      }

      let pendingNextEventIds = prev.pendingNextEventIds || [];
      let activeEventIds = [...(prev.activeEventIds || [])];
      
      // Backward compatibility for old single event fields
      if ((prev as any).pendingNextEventId) {
        pendingNextEventIds.push({ id: (prev as any).pendingNextEventId, delay: (prev as any).eventDelayCounter || 0 });
      }
      if ((prev as any).activeEventId && !activeEventIds.includes((prev as any).activeEventId)) {
        activeEventIds.push((prev as any).activeEventId);
      }
      
      const newInflation = macroEffects.inflation ?? prev.inflation;

      const completed = (prev as any).completedEventIds || [];
      
      // Process pending events
      pendingNextEventIds = pendingNextEventIds.map(e => ({ ...e, delay: e.delay - 1 }));
      const toActivate = pendingNextEventIds.filter(e => e.delay <= 0);
      pendingNextEventIds = pendingNextEventIds.filter(e => e.delay > 0);
      
      const disabledEvents = prev.gameSettings?.disabledEvents || [];

      toActivate.forEach(e => {
        if (e.id.startsWith("ev_inf_") && newInflation <= 100) {
            extraNotifications.push({
               id: Math.random().toString(),
               title: "Ekonomide Tansiyon Düşüyor",
               message: "Enflasyonun %100'ün altına inmesiyle piyasalardaki acil durum havası yerini temkinli bir bekleyişe bıraktı.",
               type: "success"
            });
        } else if (!activeEventIds.includes(e.id) && !completed.includes(e.id) && !disabledEvents.includes(e.id)) {
            activeEventIds.push(e.id);
            extraNotifications.push({
               id: Math.random().toString(),
               title: "Başkentte Hareketli Saatler",
               message: "Ankara kulislerinde önemli bir raporun elden ele dolaştığı ve kabinede acil gündem yaratacağı konuşuluyor.",
               type: "warning"
            });
        }
      });
      
      if (!prev.history || prev.history.length === 0 || (newDate.getFullYear() === 2026 && newDate.getMonth() >= 6)) {
         if (!(prev.history?.length > 10) && 
             !completed.some(id => id.startsWith("ev_1") || id === "ev_1") && 
             !activeEventIds.some(id => id.startsWith("ev_1") || id === "ev_1") && 
             !pendingNextEventIds.some(e => e.id.startsWith("ev_1") || e.id === "ev_1") &&
             !disabledEvents.includes("ev_1")) {
           activeEventIds.push("ev_1");
           extraNotifications.push({
             id: Math.random().toString(),
             title: "Dışişleri'nde Kritik Zirve",
             message: "Dışişleri Bakanlığı kaynaklarından sızan iddialara göre, artan diplomatik gerilimler üzerine acil bir eylem planı masada.",
             type: "warning"
           });
         }
      }
      
      if (newInflation > 100 && 
          !completed.some(id => id.startsWith("ev_inf_")) && 
          !activeEventIds.some(id => id.startsWith("ev_inf_")) && 
          !pendingNextEventIds.some(e => e.id.startsWith("ev_inf_")) &&
          !disabledEvents.includes("ev_inf_1")) {
         activeEventIds.push("ev_inf_1");
         extraNotifications.push({
           id: Math.random().toString(),
           title: "Piyasalarda Hiperenflasyon Paniği",
           message: "Enflasyonun üç hanelere çıkmasıyla birlikte piyasalarda tarihi bir dalgalanma yaşanıyor. Gözler ekonomi yönetiminin atacağı acil adımlarda.",
           type: "error"
         });
      }

      let turnsSinceLastTuikSurvey = (prev.turnsSinceLastTuikSurvey || 0) + 1;
      let shouldTriggerTuik = false;
      if (turnsSinceLastTuikSurvey >= 6) {
        shouldTriggerTuik = true;
      } else if (turnsSinceLastTuikSurvey >= 3 && Math.random() < 0.3) {
        shouldTriggerTuik = true;
      }


      // Political Leverage check
      let updatedTreaties = [...(prev.treaties || [])];
      let hasTriggeredLeverage = false;
      updatedTreaties = updatedTreaties.map(t => {
        if (!hasTriggeredLeverage && t.usedPoliticalLeverage && Math.random() < 0.2 && !disabledEvents.includes("ev_political_leverage")) {
           hasTriggeredLeverage = true;
           activeEventIds.push("ev_political_leverage");
           extraNotifications.push({
             id: Math.random().toString(),
             title: "Acil Durum: Siyasi İpotek Talebi",
             message: "Daha önce siyasi ipotek (Politik Koz) vererek imzalattığınız bir anlaşmanın bedeli isteniyor. Acilen Gelen Kutusunu kontrol edin.",
             type: "error"
           });
           return { ...t, usedPoliticalLeverage: false };
        }
        return t;
      });
  
      if (shouldTriggerTuik) {
        turnsSinceLastTuikSurvey = 0;
        const surveys = getTuikSurveys(prev, prev.statistics || {});
        const randomSurvey = surveys[Math.floor(Math.random() * surveys.length)];
        
        let message = `TÜİK'in yaptığı son "Kamuyou Araştırması" sonuçlanmıştır.\n\nSoru: ${randomSurvey.question}\n\nSonuçlar:\n`;
        randomSurvey.options.forEach(opt => {
           message += `- ${opt.label}: %${opt.percentage.toFixed(1)}\n`;
        });
        
        newInboxMails.push({
           id: `tuik-${Date.now()}`,
           sender: "TÜİK",
           subject: "TÜİK Anket Sonuçları",
           preview: message.substring(0, 80) + "...",
           date: newDate,
           isRead: false,
           message: message,
           type: "info"
        });
      }

      // Add monthly budget mail
      newInboxMails.push({
        id: `budget-${Date.now()}`,
        sender: "Hazine ve Maliye Bakanlığı",
        subject: "Aylık Bütçe Raporu Özeti",
        preview: `Sayın Cumhurbaşkanım, bu ayki bütçe durumumuz ₺${(newBudget / 1000000000).toFixed(2)} Milyar seviyesindedir...`,
        date: newDate,
        isRead: false,
        message: `Sayın Cumhurbaşkanım,\n\nBu ayki güncel bütçe rakamlarımız doğrultusunda hazine rezervimiz $${(newReserves).toFixed(1)} Milyar olarak kaydedilmiştir. İç borç yükümüz ₺${(newInternalDebt / 1000000000).toFixed(2)} Milyar seviyesindedir.\n\nSaygılarımla,\nHazine ve Maliye Bakanı`,
        type: 'info'
      });

      // Apply all aggregated project effects
      if (aggregatedProjectEffects.publicSupport !== 0) {
        macroEffects.publicSupport = Math.min(100, Math.max(0, (macroEffects.publicSupport ?? prev.publicSupport) + aggregatedProjectEffects.publicSupport));
      }
      if (aggregatedProjectEffects.gdpGrowth !== 0) {
        macroEffects.gdpGrowth = (macroEffects.gdpGrowth ?? prev.gdpGrowth) + aggregatedProjectEffects.gdpGrowth;
      }
      if (aggregatedProjectEffects.inflation !== 0) {
        macroEffects.inflation = (macroEffects.inflation ?? prev.inflation) + aggregatedProjectEffects.inflation;
      }
      if (aggregatedProjectEffects.unemployment !== 0) {
        macroEffects.unemployment = Math.min(100, Math.max(0, (macroEffects.unemployment ?? prev.unemployment) + aggregatedProjectEffects.unemployment));
      }
      if (aggregatedProjectEffects.stability !== 0) {
        macroEffects.stability = Math.min(100, Math.max(0, (macroEffects.stability ?? prev.stability) + aggregatedProjectEffects.stability));
      }
      if (aggregatedProjectEffects.socialTension !== 0) {
        macroEffects.socialTension = Math.min(100, Math.max(0, (macroEffects.socialTension ?? prev.socialTension) + aggregatedProjectEffects.socialTension));
      }
      if (aggregatedProjectEffects.corruption !== 0) {
        macroEffects.corruption = Math.min(100, Math.max(0, (macroEffects.corruption ?? prev.corruption) + aggregatedProjectEffects.corruption));
      }
      if (aggregatedProjectEffects.authority !== 0) {
        macroEffects.authority = Math.min(100, Math.max(0, (macroEffects.authority ?? prev.authority) + aggregatedProjectEffects.authority));
      }
      
      let currentTaxComplianceModifier = prev.taxComplianceModifier || 0;
      let currentShadowEconomyModifier = prev.shadowEconomyModifier || 0;
      
      if (aggregatedProjectEffects.taxComplianceRate !== 0) {
        currentTaxComplianceModifier += aggregatedProjectEffects.taxComplianceRate;
      }
      if (aggregatedProjectEffects.shadowEconomySize !== 0) {
        currentShadowEconomyModifier += aggregatedProjectEffects.shadowEconomySize;
      }

      let baseSociology = { ... (macroEffects.sociology ?? prev.sociology) };
      let baseEducationLevels = { ... baseSociology.educationLevels };
      if (aggregatedProjectEffects.sociology.birthRate !== 0) baseSociology.birthRate += aggregatedProjectEffects.sociology.birthRate;
      if (aggregatedProjectEffects.sociology.womenEmployment !== 0) baseSociology.womenEmployment += aggregatedProjectEffects.sociology.womenEmployment;
      if (aggregatedProjectEffects.sociology.traditionalMarriageRate !== 0) baseSociology.traditionalMarriageRate += aggregatedProjectEffects.sociology.traditionalMarriageRate;
      if (aggregatedProjectEffects.sociology.divorceRate !== 0) baseSociology.divorceRate += aggregatedProjectEffects.sociology.divorceRate;
      if (aggregatedProjectEffects.sociology.avgHouseholdSize !== 0) baseSociology.avgHouseholdSize += aggregatedProjectEffects.sociology.avgHouseholdSize;
      if (aggregatedProjectEffects.sociology.ruralPopulation !== 0) baseSociology.ruralPopulation += aggregatedProjectEffects.sociology.ruralPopulation;
      if (aggregatedProjectEffects.sociology.educationLevels.middleSchoolAndBelow !== 0) baseEducationLevels.middleSchoolAndBelow += aggregatedProjectEffects.sociology.educationLevels.middleSchoolAndBelow;
      if (aggregatedProjectEffects.sociology.educationLevels.highSchool !== 0) baseEducationLevels.highSchool += aggregatedProjectEffects.sociology.educationLevels.highSchool;
      if (aggregatedProjectEffects.sociology.educationLevels.university !== 0) baseEducationLevels.university += aggregatedProjectEffects.sociology.educationLevels.university;
      baseSociology.educationLevels = baseEducationLevels;
      macroEffects.sociology = baseSociology;

      let basePsychology = { ... (macroEffects.psychology ?? prev.psychology) };
      for (const key of Object.keys(aggregatedProjectEffects.psychology)) {
        if (aggregatedProjectEffects.psychology[key] !== 0) {
           (basePsychology as any)[key] = Math.min(100, Math.max(0, (basePsychology as any)[key] + aggregatedProjectEffects.psychology[key]));
        }
      }
      macroEffects.psychology = basePsychology;

      let newStatistics = { ...(prev.statistics || {} as any) };
      // Popülasyon değişimi: base doğum hızı ve ekonomik stabilite ile aydan aya artış
      const stabilityFactor = (macroEffects.stability ?? prev.stability) / 100;
      const popGrowthRate = 0.0005 + (stabilityFactor * 0.0005); // aylık büyüme
      newStatistics.population = Math.floor((newStatistics.population || 85000000) * (1 + popGrowthRate));
      
      // Aktif iş gücü oranı, sosyolojideki kadın istihdamı vs gibi değerlerden etkilenir
      const baseWorkforceParticipation = 0.45; // %45 baz
      const womenEmpImpact = (baseSociology.womenEmployment / 100) * 0.15;
      newStatistics.activeWorkforce = Math.floor(newStatistics.population * (baseWorkforceParticipation + womenEmpImpact));

      let newCityPartyMembers = JSON.parse(JSON.stringify(prev.cityPartyMembers || {}));
      const currentGlobalPopSupport = macroEffects.publicSupport ?? prev.publicSupport;
      const currentGlobalPop = newStatistics.population || 85000000;
      
      // Determine max party members ratio based on public support.
      // E.g. at 50% support, maybe ~6% of people are members. 
      // Base ratio starts from 0 at 0 support, scales non-linearly
      let globalTargetMemberRatio = Math.max(0, (currentGlobalPopSupport / 100) * 0.12);
      
      Object.keys(newCityPartyMembers).forEach(city => {
        let memberData = newCityPartyMembers[city];
        memberData.history.push(memberData.current);
        if (memberData.history.length > 12) {
           memberData.history.shift(); // keep 12
        }
        
        let plateSeed = TR_CITIES.indexOf(city) + 1 || city.length;
        const isIstanbul = city === 'İstanbul';
        const bigCities = ['Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep', 'Şanlıurfa', 'Kocaeli', 'Mersin', 'Diyarbakır', 'Hatay', 'Manisa', 'Kayseri'];
        const isBigger = bigCities.includes(city) || isIstanbul;
        
        // Replicate the city population logic to get the city's real population
        const x = Math.sin(plateSeed) * 10000;
        const seededRandom = x - Math.floor(x);
        const cityPopShare = isIstanbul ? 0.187 : (isBigger ? (seededRandom * 0.04 + 0.02) : (seededRandom * 0.01 + 0.002));
        const estimatedCityPopulation = Math.floor(currentGlobalPop * cityPopShare);
        
        // Adjust the local target ratio based on party organization in this city
        let localOrgBonus = 0;
        if (prev.cityPartyStructures?.[city]) {
          (Object.values(prev.cityPartyStructures[city]) as number[]).forEach(count => {
            localOrgBonus += count * 0.05; // Each structure increases the local cap by 5%
          });
        }
        
        // Calculate the target members for this city
        const targetRatio = globalTargetMemberRatio * (1 + localOrgBonus);
        const targetMembers = Math.floor(estimatedCityPopulation * targetRatio);
        
        // Members naturally drift towards target
        const diff = targetMembers - memberData.current;
        
        // Rate of convergence is slow (e.g. 3% of the difference per month)
        // Also bounded to max +/- 3% absolute growth per month to avoid unrealistic jumps
        const maxJump = memberData.current * 0.03 + 50; // allow at least 50 members change
        let change = diff * 0.03; 
        
        // Add tiny random fluctuation (-0.5% to +0.5%)
        change += (Math.random() * 0.01 - 0.005) * Math.max(memberData.current, targetMembers);
        
        change = Math.max(-maxJump, Math.min(maxJump, change));
        
        memberData.current = Math.max(0, Math.floor(memberData.current + change));
      });

      return {
        ...prev,
        holdingRelations: newHoldingRelations,
        treaties: updatedTreaties,
        currentDate: newDate,
        activeScreen: newActiveScreen,
        activeEventIds,
        pendingNextEventIds,
        cityPartyMembers: newCityPartyMembers,
        partySocialMedia: newSocialMedia,
        activeEventId: null, // Clear old field
        pendingNextEventId: null, // Clear old field
        eventDelayCounter: 0, // Clear old field
        budget: newBudget,
        partyBudget: newPartyBudget,
        internalDebt: newInternalDebt,
        ministryProjects: newMinistryProjects,
        privateSectorProjects: newPrivateSectorProjects,
        cityGovernorFunds: newCityGovernorFunds,
        cityPartyFunds: newCityPartyFunds,
        stateFactories: newStateFactories,
        privateFactories: newPrivateFactories,
        cityPartyStructures: newCityPartyStructures,
        priceIndex: currentPriceIndex,
        taxComplianceRate: taxResults.taxComplianceRate,
        taxComplianceModifier: currentTaxComplianceModifier,
        shadowEconomySize: taxResults.shadowEconomySize,
        shadowEconomyModifier: currentShadowEconomyModifier,
        lastTurnMultipliers: newLastTurnMultipliers,
        ...macroEffects,
        statistics: newStatistics,
        activePoliciesInProcess: newActivePolicies,
        implementedPolicyIds: newImplementedIds,
        implementedPolicyDates: newImplementedDates,
        inboxMails: newInboxMails.slice(-50),
        history: [...(prev.history || []), historySnapshot].slice(-24),
        notifications: [
          ...newNotifications,
          ...(macroEffects.notifications || []),
          ...extraNotifications,
        ].slice(-12),
        ministers: newMinisters,
        partyMembers: newPartyMembers,
        pendingYearlyDecisions,
        nextElectionDate: nextElec,
        showElectionScreen,
        lastElectionResults,
        turnsSinceLastTuikSurvey
      };
    });
  };

  const renderContent = () => {
    switch (state.activeScreen) {
      case "dashboard":
        return <DashboardView state={state} setState={setState} />;
      case "news":
        return <NewsView state={state} />;
      case "economy":
      case "economy_hub":
        return <EconomyHubView state={state} setState={setState} />;
      case "economy_macro":
        return <EconomyView state={state} setState={setState} />;
      case "taxes":
        return <TaxesView state={state} setState={setState} />;
      case "budgets":
        return <BudgetsView state={state} setState={setState} />;
      case "parliament":
        return <ParliamentView state={state} setState={setState} />;
      case "cities":
        return <CitiesView state={state} setState={setState} />;
      case "cabinet":
        return <CabinetView state={state} setState={setState} />;
      case "foreignPolicy":
        return <ForeignPolicyView state={state} setState={setState} />;
      case "party":
        return <PartyView state={state} setState={setState} />;
      case "statistics":
        return <StatisticsView state={state} setState={setState} />;
      default:
        return <DashboardView state={state} setState={setState} />;
    }
  };

  const navItems = [
    { id: "dashboard", label: "Gelen Kutusu", icon: LayoutDashboard },
    { id: "news", label: "Haberler", icon: Newspaper },
    { id: "economy_hub", label: "Ekonomi", icon: TrendingUp },
    { id: "cabinet", label: "Bakanlıklar", icon: Users },
    { id: "parliament", label: "Meclis", icon: BookOpen },
    { id: "cities", label: "Harita", icon: MapPin },
    { id: "foreignPolicy", label: "Dış Politika", icon: Globe },
    { id: "party", label: "Parti", icon: Flag },
    { id: "statistics", label: "İstatistikler", icon: BarChart },
  ];

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  };

  const blockingEvents = (state.activeEventIds || []).filter(eventId => {
    if (state.selectedEventChoices?.[eventId]) return false;
    const minId = getEventMinisterId(eventId);
    if (minId) {
      const delegation = state.ministryDelegation?.[minId];
      const settings = state.ministryDelegationSettings?.[minId];
      if (delegation === 'full' || (delegation === 'partial' && settings?.eventAuthority === 'minister')) {
        const minChoice = getMinisterChoiceForEvent(eventId);
        if (minChoice) return false;
      }
    }
    return true;
  });

  return (
    <div className="flex h-screen bg-[#0a0f1c] overflow-hidden text-slate-200">
      {state.pendingYearlyDecisions && (
        <YearlyDecisionsModal state={state} setState={setState} />
      )}
      {state.showElectionScreen && (
        <ElectionModal state={state} setState={setState} />
      )}
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-900/50">
          <Landmark className="text-blue-500 mr-3" size={24} />
          <h1 className="font-bold text-lg tracking-tight text-white">
            TR Simülasyon
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => {
            const isInbox = item.id === "dashboard";
            const activeCount = state.activeEventIds?.length || 0;
            const unreadCount = isInbox ? (state.inboxMails || []).filter(m => !m.isRead).length + activeCount : 0;
            return (
              <button
                key={item.id}
                onClick={() =>
                  setState((s) => ({ ...s, activeScreen: item.id as any }))
                }
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
                  state.activeScreen === item.id || (item.id === "economy_hub" && ["economy_macro", "taxes", "budgets"].includes(state.activeScreen))
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon
                    size={20}
                    strokeWidth={state.activeScreen === item.id || (item.id === "economy_hub" && ["economy_macro", "taxes", "budgets"].includes(state.activeScreen)) ? 2.5 : 2}
                  />
                  <span className="font-medium">{item.label}</span>
                </div>
                {unreadCount > 0 && (
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${state.activeScreen === item.id ? "bg-white text-blue-600" : "bg-blue-600 text-white"}`}>
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => setShowSettings(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
          >
            <Settings size={20} />
            <span className="font-medium">Oyun İçi Editörü</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-slate-900/80 backdrop-blur border-b border-slate-800 z-10">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg">
              <Menu size={24} />
            </button>
            <div className="hidden sm:flex items-center bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-1.5 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
              <Search size={16} className="text-slate-400" />
              <input
                type="text"
                placeholder="Arama..."
                className="bg-transparent border-none outline-none text-sm ml-2 text-slate-200 placeholder:text-slate-500 w-48"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex flex-col items-end group relative cursor-pointer" title={`Halk Desteği: %${state.publicSupport.toFixed(1)}`}>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                  Halk Desteği
                </span>
                <div className="w-16 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden border border-slate-700">
                  <div
                    className="h-full bg-emerald-500"
                    style={{ width: `${state.publicSupport}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex flex-col items-end group relative cursor-pointer" title={`İstikrar: %${state.stability.toFixed(1)}`}>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                  İstikrar
                </span>
                <div className="w-16 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden border border-slate-700">
                  <div
                    className="h-full bg-blue-500"
                    style={{ width: `${state.stability}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex flex-col items-end group relative cursor-pointer" title={`Otorite: %${state.authority.toFixed(1)}`}>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                  Otorite
                </span>
                <div className="w-16 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden border border-slate-700">
                  <div
                    className="h-full bg-indigo-500"
                    style={{ width: `${state.authority}%` }}
                  ></div>
                </div>
              </div>
              <div
                className="flex flex-col items-end group relative cursor-pointer"
                title={`Yolsuzluk: %${state.corruption.toFixed(1)}`}
              >
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                  Yolsuzluk
                </span>
                <div className="w-16 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden border border-slate-700">
                  <div
                    className="h-full bg-red-500"
                    style={{ width: `${state.corruption}%` }}
                  ></div>
                </div>
              </div>
              <div
                className="flex flex-col items-end group relative cursor-pointer"
                title={`Toplumsal Tansiyon: %${state.socialTension.toFixed(1)}`}
              >
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                  Tansiyon
                </span>
                <div className="w-16 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden border border-slate-700">
                  <div
                    className="h-full bg-orange-500"
                    style={{ width: `${state.socialTension}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-700 mx-2 hidden sm:block"></div>

            <div className="flex items-center gap-4">
              <button 
                className="p-2 text-slate-400 hover:text-slate-200 relative group"
                onClick={() => setState(s => ({ ...s, activeScreen: "dashboard" as any }))}
              >
                <Bell size={20} />
                {(((state.inboxMails || []).filter(m => !m.isRead).length + (state.activeEventIds?.length || 0)) > 0) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-slate-900 animate-pulse"></span>
                )}
              </button>

              <div className="flex items-center gap-3 bg-slate-800/80 border border-slate-700 px-4 py-2 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <span className="font-mono text-sm font-bold text-slate-200 tracking-wider">
                  {formatDate(state.currentDate)}
                </span>
                <button
                  className={`ml-2 transition-colors ${state.pendingYearlyDecisions || blockingEvents.length > 0 ? "text-slate-600 cursor-not-allowed" : "hover:text-blue-400 text-slate-400"}`}
                  onClick={() => {
                    if (!state.pendingYearlyDecisions && blockingEvents.length === 0) handleAdvanceTime();
                  }}
                  disabled={!!state.pendingYearlyDecisions || blockingEvents.length > 0}
                  title={state.pendingYearlyDecisions ? "Önce Yıllık Kararları tamamlayın" : blockingEvents.length > 0 ? "Önce gelen kutunuzdaki önemli kararları vermelisiniz" : "Sonraki Ay"}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative">
          {renderContent()}
        </div>
      </main>

      {showSettings && (
        <SettingsModal 
          state={state} 
          setState={setState} 
          onClose={() => setShowSettings(false)} 
        />
      )}
    </div>
  );
}
