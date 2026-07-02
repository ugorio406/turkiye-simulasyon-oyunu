import { CityType } from "turkey-map-react";
import { GameState } from "../types";
import { MINISTRY_STRUCTURES, TR_CITIES, MUNICIPAL_STRUCTURES } from "../data/ministryProjects";
import { getEmploymentCapacity } from "./employmentEngine";
import { calculateTaxRevenue } from "./taxesUtils";

export interface CityDetailedData {
  region: string;
  adminStatus: string;
  population: string;
  activeWorkforce: string;
  dependents: string;
  agriculturalPop: string;
  unemployment: string;
  welfareStandard: string;
  literacyRate: string;
  gdp: string;
  economyContribution: string;
  infrastructureCapacity: string;
  logisticsAccess: string;
  taxCapacity: string;
  informalEconomy: string;
  crimeRate: string;
  pollutionIndex: string;
  migrationRate: string;
  newJobsCreated?: number;
  naturalResources: string;
  geoFeatures: string;
  corporateReserves: string;
  corporateProfitability: string;
  ethnicStructure: string;
  religiousStructure: string;
  occupationalDistribution: string;
  ministryProjects: {
    name: string;
    count: number;
    contribution: string;
  }[];
  activeConstructions: {
    name: string;
    totalBudget: string;
    remainingBudget: string;
    progress: number;
    duration: number;
    status: string;
  }[];
  activePrivateConstructions: {
    name: string;
    totalBudget: string;
    progress: number;
    duration: number;
    status: string;
    factoryType: string;
    holdingName?: string;
  }[];
  completedStructuresByMinistry: {
    ministryId: string;
    structures: { name: string; count: number }[];
  }[];
  completedMunicipalStructures: {
    structures: { name: string; count: number }[];
  };
  trends: Record<string, { value: string; type: 'positive' | 'negative' }>;
  governor: CityPerson;
  mayor: CityPerson;
  partyChairman?: CityPerson;
}

export interface CityPerson {
  name: string;
  age: number;
  party?: string;
  skills: {
    management: number;
    economy: number;
    publicRelations: number;
  };
  trait: string;
  loyalty?: number;
  approval?: number;
  budget: number;
}

const regions = ["Marmara", "Ege", "Akdeniz", "İç Anadolu", "Karadeniz", "Doğu Anadolu", "Güneydoğu Anadolu"];

export const FIRST_NAMES = [
  "Ahmet", "Mehmet", "Ali", "Hasan", "Hüseyin", "Mustafa", "İbrahim", "Halil", "İsmail", "Osman", 
  "Ayşe", "Fatma", "Emine", "Hatice", "Zeynep", "Elif", "Merve", "Aslı", "Sibel", "Burcu", 
  "Kemal", "Yakup", "Yusuf", "Murat", "Hakan", "Volkan", "Gökhan", "Okan", "Bülent", "Cem", 
  "Cengiz", "Zafer", "Sinan", "Tarık", "Faruk", "Ece", "Selin", "Eda", "Aylin", "Büşra",
  "Almila", "Beren", "Çağla", "Dilşad", "Evren", "Füruğ", "Gülce", "Hazan", "Işınsu", "Jale", 
  "Kumsal", "Lal", "Maviş", "Nergis", "Ömür", "Parla", "Rüya", "Selis", "Şebnem", "Tülin", 
  "Umay", "Ülkü", "Verda", "Yasemen", "Zeliha", "Bade", "İmre", "Duru", "Mercan", "İpek", 
  "Simay", "Ceylan", "Suzan", "Leyla", "Eylül", "Sedef", "Alaz", "Barkan", "Civan", "Çınar", 
  "Demirkan", "Efe", "Ferit", "Giray", "Ilgaz", "İskender", "Kaya", "Levent", "Meriç", "Noyan", 
  "Oğuzhan", "Pars", "Rüzgar", "Sarp", "Tamer", "Uluç", "Ünal", "Yaman", "Zorbey", "Atilla", 
  "Ege", "Toprak", "Doruk", "Kuzey", "Bulut", "Kıvanç", "Mert", "Bartu", "Taylan", "Canberk"
];

export const LAST_NAMES = [
  "Yılmaz", "Kaya", "Demir", "Çelik", "Şahin", "Yıldız", "Yıldırım", "Öztürk", "Aydın", "Özdemir", 
  "Arslan", "Doğan", "Kılıç", "Aslan", "Çetin", "Kara", "Koç", "Kurt", "Özkan", "Şimşek", 
  "Polat", "Öz", "Erdoğan", "Yavuz", "Can", "Acar", "Şen", "Aktaş", "Güler", "Turan",
  "Şahiner", "Narince", "Suveren", "Külhan", "Ruşen", "Paksoy", "Özberk", "Koralp", "Baykara", 
  "Mansuroğlu", "Bengü", "Sökmen", "Erendiz", "Alabora", "Gezgin", "Yöndem", "Kazancı", "Danışman", 
  "Yalaza", "Alpsoy", "Günyol", "Ergüven", "Akkaya", "İnceler", "Yurdaer", "Tüzüner", "Dinçsoy", 
  "Selek", "Akyıldız", "Çeviker", "Akıncı", "Ergüder", "Olgunsoy", "Akkor", "Çelikkan", "Boyacıoğlu", 
  "Nevzat", "Ilgaz", "Mercan", "Yalgın", "Pekel", "Tanyeli", "Bürücü", "Sarpkan", "Dorukbaş", "Merter", 
  "Evliya", "Bayraktar", "Özşahin", "Savcı", "Tümer", "Selimoğlu", "Yıldızoğlu", "Kılıçbey", "Karahanoğlu", 
  "Binyıldız", "Günyüzü", "Kurtulmuş", "Yörükoğlu", "Mavioğlu", "Koral"
];

const GOVERNOR_TRAITS = [
  "Otoriter", "Halkın Adamı", "Teknokrat", "Liyakatli", "Bürokrat", "Eski Asker", "İşkolik"
];

const MAYOR_TRAITS = [
  "Vizyoner", "Halkçı", "Muhafazakar", "Popülist", "Çevreci", "Girişimci", "Rantçı"
];

const PARTIES = [
  "İktidar Partisi", "Cumhuriyet Partisi", "Milliyetçi Parti"
];

function generateCityPerson(seed: number, type: 'governor' | 'mayor' | 'party', state: GameState, population: number, explicitBudget?: number): CityPerson {
  let offset = type === 'governor' ? 100 : type === 'mayor' ? 200 : 300;
  
  const firstName = FIRST_NAMES[Math.floor(seededRandom(seed + offset) * FIRST_NAMES.length)];
  const lastName = LAST_NAMES[Math.floor(seededRandom(seed + offset + 1) * LAST_NAMES.length)];
  
  // Base budget based on population. Governors get less (they just have an allowance, ministries spend real money)
  // Mayors get a lot more as they run the city directly
  const perCapitaMultiplier = type === 'governor' ? 1000 : type === 'mayor' ? 8000 : 50;
  const budgetVariance = (Math.floor(seededRandom(seed + offset + 9) * 40) + 80) / 100; // 0.8x to 1.2x
  const budget = explicitBudget !== undefined ? explicitBudget : Math.floor(population * perCapitaMultiplier * budgetVariance);
  
  const person: CityPerson = {
    name: `${firstName} ${lastName}`,
    age: Math.floor(seededRandom(seed + offset + 2) * 25) + 40,
    skills: {
      management: Math.floor(seededRandom(seed + offset + 3) * 10) + 1,
      economy: Math.floor(seededRandom(seed + offset + 4) * 10) + 1,
      publicRelations: Math.floor(seededRandom(seed + offset + 5) * 10) + 1,
    },
    trait: type === 'governor' 
      ? GOVERNOR_TRAITS[Math.floor(seededRandom(seed + offset + 6) * GOVERNOR_TRAITS.length)]
      : MAYOR_TRAITS[Math.floor(seededRandom(seed + offset + 6) * MAYOR_TRAITS.length)],
    budget: budget
  };

  if (type === 'governor') {
    person.loyalty = Math.floor(seededRandom(seed + offset + 7) * 40) + 60; // 60-100
  } else {
    person.approval = Math.floor(seededRandom(seed + offset + 7) * 50) + 30; // 30-80
    person.party = PARTIES[Math.floor(seededRandom(seed + offset + 8) * PARTIES.length)];
  }

  return person;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

export function getCityCapacity(cityName: string, state: GameState): { 
  stateCurrent: number, 
  stateMax: number,
  privateCurrent: number,
  privateMax: number,
  current: number, // Backwards compatibility if needed
  max: number      // Backwards compatibility if needed
} {
  const isIstanbul = cityName === 'İstanbul';
  const bigCities = ['Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep', 'Şanlıurfa', 'Kocaeli', 'Mersin', 'Diyarbakır', 'Hatay', 'Manisa', 'Kayseri'];
  const isBigger = bigCities.includes(cityName) || isIstanbul;
  
  const plateSeed = TR_CITIES.indexOf(cityName) + 1 || cityName.length;
  const globalPopulation = state.statistics?.population || 85000000;
  
  const cityPopShare = isIstanbul ? 0.187 : (isBigger ? (seededRandom(plateSeed) * 0.04 + 0.02) : (seededRandom(plateSeed) * 0.01 + 0.002));
  const cityPopulation = Math.floor(globalPopulation * cityPopShare);
  const maxConstructions = Math.max(1, Math.floor(cityPopulation / 100000));
  
  const allProjects = Object.entries(state.ministryProjects || {})
    .filter(([key]) => key !== 'parti')
    .flatMap(([_, projects]) => projects);
  const currentStateActive = allProjects.filter(p => p.city === cityName && p.status !== 'completed' && p.status !== 'cancelled').length;

  const allPrivateProjects = Object.values(state.privateSectorProjects || {}).flat();
  const currentPrivateActive = allPrivateProjects.filter(p => p.city === cityName && p.status !== 'completed').length;

  return { 
    stateCurrent: currentStateActive, 
    stateMax: maxConstructions,
    privateCurrent: currentPrivateActive,
    privateMax: maxConstructions,
    current: currentStateActive,
    max: maxConstructions
  };
}

let cachedMigrationState: string | null = null;
let cachedMigrationMap: Record<number, number> = {};

export function calculateCityEffects(plateNumber: number, state: GameState, cityName: string) {
  const allProjects = Object.entries(state.ministryProjects || {})
    .filter(([key]) => key !== 'parti')
    .flatMap(([_, projects]) => projects);
  const citySpecificProjects = allProjects.filter(p => p.city === cityName);
  const completedProjectsInCity = citySpecificProjects.filter(p => p.status === 'completed');

  let cityEffects = {
    unemployment: 0,
    gdpGrowth: 0,
    crime: 0,
    literacy: 0,
    informalEconomy: 0,
    jobsCreated: 0,
    aqiModifier: 0,
    crimeModifier: 0,
    partySupportModifier: 0
  };

  const cityPartyStructs = state.cityPartyStructures?.[cityName] || {};
  Object.entries(cityPartyStructs).forEach(([structId, count]) => {
    if (count > 0) {
      if (structId === 'il_baskanligi') cityEffects.partySupportModifier += 2 * count;
      if (structId === 'genclik_kollari' || structId === 'kadin_kollari') cityEffects.partySupportModifier += 1 * count;
      if (structId === 'mahalle_teskilati') cityEffects.partySupportModifier += 0.5 * count;
      if (structId === 'sosyal_yardim') {
        cityEffects.partySupportModifier += 1 * count;
        cityEffects.crimeModifier -= 2 * count; // reduces crime due to social help
      }
      if (structId === 'parti_okulu') cityEffects.literacy += 0.1 * count;
      if (structId === 'medya_iletisim') cityEffects.partySupportModifier += 1.5 * count;
    }
  });

  completedProjectsInCity.forEach(p => {
    Object.values(MINISTRY_STRUCTURES).flat().forEach(s => {
      if (s.id === p.structureType && s.effects) {
        let effectMultiplier = 1;
        if (s.levelEffectsMultipliers && p.targetLevel) {
          effectMultiplier = s.levelEffectsMultipliers[p.targetLevel - 1] || 1;
        }

        const baseCapacity = getEmploymentCapacity(s);
        cityEffects.jobsCreated += Math.floor(baseCapacity * effectMultiplier);

        if (s.effects.unemployment) cityEffects.unemployment += s.effects.unemployment * effectMultiplier;
        if (s.effects.gdpGrowth) cityEffects.gdpGrowth += s.effects.gdpGrowth * effectMultiplier;
        if (s.effects.socialTension) cityEffects.crime += (s.effects.socialTension * 10 * effectMultiplier);
        if (s.effects.shadowEconomySize) cityEffects.informalEconomy += s.effects.shadowEconomySize * effectMultiplier;
        if (s.effects.sociology?.educationLevels?.university) cityEffects.literacy += (s.effects.sociology.educationLevels.university * 2 * effectMultiplier);
        if (s.effects.sociology?.educationLevels?.highSchool) cityEffects.literacy += s.effects.sociology.educationLevels.highSchool * effectMultiplier;
        
        // Dynamic modifiers based on structure keywords
        if (s.id.includes('millet_bahcesi') || s.id.includes('park') || s.id.includes('orman')) cityEffects.aqiModifier -= 15 * effectMultiplier;
        if (s.id.includes('osb') || s.id.includes('sanayi') || s.id.includes('fabrika')) cityEffects.aqiModifier += 25 * effectMultiplier;
        if (s.id.includes('geri_donusum') || s.id.includes('aritma')) cityEffects.aqiModifier -= 20 * effectMultiplier;
        
        if (s.id.includes('adalet') || s.id.includes('adliye') || s.id.includes('emniyet') || s.id.includes('karakol')) cityEffects.crimeModifier -= 15 * effectMultiplier;
        if (s.id.includes('rehabilitasyon')) cityEffects.crimeModifier -= 5 * effectMultiplier;
      }
    });
  });

  return cityEffects;
}

function calculateMigrationMap(state: GameState): Record<number, number> {
  const completedProjectsCount = Object.values(state.ministryProjects || {}).flat().filter(p => p.status === 'completed').length;
  const hash = `${state.gdp}-${state.unemployment}-${state.statistics?.crimeRate}-${completedProjectsCount}`;
  if (cachedMigrationState === hash) return cachedMigrationMap;

  const globalUnemployment = state.unemployment || 10;
  
  const rawScore: Record<number, number> = {};
  let sum = 0;
  
  for (let plate = 1; plate <= 81; plate++) {
    const isBigger = [34, 6, 35, 16, 7, 1, 42, 27, 41, 21].includes(plate);
    const isIstanbul = plate === 34;
    const cityName = TR_CITIES[plate - 1];
    
    const cityEffects = calculateCityEffects(plate, state, cityName);
    
    const popShare = isIstanbul ? 0.187 : (isBigger ? (seededRandom(plate) * 0.04 + 0.02) : (seededRandom(plate) * 0.01 + 0.002));
    const gdpShare = isIstanbul ? 0.31 : (isBigger ? (seededRandom(plate+1) * 0.05 + 0.02) : (seededRandom(plate+1) * 0.01 + 0.001));
    
    const welfare = (gdpShare * (1 + cityEffects.gdpGrowth/100)) / popShare;
    const unemp = Math.max(0, globalUnemployment + (seededRandom(plate+2) * 4 - 2) + cityEffects.unemployment);
    
    const jobAttraction = Math.floor(cityEffects.jobsCreated / 10000);
    const aqiAttraction = cityEffects.aqiModifier < 0 ? 2 : (cityEffects.aqiModifier > 20 ? -2 : 0);
    
    let score = Math.floor((welfare - 1) * 15 - unemp + (isBigger ? 15 : -5) + jobAttraction + aqiAttraction);
    
    rawScore[plate] = score;
    sum += score;
  }

  let remainder = sum;
  const sortedPlates = Object.keys(rawScore).map(Number).sort((a, b) => rawScore[b] - rawScore[a]);
  
  let i = 0;
  while (remainder > 0) {
    rawScore[sortedPlates[i % 81]] -= 1;
    remainder -= 1;
    i++;
  }
  i = 80;
  while (remainder < 0) {
    rawScore[sortedPlates[i % 81]] += 1;
    remainder += 1;
    i--;
    if (i < 0) i = 80;
  }

  cachedMigrationState = hash;
  cachedMigrationMap = rawScore;
  return rawScore;
}

export function getCityMetric(plateNumber: number, state: GameState, metricType: string): number {
  const seed = plateNumber;
  const isBigger = [34, 6, 35, 16, 7, 1, 42, 27, 41, 21].includes(plateNumber);
  const isIstanbul = plateNumber === 34;

  const rand = (min: number, max: number, localSeed: number) => {
    return Math.floor(seededRandom(seed + min + max + localSeed) * (max - min + 1)) + min;
  };

  const globalPopulation = state.statistics?.population || 85000000;
  const globalGDP = state.gdp || 30000000000000;
  const globalUnemployment = state.unemployment || 10;
  const globalCrime = state.statistics?.crimeRate || 100;

  const cityPopShare = isIstanbul ? 0.187 : (isBigger ? (seededRandom(seed) * 0.04 + 0.02) : (seededRandom(seed) * 0.01 + 0.002));
  
  if (metricType === "population") return Math.floor(globalPopulation * cityPopShare);
  
  const cityGDPShare = isIstanbul ? 0.31 : (isBigger ? (seededRandom(seed+1) * 0.05 + 0.02) : (seededRandom(seed+1) * 0.01 + 0.001));
  if (metricType === "gdp") return globalGDP * cityGDPShare;

  if (metricType === "unemployment") return Math.max(0, globalUnemployment + (seededRandom(seed+2) * 4 - 2));

  if (metricType === "crime") return Math.floor(globalCrime * (isBigger ? 1.2 : 0.8) + rand(-10, 20, 50));

  if (metricType === "migration") {
    const map = calculateMigrationMap(state);
    return map[plateNumber] || 0;
  }

  if (metricType === "welfare") return cityGDPShare / cityPopShare;

  return 0;
}

export function generateCityData(city: CityType, state: GameState): CityDetailedData {
  const seed = city.plateNumber;
  const isBigger = [34, 6, 35, 16, 7, 1, 42, 27, 41, 21].includes(city.plateNumber); // Major cities
  const isIstanbul = city.plateNumber === 34;

  let callCount = 0;
  const rand = (min: number, max: number) => {
    callCount++;
    return Math.floor(seededRandom(seed + min + max + callCount * 13) * (max - min + 1)) + min;
  };

  const getRegion = () => {
    const p = city.plateNumber;
    if ([10, 11, 16, 17, 22, 34, 39, 41, 54, 59, 77].includes(p)) return "Marmara";
    if ([3, 9, 20, 35, 43, 45, 48, 64].includes(p)) return "Ege";
    if ([1, 7, 15, 31, 32, 33, 46, 80].includes(p)) return "Akdeniz";
    if ([6, 18, 26, 38, 40, 42, 50, 51, 58, 66, 68, 70, 71].includes(p)) return "İç Anadolu";
    if ([5, 8, 14, 19, 28, 29, 37, 52, 53, 55, 57, 60, 61, 67, 69, 74, 78, 81].includes(p)) return "Karadeniz";
    if ([4, 12, 13, 23, 24, 25, 30, 36, 44, 49, 62, 65, 75, 76].includes(p)) return "Doğu Anadolu";
    if ([2, 21, 27, 47, 56, 63, 72, 73, 79].includes(p)) return "Güneydoğu Anadolu";
    return "Marmara"; // fallback
  };

  // Base calculation parameters from global GameState
  // We use Turkey's total population from game state, and allocate a realistic chunk to the city.
  // E.g., Istanbul is roughly 18% of the country's population.
  const globalPopulation = state.statistics?.population || 85000000;
  const globalGDP = state.gdp || 30000000000000; // Total GDP in TRY approx
  const globalUnemployment = state.unemployment || 10;
  const globalInflation = state.inflation || 50;
  const globalCrime = state.statistics?.crimeRate || 100;
  
  // Allocate percentage of national metrics to this city based on seeded random + fixed weights
  const cityPopShare = isIstanbul ? 0.187 : (isBigger ? (seededRandom(seed) * 0.04 + 0.02) : (seededRandom(seed) * 0.01 + 0.002));
  const cityPopulation = Math.floor(globalPopulation * cityPopShare);
  
  const globalWorkforce = state.statistics?.activeWorkforce || 35000000;
  const activeWorkforce = Math.floor(globalWorkforce * cityPopShare);
  let cityGDPShare = isIstanbul ? 0.31 : (isBigger ? (seededRandom(seed+1) * 0.05 + 0.02) : (seededRandom(seed+1) * 0.01 + 0.001));
  let cityGDP = globalGDP * cityGDPShare;
  
  // Format numbers nicely
  const formatCurrency = (val: number) => {
    if (val >= 1e12) return `₺${(val / 1e12).toFixed(2)} Trilyon`;
    if (val >= 1e9) return `₺${(val / 1e9).toFixed(2)} Milyar`;
    return `₺${(val / 1e6).toFixed(2)} Milyon`;
  };

  // Determine active ministry projects in this city from GameState
  const allProjects = Object.entries(state.ministryProjects || {})
    .filter(([key]) => key !== 'parti')
    .flatMap(([_, projects]) => projects);
  const citySpecificProjects = allProjects.filter(p => p.city === city.name);
  const completedProjectsInCity = citySpecificProjects.filter(p => p.status === 'completed');
  const activeProjectsInCity = citySpecificProjects.filter(p => p.status !== 'completed' && p.status !== 'cancelled');

  const cityEffects = calculateCityEffects(city.plateNumber, state, city.name);

  // Adjust local stats based on global GameState modifiers and local projects
  let localUnemployment = Math.max(0, globalUnemployment + (seededRandom(seed+2) * 4 - 2) + cityEffects.unemployment);
  const unemployedCount = Math.floor(activeWorkforce * (localUnemployment / 100));
  
  if (cityEffects.gdpGrowth > 0) {
     cityGDP *= (1 + (cityEffects.gdpGrowth / 100));
     cityGDPShare = cityGDP / globalGDP;
  }

  const welfareScore = (state.gdpPerCapita && state.gdpPerCapita > 15000) ? "A Sınıfı" : "B Sınıfı";
  const welfareStandard = isBigger ? `Yüksek - ${welfareScore}` : `Orta - ${welfareScore}`;
  
  const literacyBase = state.statistics?.literacyRate || 95;
  let localLiteracy = Math.min(100, Math.max(0, literacyBase + (isBigger ? rand(1, 3) : rand(-4, 1)) + cityEffects.literacy));
  
  const baseInformal = state.shadowEconomySize || 25;
  let localInformal = Math.max(5, baseInformal + rand(-5, 5) + cityEffects.informalEconomy);
  
  let localCrime = Math.floor(Math.max(0, globalCrime * (isBigger ? 1.2 : 0.8) + rand(-10, 20) + cityEffects.crime + cityEffects.crimeModifier));

  
  const defaultProjects = [
    {
      name: "Şehir Hastaneleri ve Aile Sağlık Merkezleri",
      count: completedProjectsInCity.filter(p => p.structureType?.includes('hastane') || p.structureType?.includes('saglik')).length || rand(2, 15),
      contribution: `Sağlık kalitesini artırdı. Genel sağlık endeksi: ${Math.floor(state.statistics?.generalHealthIndex || 70)}/100`
    },
    {
      name: "Millet Bahçeleri ve Yeşil Alan Projeleri",
      count: completedProjectsInCity.filter(p => p.structureType === 'millet_bahcesi').length || rand(1, 10),
      contribution: `Kişi başı yeşil alan ${(state.statistics?.greenSpacePerCapita || 5).toFixed(1)} m²'ye destek sağladı.`
    },
    {
      name: "TOKİ Sosyal Konut Projeleri",
      count: completedProjectsInCity.filter(p => p.structureType?.includes('konut') || p.structureType?.includes('donusum')).length || rand(5, 40),
      contribution: `Barınma erişilebilirliğine katkı (Endeks: %${state.statistics?.housingAffordability || 50}).`
    },
    {
      name: "Otoyol, Köprü ve Lojistik",
      count: completedProjectsInCity.filter(p => p.structureType?.includes('yol') || p.structureType?.includes('kopru') || p.structureType?.includes('liman')).length || rand(2, 8),
      contribution: `Lojistik erişim %60 oranında destekleniyor.`
    }
  ];

  const activeConstructions = activeProjectsInCity.map(p => {
    return {
      name: p.name,
      totalBudget: formatCurrency(p.budget),
      remainingBudget: formatCurrency(p.budget * (1 - (p.progress / 100))),
      progress: p.progress,
      duration: p.duration,
      status: p.status,
    };
  });

  const allPrivateProjects = Object.values(state.privateSectorProjects || {}).flat();
  const activePrivateProjectsInCity = allPrivateProjects.filter(p => p.city === city.name && (p.status === 'active' || p.status === 'paused' as any));
  const activePrivateConstructions = activePrivateProjectsInCity.map(p => {
    return {
      name: p.name,
      totalBudget: formatCurrency(p.totalBudget),
      progress: p.progress,
      duration: p.duration,
      status: p.status,
      factoryType: p.factoryType,
      holdingName: p.holdingName,
    };
  });

  // Bütçe hesaplamaları: Ulusal vergi geliri üzerinden şehre düşen paylar
  const { totalYearlyRevenue: rawRevenue } = calculateTaxRevenue(state.taxRates || {}, state);
  const totalYearlyRevenue = rawRevenue * (state.priceIndex || 1.0);
  
  // Belediyeler merkezi yönetim vergi gelirinden yaklaşık %10-15 pay alır (İller Bankası vs.) + Öz gelirleri
  const totalMunicipalBudgetNational = totalYearlyRevenue * 0.15; 
  // Şehrin bu bütçeden aldığı pay GDP (ekonomik büyüklük) ile orantılıdır
  const baseMayorBudget = totalMunicipalBudgetNational * cityGDPShare;
  const mayorBudgetVariance = (Math.floor(seededRandom(seed + 9) * 20) + 90) / 100; // 0.9x to 1.1x
  const explicitMayorBudget = Math.floor(baseMayorBudget * mayorBudgetVariance);

  // Valilikler İçişleri Bakanlığı bütçesinden temsil ve acil durum ödeneği alır
  const totalInteriorBudget = totalYearlyRevenue * 0.75 * 0.0420; // İçişleri %4.2 pay
  const totalGovernorsBudgetNational = totalInteriorBudget * 0.10; // %10'u valiliklere
  const baseGovernorBudget = totalGovernorsBudgetNational * cityPopShare; // Nüfusa dayalı pay
  const governorBudgetVariance = (Math.floor(seededRandom(seed + 11) * 20) + 90) / 100;
  const explicitGovernorBudget = Math.floor((baseGovernorBudget * governorBudgetVariance) / 12); // UI'da aylık gösteriliyor

  // Belediye başkanı ve Vali verilerinin oluşturulması
  const mayorPerson = generateCityPerson(seed, 'mayor', state, cityPopulation, explicitMayorBudget);
  const governorPerson = generateCityPerson(seed, 'governor', state, cityPopulation, explicitGovernorBudget);
  
  // İl Başkanı
  const explicitPartyBudget = state.cityPartyFunds?.[city.name] || 0;
  
  // Parti Teşkilat Ödeneği Dağıtımı
  const pAlloc = state.partyBudgetAllocations || { teskilat: 20 };
  const currentPartyBudget = state.partyBudget ?? 50000000;
  const basePartyExpense = currentPartyBudget * 0.05;
  const currentPriceIndex = state.priceIndex || 1.0;
  const totalTeskilatExpenseMonthly = (basePartyExpense * ((pAlloc.teskilat || 20) / 100)) / currentPriceIndex;
  
  // Dağılım: %50 nüfus, %50 ekonomik büyüklük
  const partyShare = (cityPopShare * 0.5) + (cityGDPShare * 0.5);
  const monthlyPartyAllowance = Math.floor(totalTeskilatExpenseMonthly * partyShare);
  const finalPartyBudget = monthlyPartyAllowance + explicitPartyBudget;

  const partyChairmanPerson = generateCityPerson(seed, 'party', state, cityPopulation, finalPartyBudget);
  partyChairmanPerson.party = "İktidar Partisi"; // Always ruling party for the chairman player interacts with

  const completedStructuresByMinistry = Object.entries(MINISTRY_STRUCTURES).map(([ministryId, structures]) => {
    const ministryNameMap: Record<string, string> = {
      cumhurbaskanligi: "Cumhurbaşkanlığı",
      adalet: "Adalet Bakanlığı",
      maliye: "Maliye Bakanlığı",
      egitim: "Eğitim Bakanlığı",
      savunma: "Savunma Bakanlığı",
      saglik: "Sağlık Bakanlığı",
      calisma_sosyal_guvenlik: "Çalışma ve Sosyal Güvenlik",
      icisleri: "İçişleri Bakanlığı",
      tarim_hayvancilik: "Tarım ve Orman",
      cevre_sehircilik: "Çevre ve Şehircilik",
      ulastirma: "Ulaştırma Bakanlığı",
      enerji: "Enerji Bakanlığı",
      disisleri: "Dışişleri Bakanlığı",
      genclik_spor: "Gençlik ve Spor",
      aile_sosyal: "Aile ve Sosyal Hizm.",
      sanayi_teknoloji: "Sanayi ve Teknoloji",
      kultur_turizm: "Kültür ve Turizm",
      ticaret: "Ticaret Bakanlığı"
    };

    const ministryName = ministryNameMap[ministryId] || ministryId;

    return {
      ministryId: ministryName,
      structures: structures.map(s => {
        let targetCount = 0;
        const pop = cityPopulation;
        
        let estimatedDistricts = 5;
        if (city.plateNumber === 34) estimatedDistricts = 39;
        else if (city.plateNumber === 6) estimatedDistricts = 25;
        else if (city.plateNumber === 35) estimatedDistricts = 30;
        else estimatedDistricts = Math.max(3, Math.min(20, Math.floor(cityPopulation / 150000) + 4));

        // Define realistic population thresholds per structure type
        if (s.id === 'okul_ilkogretim') targetCount = pop / 5000;
        else if (s.id === 'lise' || s.id === 'meslek_lisesi') targetCount = pop / 15000;
        else if (s.id === 'saglik_ocagi') targetCount = pop / 15000;
        else if (s.id === 'polis_merkezi') targetCount = pop / 50000;
        else if (s.id === 'ilce_hastanesi') targetCount = Math.min(estimatedDistricts, pop / 100000);
        else if (s.id === 'devlet_hastanesi') targetCount = Math.min(Math.ceil(estimatedDistricts / 3), pop / 300000);
        else if (s.id === 'arastirma_hastanesi') targetCount = pop / 1500000;
        else if (s.id === 'sehir_hastanesi') targetCount = pop / 3000000;
        else if (s.id === 'adliye_kucuk') targetCount = estimatedDistricts;
        else if (s.id === 'adliye' || s.id === 'adalet_sarayi') targetCount = Math.min(Math.ceil(estimatedDistricts / 5), pop / 1500000);
        else if (s.id === 'bolge_idare') targetCount = pop / 5000000;
        else if (s.id === 'nufus_mudurlugu' || s.id === 'sgk_binasi') targetCount = estimatedDistricts;
        else if (s.id === 'tarim_il_mudurlugu') targetCount = 1;
        else if (s.id === 'tarim_ilce_mudurlugu') targetCount = estimatedDistricts;
        else if (s.id === 'millet_bahcesi') targetCount = pop / 500000;
        else if (s.id === 'universite_kampus') targetCount = pop / 1000000;
        else if (s.id === 'ogrenci_yurdu') targetCount = pop / 200000;
        else if (s.id === 'fen_lisesi') targetCount = pop / 600000;
        else if (s.id === 'ogretmenevi') targetCount = pop / 800000;
        else if (s.id === 'spor_salonu') targetCount = estimatedDistricts;
        else if (s.id === 'kutuphane') targetCount = estimatedDistricts;
        else if (s.id === 'cezaevi') targetCount = pop / 1000000;
        else if (s.id === 'yuksek_guvenlikli') targetCount = pop / 5000000;
        else if (s.id === 'vergi_dairesi') targetCount = Math.min(estimatedDistricts, pop / 300000);
        else {
           // Fallback default scaling based on baseCost
           if (s.baseCost > 5000000000) {
               targetCount = pop / 5000000;
           } else if (s.baseCost > 1000000000) {
               targetCount = pop / 1000000;
           } else if (s.baseCost > 500000000) {
               targetCount = pop / 300000;
           } else {
               targetCount = pop / 100000;
           }
        }
        
        // Add random variance +/- 15% to make it organic
        let finalCount = Math.floor(targetCount);
        if (finalCount > 0) {
           const variance = rand(-15, 15) / 100;
           finalCount = Math.floor(finalCount * (1 + variance));
        } else {
           // If targetCount is < 1, do a probability check
           if (rand(0, 100) < targetCount * 100) {
               finalCount = 1;
           }
        }
        
        // For larger cities ensure at least 1 for important structures (cost < 3 Billion)
        if (isBigger && finalCount === 0 && s.baseCost < 3000000000) {
            finalCount = rand(1, 2);
        }

        // Enforce at least 1 for essential structures in every city
        const essentialStructures = ['nufus_mudurlugu', 'devlet_hastanesi', 'adliye_kucuk', 'saglik_ocagi', 'polis_merkezi', 'okul_ilkogretim', 'lise'];
        if (finalCount === 0 && essentialStructures.includes(s.id)) {
            finalCount = 1;
        }

        // Special location-based logic
        const borderCities = [22, 39, 8, 75, 36, 76, 4, 65, 30, 73, 47, 63, 79, 27, 31, 76, 26]; // roughly border cities
        const coastalCities = [8, 53, 61, 28, 52, 55, 57, 37, 74, 67, 81, 54, 41, 34, 77, 16, 10, 17, 59, 22, 35, 9, 48, 7, 33, 1, 31];
        const region = getRegion();
        
        // Yeni Geliştirilebilir Bina Optimizasyonu
        const isTrakya = [22, 39, 59].includes(city.plateNumber);
        if (['Marmara', 'Ege', 'Karadeniz'].includes(region) || isTrakya) {
            const upgradableStructures = [
                'okul_ilkogretim', 'lise', 'meslek_lisesi', 'saglik_ocagi', 'ilce_hastanesi', 
                'devlet_hastanesi', 'arastirma_hastanesi', 'polis_merkezi', 'cezaevi', 
                'adliye', 'adliye_kucuk', 'kutuphane', 'spor_salonu', 'millet_bahcesi', 'toki_konut'
            ];
            if (upgradableStructures.includes(s.id)) {
                // Bu bölgelerde geliştirilebilir yapıların temel sayısını optimize et
                let multiplier = (rand(150, 250) / 100);
                if (region === 'Karadeniz' || isTrakya) {
                    multiplier = (rand(170, 280) / 100); // Karadeniz ve Trakya'ya özel optimizasyon
                }
                finalCount = Math.floor(finalCount * multiplier);
                if (finalCount < 2) finalCount = rand(2, 5); // En az 2-4 tane garanti
            }
        }
        
        if (s.id === 'karakol') {
          finalCount = borderCities.includes(city.plateNumber) ? Math.max(1, Math.floor(pop / 100000)) : 0;
        } else if (s.id === 'deniz_ussu' || s.id === 'liman') {
          finalCount = coastalCities.includes(city.plateNumber) ? (finalCount > 0 ? finalCount : (rand(0, 10) > 5 ? 1 : 0)) : 0;
        } else if (s.id === 'su_urunleri') {
          finalCount = coastalCities.includes(city.plateNumber) ? Math.max(1, finalCount) : 0;
        } else if (s.id === 'gumruk_kapisi' || s.id === 'gumbruk_binasi') {
          finalCount = borderCities.includes(city.plateNumber) || coastalCities.includes(city.plateNumber) ? Math.max(1, finalCount) : (isBigger ? Math.max(1, finalCount) : 0);
        } else if (s.id === 'hes') {
          finalCount = ['Karadeniz', 'Doğu Anadolu', 'Güneydoğu Anadolu', 'Akdeniz'].includes(region) ? finalCount : 0;
        } else if (s.id === 'jeotermal') {
          finalCount = ['Ege', 'İç Anadolu', 'Marmara'].includes(region) ? Math.max(1, finalCount) : 0;
        } else if (s.id === 'ges_tarlasi') {
          finalCount = ['İç Anadolu', 'Güneydoğu Anadolu', 'Akdeniz', 'Ege'].includes(region) ? Math.max(1, finalCount) : 0;
        } else if (s.id === 'res_tarlasi') {
          finalCount = ['Ege', 'Marmara', 'Akdeniz', 'İç Anadolu'].includes(region) ? Math.max(1, finalCount) : 0;
        } else if (s.id === 'metro_hatti') {
          finalCount = pop > 1500000 ? finalCount : 0;
        } else if (s.id === 'yht_gari') {
          finalCount = ['İç Anadolu', 'Marmara', 'Ege'].includes(region) && pop > 500000 ? finalCount : 0;
        } else if (s.id === 'havalimani' || s.id === 'havalimani_terminal') {
          finalCount = pop > 300000 ? Math.max(1, finalCount) : (rand(0,10) > 8 ? 1 : 0);
        } else if (['kultur_merkezi_yurtdisi', 'yurt_disi_turkler', 'konsolosluk', 'diplomasi_akademisi', 'gocmen_koordinasyon', 'buyukelcilik', 'uluslararasi_kongre', 'vize_merkezi'].includes(s.id)) {
          finalCount = [6, 34, 35, 7, 22].includes(city.plateNumber) ? Math.max(1, finalCount) : 0;
        } else if (s.id === 'silo' || s.id === 'tohum_gen_bankasi') {
          finalCount = ['İç Anadolu', 'Güneydoğu Anadolu', 'Karadeniz', 'Marmara', 'Ege'].includes(region) ? Math.max(1, finalCount) : finalCount;
        } else if (s.id === 'sera_osb') {
          finalCount = ['Akdeniz', 'Ege', 'Marmara'].includes(region) ? Math.max(1, finalCount) : (finalCount > 0 ? 1 : 0);
        } else if (s.id === 'nukleer_arge') {
          finalCount = [6, 34].includes(city.plateNumber) ? finalCount : 0;
        } else if (s.id === 'turizm_tesis') {
          finalCount = ['Ege', 'Akdeniz', 'Marmara'].includes(region) ? Math.max(1, finalCount + 1) : finalCount;
        } else if (s.id === 'restorasyon' || s.id === 'muze') {
          finalCount = [34, 16, 22, 35, 42, 63, 21, 47, 50, 58, 17, 48, 7].includes(city.plateNumber) ? Math.max(2, finalCount + 1) : Math.max(1, finalCount);
        }

        const relevantProjects = completedProjectsInCity.filter(p => p.structureType === s.id);
        const playerStructs: Record<number, number> = {};
        
        for (const p of relevantProjects) {
            const tLvl = p.targetLevel || 1;
            if (p.isUpgrade && tLvl > 1) {
                const sLvl = p.sourceLevel || (tLvl - 1);
                playerStructs[sLvl] = (playerStructs[sLvl] || 0) - 1;
            }
            playerStructs[tLvl] = (playerStructs[tLvl] || 0) + 1;
        }

        const baseCounts: Record<number, number> = {};
        
        if (s.maxLevel && s.maxLevel > 1) {
            let remaining = finalCount;
            for (let lvl = 1; lvl <= s.maxLevel; lvl++) {
                if (lvl === s.maxLevel || remaining <= 0) {
                    baseCounts[lvl] = remaining;
                    remaining = 0;
                } else {
                    // Yüksek seviye binaların şehir gelişimine ve büyüklüğüne göre dağılımı
                    // Büyük şehirlerde üst seviye bina oranı daha fazla olabilir
                    const basePct = isBigger ? rand(50, 70) : rand(65, 85); 
                    let amount = Math.floor(remaining * (basePct / 100));
                    
                    // Eğer çok az bina varsa hepsini 1. seviyeye yığmak yerine en az 1 tane dağıtmaya çalış
                    if (amount === 0 && remaining > 1) {
                        amount = 1;
                    }
                    // Eğer remaining çok düşükse (örneğin 1) onu direkt bu seviyeye ekle
                    if (remaining === 1 && lvl === 1) {
                        amount = 1;
                    }

                    baseCounts[lvl] = amount;
                    remaining -= amount;
                }
            }
        } else {
            baseCounts[1] = finalCount;
        }

        const finalResults = [];
        
        if (s.maxLevel && s.maxLevel > 1) {
           for (let lvl = 1; lvl <= s.maxLevel; lvl++) {
              let countForLvl = (playerStructs[lvl] || 0) + (baseCounts[lvl] || 0);
              
              if (countForLvl > 0) {
                 finalResults.push({
                    name: s.levelNames?.[lvl - 1] || `${s.name} (Seviye ${lvl})`,
                    count: countForLvl
                 });
              }
           }
        } else {
           const count = (baseCounts[1] || 0) + (playerStructs[1] || relevantProjects.length);
           if (count > 0) {
              finalResults.push({ name: s.name, count });
           }
        }

        return finalResults;
      }).flat().filter(s => s.count > 0)
    };
  }).filter(m => m.structures.length > 0);

  const localMigration = getCityMetric(city.plateNumber, state, "migration");

  // AQI loosely based on population and green space
  const greenSpace = state.statistics?.greenSpacePerCapita || 5;
  const baseAqi = Math.max(20, Math.min(500, (cityPopulation / 100000) * 1.5 - (greenSpace * 2) + cityEffects.aqiModifier));

  const genTrend = (min: number, max: number, reverseColors: boolean = false) => {
    const val = rand(min, max);
    if (val === 0) return { value: `%0`, type: 'positive' as const };
    const isGood = val > 0 ? !reverseColors : reverseColors;
    return {
      value: `${val > 0 ? '+' : ''}%${val}`,
      type: isGood ? 'positive' as const : 'negative' as const
    };
  };

  const genTrendFixed = (val: number, reverseColors: boolean = false) => {
    if (val === 0) return { value: `%0`, type: 'positive' as const };
    const isGood = val > 0 ? !reverseColors : reverseColors;
    return {
      value: `${val > 0 ? '+' : ''}%${val.toFixed(1)}`,
      type: isGood ? 'positive' as const : 'negative' as const
    };
  };

  const aqiTrendVal = cityEffects.aqiModifier < 0 ? rand(-5, -1) : (cityEffects.aqiModifier > 0 ? rand(1, 5) : rand(-2, 2));
  const crimeTrendVal = cityEffects.crimeModifier < 0 ? rand(-5, -1) : rand(-2, 2);
  const migrationTrendVal = localMigration > 5 ? rand(2, 6) : (localMigration < -5 ? rand(-6, -2) : rand(-2, 2));

  const completedMunicipalStructures = {
    structures: [] as { name: string; count: number }[]
  };

  MUNICIPAL_STRUCTURES.forEach(s => {
      let targetCount = 0;
      const pop = cityPopulation;
      let estimatedDistricts = 5;
      if (city.plateNumber === 34) estimatedDistricts = 39;
      else if (city.plateNumber === 6) estimatedDistricts = 25;
      else if (city.plateNumber === 35) estimatedDistricts = 30;
      else estimatedDistricts = Math.max(3, Math.min(20, Math.floor(cityPopulation / 150000) + 4));

      if (s.id === 'itfaiye') targetCount = estimatedDistricts;
      else if (s.id === 'kent_parki') targetCount = pop / 50000;
      else if (s.id === 'halk_ekmek') targetCount = pop / 200000;
      else if (s.id === 'kati_atik') targetCount = estimatedDistricts / 3;
      else if (s.id === 'su_aritma') targetCount = estimatedDistricts / 2;
      else if (s.id === 'kultur_merkezi_bel') targetCount = estimatedDistricts / 2;
      else if (s.id === 'toplu_tasima') targetCount = isBigger ? estimatedDistricts / 2 : 1;
      else if (s.id === 'as_evi') targetCount = estimatedDistricts / 2;
      else if (s.id === 'spor_tesisi') targetCount = estimatedDistricts;
      else targetCount = pop / 100000;

      let finalCount = Math.floor(targetCount);
      if (finalCount > 0) {
        const variance = rand(-15, 15) / 100;
        finalCount = Math.floor(finalCount * (1 + variance));
      } else {
        if (rand(0, 100) < targetCount * 100) finalCount = 1;
      }
      if (isBigger && finalCount === 0) finalCount = 1;

      // Add dynamic completed projects
      const dynamicCompletedCount = completedProjectsInCity.filter(p => p.structureType === s.id).length;
      finalCount += dynamicCompletedCount;

      const baseCounts: Record<number, number> = {};
      if (s.maxLevel && s.maxLevel > 1) {
          let remaining = finalCount;
          for (let lvl = 1; lvl <= s.maxLevel; lvl++) {
              if (lvl === s.maxLevel || remaining <= 0) {
                  baseCounts[lvl] = remaining;
                  remaining = 0;
              } else {
                  const basePct = isBigger ? rand(50, 70) : rand(65, 85); 
                  let amount = Math.floor(remaining * (basePct / 100));
                  if (amount === 0 && remaining > 1) amount = 1;
                  if (remaining === 1 && lvl === 1) amount = 1;
                  baseCounts[lvl] = amount;
                  remaining -= amount;
              }
          }
      } else {
          baseCounts[1] = finalCount;
      }

      if (s.maxLevel && s.maxLevel > 1) {
          for (let lvl = 1; lvl <= s.maxLevel; lvl++) {
              let countForLvl = baseCounts[lvl] || 0;
              if (countForLvl > 0) {
                  completedMunicipalStructures.structures.push({
                      name: s.levelNames?.[lvl - 1] || `${s.name} (Seviye ${lvl})`,
                      count: countForLvl
                  });
                  // Arka planda etki hesaplaması
                  if (s.effects) {
                      let effMult = s.levelEffectsMultipliers?.[lvl - 1] || 1;
                      if (s.effects.gdpGrowth) cityEffects.gdpGrowth += s.effects.gdpGrowth * effMult * countForLvl * 0.05; // 0.05 is a scaling factor for static buildings
                      if (s.effects.unemployment) cityEffects.unemployment += s.effects.unemployment * effMult * countForLvl * 0.05;
                      if (s.id === 'kent_parki') cityEffects.aqiModifier -= 10 * effMult * countForLvl;
                      if (s.id === 'su_aritma' || s.id === 'kati_atik') cityEffects.aqiModifier -= 15 * effMult * countForLvl;
                      if (s.id === 'spor_tesisi' || s.id === 'kultur_merkezi_bel') cityEffects.crimeModifier -= 2 * effMult * countForLvl;
                  }
              }
          }
      } else {
          if (baseCounts[1] > 0) {
              completedMunicipalStructures.structures.push({ name: s.name, count: baseCounts[1] });
              // Arka planda etki hesaplaması
              if (s.effects) {
                  if (s.effects.gdpGrowth) cityEffects.gdpGrowth += s.effects.gdpGrowth * baseCounts[1] * 0.05;
                  if (s.effects.unemployment) cityEffects.unemployment += s.effects.unemployment * baseCounts[1] * 0.05;
                  if (s.id === 'su_aritma' || s.id === 'kati_atik') cityEffects.aqiModifier -= 15 * baseCounts[1];
                  if (s.id === 'halk_ekmek' || s.id === 'as_evi') cityEffects.crimeModifier -= 5 * baseCounts[1];
              }
          }
      }
  });

  const trends = {
    "Toplam Nüfus": genTrend(-1, 3),
    "Aktif İş Gücü": genTrend(-1, 4),
    "İşsizlik Durumu": cityEffects.unemployment < 0 ? genTrendFixed(cityEffects.unemployment, true) : genTrend(-3, 3, true),
    "İl GSYH'si": cityEffects.gdpGrowth > 0 ? genTrendFixed(cityEffects.gdpGrowth) : genTrend(-2, 5),
    "Asayiş / Suç Oranı": genTrendFixed(crimeTrendVal, true),
    "Çevre Kirliliği Endeksi": genTrendFixed(aqiTrendVal, true),
    "Göç Hızı ve Çekicilik": genTrendFixed(migrationTrendVal),
    "Şirket Kârlılık Durumu": genTrend(-4, 6),
    "Vergi Toplama Kapasitesi": genTrend(-2, 4),
    "Kayıt Dışı / Vergi Kaybı": genTrend(-2, 2, true),
  };

  const sociology = state.sociology || { ruralPopulation: 25, birthRate: 2, avgHouseholdSize: 3.5 };
  const ruralPopRatio = (sociology.ruralPopulation || 25) / 100;
  const localAgriRatio = isBigger ? Math.min(ruralPopRatio * 0.2, 0.05) : Math.min(ruralPopRatio * 1.5, 0.4);
  const agriculturalPop = Math.floor(cityPopulation * localAgriRatio);
  const dependents = Math.max(0, cityPopulation - activeWorkforce);

  return {
    region: getRegion(),
    adminStatus: isBigger ? "Büyükşehir Belediyesi" : "İl Belediyesi",
    population: cityPopulation.toLocaleString("tr-TR"),
    activeWorkforce: activeWorkforce.toLocaleString("tr-TR"),
    dependents: dependents.toLocaleString("tr-TR"),
    agriculturalPop: agriculturalPop.toLocaleString("tr-TR"),
    unemployment: `%${localUnemployment.toFixed(1)} (${unemployedCount.toLocaleString("tr-TR")} kişi)`,
    welfareStandard,
    literacyRate: `%${localLiteracy.toFixed(1)} - Okuma Yazma Oranı`,
    gdp: formatCurrency(cityGDP),
    economyContribution: `%${(cityGDPShare * 100).toFixed(2)}`,
    infrastructureCapacity: isBigger ? "Gelişmiş, Yüksek Yoğunluklu" : "Yeterli, Gelişime Açık",
    logisticsAccess: `%${Math.min(100, 50 + (isBigger ? 20 : 0)).toFixed(0)}`,
    taxCapacity: formatCurrency(cityGDP * 0.15),
    informalEconomy: `%${localInformal.toFixed(1)} (Kayıt Dışı)`,
    crimeRate: `Yüz binde ${localCrime} (Genel Asayiş)`,
    pollutionIndex: `${Math.floor(baseAqi)} AQI (Hava Kalitesi İndeksi)`,
    migrationRate: localMigration > 0 ? `+${localMigration} bin kişi (Net Göç Alan)` : (localMigration < 0 ? `${localMigration} bin kişi (Net Göç Veren)` : `0 (Dengeli)`),
    newJobsCreated: cityEffects.jobsCreated,
    naturalResources: isBigger ? "Sınırlı Endüstriyel Hammadde" : "Çeşitli Maden ve Tarım Havzaları",
    geoFeatures: isIstanbul ? "Stratejik Boğaz Geçişi, Liman Kenti" : "Kara ve Demir Yolu Kesişim Noktası",
    corporateReserves: formatCurrency(cityGDP * 0.4),
    corporateProfitability: `Aylık Büyüme: %${Math.max(-10, (state.gdpGrowth || 2) + rand(-2, 2)).toFixed(1)} (Enflasyon Etkili)`,
    ethnicStructure: "Kozmopolit / Çeşitli",
    religiousStructure: "Çoğulcu / Çeşitli İnanç Grupları",
    occupationalDistribution: isBigger ? "%65 Hizmet, %30 Sanayi, %5 Tarım" : "%40 Hizmet, %20 Sanayi, %40 Tarım",
    ministryProjects: defaultProjects,
    activeConstructions,
    activePrivateConstructions,
    completedStructuresByMinistry,
    completedMunicipalStructures,
    trends,
    governor: governorPerson,
    mayor: mayorPerson,
    partyChairman: partyChairmanPerson,
  };
}
