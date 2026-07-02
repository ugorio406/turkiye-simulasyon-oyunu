import { Policy } from "../types";
import { part1Policies } from "./policies/part1";
import { part2Policies } from "./policies/part2";
import { part3Policies } from "./policies/part3";
import { part4Policies } from "./policies/part4";
import { newSocialPolicies, newEconomyPolicies } from "./policies/part5";
import { newHealthPolicies } from "./policies/part6";
import { newCulturePolicies } from "./policies/part7";
import { newFamilyPolicies } from "./policies/part8";
import { newEducationPolicies } from "./policies/part9";
import { newEnvironmentPolicies } from "./policies/part10";
import { newEnergyPolicies } from "./policies/part11";
import { newMigrationPolicies } from "./policies/part12";
import { newCustomsPolicies } from "./policies/part13";
import { newHusbandryPolicies } from "./policies/part14";
import { newHousingPolicies } from "./policies/part15";
import { newMiningPolicies } from "./policies/part16";
import { newIntelligencePolicies } from "./policies/part17";
import { newMilitaryPolicies } from "./policies/part18";
import { newAgriculturePolicies } from "./policies/part19";
import { newTourismPolicies } from "./policies/part20";
import { newTransportationPolicies } from "./policies/part21";
import { newJusticePolicies } from "./policies/part22";
import { existingEconomyPolicies } from "./policies/part23";
import { newSecurityPolicies } from "./policies/part24";
import { newPoliticalPolicies, existingPoliticalPolicies } from "./policies/part25";
import { taxPolicies } from "./policies/taxPolicies";

import { initialTaxes } from './taxes';

const oneTimePolicyIds = [
  "eko-mevcut-10", // Altın tahvili borçlanma
  "eko-yeni-sag-10", // TVF Halka Arz
  "eko-yeni-sol-2", // Yeniden Kamulaştırma
  "eko-yeni-karma-2", // Dijital TL Altyapı
  "eko-yeni-sol-10", // Kooperatif Bankası Kurulumu
  "rad-1", // Tam Devletleştirme
  "rad-33", // %100 Servet Müsaderesi
  "rad-32", // Sığınmacı Sınırdışı
];

export const initialPolicies: Policy[] = [
  ...part1Policies,
  ...part2Policies,
  ...part3Policies,
  ...part4Policies,
  ...newSocialPolicies,
  ...newEconomyPolicies,
  ...newHealthPolicies,
  ...newCulturePolicies,
  ...newFamilyPolicies,
  ...newEducationPolicies,
  ...newEnvironmentPolicies,
  ...newEnergyPolicies,
  ...newMigrationPolicies,
  ...newCustomsPolicies,
  ...newHusbandryPolicies,
  ...newHousingPolicies,
  ...newMiningPolicies,
  ...newIntelligencePolicies,
  ...newMilitaryPolicies,
  ...newAgriculturePolicies,
  ...newTourismPolicies,
  ...newTransportationPolicies,
  ...newJusticePolicies,
  ...existingEconomyPolicies,
  ...newSecurityPolicies,
  ...existingPoliticalPolicies,
  ...newPoliticalPolicies,
  ...taxPolicies,
].map(p => ({
  ...p,
  costType: oneTimePolicyIds.includes(p.id) ? "Tek Seferlik" : "Yıllık"
}));

export function getPolicyCost(policyId: string): number {
  if (policyId.startsWith("LAW_CHANGE_")) return 0;
  
  // Hardcoded specific policy costs (in TRY per year, non-indexed)
  const specificCosts: Record<string, number> = {
    "eko-mevcut-1": 800_000_000_000, // KKM Cost
    "eko-mevcut-3": 150_000_000_000, // İhracat Reeskont
    "eko-mevcut-4": 100_000_000_000, // BES Devlet Katkısı
    "eko-mevcut-5": 500_000_000_000, // Asgari Ücret Vergi Muafiyeti (Tax loss)
    "eko-mevcut-6": 200_000_000_000, // KGF Kefalet
    "eko-mevcut-7": 120_000_000_000, // Bölgesel Yatırım Teşvik
    "eko-mevcut-9": 90_000_000_000, // Döviz Kazandırıcı Hizmet
    "eko-mevcut-11": 80_000_000_000, // Esnaf Kredi Sübvansiyonu
    // Some revenue generators
    "eko-mevcut-2": -50_000_000_000, // TVF Kâr payı
    "eko-mevcut-10": -30_000_000_000, // Altın tahvili borçlanma (short term revenue)

    // YENİ EKONOMİ POLİTİKALARI MALİYETLERİ (Karma)
    "eko-yeni-karma-1": -200_000_000_000, // Karbon Vergisi (Revenue)
    "eko-yeni-karma-2": 50_000_000_000, // Dijital TL Altyapı
    "eko-yeni-karma-3": 150_000_000_000, // İnovasyon Vadileri
    "eko-yeni-karma-4": 80_000_000_000, // Akıllı Sözleşmeler
    "eko-yeni-karma-5": 0, // MB Bağımsızlığı
    "eko-yeni-karma-6": -100_000_000_000, // Vergi Tabanı Genişletme (Revenue)
    "eko-yeni-karma-7": 30_000_000_000, // Melek Yatırım Fonu
    "eko-yeni-karma-8": -50_000_000_000, // Emeklilik Fonu Yönlendirme (Revenue/Savings)
    "eko-yeni-karma-9": 40_000_000_000, // Kadın Kredi
    "eko-yeni-karma-10": -20_000_000_000, // Tech Visa (Revenue)

    // YENİ EKONOMİ POLİTİKALARI MALİYETLERİ (Sol)
    "eko-yeni-sol-1": -600_000_000_000, // Servet Vergisi (Revenue)
    "eko-yeni-sol-2": 1_000_000_000_000, // Yeniden Kamulaştırma (Cost)
    "eko-yeni-sol-3": 100_000_000_000, // Fiyat Tavanı (Sübvansiyon/Denetim Maliyeti)
    "eko-yeni-sol-4": 0, // Ko-Determinasyon
    "eko-yeni-sol-5": -300_000_000_000, // Rant Vergisi (Revenue)
    "eko-yeni-sol-6": -150_000_000_000, // Tobin Vergisi (Revenue)
    "eko-yeni-sol-7": -200_000_000_000, // KÖİ İptali (Savings/Revenue)
    "eko-yeni-sol-8": 400_000_000_000, // Asgari Ücret Endeks (Devlet yükü)
    "eko-yeni-sol-9": -150_000_000_000, // Korumacı Gümrük (Revenue)
    "eko-yeni-sol-10": 100_000_000_000, // Kooperatif Bankası Kurulumu

    // YENİ EKONOMİ POLİTİKALARI MALİYETLERİ (Sağ)
    "eko-yeni-sag-1": -200_000_000_000, // Yabancı Mülkiyet (Revenue/FDI)
    "eko-yeni-sag-2": 500_000_000_000, // Flat Tax (Lost Revenue)
    "eko-yeni-sag-3": -50_000_000_000, // Serbest Piyasa (Tasarruf)
    "eko-yeni-sag-4": 150_000_000_000, // KÖİ Muafiyet (Lost Revenue)
    "eko-yeni-sag-5": 0, // Tam Dalgalı Kur
    "eko-yeni-sag-6": -20_000_000_000, // Kripto Cenneti (Dolaylı gelir)
    "eko-yeni-sag-7": -100_000_000_000, // Kıdem Fonu (Savings for state/employers)
    "eko-yeni-sag-8": -50_000_000_000, // Endüstriyel Tarım (Revenue)
    "eko-yeni-sag-9": -50_000_000_000, // Yabancı Banka İzni (Revenue)
    "eko-yeni-sag-10": -1_000_000_000_000, // TVF Halka Arz (Massive short-term revenue)

    // YENİ EMNİYET POLİTİKALARI MALİYETLERİ
    // Karma
    "emn-yeni-karma-1": 40_000_000_000,
    "emn-yeni-karma-2": 25_000_000_000,
    "emn-yeni-karma-3": 15_000_000_000,
    "emn-yeni-karma-4": 60_000_000_000,
    "emn-yeni-karma-5": 5_000_000_000,
    "emn-yeni-karma-6": 20_000_000_000,
    "emn-yeni-karma-7": 10_000_000_000,
    "emn-yeni-karma-8": 35_000_000_000,
    "emn-yeni-karma-9": 10_000_000_000,
    "emn-yeni-karma-10": 50_000_000_000,
    // Sol
    "emn-yeni-sol-1": -20_000_000_000, // Merkezi bütçe azalır, yerel artar
    "emn-yeni-sol-2": -15_000_000_000, // Ekipman tasarrufu
    "emn-yeni-sol-3": 5_000_000_000,
    "emn-yeni-sol-4": 0,
    "emn-yeni-sol-5": 0,
    "emn-yeni-sol-6": 2_000_000_000,
    "emn-yeni-sol-7": -30_000_000_000, // Bakım tasarrufu
    "emn-yeni-sol-8": 5_000_000_000,
    "emn-yeni-sol-9": 0,
    "emn-yeni-sol-10": -100_000_000_000, // Bütçe kesintisi
    // Sağ
    "emn-yeni-sag-1": 100_000_000_000,
    "emn-yeni-sag-2": -10_000_000_000, // Ekipman iptal tasarrufu
    "emn-yeni-sag-3": 0,
    "emn-yeni-sag-4": 10_000_000_000, // Cezaevi bakım maliyeti
    "emn-yeni-sag-5": 0,
    "emn-yeni-sag-6": 150_000_000_000,
    "emn-yeni-sag-7": -20_000_000_000, // Kısmi özelleştirme tasarrufu
    "emn-yeni-sag-8": 200_000_000_000, // Askeri araç
    "emn-yeni-sag-9": 80_000_000_000,
    "emn-yeni-sag-10": 30_000_000_000,
  };

  if (policyId.startsWith('tax-')) {
    const taxDef = initialTaxes.find(t => t.id === policyId);
    if (taxDef) {
       const rate = taxDef.defaultEnactRate || taxDef.initialRate || 10;
       return -(taxDef.baseRevenuePerPercent * rate);
    }
    return 0;
  }

  if (specificCosts[policyId] !== undefined) {
    return specificCosts[policyId];
  }

  const pol = initialPolicies.find(p => p.id === policyId);
  if (pol && pol.cost !== undefined) {
    return pol.cost;
  }

  let hash = 0;
  for (let i = 0; i < policyId.length; i++) {
    hash = (hash << 5) - hash + policyId.charCodeAt(i);
    hash |= 0;
  }
  const isRevenue = Math.abs(hash) % 100 < 30; // 30% chance to be a revenue generating policy
  const magnitude = (Math.abs(hash * 13) % 4950) + 50; // Between 50 Million and 5 Billion
  let cost = magnitude * 1000000 * 20; // x20 Multiplier for GDP scaling
  if (isRevenue) cost = -cost; // Negative cost = revenue
  return cost;
}
