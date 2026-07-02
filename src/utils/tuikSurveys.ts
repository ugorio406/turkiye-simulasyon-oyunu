import { GameState } from '../types';

export function getTuikSurveys(state: GameState, stats: any) {
  const publicSupport = state.publicSupport || 50;
  const inflationEst = state.priceIndex ? (state.priceIndex - 1) * 100 : 50;
  
  // 1. En büyük sorun
  let economyScore = Math.max(10, inflationEst * 1.5);
  let justiceScore = Math.max(5, 100 - (stats.justiceEfficiency || 40));
  let educationScore = Math.max(5, 100 - ((stats.pisaScores || 400) / 6));
  let securityScore = Math.max(5, (stats.crimeRate || 4) * 5);
  let otherScore = 10;
  
  const totalIssue = economyScore + justiceScore + educationScore + securityScore + otherScore;
  
  const s1 = {
    question: "Sizce Türkiye'nin en büyük sorunu nedir?",
    options: [
      { label: "Ekonomi / Hayat Pahalılığı", percentage: (economyScore / totalIssue) * 100 },
      { label: "Adalet ve Hukuk Sistemi", percentage: (justiceScore / totalIssue) * 100 },
      { label: "Eğitim Sistemi", percentage: (educationScore / totalIssue) * 100 },
      { label: "Güvenlik ve Suç Oranları", percentage: (securityScore / totalIssue) * 100 },
      { label: "Diğer", percentage: (otherScore / totalIssue) * 100 }
    ]
  };

  // 2. Hükümet performansı
  let vGood = Math.max(0, publicSupport - 40) * 0.8;
  let good = Math.max(0, publicSupport - 20) * 1.2;
  let neutral = 15;
  let bad = Math.max(0, 80 - publicSupport) * 1.0;
  let vBad = Math.max(0, 60 - publicSupport) * 1.5;
  
  const totalPerf = vGood + good + neutral + bad + vBad;
  
  const s2 = {
    question: "Hükümetin genel performansını nasıl değerlendiriyorsunuz?",
    options: [
      { label: "Çok Başarılı", percentage: (vGood / totalPerf) * 100 },
      { label: "Başarılı", percentage: (good / totalPerf) * 100 },
      { label: "Ne Başarılı Ne Başarısız", percentage: (neutral / totalPerf) * 100 },
      { label: "Başarısız", percentage: (bad / totalPerf) * 100 },
      { label: "Çok Başarısız", percentage: (vBad / totalPerf) * 100 }
    ]
  };

  // 3. Gelecek 1 yıl ekonomi
  let better = publicSupport * 0.7;
  let same = 20;
  let worse = (100 - publicSupport) * 1.2;
  const totalEcon = better + same + worse;

  const s3 = {
    question: "Gelecek 1 yıl içinde ekonominin nasıl olacağını düşünüyorsunuz?",
    options: [
      { label: "Daha İyi Olacak", percentage: (better / totalEcon) * 100 },
      { label: "Aynı Kalacak", percentage: (same / totalEcon) * 100 },
      { label: "Daha Kötü Olacak", percentage: (worse / totalEcon) * 100 }
    ]
  };

  // 4. Kurumlara Güven (Adalet)
  let trustJustice = stats.justiceEfficiency || 40;
  let distrustJustice = 100 - trustJustice;
  
  const s4 = {
    question: "Adalet sistemine ve mahkemelere güveniyor musunuz?",
    options: [
      { label: "Evet, Güveniyorum", percentage: trustJustice * 0.8 },
      { label: "Kısmen Güveniyorum", percentage: trustJustice * 0.2 + distrustJustice * 0.3 },
      { label: "Hayır, Güvenmiyorum", percentage: distrustJustice * 0.7 }
    ]
  };

  // Normalize s4
  const totalS4 = s4.options.reduce((acc, o) => acc + o.percentage, 0);
  s4.options.forEach(o => o.percentage = (o.percentage / totalS4) * 100);

  // 5. Ülke Gidişatı
  let rightDir = publicSupport;
  let wrongDir = 100 - publicSupport;
  let dontKnow = 10;
  const totalDir = rightDir + wrongDir + dontKnow;

  const s5 = {
    question: "Sizce Türkiye genel olarak doğru yönde mi yoksa yanlış yönde mi ilerliyor?",
    options: [
      { label: "Doğru Yönde İlerliyor", percentage: (rightDir / totalDir) * 100 },
      { label: "Yanlış Yönde İlerliyor", percentage: (wrongDir / totalDir) * 100 },
      { label: "Fikrim Yok", percentage: (dontKnow / totalDir) * 100 }
    ]
  };

  // 6. Geçim Sıkıntısı
  let comfortable = Math.max(5, publicSupport * 0.4 - inflationEst * 0.2);
  let barely = Math.max(10, 40 - inflationEst * 0.1);
  let struggling = Math.max(10, inflationEst * 0.5 + (100 - publicSupport) * 0.3);
  let debt = Math.max(5, inflationEst * 0.8 + (100 - publicSupport) * 0.5);
  
  const totalLiving = comfortable + barely + struggling + debt;

  const s6 = {
    question: "Aylık gelirinizle ay sonunu getirebiliyor musunuz?",
    options: [
      { label: "Evet, rahatlıkla geçiniyorum", percentage: (comfortable / totalLiving) * 100 },
      { label: "Ucu ucuna yetiyor", percentage: (barely / totalLiving) * 100 },
      { label: "Zorlanıyorum", percentage: (struggling / totalLiving) * 100 },
      { label: "Kesinlikle yetmiyor, borçlanıyorum", percentage: (debt / totalLiving) * 100 }
    ]
  };

  return [s1, s2, s3, s4, s5, s6];
}
