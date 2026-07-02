import { CityType } from "turkey-map-react";
import { TR_CITIES } from "../data/ministryProjects";
import { GameState } from "../types";

export const MARMARA_PLATES = [34, 16, 41, 54, 59, 10, 17, 22, 39, 77, 11];
export const EGE_PLATES = [35, 45, 9, 20, 48, 3, 64, 43];
export const AKDENIZ_PLATES = [7, 33, 1, 31, 32, 15, 46, 80];
export const KARADENIZ_PLATES = [5, 8, 14, 19, 28, 29, 37, 52, 53, 55, 57, 60, 61, 67, 69, 74, 78, 81];
export const IC_ANADOLU_PLATES = [6, 18, 26, 38, 40, 42, 50, 51, 58, 66, 68, 70, 71];
export const GUNEYDOGU_PLATES = [2, 21, 27, 47, 56, 63, 72, 73, 79];
export const DOGU_ANADOLU_PLATES = [4, 12, 13, 23, 24, 25, 30, 36, 44, 49, 62, 65, 75, 76];

export const factoryTypes = [
  "Demir Çelik Fabrikası",
  "Gıda Fabrikası",
  "Tekstil Fabrikası",
  "Otomotiv Fabrikası",
  "Tütün Fabrikası",
  "Kimya ve Plastik Fabrikası",
  "Teknoloji ve Elektronik Tesisi",
  "Mobilya ve Orman Ürünleri Fabrikası",
  "Çimento ve Yapı Malzemeleri",
  "İlaç ve Tıbbi Cihaz Tesisi",
  "Savunma Sanayii Kompleksi",
  "Enerji Santrali (Fosil/Yenilenebilir)",
  "Cam ve Seramik Fabrikası",
  "Makine ve Ekipman Üretimi",
  "Lojistik ve Depolama Merkezi"
];

// Helper to estimate population for a city based on its plate
// We'll use a simplified version of what cityDataGenerator might do, or we can just use seed logic
export const estimateCityPopulation = (plateNumber: number) => {
  const isBigger = [34, 6, 35, 16, 7, 1, 42, 27, 41, 21].includes(plateNumber);
  const isIstanbul = plateNumber === 34;
  let popNum = 500000;
  if (isIstanbul) {
    popNum = 15800000 + (plateNumber * 10000);
  } else if (isBigger) {
    popNum = 2000000 + (plateNumber * 50000);
  } else {
    popNum = 300000 + (plateNumber * 10000);
  }
  return popNum;
};

export const getFactoryCount = (c: { plateNumber: number; name?: string }, type: string, state?: GameState) => {
  const isMarmara = MARMARA_PLATES.includes(c.plateNumber);
  const isEge = EGE_PLATES.includes(c.plateNumber);
  const isAkdeniz = AKDENIZ_PLATES.includes(c.plateNumber);
  const isKaradeniz = KARADENIZ_PLATES.includes(c.plateNumber);
  const isIcAnadolu = IC_ANADOLU_PLATES.includes(c.plateNumber);
  const isGuneydogu = GUNEYDOGU_PLATES.includes(c.plateNumber);
  const isDoguAnadolu = DOGU_ANADOLU_PLATES.includes(c.plateNumber);

  const popNum = estimateCityPopulation(c.plateNumber);
  let baseMult = (popNum / 100000);
  
  if (isMarmara) baseMult *= 2.5;
  if (isEge) baseMult *= 1.8;
  if (isAkdeniz) baseMult *= 1.5;
  if (isKaradeniz) baseMult *= 1.2;
  if (isIcAnadolu) baseMult *= 1.4;
  if (isGuneydogu) baseMult *= 1.1;
  if (isDoguAnadolu) baseMult *= 0.8;
  
  const weights: Record<string, number> = {
    "Demir Çelik Fabrikası": 0.5,
    "Gıda Fabrikası": 3.0,
    "Tekstil Fabrikası": 2.5,
    "Otomotiv Fabrikası": 0.3,
    "Tütün Fabrikası": 0.1,
    "Kimya ve Plastik Fabrikası": 1.2,
    "Teknoloji ve Elektronik Tesisi": 0.4,
    "Mobilya ve Orman Ürünleri Fabrikası": 1.5,
    "Çimento ve Yapı Malzemeleri": 2.0,
    "İlaç ve Tıbbi Cihaz Tesisi": 0.2,
    "Savunma Sanayii Kompleksi": 0.1,
    "Enerji Santrali (Fosil/Yenilenebilir)": 0.8,
    "Cam ve Seramik Fabrikası": 0.7,
    "Makine ve Ekipman Üretimi": 0.9,
    "Lojistik ve Depolama Merkezi": 2.5,
  };
  
  const hash = (c.plateNumber * 13 + type.length * 7) % 100;
  const variation = 0.5 + (hash / 100);
  
  let rawCount = baseMult * weights[type] * variation;
  
  // Region specific bonuses
  if (isEge && type === "Gıda Fabrikası") rawCount *= 1.8; // Ege tarım sanayisi
  if (isEge && type === "Tütün Fabrikası") rawCount *= 3.0; // Ege tütün
  if (isEge && type === "Tekstil Fabrikası") rawCount *= 1.5; // Ege tekstil
  if (isEge && type === "Cam ve Seramik Fabrikası") rawCount *= 2.0;
  if (isEge && type === "Enerji Santrali (Fosil/Yenilenebilir)") rawCount *= 2.5;
  
  if (isAkdeniz && type === "Gıda Fabrikası") rawCount *= 2.0; // Akdeniz tarım
  if (isAkdeniz && type === "Tekstil Fabrikası") rawCount *= 1.4; // Adana vs pamuk
  if (isAkdeniz && type === "Enerji Santrali (Fosil/Yenilenebilir)") rawCount *= 1.5;
  if (c.plateNumber === 31 && type === "Demir Çelik Fabrikası") rawCount *= 8; // İskenderun Demir Çelik
  if (c.plateNumber === 31 && type === "Lojistik ve Depolama Merkezi") rawCount *= 3;
  if (c.plateNumber === 1 && type === "Tekstil Fabrikası") rawCount *= 2.5; // Adana Tekstil
  if (c.plateNumber === 1 && type === "Makine ve Ekipman Üretimi") rawCount *= 2.0;
  
  if (isKaradeniz && type === "Mobilya ve Orman Ürünleri Fabrikası") rawCount *= 2.5; // Ormancılık
  if (isKaradeniz && type === "Gıda Fabrikası") rawCount *= 2.2; // Çay, fındık vb.
  if (isKaradeniz && type === "Çimento ve Yapı Malzemeleri") rawCount *= 1.5;
  if (c.plateNumber === 78 && type === "Demir Çelik Fabrikası") rawCount *= 10; // Karabük Demir Çelik
  if (c.plateNumber === 67 && type === "Demir Çelik Fabrikası") rawCount *= 8; // Ereğli Demir Çelik

  if (isIcAnadolu && type === "Gıda Fabrikası") rawCount *= 1.8; // Tahıl ambarı
  if (isIcAnadolu && type === "Savunma Sanayii Kompleksi") rawCount *= 4.0;
  if (isIcAnadolu && type === "Makine ve Ekipman Üretimi") rawCount *= 2.0;
  if (c.plateNumber === 6 && type === "Teknoloji ve Elektronik Tesisi") rawCount *= 6.0; // Ankara savunma sanayi
  if (c.plateNumber === 6 && type === "Savunma Sanayii Kompleksi") rawCount *= 8.0; 
  if (c.plateNumber === 38 && type === "Mobilya ve Orman Ürünleri Fabrikası") rawCount *= 7.0; // Kayseri mobilya
  if (c.plateNumber === 42 && type === "Otomotiv Fabrikası") rawCount *= 2.5; // Konya yan sanayi
  if (c.plateNumber === 42 && type === "Makine ve Ekipman Üretimi") rawCount *= 3.5;
  
  if (isGuneydogu && type === "Tekstil Fabrikası") rawCount *= 2.0; // GAP pamuk
  if (isGuneydogu && type === "Gıda Fabrikası") rawCount *= 1.8; // Tarım
  if (isGuneydogu && type === "Çimento ve Yapı Malzemeleri") rawCount *= 2.0;
  if (c.plateNumber === 27) { // Gaziantep Sanayi
    if (type === "Tekstil Fabrikası") rawCount *= 5.0;
    if (type === "Gıda Fabrikası") rawCount *= 4.0;
    if (type === "Kimya ve Plastik Fabrikası") rawCount *= 3.0;
    if (type === "Makine ve Ekipman Üretimi") rawCount *= 2.5;
  }
  if (c.plateNumber === 63 && type === "Gıda Fabrikası") rawCount *= 2.5; // Şanlıurfa Tarım

  if (isDoguAnadolu && type === "Gıda Fabrikası") rawCount *= 1.5; // Hayvancılık/Tarım
  if (isDoguAnadolu && type === "Çimento ve Yapı Malzemeleri") rawCount *= 2.5;
  if (c.plateNumber === 44) { // Malatya
    if (type === "Gıda Fabrikası") rawCount *= 3.0; // Kayısı vs
    if (type === "Tekstil Fabrikası") rawCount *= 2.0;
  }
  if (c.plateNumber === 23 && type === "Demir Çelik Fabrikası") rawCount *= 4.0; // Elazığ maden

  if (c.plateNumber === 16 && type === "Otomotiv Fabrikası") rawCount *= 5; 
  if (c.plateNumber === 16 && type === "Tekstil Fabrikası") rawCount *= 3; 
  if (isMarmara && type === "Lojistik ve Depolama Merkezi") rawCount *= 3.0;
  if (c.plateNumber === 34) {
      rawCount *= 1.5;
      if (type === "İlaç ve Tıbbi Cihaz Tesisi") rawCount *= 5.0;
      if (type === "Teknoloji ve Elektronik Tesisi") rawCount *= 4.0;
  }
  if (c.plateNumber === 41 && type === "Kimya ve Plastik Fabrikası") rawCount *= 4;
  if (c.plateNumber === 41 && type === "Otomotiv Fabrikası") rawCount *= 3;
  if (c.plateNumber === 41 && type === "Makine ve Ekipman Üretimi") rawCount *= 3;
  
  let finalCount = Math.max(0, Math.floor(rawCount));
  
  if (state?.privateFactories && c.name && state.privateFactories[c.name]) {
    finalCount += (state.privateFactories[c.name][type] || 0);
  }
  
  return finalCount;
};

export const getFactoryEmoji = (type: string) => {
  switch(type) {
    case "Demir Çelik Fabrikası": return "🏗️";
    case "Gıda Fabrikası": return "🍞";
    case "Tekstil Fabrikası": return "👕";
    case "Otomotiv Fabrikası": return "🚗";
    case "Tütün Fabrikası": return "🚬";
    case "Kimya ve Plastik Fabrikası": return "🧪";
    case "Teknoloji ve Elektronik Tesisi": return "💻";
    case "Mobilya ve Orman Ürünleri Fabrikası": return "🪑";
    case "Çimento ve Yapı Malzemeleri": return "🧱";
    case "İlaç ve Tıbbi Cihaz Tesisi": return "💊";
    case "Savunma Sanayii Kompleksi": return "🛡️";
    case "Enerji Santrali (Fosil/Yenilenebilir)": return "⚡";
    case "Cam ve Seramik Fabrikası": return "🏺";
    case "Makine ve Ekipman Üretimi": return "⚙️";
    case "Lojistik ve Depolama Merkezi": return "📦";
    default: return "🏭";
  }
};

export const getFactoryPrice = (type: string) => {
  switch(type) {
    case "Demir Çelik Fabrikası": return 3000000000;
    case "Gıda Fabrikası": return 800000000;
    case "Tekstil Fabrikası": return 600000000;
    case "Otomotiv Fabrikası": return 4000000000;
    case "Tütün Fabrikası": return 1200000000;
    case "Kimya ve Plastik Fabrikası": return 1500000000;
    case "Teknoloji ve Elektronik Tesisi": return 2500000000;
    case "Mobilya ve Orman Ürünleri Fabrikası": return 500000000;
    case "Çimento ve Yapı Malzemeleri": return 900000000;
    case "İlaç ve Tıbbi Cihaz Tesisi": return 2000000000;
    case "Savunma Sanayii Kompleksi": return 8000000000;
    case "Enerji Santrali (Fosil/Yenilenebilir)": return 5000000000;
    case "Cam ve Seramik Fabrikası": return 700000000;
    case "Makine ve Ekipman Üretimi": return 1200000000;
    case "Lojistik ve Depolama Merkezi": return 1000000000;
    default: return 1000000000;
  }
};

export const getStateFactoryCount = (c: { plateNumber: number; name?: string }, type: string, state?: GameState) => {
  const pCount = getFactoryCount(c, type);
  let ratio = 0.1;
  if (type === "Savunma Sanayii Kompleksi") ratio = 1.2;
  else if (type === "Enerji Santrali (Fosil/Yenilenebilir)") ratio = 0.5;
  else if (type === "Demir Çelik Fabrikası") ratio = 0.3;
  else if (type === "Gıda Fabrikası") ratio = 0.05;
  else if (type === "Tekstil Fabrikası") ratio = 0.02;
  else if (type === "Teknoloji ve Elektronik Tesisi") ratio = 0.3;
  else if (type === "Otomotiv Fabrikası") ratio = 0.01;
  else if (type === "Lojistik ve Depolama Merkezi") ratio = 0.1;
  else if (type === "Kimya ve Plastik Fabrikası") ratio = 0.15;
  else if (type === "Makine ve Ekipman Üretimi") ratio = 0.2;
  else if (type === "Cam ve Seramik Fabrikası") ratio = 0.05;
  else if (type === "Mobilya ve Orman Ürünleri Fabrikası") ratio = 0.02;
  
  const hash = (c.plateNumber * 7 + type.length * 11) % 10;
  let sCount = Math.floor(pCount * ratio);
  if (hash > 7 && ratio > 0) sCount += 1;
  
  if (c.plateNumber === 6 && type === "Savunma Sanayii Kompleksi") sCount += 8;
  
  if (state?.stateFactories && c.name && state.stateFactories[c.name]) {
    sCount += (state.stateFactories[c.name][type] || 0);
  }
  
  return sCount;
};
