export type PolicyCategory =
  | "Siyasi"
  | "Sosyal Güvenlik"
  | "Sağlık"
  | "Kültür Sanat"
  | "Aile"
  | "Eğitim"
  | "Konut ve Emlak"
  | "Gümrük"
  | "Turizm"
  | "Tarım"
  | "Hayvancılık"
  | "Madencilik"
  | "Milli İstihbarat"
  | "Ordu"
  | "Emniyet"
  | "Yargı"
  | "Göç ve Sığınmacı"
  | "Enerji"
  | "Ulaşım"
  | "Çevre"
  | "Vergiler"
  | "Ekonomi";

export interface Policy {
  id: string;
  title: string;
  description: string;
  category: PolicyCategory;
  isImplemented: boolean;
  type?: "Mevcut" | "Yeni" | "Çelişen";
  alignment?: "Sol" | "Sağ" | "Karma" | "Merkez";
  iconName?: string;
  cost?: number; // Estimated cost impact
  costType?: "Yıllık" | "Tek Seferlik";
  publicOpinionImpact?: number; // Impact on popularity
  conflictsWith?: string[]; // IDs of conflicting policies
  conflictDescription?: string;
  sliderConfig?: {
    min: number;
    max: number;
    defaultValue: number;
    title: string;
    labels: Record<number, string>; // Maps numeric value to a label
  };
}

export type EnactmentStage =
  | "Komisyonda"
  | "Mecliste Tartışılıyor"
  | "Oylama Aşamasında";

export interface EnactmentProcess {
  policyId: string;
  actionType: "enact" | "repeal";
  stage: EnactmentStage;
  successes: number;
  failures: number;
  monthsPassed: number;
}

export type TreatyType =
  | "trade"
  | "military"
  | "military_coop"
  | "cultural"
  | "political"
  | "social"
  | "financial_swap"
  | "financial_borrow"
  | "financial_lend";

export interface Treaty {
  id: string;
  countryId: string; // The ID of the country this treaty is with
  name: string;
  type: TreatyType;
  subType?: string;
  description: string;
  durationMonths: number; // Total duration when signed. If 0 and isIndefinite is true, it means it never expires.
  remainingMonths: number; // Time left before expiration
  isIndefinite?: boolean; // If true, the treaty does not expire
  isActive: boolean;
  loanAmountUsd?: number; // Amount in Billions of USD
  loanInterestRate?: number; // Annual interest rate percentage
  swapAmountUsd?: number; // Amount of USD received in swap
  swapAmountTry?: number; // Amount of TRY given in swap
  usedPoliticalLeverage?: boolean; // If true, the player forced this treaty via political leverage
  effects: {
    gdpGrowth?: number;
    inflation?: number;
    stability?: number;
    publicSupport?: number;
    relationBonus?: number; // Ongoing bonus to relationWithTurkey
    corruption?: number;
    socialTension?: number;
    authority?: number;
  };
}

export interface GameStatistics {
  population?: number; // Total Population
  activeWorkforce?: number; // Active Workforce
  // Sağlık ve Yaşam
  lifeExpectancy: number; // Yaşam Beklentisi (Yıl)
  infantMortality: number; // Bebek Ölüm Oranı (Binde)
  doctorPerCapita: number; // Kişi Başına Düşen Doktor
  hospitalBedCapacity: number; // Hastane Yatak Kapasitesi
  generalHealthIndex: number; // Genel Sağlık Endeksi

  // Eğitim ve Bilim
  literacyRate: number; // Okuma Yazma Oranı (%)
  pisaScores: number; // PISA Eğitim Skoru
  universityQualityIndex: number; // Üniversite Kalite Endeksi
  rdSpendingGdp: number; // AR-GE Harcamalarının GSYH Oranı (%)
  innovationIndex: number; // İnovasyon ve Patent Endeksi

  // Teknoloji ve Altyapı
  internetAccessRate: number; // İnternete Erişim Oranı (%)
  fiberInfrastructure: number; // Fiber Altyapı Yaygınlığı
  cleanEnergyUsage: number; // Temiz Enerji Kullanım Oranı (%)
  technologyExport: number; // Yüksek Teknoloji İhracatı
  publicTransportEfficiency: number; // Toplu Taşıma Verimliliği

  // Çevre ve Şehircilik
  greenSpacePerCapita: number; // Kişi Başına Düşen Yeşil Alan (m²)
  airQualityIndex: number; // Hava Kalitesi Endeksi
  recyclingRate: number; // Geri Dönüşüm Oranı (%)
  disasterReadiness: number; // Afetlere Hazırlık Endeksi
  housingAffordability: number; // Konut Erişilebilirliği

  // İnsan Hakları ve Sosyal
  humanDevelopmentIndex: number; // İnsani Gelişme Endeksi (0-1)
  genderEqualityIndex: number; // Toplumsal Cinsiyet Eşitliği
  pressFreedomIndex: number; // Basın Özgürlüğü Skoru
  culturalConsumption: number; // Kültürel Tüketim Endeksi (Sinema, Tiyatro vb.)
  sportingSuccess: number; // Uluslararası Sportif Başarı Endeksi

  // Güvenlik ve Adalet
  crimeRate: number; // Genel Suç Oranı (100.000 kişide)
  justiceEfficiency: number; // Yargı Sistemi Verimliliği
  transparencyIndex: number; // Şeffaflık Endeksi
  socialTrust: number; // Toplumsal Güven Oranı
  civicParticipation: number; // Sivil Topluma Katılım Oranı
}

export interface PrivateSectorProject {
  id: string;
  name: string;
  status: 'active' | 'completed';
  totalBudget: number; // For flavor
  progress: number;
  duration: number;
  city: string;
  factoryType: string;
  holdingId?: string;
  holdingName?: string;
}

export interface MinistryProject {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'cancelled' | 'completed';
  budget: number;
  progress: number;
  duration: number; // in months
  city?: string;
  structureType?: string;
  accelerated?: boolean;
  targetLevel?: number; // 1, 2, 3...
  isUpgrade?: boolean;
  sourceLevel?: number;
}

export interface GameState {
  politicalLaws?: {
    genelSecimSuresi: number;
    yerelSecimSuresi: number;
    meclisUyeSayisi: number;
    cumhurbaskaniDonemSiniri: number;
    secimBaraji: number;
    secmeYasi: number;
    secilmeYasi?: number;
    partiHazineYardimiBaraji: number;
    partiHazineYardimiMiktari?: number;
    secimSistemi: string;
  };
  gameSettings?: {
    disableElections: boolean;
    winAllElections: boolean;
    disabledEvents: string[];
  };
  cityStructures?: Record<string, Record<string, Record<number, number>>>; // city -> structureId -> level -> count
  cityPartyStructures?: Record<string, Record<string, number>>; // city name -> structureId -> count
  cityPartyFunds?: Record<string, number>; // city name -> funds given
  stateFactories?: Record<string, Record<string, number>>; // city name -> factory type -> count
  privateFactories?: Record<string, Record<string, number>>; // city name -> factory type -> count
  cityStateFactoryAggressiveness?: Record<string, 'low' | 'medium' | 'high' | 'auto'>; // city name -> aggressiveness
  cityGovernorFunds?: Record<string, number>; // city name -> extra funds transferred
  cityMayorFunds?: Record<string, number>; // city name -> extra funds transferred to mayor
  cityPartyMembers?: Record<string, {
    current: number;
    history: number[]; // up to 12 months of history
  }>;
  activeEventIds?: string[];
  pendingNextEventIds?: { id: string; delay: number }[];
  selectedEventChoices?: Record<string, string>;
  gradualEffects?: { 
    id: string; 
    remainingMonths: number; 
    effects: Partial<GameState> | any; 
  }[];
  completedEventIds?: string[];
  countryRelations?: Record<string, number>; // Dynamic relationship modifiers
  nextElectionDate?: Date;
  presidentTermCount?: number;
  lastElectionResults?: {
    iktidar: number;
    cumhuriyet: number;
    milliyetci: number;
    iktidarSeats?: number;
    cumhuriyetSeats?: number;
    milliyetciSeats?: number;
    digerSeats?: number;
    appliedHazineBaraji?: number;
    appliedHazineMiktari?: number;
    appliedMeclisUyeSayisi?: number;
  };
  showElectionScreen?: boolean;
  gameOver?: boolean;
  currentDate: Date;
  inboxMails?: any[]; // Store all emails here
  budget: number;
  internalDebt: number;
  interestRate: number;
  exchangeRate?: number;
  reserves?: number;
  reservePolicy?:
    | "rational"
    | "aggressive_defense"
    | "exporter"
    | "free_floating"
    | "manual";
  manualReserveIntervention?: number;
  externalDebt?: number; // In Billion USD
  cdsScore?: number; // 0-1000
  taxComplianceRate?: number;
  taxComplianceModifier?: number;
  shadowEconomySize?: number;
  shadowEconomyModifier?: number;
  priceIndex?: number;
  marketData?: {
    bist100: number;
    sp500: number;
    goldOunceUsd: number;
    euroRate: number;
  };
  activeScenarios?: string[];
  history?: any[];
  publicSupport: number;
  stability: number;
  corruption: number;
  socialTension: number;
  authority: number;
  inflation: number;
  unemployment: number;
  gdpGrowth: number;
  gdp?: number; // In TRY
  gdpPerCapita?: number; // In USD
  activeScreen:
    | "dashboard"
    | "news"
    | "economy"
    | "economy_macro"
    | "economy_hub"
    | "policies"
    | "parliament"
    | "sociology"
    | "taxes"
    | "budgets"
    | "cabinet"
    | "foreignPolicy"
    | "cities"
    | "statistics"
    | "party";
  activePoliciesInProcess: EnactmentProcess[];
  implementedPolicyIds: string[];
  implementedPolicyDates?: Record<string, string>; // policy ID -> ISO Date passed
  policyFundingLevels?: Record<string, number>; // policy ID -> funding percentage (0-100)
  policySettings?: Record<string, number>; // Custom policy settings/sliders (e.g., strictness level)
  holdingRelations?: Record<string, number>;
  holdingActions?: Record<string, {
    taxExempted?: boolean;
    taxBreak?: boolean;
    relationFocus?: 'improve' | 'worsen' | null;
    lastFineDate?: number;
    lastInvestigationDate?: number;
  }>;
  treaties: Treaty[];
  statistics?: GameStatistics;
  sociology: {
    birthRate: number;
    womenEmployment: number;
    traditionalMarriageRate: number;
    divorceRate: number;
    avgHouseholdSize: number;
    ruralPopulation: number; // Added ruralPopulation
    educationLevels: {
      middleSchoolAndBelow: number;
      highSchool: number;
      university: number;
    };
  };
  psychology: {
    generalHappiness: number;
    futureHope: number;
    stressLevel: number;
    politicalPolarization: number;
    trustInJustice: number;
    youthAnxiety: number;
    socialMediaAddiction: number;
    nationalPride: number;
  };
  politicalProfile: {
    conservatism: number;
    nationalism: number;
    liberalism: number;
    socialDemocracy: number;
    authoritarianism: number;
    secularism: number;
  };
  notifications: {
    id: string;
    title?: string;
    message: string;
    type: "success" | "error" | "info" | "warning";
    date?: Date;
    sentiment?: string;
    impact?: string;
    source?: string;
  }[];
  taxRates: Record<string, number>;
  subBudgetMultipliers?: Record<string, Record<string, number>>;
  lastTurnMultipliers?: Record<string, Record<string, number>>;
  ministers: Record<string, { 
    name: string; 
    changedThisTurn: boolean;
    stats?: {
      loyalty: number;
      competence: number;
      popularity: number;
      vision: number;
    }
  }>;
  ministryDelegation?: Record<string, 'full' | 'partial' | 'none'>;
  ministryDelegationSettings?: Record<string, {
    partialThreshold?: number;
    fullAggressiveness?: 'auto' | 'low' | 'medium' | 'high';
    eventAuthority?: 'manual' | 'minister';
  }>;
  ministryProjects?: Record<string, MinistryProject[]>;
  privateSectorProjects?: Record<string, PrivateSectorProject[]>; // city name -> projects
  centralBankMode?: "independent" | "growth" | "anti-inflation" | "manual";
  monthlyMoneyPrinting?: number; // In TRY
  minimumWage?: number; // starts at 28000
  pension?: number; // starts at 20000
  civilServantSalary?: number; // starts at 60000
  pendingYearlyDecisions?: boolean; // flags if we need to make yearly decisions
  gameOverReason?: string;
  turnsSinceLastTuikSurvey?: number;
  constructionBan?: boolean;
  partyBudget?: number;
  partyBudgetAllocations?: Record<string, number>;
  partyCampaignVision?: string;
  partySocialMedia?: {
    x: number;
    youtube: number;
    instagram: number;
  };
  partyMembers?: Record<string, {
    name: string;
    role: string;
    changedThisTurn?: boolean;
    stats?: {
      loyalty: number;
      competence: number;
      popularity: number;
      vision: number;
    }
  }>;
}
