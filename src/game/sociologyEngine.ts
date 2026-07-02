import { GameState } from '../types';
import { ministrySubCategories } from '../utils/taxesUtils';

import { getActiveScenariosInfo } from './scenarios';

function monthDiff(d1: Date, d2: Date) {

  let months;
  months = (d2.getFullYear() - d1.getFullYear()) * 12;
  months -= d1.getMonth();
  months += d2.getMonth();
  return months <= 0 ? 0 : months;
}

export function calculateSociologyEffects(prevState: GameState): Partial<GameState> {
  const soc = { ...(prevState.sociology || {
    birthRate: 1.51,
    womenEmployment: 36.3,
    traditionalMarriageRate: 60.1,
    divorceRate: 11.4,
    avgHouseholdSize: 3.1,
    ruralPopulation: 7.0,
    educationLevels: {
      middleSchoolAndBelow: 48.0,
      highSchool: 28.0,
      university: 24.0
    }
  }) };

  const psy = { ...(prevState.psychology || {
    generalHappiness: 42.5,
    futureHope: 38.0,
    stressLevel: 75.2,
    politicalPolarization: 82.1,
    trustInJustice: 35.4,
    youthAnxiety: 78.9,
    socialMediaAddiction: 68.5,
    nationalPride: 70.0
  }) };

  const pol = { ...(prevState.politicalProfile || {
    conservatism: 45.0,
    nationalism: 55.0,
    liberalism: 25.0,
    socialDemocracy: 30.0,
    authoritarianism: 40.0,
    secularism: 60.0
  }) };

  const dates = prevState.implementedPolicyDates || {};
  const currentDate = new Date(prevState.currentDate);

  let deltaBirthRate = 0;
  let deltaWomenEmployment = 0;
  let deltaTraditionalMarriageRate = 0;
  let deltaDivorceRate = 0;
  let deltaAvgHouseholdSize = 0;
  let deltaRuralPopulation = 0;
  
  let deltaEduMiddle = 0;
  let deltaEduHigh = 0;
  let deltaEduUni = 0;

  for (const policyId of prevState.implementedPolicyIds) {
    const fundingMult = (prevState.policyFundingLevels?.[policyId] ?? 100) / 100;
    if (!dates[policyId]) continue;
    
    const enactedDate = new Date(dates[policyId]);
    const monthsActive = monthDiff(enactedDate, currentDate);

    // Apply incremental month-by-month effects or step effects depending on monthsActive
    
    // yal-1: Çok Kuşaklı Aile Konutları -> Increases avg household size
    if (policyId === 'yal-1') {
       if (monthsActive < 24) deltaAvgHouseholdSize += (0.005 * fundingMult); // Quick early adoption
       else if (monthsActive < 60) deltaAvgHouseholdSize += (0.002 * fundingMult);
    }
    
    // yal-2: Ebeveyn İzin Bankası -> Boosts birth rate, boosts women employment slightly
    if (policyId === 'yal-2') {
       if (monthsActive > 9 && monthsActive < 48) deltaBirthRate += (0.005 * fundingMult); // Takes 9 months to see births
       if (monthsActive < 36) deltaWomenEmployment += (0.05 * fundingMult);
    }

    // yal-11: Ev İçi Emeğin Ücretlendirilmesi -> Plummets women formal employment, slight birth rate boost
    if (policyId === 'yal-11') {
       if (monthsActive < 24) deltaWomenEmployment -= (0.2 * fundingMult); 
       if (monthsActive > 9 && monthsActive < 36) deltaBirthRate += (0.008 * fundingMult);
    }

    // yal-13: Eşit Ebeveyn İzni -> Boosts women employment heavily
    if (policyId === 'yal-13') {
       if (monthsActive < 48) deltaWomenEmployment += (0.15 * fundingMult);
    }

    // yal-15: Eşit Evlilik -> Decreases traditional marriage rate, boosts non-trad unions (not tracked directly, so traditional goes down)
    if (policyId === 'yal-15') {
       if (monthsActive < 60) deltaTraditionalMarriageRate -= (0.1 * fundingMult);
    }

    // yal-19: Eşit Miras -> Increases divorce rate (due to financial independence)
    if (policyId === 'yal-19') {
       if (monthsActive < 36) deltaDivorceRate += (0.05 * fundingMult);
    }

    // yal-20: Konut Haktır -> Decreases household size (youth move out)
    if (policyId === 'yal-20') {
       if (monthsActive < 60) deltaAvgHouseholdSize -= (0.008 * fundingMult);
    }

    // yal-22: Evlilik Öncesi Eğitim -> Temporarily decreases marriage rate, then stabilizes divorce rate
    if (policyId === 'yal-22') {
       if (monthsActive < 12) deltaTraditionalMarriageRate -= (0.2 * fundingMult); // Early shock
       if (monthsActive > 24 && monthsActive < 60) deltaDivorceRate -= (0.08 * fundingMult); // Long term stability
    }

    // yal-27: Doğum Sermayesi -> Heavy birth rate boost
    if (policyId === 'yal-27') {
       if (monthsActive > 9 && monthsActive < 60) deltaBirthRate += (0.012 * fundingMult);
    }

    // --- EĞİTİM POLİTİKALARI (yeg-*) ---

    // yeg-2: Okul-Sanayi Entegrasyonu (Lise son staj)
    if (policyId === 'yeg-2') {
       if (monthsActive >= 3 && monthsActive <= 6) {
           // İlk 3-6 ay: Öğrenciler stajda asgari ücretin bir kısmını aldığı için ortaokul terk oranları düşer, liseye hücum başlar.
           deltaEduHigh += (0.20 * fundingMult);
           deltaEduMiddle -= (0.20 * fundingMult);
       } else if (monthsActive > 6 && monthsActive <= 36) {
           // 6. aydan sonra: Stajını bitiren meslek lisesi mezunları doğrudan mavi yakalı işlere geçer, üniversite sınavına girmez.
           deltaEduHigh += (0.15 * fundingMult);
           deltaEduUni -= (0.15 * fundingMult);
       }
    }

    // yeg-14: Öğrenci Kredi Borçlarının Tamamen Silinmesi ve Karşılıksız Burs
    if (policyId === 'yeg-14') {
       if (monthsActive >= 1 && monthsActive <= 3) {
           // İlk 1-3 ay: Sadece borç silindiği için finansal rahatlama olur, ancak yeni kayıt dönemi ufaktan etkilenir.
           deltaEduUni += (0.10 * fundingMult);
       } else if (monthsActive > 3 && monthsActive <= 12) {
           // 3. ile 12. ay: Karşılıksız burs cazibesiyle devasa bir üniversite kaydı dalgası (gençler iş aramak yerine üniversite uzatır).
           deltaEduUni += (0.30 * fundingMult);
           deltaEduHigh -= (0.30 * fundingMult);
       }
    }

    // yeg-15: Okullarda Ücretsiz Sıcak Yemek
    if (policyId === 'yeg-15') {
       if (monthsActive >= 1 && monthsActive < 48) {
           deltaEduMiddle -= (0.15 * fundingMult); // Okul terki çok hızlı düşer
           deltaEduHigh += (0.10 * fundingMult);
           deltaEduUni += (0.05 * fundingMult);
       }
    }

    // yeg-21: Voucher (Eğitim Çeki)
    if (policyId === 'yeg-21') {
       if (monthsActive >= 6 && monthsActive < 60) {
           deltaEduHigh += (0.05 * fundingMult); 
           deltaEduUni += (0.05 * fundingMult);
           deltaEduMiddle -= (0.10 * fundingMult); 
       }
    }

    // yeg-24: Ev Okulu (Homeschooling)
    if (policyId === 'yeg-24') {
       if (monthsActive >= 3 && monthsActive < 36) {
           deltaEduMiddle += (0.20 * fundingMult); // Örgün eğitimden çekilmeler ortaokul terk istatistiğini şişirir
           deltaEduHigh -= (0.15 * fundingMult);
           deltaEduUni -= (0.05 * fundingMult);
       }
    }

    // yeg-27: Erken Branşlaşma (Zanaat/Akademi ayrımı)
    if (policyId === 'yeg-27') {
       if (monthsActive >= 3 && monthsActive <= 6) {
           // 3-6 ay arası: Ortaokul testleriyle elenenlerin hızlıca meslek okullarına dağıtılması süreci.
           deltaEduHigh += (0.40 * fundingMult);
           deltaEduMiddle -= (0.40 * fundingMult);
       } else if (monthsActive > 6 && monthsActive < 48) {
           // 6 aydan sonra: Liseden üniversiteye geçen "akademik elit" çok daraldığı için üniversiteye giden bariz azalır.
           deltaEduHigh += (0.20 * fundingMult);
           deltaEduUni -= (0.20 * fundingMult);
       }
    }

    // yeg-12: Merkezi Sınavların Kaldırılması
    if (policyId === 'yeg-12') {
       if (monthsActive >= 1 && monthsActive <= 3) {
           // İlk aylar geçiş kaosu, liselerde yığılma, üniler bekleyişte
           deltaEduHigh += (0.05 * fundingMult);
       } else if (monthsActive > 3 && monthsActive <= 12) {
           // 3. aydan itibaren sınavsız yerleştirmelerle üniversiteye kontrolsüz hücum edilir.
           deltaEduUni += (0.40 * fundingMult);
           deltaEduHigh -= (0.30 * fundingMult);
           deltaEduMiddle -= (0.10 * fundingMult);
       } else if (monthsActive > 12 && monthsActive < 36) {
           // 1. yılın sonunda sistem dengelenmeye başlar, kalite düşüşüne rağmen yığılma hızı hafifler.
           deltaEduUni += (0.10 * fundingMult);
           deltaEduHigh -= (0.10 * fundingMult);
       }
    }
  }

  // --- Ministry Budget Sociological and Psychological Effects ---
  const subBudgets = prevState.subBudgetMultipliers || {};
  
  // Eğitim (Education)
  const egitimOkul = subBudgets['egitim']?.['okul_yapim'] ?? ministrySubCategories['egitim']['okul_yapim'].defaultMultiplier;
  const egitimOgretmen = subBudgets['egitim']?.['ogretmen'] ?? ministrySubCategories['egitim']['ogretmen'].defaultMultiplier;
  const egitimTasimali = subBudgets['egitim']?.['tasimali'] ?? ministrySubCategories['egitim']['tasimali'].defaultMultiplier;

  if (egitimOkul > 120) { deltaEduHigh += 0.05; deltaEduUni += 0.02; }
  if (egitimOkul < 50) { deltaEduHigh -= 0.05; deltaEduMiddle += 0.05; }
  
  if (egitimOgretmen > 120) { psy.futureHope += 0.1; psy.youthAnxiety -= 0.1; }
  if (egitimOgretmen < 75) { psy.futureHope -= 0.2; psy.stressLevel += 0.1; }
  
  if (egitimTasimali > 150) { psy.youthAnxiety -= 0.3; deltaEduUni += 0.05; }
  if (egitimTasimali < 50) { psy.youthAnxiety += 0.4; psy.futureHope -= 0.1; deltaEduUni -= 0.05; }

  // Adalet (Justice)
  const adaletPersonel = subBudgets['adalet']?.['personel'] ?? ministrySubCategories['adalet']['personel'].defaultMultiplier;
  const adaletBina = subBudgets['adalet']?.['bina'] ?? ministrySubCategories['adalet']['bina'].defaultMultiplier;
  if (adaletPersonel > 120) { psy.trustInJustice += 0.1; }
  if (adaletPersonel < 75) { psy.trustInJustice -= 0.2; psy.stressLevel += 0.1; }
  if (adaletBina > 120) { psy.nationalPride += 0.05; }

  // Sağlık (Health)
  const saglikDoktor = subBudgets['saglik']?.['doktor'] ?? ministrySubCategories['saglik']['doktor'].defaultMultiplier;
  const saglikIlac = subBudgets['saglik']?.['ilac'] ?? ministrySubCategories['saglik']['ilac'].defaultMultiplier;
  if (saglikDoktor > 120) { psy.generalHappiness += 0.1; psy.stressLevel -= 0.1; }
  if (saglikDoktor < 75) { psy.generalHappiness -= 0.2; psy.stressLevel += 0.2; }
  if (saglikIlac < 90) { psy.stressLevel += 0.3; psy.generalHappiness -= 0.2; psy.trustInJustice -= 0.1; }
  if (saglikIlac > 110) { psy.generalHappiness += 0.05; }
  
  // İçişleri (Interior)
  const icisleriPolis = subBudgets['icisleri']?.['polis_jandarma'] ?? ministrySubCategories['icisleri']['polis_jandarma'].defaultMultiplier;
  if (icisleriPolis > 130) { psy.stressLevel += 0.1; psy.trustInJustice -= 0.05; } // Artan polis gücü stresi artırabilir
  if (icisleriPolis < 70) { psy.stressLevel += 0.2; psy.generalHappiness -= 0.1; } // Güvenlik zafiyeti

  // Cumhurbaşkanlığı
  const cbPersonel = subBudgets['cumhurbaskanligi']?.['personel'] ?? ministrySubCategories['cumhurbaskanligi']['personel'].defaultMultiplier;
  if (cbPersonel > 150) { psy.politicalPolarization += 0.1; deltaTraditionalMarriageRate += 0.01; psy.youthAnxiety += 0.05; }
  if (cbPersonel < 50) { psy.politicalPolarization += 0.1; deltaTraditionalMarriageRate -= 0.01; psy.trustInJustice -= 0.05; }

  // Tarım (Agriculture) - Kır nüfusunu doğrudan etkiler
  const tarimCiftci = subBudgets['tarim_hayvancilik']?.['ciftci_destek'] ?? ministrySubCategories['tarim_hayvancilik']?.['ciftci_destek']?.defaultMultiplier ?? 100;
  if (tarimCiftci > 120) { 
      deltaRuralPopulation += 0.05; // Çiftçi destekleri kırsalda yaşamı cazip kılar 
      psy.generalHappiness += 0.05;
  } else if (tarimCiftci < 80) { 
      deltaRuralPopulation -= 0.05; // Tarım çöktükçe kente göç hızlanır
      psy.stressLevel += 0.1;
  }

  // Ulaştırma - Köy Yolları kırsalı kalkındırır
  const ulasimKoyYollari = subBudgets['ulastirma']?.['koy_yolu'] ?? ministrySubCategories['ulastirma']?.['koy_yolu']?.defaultMultiplier ?? 100;
  if (ulasimKoyYollari > 120) {
      deltaRuralPopulation += 0.02;
  } else if (ulasimKoyYollari < 50) {
      deltaRuralPopulation -= 0.03;
  }

  // Add random organic drift
  deltaRuralPopulation -= 0.02; // General trend is urbanization
  deltaWomenEmployment += (Math.random() * 0.04) - 0.01;
  deltaTraditionalMarriageRate += (Math.random() * 0.02) - 0.02; // General downward trend globally
  deltaDivorceRate += (Math.random() * 0.02) - 0.005;

  let rawMiddle = Math.max(0, soc.educationLevels.middleSchoolAndBelow + deltaEduMiddle);
  let rawHigh = Math.max(0, soc.educationLevels.highSchool + deltaEduHigh);
  let rawUni = Math.max(0, soc.educationLevels.university + deltaEduUni);

  const eduTotal = rawMiddle + rawHigh + rawUni;
  if (eduTotal > 0) {
     rawMiddle = (rawMiddle / eduTotal) * 100;
     rawHigh = (rawHigh / eduTotal) * 100;
     rawUni = (rawUni / eduTotal) * 100;
  } else {
     rawMiddle = 48; rawHigh = 28; rawUni = 24;
  }

  // --- Psychology Logic ---
  // 1. Makroekonomik Etkiler
  const macroInfl = (prevState.inflation - 65) * 0.05;
  const macroUnem = (prevState.unemployment - 8.9) * 0.2;
  const macroGrowth = (prevState.gdpGrowth - 4.2) * 0.2;

  // Faiz ve İç Borç Psikolojik Etkileri (Yüksek faiz ve sarmal umutsuzluğu tetikler)
  const highInterestEffect = Math.max(0, (prevState.interestRate || 50) - 50) * 0.05;
  const debtBurdenEffect = Math.max(0, (prevState.internalDebt || 3500000000000) - 4000000000000) / 500000000000 * 0.1;

  psy.generalHappiness += (macroGrowth - macroInfl - macroUnem - highInterestEffect - debtBurdenEffect);
  psy.futureHope += (macroGrowth - macroUnem * 1.5 - macroInfl - debtBurdenEffect * 2);
  psy.stressLevel += (macroInfl + macroUnem + highInterestEffect + debtBurdenEffect);
  psy.youthAnxiety += (macroUnem * 2 + macroInfl * 0.5 + debtBurdenEffect);
  psy.nationalPride += macroGrowth * 0.5;

  if (prevState.interestRate > 70) psy.futureHope -= 0.2; // Aşırı yüksek faiz umudu kırar

  if (prevState.publicSupport > 55) {
     psy.politicalPolarization -= 0.1;
  } else if (prevState.publicSupport < 45) {
     psy.politicalPolarization += 0.2;
  }

  // 2. Vergi Oranlarının Etkisi (Tüketim odaklı vergiler stresi ve adaletsizlik hissini tetikler)
  const taxKdv = prevState.taxRates['tax-kdv'] || 20;
  const taxOtv = prevState.taxRates['tax-otv'] || 20;
  const taxAkar = prevState.taxRates['tax-akaryakit'] || 35;
  const taxIletisim = prevState.taxRates['tax-iletisim'] || 10;

  if (taxKdv > 25) { psy.stressLevel += 0.2; psy.generalHappiness -= 0.1; }
  if (taxOtv > 40) { psy.trustInJustice -= 0.1; psy.politicalPolarization += 0.1; }
  if (taxAkar > 50) { psy.stressLevel += 0.3; psy.futureHope -= 0.1; }
  
  if (taxIletisim > 20) { 
     psy.youthAnxiety += 0.3; // Gençlerde iletişime erişim zorluğu kaygı yaratır
     psy.generalHappiness -= 0.1; 
  }

  // 3. Bakanlık Kategorileri ve Spesifik Politikaların Psikolojik Etkileri
  let activeAdalet = 0;
  let activeEgitim = 0;
  let activeKultur = 0;
  let activeSaglik = 0;

  for (const policyId of prevState.implementedPolicyIds) {
    const fundingMult = (prevState.policyFundingLevels?.[policyId] ?? 100) / 100;
    if (!dates[policyId]) continue;
    const enactedDate = new Date(dates[policyId]);
    const monthsActive = monthDiff(enactedDate, currentDate);

    // Kategori bazlı sayımlar
    if (policyId.includes('ad-') || policyId.includes('yarg-')) activeAdalet++;
    if (policyId.includes('eg-') || policyId.includes('yeg-')) activeEgitim++;
    if (policyId.includes('ks-') || policyId.includes('kultur-')) activeKultur++;
    if (policyId.includes('sa-') || policyId.includes('ysa-')) activeSaglik++;

    // Sosyal Güvenlik / Emeklilik Senaryoları
    if (policyId.includes('sg-3')) { // EYT benzeri
      if (monthsActive < 12) { psy.generalHappiness += 0.2; psy.stressLevel -= 0.2; }
      else if (monthsActive >= 24) { psy.youthAnxiety += 0.1; psy.futureHope -= 0.1; } // Uzun vadede gençlere yük
    }
    
    // Aile / Evlilik / Kadın Senaryoları
    if (policyId.includes('ai-3')) { // Evlilik Kredisi
      if (monthsActive < 24) { psy.youthAnxiety -= 0.2; psy.futureHope += 0.1; }
    }
    
    // Güvenlik ve Milliyetçilik (İçişleri, Savunma)
    if (policyId.includes('ic-') || policyId.includes('sav-')) {
      if (monthsActive < 12) { psy.nationalPride += 0.2; psy.stressLevel += 0.05; } // Gurur artar ama güvenlik odaklılık stresi hafif tetikler
    }
    
    // Eğitim spesifik
    if (policyId.includes('eg-12') || policyId.includes('yeg-12')) { // Sınavların kaldırılması
      if (monthsActive < 12) { psy.youthAnxiety -= 0.4; psy.stressLevel -= 0.3; } // Kısa vade rahatlama
      else if (monthsActive >= 24) { psy.trustInJustice -= 0.2; psy.futureHope -= 0.1; } // Uzun vade liyakat şüphesi
    }
  }

  // Kategori yoğunluklarına göre genel psikolojik kaymalar
  if (activeAdalet >= 3) {
    psy.trustInJustice += 0.3; // Adalet alanında reformlar güveni tesis eder
    psy.politicalPolarization -= 0.1;
  }
  if (activeEgitim >= 3) {
    psy.futureHope += 0.2;
    psy.youthAnxiety -= 0.1;
  }
  if (activeKultur >= 3) {
    psy.generalHappiness += 0.15;
    psy.politicalPolarization -= 0.15; // Kültür sanat kutuplaşmayı yumuşatır
  }
  if (activeSaglik >= 4) {
    psy.stressLevel -= 0.2; // Sağlık güvencesi stresi azaltır
  }

  // Bütçe dengesinin geleceğe güvene (futureHope) etkisi
  if ((prevState.budget || 0) < -1000000000) {
    psy.futureHope -= 0.2;
    psy.stressLevel += 0.1;
  } else if ((prevState.budget || 0) > 2000000000) {
    psy.futureHope += 0.15;
    psy.nationalPride += 0.1;
  }

  // 4. Senaryo Bazlı Psikolojik ve Sosyolojik Şoklar
  const activeScenarios = getActiveScenariosInfo(prevState);
  const activeScenarioIds = activeScenarios.map(s => s.id);

  if (activeScenarioIds.includes('debt_crisis')) {
    psy.stressLevel += 0.5;
    psy.futureHope -= 0.5;
    psy.trustInJustice -= 0.3;
  }
  if (activeScenarioIds.includes('hyperinflation')) {
    psy.generalHappiness -= 1.0;
    psy.stressLevel += 1.0;
    psy.politicalPolarization += 0.5;
  }
  if (activeScenarioIds.includes('heavy_tax')) {
    psy.trustInJustice -= 0.5;
    psy.youthAnxiety += 0.3;
  }
  if (activeScenarioIds.includes('tax_haven')) {
    psy.generalHappiness += 0.5;
    psy.stressLevel -= 0.3;
  }
  if (activeScenarioIds.includes('pension_trap')) {
    psy.youthAnxiety += 0.5; // Genç çalışanlar yükü hissediyor
  }
  if (activeScenarioIds.includes('austerity')) {
    psy.futureHope -= 0.3;
    psy.stressLevel += 0.4;
  }
  if (activeScenarioIds.includes('cultural_renaissance')) {
    psy.nationalPride += 0.5;
    psy.politicalPolarization -= 0.4;
  }
  if (activeScenarioIds.includes('generous_welfare')) {
    psy.trustInJustice += 0.4;
    psy.generalHappiness += 0.4;
  }
  if (activeScenarioIds.includes('youth_depression')) {
    psy.socialMediaAddiction += 0.5;
    psy.politicalPolarization += 0.2;
    deltaBirthRate -= 0.005; // Gelecek kaygısı çocuk yapmayı öteliyor
  }
  if (activeScenarioIds.includes('social_collapse')) {
    psy.trustInJustice -= 1.0;
    psy.politicalPolarization += 1.0;
  }
  if (activeScenarioIds.includes('golden_age')) {
    psy.generalHappiness += 1.0;
    psy.futureHope += 1.0;
    psy.stressLevel -= 1.0;
  }
  if (activeScenarioIds.includes('political_turbulence')) {
    psy.trustInJustice -= 0.8;
    psy.futureHope -= 0.6;
  }
  if (activeScenarioIds.includes('rural_awakening')) {
    psy.generalHappiness += 0.5;
    psy.stressLevel -= 0.2;
  }
  if (activeScenarioIds.includes('urban_collapse')) {
    psy.stressLevel += 0.8;
    psy.generalHappiness -= 0.6;
    psy.politicalPolarization += 0.4;
  }
  if (activeScenarioIds.includes('brain_drain')) {
    psy.futureHope -= 0.8;
    psy.nationalPride -= 0.5;
  }

  // Doğal Sürüklenme / Trendler
  psy.socialMediaAddiction += (Math.random() * 0.4) - 0.1; // Sosyal medya bağımlılığı genel artış eğiliminde

  psy.trustInJustice += (Math.random() * 0.2) - 0.1;

  // Effects from Statistics
  if (prevState.statistics) {
    const stats = prevState.statistics;
    
    // Safety & Trust
    if (stats.crimeRate > 7) psy.stressLevel += 0.5;
    if (stats.genderEqualityIndex < 40) { psy.trustInJustice -= 0.5; psy.stressLevel += 0.5; }
    if (stats.crimeRate > 6) psy.stressLevel += 0.5;
    if (stats.justiceEfficiency > 60) psy.trustInJustice += 0.5;
    else if (stats.justiceEfficiency < 40) psy.trustInJustice -= 0.5;

    // Sociology/Education impacts from statistics
    if (stats.universityQualityIndex < 30) {
      deltaEduUni -= 0.05;
      deltaEduMiddle += 0.05; // Dropouts increase due to inequality
      psy.youthAnxiety += 0.5;
    }

    if (prevState.unemployment > 15) {
      psy.youthAnxiety += 1.0;
      psy.futureHope -= 0.5;
      deltaTraditionalMarriageRate -= 0.1; // Can't afford to marry
      deltaBirthRate -= 0.005; 
    }

    if (stats.housingAffordability < 30) {
      deltaAvgHouseholdSize += 0.01; // People stay with parents or share homes
      psy.stressLevel += 0.5;
      deltaTraditionalMarriageRate -= 0.1; // Hard to start a new family
    }

    if (stats.socialTrust < 30) {
      psy.politicalPolarization += 0.5;
    }

    if (stats.civicParticipation < 30) {
      psy.generalHappiness -= 0.2;
    }
  }

  // Yeni metrik etkileşimleri (Yolsuzluk, Otorite, Tansiyon)
  const tension = prevState.socialTension || 60;
  const corruption = prevState.corruption || 45;
  const authority = prevState.authority || 55;

  if (tension > 70) {
      psy.politicalPolarization += (tension - 70) * 0.05;
      psy.stressLevel += (tension - 70) * 0.03;
      psy.generalHappiness -= (tension - 70) * 0.02;
  }
  if (tension < 40) {
      psy.politicalPolarization -= (40 - tension) * 0.05;
      psy.generalHappiness += (40 - tension) * 0.02;
  }

  if (corruption > 60) {
      psy.trustInJustice -= (corruption - 60) * 0.1;
      psy.futureHope -= (corruption - 60) * 0.05;
      psy.youthAnxiety += (corruption - 60) * 0.05;
  }
  if (corruption < 30) {
      psy.trustInJustice += (30 - corruption) * 0.1;
      psy.futureHope += (30 - corruption) * 0.05;
  }

  if (authority > 80) {
      psy.stressLevel += (authority - 80) * 0.05; // Baskı stres yaratır
      psy.youthAnxiety += (authority - 80) * 0.05; // Gençler otoriteden bunalır
  }
  if (authority < 30) {
      psy.trustInJustice -= (30 - authority) * 0.05; // Devletin gücü yetmiyor, adalet sağlanamıyor
      psy.stressLevel += (30 - authority) * 0.02; // Kaos stresi
  }

  // --- Political Profile Dynamics ---
  const implementedPolicies = prevState.implementedPolicyIds || [];
  const getPolicyMult = (id: string) => {
    if (!implementedPolicies.includes(id)) return 0;
    return (prevState.policyFundingLevels?.[id] ?? 100) / 100;
  };
  
  if (getPolicyMult("yor-29") > 0 || getPolicyMult("or-3") > 0) { // Mavi Vatan vb. milliyetçiliği artırır
      pol.nationalism += (0.2 * Math.max(getPolicyMult("yor-29"), getPolicyMult("or-3")));
  }
  if (getPolicyMult("yor-4") > 0 || getPolicyMult("emn-yeni-sol-5") > 0) { // Sol ordu / toplum destekli polislik
      pol.socialDemocracy += (0.2 * Math.max(getPolicyMult("yor-4"), getPolicyMult("emn-yeni-sol-5")));
      pol.authoritarianism -= (0.1 * Math.max(getPolicyMult("yor-4"), getPolicyMult("emn-yeni-sol-5")));
  }
  if (getPolicyMult("emn-yeni-sag-1") > 0 || getPolicyMult("po-6") > 0) { // Sert polisye
      pol.authoritarianism += (0.3 * Math.max(getPolicyMult("emn-yeni-sag-1"), getPolicyMult("po-6")));
      pol.conservatism += (0.1 * Math.max(getPolicyMult("emn-yeni-sag-1"), getPolicyMult("po-6")));
  }

  // Doğal politik eğilimler
  if (tension > 70) {
      pol.nationalism += 0.1; // Kriz anında milliyetçilik yükselir
  }
  if (authority > 75) {
      pol.authoritarianism += 0.1;
  } else if (authority < 40) {
      pol.liberalism += 0.1;
  }

  // Zamanla merkezileşme (regression to mean)
  pol.conservatism += (45 - pol.conservatism) * 0.01;
  pol.nationalism += (55 - pol.nationalism) * 0.01;
  pol.liberalism += (25 - pol.liberalism) * 0.01;
  pol.socialDemocracy += (30 - pol.socialDemocracy) * 0.01;
  pol.authoritarianism += (40 - pol.authoritarianism) * 0.01;
  pol.secularism += (60 - pol.secularism) * 0.01;

  const clamp = (val: number, min: number, max: number) => parseFloat(Math.max(min, Math.min(max, val)).toFixed(1));

  return {
    sociology: {
      birthRate: parseFloat(Math.max(0.5, soc.birthRate + deltaBirthRate).toFixed(3)),
      womenEmployment: parseFloat(Math.max(10, Math.min(80, soc.womenEmployment + deltaWomenEmployment)).toFixed(2)),
      traditionalMarriageRate: parseFloat(Math.max(10, Math.min(90, soc.traditionalMarriageRate + deltaTraditionalMarriageRate)).toFixed(2)),
      divorceRate: parseFloat(Math.max(1, Math.min(40, soc.divorceRate + deltaDivorceRate)).toFixed(2)),
      avgHouseholdSize: parseFloat(Math.max(1.5, Math.min(6, soc.avgHouseholdSize + deltaAvgHouseholdSize)).toFixed(3)),
      ruralPopulation: parseFloat(Math.max(1.0, Math.min(50.0, (soc.ruralPopulation || 7.0) + deltaRuralPopulation)).toFixed(2)),
      educationLevels: {
        middleSchoolAndBelow: parseFloat(rawMiddle.toFixed(1)),
        highSchool: parseFloat(rawHigh.toFixed(1)),
        university: parseFloat(rawUni.toFixed(1)),
      }
    },
    psychology: {
      generalHappiness: clamp(psy.generalHappiness, 0, 100),
      futureHope: clamp(psy.futureHope, 0, 100),
      stressLevel: clamp(psy.stressLevel, 0, 100),
      politicalPolarization: clamp(psy.politicalPolarization, 0, 100),
      trustInJustice: clamp(psy.trustInJustice, 0, 100),
      youthAnxiety: clamp(psy.youthAnxiety, 0, 100),
      socialMediaAddiction: clamp(psy.socialMediaAddiction, 0, 100),
      nationalPride: clamp(psy.nationalPride, 0, 100),
    },
    politicalProfile: {
      conservatism: clamp(pol.conservatism, 0, 100),
      nationalism: clamp(pol.nationalism, 0, 100),
      liberalism: clamp(pol.liberalism, 0, 100),
      socialDemocracy: clamp(pol.socialDemocracy, 0, 100),
      authoritarianism: clamp(pol.authoritarianism, 0, 100),
      secularism: clamp(pol.secularism, 0, 100),
    }
  };
}

