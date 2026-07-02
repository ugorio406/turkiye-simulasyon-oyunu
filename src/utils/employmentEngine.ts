import { MinistryStructure } from "../data/ministryProjects";
import { GameState } from "../types";

// Toplam İşgücü (Aktif çalışabilir nüfus - Yaklaşık 35 Milyon)
export const TOTAL_WORKFORCE = 35000000;

export function getEmploymentCapacity(structure: MinistryStructure): number {
  if (structure.employmentCapacity) {
    return structure.employmentCapacity;
  }
  
  // İstihdam Katsayısı (Default Calculation based on Base Cost)
  // Ortalama 1 Milyar TL'lik bir yatırım 1200 kişi doğrudan istihdam yaratır.
  const costInBillion = structure.baseCost / 1000000000;
  
  let typeMultiplier = 1.0;
  // Yapı tipine göre katsayı ayarlamaları (id string üzerinden tahmin)
  if (structure.id.includes('hastane') || structure.id.includes('saglik')) typeMultiplier = 1.8; // Hastaneler emek yoğun (doktor, hemşire vb.)
  else if (structure.id.includes('okul') || structure.id.includes('lise') || structure.id.includes('universite')) typeMultiplier = 1.5; // Okullar öğretmen/görevli
  else if (structure.id.includes('osb') || structure.id.includes('fabrika') || structure.id.includes('endustri')) typeMultiplier = 3.5; // Sanayi ve üretim tesisleri yoğun istihdam
  else if (structure.id.includes('adalet') || structure.id.includes('adliye')) typeMultiplier = 1.2;
  else if (structure.id.includes('kutuphane') || structure.id.includes('park') || structure.id.includes('bahce')) typeMultiplier = 0.5; // Düşük istihdam
  else if (structure.id.includes('otoyol') || structure.id.includes('kopru')) typeMultiplier = 0.3; // İnşaat sonrası sürekli istihdamı düşüktür
  
  let baseJobs = Math.floor(costInBillion * 1200 * typeMultiplier);
  
  // En az 10 kişi
  return Math.max(10, baseJobs);
}

/**
 * Bu fonksiyon, projede sağlanan ilerleme (progress) kadarıyla 
 * kaç yeni iş imkanı yaratıldığını ve bunun işsizlik oranını ne kadar düşürdüğünü hesaplar.
 */
export function calculateEmploymentImpact(structure: MinistryStructure, progressDelta: number, targetLevel: number = 1): { jobsCreated: number, unemploymentDropRate: number } {
  const baseCapacity = getEmploymentCapacity(structure);
  
  let levelMultiplier = 1.0;
  if (structure.levelEffectsMultipliers && targetLevel > 1) {
    levelMultiplier = structure.levelEffectsMultipliers[targetLevel - 1] || 1.0;
  }

  const totalJobsForStructure = baseCapacity * levelMultiplier;
  
  // Projenin sadece bu aylık ilerleme yüzdesine denk gelen kısmı
  const jobsCreatedThisMonth = Math.floor(totalJobsForStructure * (progressDelta / 100));

  // 1 Milyon yeni istihdam işsizlik oranını ne kadar düşürür?
  // İşsizlik oranı = İşsiz Nüfus / Toplam İşgücü
  // Delta Unemp % = (jobsCreatedThisMonth / TOTAL_WORKFORCE) * 100
  const unemploymentDropRate = (jobsCreatedThisMonth / TOTAL_WORKFORCE) * 100;

  return {
    jobsCreated: jobsCreatedThisMonth,
    unemploymentDropRate: unemploymentDropRate
  };
}
