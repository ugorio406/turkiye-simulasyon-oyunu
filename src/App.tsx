/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { GameState } from "./types";
import { Layout } from "./components/Layout";
import { initialTaxes } from "./data/taxes";
import {
  calculateMinistryBudgets,
  calculateTaxRevenue,
} from "./utils/taxesUtils";
import { initialTreaties } from "./data/treaties";
import { initialPolicies } from "./data/policies";
import { TR_CITIES } from "./data/ministryProjects";
import { PARTY_STRUCTURES } from "./data/partyStructures";

function getInitialPartyStructures() {
  const structs: Record<string, Record<string, number>> = {};
  TR_CITIES.forEach((cityName, idx) => {
    const plate = idx + 1;
    const isBigger = [34, 6, 35, 16, 7, 1, 42, 27, 41, 21].includes(plate);
    const isIstanbul = plate === 34;
    
    // We are the ruling party with 45% votes, so we have strong organization
    structs[cityName] = {
      'il_baskanligi': 1,
      'genclik_kollari': isBigger ? (isIstanbul ? 6 : 3) : 1,
      'kadin_kollari': isBigger ? (isIstanbul ? 6 : 3) : 1,
      'secim_koordinasyon': isBigger ? 1 : 0,
      'parti_okulu': isIstanbul ? 1 : (isBigger ? 1 : 0),
      // Randomize mahalle teskilati based on city size
      'mahalle_teskilati': isIstanbul ? 40 : (isBigger ? 10 : 3),
      'sosyal_yardim': isIstanbul ? 5 : (isBigger ? 2 : 1),
      'medya_iletisim': isBigger ? 1 : 0,
    };
  });
  return structs;
}

function getInitialPartyMembers() {
  const members: Record<string, { current: number, history: number[] }> = {};
  const globalPopulation = 85000000;
  
  TR_CITIES.forEach((cityName, idx) => {
    let plateSeed = idx + 1;
    const isIstanbul = cityName === 'İstanbul';
    const bigCities = ['Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep', 'Şanlıurfa', 'Kocaeli', 'Mersin', 'Diyarbakır', 'Hatay', 'Manisa', 'Kayseri'];
    const isBigger = bigCities.includes(cityName) || isIstanbul;
    
    // seeded random logic replica
    const x = Math.sin(plateSeed++) * 10000;
    const seededRandom = x - Math.floor(x);
    
    const cityPopShare = isIstanbul ? 0.187 : (isBigger ? (seededRandom * 0.04 + 0.02) : (seededRandom * 0.01 + 0.002));
    const cityPopulation = Math.floor(globalPopulation * cityPopShare);
    
    // If we have 45% vote, party members could be ~4-6% of population
    const baseMembers = Math.floor(cityPopulation * 0.05);
    
    // Generate some mock history for the last 3 months
    const history = [
      Math.floor(baseMembers * 0.98), // 3 months ago
      Math.floor(baseMembers * 0.99), // 2 months ago
      Math.floor(baseMembers * 0.995) // 1 month ago
    ];
    
    members[cityName] = {
      current: baseMembers,
      history: history
    };
  });
  
  return members;
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    cityPartyMembers: getInitialPartyMembers(),
    cityPartyStructures: getInitialPartyStructures(),
    partyCampaignVision: "Ilımlı ve Kapsayıcı",
    politicalLaws: {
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
    },
    partySocialMedia: {
      x: 2500000,
      youtube: 750000,
      instagram: 1800000
    },
    currentDate: new Date(2026, 0, 1), // Jan 1, 2026
    inboxMails: [],
    nextElectionDate: new Date(2028, 5, 1), // June 2028
    presidentTermCount: 2, // Starts in the 2nd term
    lastElectionResults: {
      iktidar: 45,
      cumhuriyet: 32,
      milliyetci: 23,
      iktidarSeats: 282,
      cumhuriyetSeats: 187,
      milliyetciSeats: 131,
      digerSeats: 0,
      appliedHazineBaraji: 3,
      appliedHazineMiktari: 4,
      appliedMeclisUyeSayisi: 600,
    },
    budget: 2000000000000,
    internalDebt: 3500000000000, // 3.5 Trillion TRY initial internal debt
    interestRate: 50.0, // Initial interest rate 50%
    exchangeRate: 30.1,
    reserves: 145.0,
    reservePolicy: "aggressive_defense",
    externalDebt: 500.0,
    cdsScore: 450.0,
    centralBankMode: "anti-inflation",
    taxComplianceRate: 85.0,
    shadowEconomySize: 18.0,
    monthlyMoneyPrinting: 18250000000,
    minimumWage: 28000,
    pension: 20000,
    civilServantSalary: 60000,
    pendingYearlyDecisions: false,
    priceIndex: 1.0,
    taxComplianceModifier: 0,
    shadowEconomyModifier: 0,
    marketData: {
      bist100: 9500,
      sp500: 5100,
      goldOunceUsd: 2050,
      euroRate: 32.5,
    },
    activeScenarios: [],
    history: [],
    publicSupport: 48.5,
    stability: 65.0,
    corruption: 45.0,
    socialTension: 60.0,
    authority: 55.0,
    inflation: 65.0,
    unemployment: 8.9,
    gdpGrowth: 4.2,
    gdp: 35000000000000,
    gdpPerCapita: 13679,
    activeScreen: "dashboard",
    activePoliciesInProcess: [],
    implementedPolicyIds: initialPolicies
      .filter((p) => p.isImplemented)
      .map((p) => p.id),
    implementedPolicyDates: {},
    treaties: initialTreaties,
    statistics: {
      population: 85000000,
      activeWorkforce: 35000000,
      lifeExpectancy: 78.6,
      infantMortality: 9.2,
      doctorPerCapita: 2.2,
      hospitalBedCapacity: 28,
      generalHealthIndex: 65,

      literacyRate: 97.4,
      pisaScores: 468,
      universityQualityIndex: 45,
      rdSpendingGdp: 1.09,
      innovationIndex: 40,

      internetAccessRate: 85,
      fiberInfrastructure: 30,
      cleanEnergyUsage: 54,
      technologyExport: 3.2,
      publicTransportEfficiency: 60,

      greenSpacePerCapita: 6.5,
      airQualityIndex: 45,
      recyclingRate: 22,
      disasterReadiness: 35,
      housingAffordability: 40,

      humanDevelopmentIndex: 0.838,
      genderEqualityIndex: 55,
      pressFreedomIndex: 30,
      culturalConsumption: 25,
      sportingSuccess: 50,

      crimeRate: 4.2,
      justiceEfficiency: 40,
      transparencyIndex: 35,
      socialTrust: 20,
      civicParticipation: 15,
    },
    sociology: {
      birthRate: 1.51,
      womenEmployment: 36.3,
      traditionalMarriageRate: 60.1,
      divorceRate: 11.4,
      avgHouseholdSize: 3.1,
      ruralPopulation: 7.0, // Initial rural population
      educationLevels: {
        middleSchoolAndBelow: 48.0,
        highSchool: 28.0,
        university: 24.0,
      },
    },
    psychology: {
      generalHappiness: 42.5,
      futureHope: 38.0,
      stressLevel: 75.2,
      politicalPolarization: 82.1,
      trustInJustice: 35.4,
      youthAnxiety: 78.9,
      socialMediaAddiction: 68.5,
      nationalPride: 70.0,
    },
    politicalProfile: {
      conservatism: 45.0,
      nationalism: 55.0,
      liberalism: 25.0,
      socialDemocracy: 30.0,
      authoritarianism: 40.0,
      secularism: 60.0,
    },
    notifications: [],
    taxRates: initialTaxes.reduce(
      (acc, tax) => ({ ...acc, [tax.id]: tax.initialRate }),
      {},
    ),
    ministers: {
      maliye: { name: "Cemal Kara", changedThisTurn: false },
      icisleri: { name: "Hakan Yılmaz", changedThisTurn: false },
      savunma: { name: "Orhan Tuncel", changedThisTurn: false },
      adalet: { name: "Kerem Atasoy", changedThisTurn: false },
      egitim: { name: "Oğuz Aslan", changedThisTurn: false },
      saglik: { name: "Selim Yaman", changedThisTurn: false },
      calisma_sosyal_guvenlik: { name: "Esra Yıldız", changedThisTurn: false },
      cevre_sehircilik: { name: "Sarp Demirci", changedThisTurn: false },
      tarim_hayvancilik: { name: "Turgut Özcan", changedThisTurn: false },
      ulastirma: { name: "Kadir Cengiz", changedThisTurn: false },
      enerji: { name: "Eren Yılmaz", changedThisTurn: false },
      disisleri: { name: "Oğuzhan Kaya", changedThisTurn: false },
      genclik_spor: { name: "Umut Koç", changedThisTurn: false },
      aile_sosyal: { name: "Banu Yıldırım", changedThisTurn: false },
      sanayi_teknoloji: { name: "Koray Çelik", changedThisTurn: false },
      kultur_turizm: { name: "Tolga Eser", changedThisTurn: false },
      ticaret: { name: "Sami Bulut", changedThisTurn: false },
    },
    ministryDelegation: {
      maliye: 'full',
      icisleri: 'full',
      savunma: 'full',
      adalet: 'full',
      egitim: 'full',
      saglik: 'full',
      calisma_sosyal_guvenlik: 'full',
      cevre_sehircilik: 'full',
      tarim_hayvancilik: 'full',
      ulastirma: 'full',
      enerji: 'full',
      disisleri: 'full',
      genclik_spor: 'full',
      aile_sosyal: 'full',
      sanayi_teknoloji: 'full',
      kultur_turizm: 'full',
      ticaret: 'full'
    },
    ministryProjects: {
    },
  });

  const prevSubBudgetsRef = useRef(gameState.subBudgetMultipliers);

  useEffect(() => {
    if (gameState.subBudgetMultipliers !== prevSubBudgetsRef.current) {
      const prevSubBudgets = prevSubBudgetsRef.current;
      prevSubBudgetsRef.current = gameState.subBudgetMultipliers;

      const taxResults = calculateTaxRevenue(gameState.taxRates || {}, gameState);
      const totalYearlyRevenue = taxResults.totalYearlyRevenue;

      const oldCost = calculateMinistryBudgets(
        { ...gameState, subBudgetMultipliers: prevSubBudgets },
        totalYearlyRevenue,
      ).totalMinistryMonthlyCost;
      const newCost = calculateMinistryBudgets(
        gameState,
        totalYearlyRevenue,
      ).totalMinistryMonthlyCost;

      const diff = newCost - oldCost;

      if (Math.abs(diff) > 1000) {
        const diffRatio = diff / (oldCost || 1);
        setGameState((s) => {
          const newGdpGrowth = Math.max(-10, s.gdpGrowth + diffRatio * 5.0);
          const newInflation = Math.max(0, s.inflation + diffRatio * 8.0);
          const newSupport = Math.max(
            0,
            Math.min(100, s.publicSupport + diffRatio * 3.0),
          );

          return {
            ...s,
            budget: s.budget - diff * 12,
            gdpGrowth: parseFloat(newGdpGrowth.toFixed(2)),
            inflation: parseFloat(newInflation.toFixed(2)),
            publicSupport: parseFloat(newSupport.toFixed(2)),
          };
        });
      }
    }
  }, [gameState.subBudgetMultipliers]);

  return <Layout state={gameState} setState={setGameState} />;
}
