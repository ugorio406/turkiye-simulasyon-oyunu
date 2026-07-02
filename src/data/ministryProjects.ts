export const TR_CITIES = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Amasya", "Ankara", "Antalya", "Artvin", "Aydın", "Balıkesir",
  "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli",
  "Diyarbakır", "Edirne", "Elazığ", "Erzincan", "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari",
  "Hatay", "Isparta", "Mersin", "İstanbul", "İzmir", "Kars", "Kastamonu", "Kayseri", "Kırklareli", "Kırşehir",
  "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Kahramanmaraş", "Mardin", "Muğla", "Muş", "Nevşehir",
  "Niğde", "Ordu", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas", "Tekirdağ", "Tokat",
  "Trabzon", "Tunceli", "Şanlıurfa", "Uşak", "Van", "Yozgat", "Zonguldak", "Aksaray", "Bayburt", "Karaman",
  "Kırıkkale", "Batman", "Şırnak", "Bartın", "Ardahan", "Iğdır", "Yalova", "Karabük", "Kilis", "Osmaniye", "Düzce"
];

export interface ProjectEffects {
  publicSupport?: number;
  gdpGrowth?: number;
  inflation?: number;
  unemployment?: number;
  stability?: number;
  socialTension?: number;
  corruption?: number;
  authority?: number;
  taxComplianceRate?: number;
  shadowEconomySize?: number;
  sociology?: {
    birthRate?: number;
    womenEmployment?: number;
    traditionalMarriageRate?: number;
    divorceRate?: number;
    avgHouseholdSize?: number;
    ruralPopulation?: number;
    educationLevels?: {
      middleSchoolAndBelow?: number;
      highSchool?: number;
      university?: number;
    };
  };
  psychology?: {
    generalHappiness?: number;
    futureHope?: number;
    stressLevel?: number;
    politicalPolarization?: number;
    trustInJustice?: number;
    youthAnxiety?: number;
    socialMediaAddiction?: number;
  };
}

export interface MinistryStructure {
  id: string;
  name: string;
  baseCost: number;
  baseDuration: number;
  employmentCapacity?: number; // İstihdam Katsayısı (Doğrudan Yaratılan İş İmkanı)
  effects?: ProjectEffects;
  maxLevel?: number;
  levelNames?: string[]; // E.g. ["Basit İlköğretim", "Standart İlköğretim", "Son Teknoloji İlköğretim"]
  levelCostMultipliers?: number[]; // Cost multiplier for each level (for scratch builds)
  upgradeCostMultipliers?: number[]; // Cost multiplier for upgrading to a level
  levelEffectsMultipliers?: number[]; // Effect multiplier for each level
}

export const MINISTRY_STRUCTURES: Record<string, MinistryStructure[]> = {
  cumhurbaskanligi: [
    { id: 'iletisim_merkezi', name: 'İletişim Merkezi Binası', baseCost: 0.5 * 1000000000, baseDuration: 6, effects: { publicSupport: +0.1 } },
    { id: 'devlet_konukevi', name: 'Devlet Konukevi', baseCost: 0.8 * 1000000000, baseDuration: 8, effects: { stability: +0.1 } },
    { id: 'protokol_yolu', name: 'Protokol Yolu ve Meydanı', baseCost: 1.0 * 1000000000, baseDuration: 12, effects: { publicSupport: +0.1 } },
    { id: 'milli_arsiv', name: 'Milli Arşiv Kompleksi', baseCost: 1.2 * 1000000000, baseDuration: 16, effects: { sociology: { educationLevels: { university: +0.1 } } } },
    { id: 'kulliye_ek', name: 'Külliye Ek Binası', baseCost: 1.5 * 1000000000, baseDuration: 12, effects: { authority: +0.2 } },
    { id: 'kriz_yonetim', name: 'Ulusal Kriz Yönetim Merkezi', baseCost: 2.0 * 1000000000, baseDuration: 18, effects: { stability: +0.3 } },
    { id: 'devlet_arsiv', name: 'Devlet Arşivleri Kütüphanesi', baseCost: 0.6 * 1000000000, baseDuration: 10, effects: { psychology: { futureHope: +0.05 } } },
    { id: 'baskanlik_sarayi', name: 'Yeni Başkanlık Sarayı Kompleksi', baseCost: 5.0 * 1000000000, baseDuration: 36, effects: { authority: +0.5, publicSupport: -0.2 } },
  ],
  adalet: [
    { id: 'adliye_kucuk', name: 'İlçe Adliye Binası', baseCost: 0.3 * 1000000000, baseDuration: 8, effects: { psychology: { trustInJustice: +0.2 } } },
    { id: 'adli_tip', name: 'Adli Tıp Kurumu', baseCost: 0.9 * 1000000000, baseDuration: 12, effects: { psychology: { trustInJustice: +0.1 } } },
    { id: 'adalet_akademisi', name: 'Türkiye Adalet Akademisi', baseCost: 1.0 * 1000000000, baseDuration: 16, effects: { psychology: { trustInJustice: +0.4 } } },
    { 
      id: 'adliye', 
      name: 'Adliye Sarayı', 
      baseCost: 1.2 * 1000000000, 
      baseDuration: 18, 
      effects: { psychology: { trustInJustice: +0.3 } },
      maxLevel: 3,
      levelNames: ['İlçe Adliye Sarayı', 'İl Adliye Sarayı', 'Bölge Adalet Kampüsü'],
      levelCostMultipliers: [1, 2.0, 4.0],
      upgradeCostMultipliers: [0, 1.2, 2.5],
      levelEffectsMultipliers: [1, 2, 4]
    },
    { id: 'bolge_idare', name: 'Bölge İdare Mahkemesi', baseCost: 1.5 * 1000000000, baseDuration: 20, effects: { psychology: { trustInJustice: +0.2 } } },
    { 
      id: 'cezaevi', 
      name: 'Cezaevi', 
      baseCost: 2.0 * 1000000000, 
      baseDuration: 24, 
      effects: { socialTension: -0.1 },
      maxLevel: 3,
      levelNames: ['L Tipi Cezaevi', 'E Tipi Cezaevi', 'Büyük Ölçekli Kampüs Cezaevi'],
      levelCostMultipliers: [1, 1.5, 2.5],
      upgradeCostMultipliers: [0, 0.8, 1.5],
      levelEffectsMultipliers: [1, 1.5, 2]
    },
    { id: 'yargitay_ek', name: 'Yargıtay Ek Hizmet Binası', baseCost: 2.5 * 1000000000, baseDuration: 24, effects: { psychology: { trustInJustice: +0.2 } } },
    { id: 'yuksek_guvenlikli', name: 'F Tipi Yüksek Güvenlikli Cezaevi', baseCost: 3.0 * 1000000000, baseDuration: 30, effects: { socialTension: -0.2, authority: +0.1 } },
  ],
  maliye: [
    { id: 'vergi_dairesi', name: 'Vergi Dairesi Kompleksi', baseCost: 0.6 * 1000000000, baseDuration: 10, effects: { taxComplianceRate: +0.5 } },
    { id: 'gumbruk_binasi', name: 'Gümrük İdare Binası', baseCost: 0.8 * 1000000000, baseDuration: 12, effects: { taxComplianceRate: +0.2 } },
    { id: 'denetim_merkezi', name: 'Mali Denetim Merkezi', baseCost: 1.0 * 1000000000, baseDuration: 12, effects: { shadowEconomySize: -0.2 } },
    { id: 'mali_suc', name: 'Mali Suçları Araştırma Binası', baseCost: 1.2 * 1000000000, baseDuration: 14, effects: { corruption: -0.5 } },
    { id: 'hazine_merkezi', name: 'Hazine Operasyon Merkezi', baseCost: 1.5 * 1000000000, baseDuration: 16, effects: { stability: +0.1 } },
    { id: 'gelir_idaresi', name: 'Gelir İdaresi Başkanlığı Veri Merkezi', baseCost: 2.0 * 1000000000, baseDuration: 20, effects: { taxComplianceRate: +1.0 } },
    { id: 'darphane', name: 'Yeni Darphane ve Damga Matbaası', baseCost: 3.0 * 1000000000, baseDuration: 24, effects: { stability: +0.1 } },
    { id: 'finans_merkezi', name: 'Uluslararası Finans Merkezi', baseCost: 10.0 * 1000000000, baseDuration: 48, effects: { gdpGrowth: +0.5 } },
  ],
  egitim: [
    { 
      id: 'okul_ilkogretim', 
      name: 'İlköğretim Okulu', 
      baseCost: 0.2 * 1000000000, 
      baseDuration: 8, 
      effects: { psychology: { futureHope: +0.1 } },
      maxLevel: 3,
      levelNames: ['Basit İlköğretim Okulu', 'Standart İlköğretim Okulu', 'Son Teknoloji İlköğretim Okulu'],
      levelCostMultipliers: [1, 1.8, 3.5],
      upgradeCostMultipliers: [0, 1.0, 2.0],
      levelEffectsMultipliers: [1, 2, 4]
    },
    { 
      id: 'lise', 
      name: 'Anadolu Lisesi', 
      baseCost: 0.3 * 1000000000, 
      baseDuration: 10, 
      effects: { psychology: { futureHope: +0.2 } },
      maxLevel: 3,
      levelNames: ['Basit Anadolu Lisesi', 'Standart Anadolu Lisesi', 'Proje Anadolu Lisesi (Tam Donanımlı)'],
      levelCostMultipliers: [1, 2.0, 4.0],
      upgradeCostMultipliers: [0, 1.2, 2.5],
      levelEffectsMultipliers: [1, 2.5, 5]
    },
    { 
      id: 'meslek_lisesi', 
      name: 'Mesleki ve Teknik Lise', 
      baseCost: 0.4 * 1000000000, 
      baseDuration: 12, 
      effects: { unemployment: -0.1 },
      maxLevel: 3,
      levelNames: ['Küçük Meslek Lisesi', 'Standart Meslek Lisesi', 'Teknoloji Odaklı Kampüs'],
      levelCostMultipliers: [1, 1.8, 3.5],
      upgradeCostMultipliers: [0, 1.0, 2.0],
      levelEffectsMultipliers: [1, 2, 4]
    },
    { id: 'ogretmenevi', name: 'Öğretmenevi ve Sosyal Tesis', baseCost: 0.5 * 1000000000, baseDuration: 12, effects: { publicSupport: +0.1 } },
    { id: 'fen_lisesi', name: 'Fen Lisesi Kampüsü', baseCost: 0.6 * 1000000000, baseDuration: 14, effects: { sociology: { educationLevels: { highSchool: +0.1 } } } },
    { id: 'ogrenci_yurdu', name: 'KYK Öğrenci Yurdu', baseCost: 0.8 * 1000000000, baseDuration: 16, effects: { psychology: { youthAnxiety: -0.5 }, publicSupport: +0.2 } },
    { id: 'arastirma_enstitusu', name: 'İleri Araştırmalar Enstitüsü', baseCost: 2.5 * 1000000000, baseDuration: 24, effects: { gdpGrowth: +0.2, sociology: { educationLevels: { university: +0.2 } } } },
    { id: 'universite_kampus', name: 'Üniversite Kampüsü', baseCost: 3.5 * 1000000000, baseDuration: 36, effects: { gdpGrowth: +0.1, sociology: { educationLevels: { university: +0.5 } } } },
  ],
  savunma: [
    { id: 'karakol', name: 'Sınır Karakolu', baseCost: 0.2 * 1000000000, baseDuration: 6, effects: { stability: +0.1 } },
    { id: 'lojman', name: 'Askeri Lojman', baseCost: 0.5 * 1000000000, baseDuration: 12, effects: { publicSupport: +0.1 } },
    { id: 'askeri_hastane', name: 'Askeri Hastane', baseCost: 1.0 * 1000000000, baseDuration: 18, effects: { publicSupport: +0.1 } },
    { id: 'egitim_birligi', name: 'Er Eğitim Tugayı', baseCost: 2.0 * 1000000000, baseDuration: 24, effects: { stability: +0.2 } },
    { id: 'arge_merkezi', name: 'Savunma Ar-Ge Merkezi', baseCost: 4.0 * 1000000000, baseDuration: 24, effects: { gdpGrowth: +0.1, authority: +0.2 } },
    { id: 'hava_savunma', name: 'Stratejik Hava Savunma Bataryası', baseCost: 5.0 * 1000000000, baseDuration: 24, effects: { stability: +0.5 } },
    { id: 'deniz_ussu', name: 'Deniz Üssü ve Tersane', baseCost: 6.0 * 1000000000, baseDuration: 36, effects: { authority: +0.3 } },
    { id: 'hava_ussu', name: 'Hava Üssü', baseCost: 8.0 * 1000000000, baseDuration: 48, effects: { authority: +0.4, stability: +0.2 } },
  ],
  saglik: [
    { 
      id: 'saglik_ocagi', 
      name: 'Aile Sağlığı Merkezi', 
      baseCost: 0.1 * 1000000000, 
      baseDuration: 6, 
      effects: { psychology: { generalHappiness: +0.1 }, publicSupport: +0.1 },
      maxLevel: 3,
      levelNames: ['Küçük Aile Sağlığı Merkezi', 'Standart Aile Sağlığı Merkezi', 'Gelişmiş Aile Sağlığı Merkezi'],
      levelCostMultipliers: [1, 1.5, 2.5],
      upgradeCostMultipliers: [0, 0.7, 1.2],
      levelEffectsMultipliers: [1, 1.5, 3]
    },
    { id: 'kan_merkezi', name: 'Bölgesel Kan Merkezi', baseCost: 0.3 * 1000000000, baseDuration: 10, effects: { psychology: { generalHappiness: +0.1 } } },
    { 
      id: 'ilce_hastanesi', 
      name: 'İlçe Devlet Hastanesi', 
      baseCost: 0.4 * 1000000000, 
      baseDuration: 12, 
      effects: { psychology: { generalHappiness: +0.2 } },
      maxLevel: 3,
      levelNames: ['50 Yataklı İlçe Hastanesi', '100 Yataklı İlçe Hastanesi', '250 Yataklı Modern İlçe Hastanesi'],
      levelCostMultipliers: [1, 1.8, 3.5],
      upgradeCostMultipliers: [0, 1.0, 2.0],
      levelEffectsMultipliers: [1, 2, 4]
    },
    { 
      id: 'devlet_hastanesi', 
      name: 'Devlet Hastanesi', 
      baseCost: 1.5 * 1000000000, 
      baseDuration: 18, 
      effects: { psychology: { generalHappiness: +0.4 }, publicSupport: +0.2 },
      maxLevel: 3,
      levelNames: ['200 Yataklı Devlet Hastanesi', '500 Yataklı Devlet Hastanesi', '1000 Yataklı Eğitim ve Araştırma Hastanesi'],
      levelCostMultipliers: [1, 2.2, 4.5],
      upgradeCostMultipliers: [0, 1.5, 2.5],
      levelEffectsMultipliers: [1, 2.5, 5]
    },
    { id: 'onkoloji', name: 'Onkoloji ve Radyoterapi Merkezi', baseCost: 2.0 * 1000000000, baseDuration: 20, effects: { psychology: { generalHappiness: +0.3 } } },
    { id: 'hifzissihha', name: 'Hıfzıssıhha Aşı Üretim Merkezi', baseCost: 2.5 * 1000000000, baseDuration: 24, effects: { stability: +0.2 } },
    { 
      id: 'arastirma_hastanesi', 
      name: 'Eğitim ve Araştırma Hastanesi', 
      baseCost: 3.0 * 1000000000, 
      baseDuration: 24, 
      effects: { psychology: { generalHappiness: +0.5 } },
      maxLevel: 3,
      levelNames: ['1. Seviye Araştırma Hastanesi', 'Kapsamlı Araştırma Hastanesi', 'Uluslararası Tıp Kompleksi'],
      levelCostMultipliers: [1, 1.8, 3.5],
      upgradeCostMultipliers: [0, 1.0, 2.0],
      levelEffectsMultipliers: [1, 2, 4]
    },
    { id: 'sehir_hastanesi', name: 'Şehir Hastanesi', baseCost: 6.0 * 1000000000, baseDuration: 36, effects: { psychology: { generalHappiness: +1.0 }, publicSupport: +0.5 } },
  ],
  calisma_sosyal_guvenlik: [
    { id: 'isci_lokali', name: 'İşçi ve Emekçi Lokali', baseCost: 0.15 * 1000000000, baseDuration: 6, effects: { socialTension: -0.1, publicSupport: +0.1 } },
    { id: 'iskur_merkezi', name: 'İŞKUR Hizmet Merkezi', baseCost: 0.2 * 1000000000, baseDuration: 8, effects: { unemployment: -0.1 } },
    { id: 'issizlik_fonu_bina', name: 'İşsizlik Fonu Yönetim Binası', baseCost: 0.3 * 1000000000, baseDuration: 10, effects: { stability: +0.1 } },
    { id: 'sgk_binasi', name: 'SGK İl Müdürlüğü', baseCost: 0.4 * 1000000000, baseDuration: 10, effects: { publicSupport: +0.1 } },
    { id: 'mesleki_egitim', name: 'Meslek Edindirme Merkezi', baseCost: 0.5 * 1000000000, baseDuration: 12, effects: { unemployment: -0.2 } },
    { id: 'rehabilitasyon', name: 'Mesleki Rehabilitasyon Merkezi', baseCost: 0.6 * 1000000000, baseDuration: 12, effects: { unemployment: -0.1, psychology: { generalHappiness: +0.1 } } },
    { id: 'engelli_yasam', name: 'Engelli Yaşam ve İstihdam Merkezi', baseCost: 0.8 * 1000000000, baseDuration: 14, effects: { psychology: { generalHappiness: +0.2 }, publicSupport: +0.2 } },
    { id: 'sosyal_guvenlik_veri', name: 'Sosyal Güvenlik Veri Merkezi', baseCost: 1.0 * 1000000000, baseDuration: 16, effects: { taxComplianceRate: +0.1 } },
  ],
  icisleri: [
    { id: 'nufus_mudurlugu', name: 'Nüfus Müdürlüğü Binası', baseCost: 0.15 * 1000000000, baseDuration: 6, effects: { publicSupport: +0.1 } },
    { 
      id: 'polis_merkezi', 
      name: 'Polis Merkezi', 
      baseCost: 0.25 * 1000000000, 
      baseDuration: 8, 
      effects: { stability: +0.1 },
      maxLevel: 3,
      levelNames: ['Küçük Polis Merkezi', 'Standart Polis Merkezi', 'Büyük İlçe Emniyet Amirliği'],
      levelCostMultipliers: [1, 1.8, 3.5],
      upgradeCostMultipliers: [0, 1.0, 2.0],
      levelEffectsMultipliers: [1, 2, 4]
    },
    { id: 'emniyet_mudurlugu', name: 'Emniyet İl Müdürlüğü', baseCost: 0.7 * 1000000000, baseDuration: 14, effects: { stability: +0.2, socialTension: -0.1 } },
    { id: 'jandarma_komutanligi', name: 'Jandarma İl Komutanlığı', baseCost: 0.8 * 1000000000, baseDuration: 16, effects: { stability: +0.2 } },
    { id: 'goc_idaresi', name: 'Geri Gönderme Merkezi', baseCost: 1.0 * 1000000000, baseDuration: 14, effects: { socialTension: -0.2 } },
    { id: 'polis_okulu', name: 'Polis Meslek Yüksekokulu', baseCost: 1.2 * 1000000000, baseDuration: 18, effects: { stability: +0.2 } },
    { id: 'ozel_harekat', name: 'Özel Harekat Eğitim Merkezi', baseCost: 1.5 * 1000000000, baseDuration: 20, effects: { authority: +0.2 } },
    { id: 'afad_merkezi', name: 'AFAD Lojistik ve Koordinasyon Merkezi', baseCost: 2.0 * 1000000000, baseDuration: 20, effects: { stability: +0.3, publicSupport: +0.2 } },
  ],
  tarim_hayvancilik: [
    { id: 'meteoroloji_tarim', name: 'Tarımsal Meteoroloji İstasyonu', baseCost: 0.2 * 1000000000, baseDuration: 6, effects: { publicSupport: +0.1 } },
    { id: 'tarim_il_mudurlugu', name: 'Tarım İl Müdürlüğü Binası', baseCost: 0.3 * 1000000000, baseDuration: 8, effects: { publicSupport: +0.1 } },
    { id: 'hayvan_hastanesi', name: 'Bölge Hayvan Hastanesi', baseCost: 0.5 * 1000000000, baseDuration: 12, effects: { psychology: { generalHappiness: +0.1 } } },
    { id: 'su_urunleri', name: 'Su Ürünleri Araştırma Enstitüsü', baseCost: 0.6 * 1000000000, baseDuration: 14, effects: { gdpGrowth: +0.1 } },
    { id: 'silo', name: 'TMO Hububat Silosu', baseCost: 0.8 * 1000000000, baseDuration: 16, effects: { inflation: -0.1 } },
    { id: 'tohum_gen_bankasi', name: 'Tohum Gen Bankası Kompleksi', baseCost: 1.2 * 1000000000, baseDuration: 24, effects: { gdpGrowth: +0.1 } },
    { id: 'sulama_baraji', name: 'Tarımsal Sulama Göleti', baseCost: 1.5 * 1000000000, baseDuration: 18, effects: { gdpGrowth: +0.1, sociology: { ruralPopulation: +0.2 } } },
    { id: 'sera_osb', name: 'Tarıma Dayalı İhtisas OSB', baseCost: 2.0 * 1000000000, baseDuration: 20, effects: { gdpGrowth: +0.2, unemployment: -0.1 } },
  ],
  cevre_sehircilik: [
    { id: 'iklim_gozlem', name: 'İklim Değişikliği Gözlem İstasyonu', baseCost: 0.3 * 1000000000, baseDuration: 8, effects: { psychology: { futureHope: +0.1 } } },
    { 
      id: 'millet_bahcesi', 
      name: 'Millet Bahçesi', 
      baseCost: 0.4 * 1000000000, 
      baseDuration: 10, 
      effects: { psychology: { generalHappiness: +0.2 } },
      maxLevel: 3,
      levelNames: ['Küçük Millet Bahçesi', 'Büyük Millet Bahçesi', 'Millet Bahçesi Kompleksi'],
      levelCostMultipliers: [1, 2.0, 4.0],
      upgradeCostMultipliers: [0, 1.2, 2.5],
      levelEffectsMultipliers: [1, 2, 4]
    },
    { id: 'tapu_kadastro', name: 'Tapu ve Kadastro Bölge Müdürlüğü', baseCost: 0.5 * 1000000000, baseDuration: 12, effects: { publicSupport: +0.1 } },
    { id: 'afet_konut', name: 'Afet Evleri', baseCost: 1.5 * 1000000000, baseDuration: 16, effects: { publicSupport: +0.3 } },
    { id: 'atik_tesisi', name: 'Katı Atık Geri Dönüşüm Tesisi', baseCost: 1.8 * 1000000000, baseDuration: 20, effects: { psychology: { futureHope: +0.1 } } },
    { id: 'aritma_tesisi', name: 'İleri Biyolojik Su Arıtma Tesisi', baseCost: 2.5 * 1000000000, baseDuration: 24, effects: { psychology: { generalHappiness: +0.1 } } },
    { 
      id: 'toki_konut', 
      name: 'Sosyal Konut Projesi', 
      baseCost: 3.0 * 1000000000, 
      baseDuration: 30, 
      effects: { publicSupport: +0.5, psychology: { generalHappiness: +0.2 } },
      maxLevel: 3,
      levelNames: ['1. Etap TOKİ Konutları', '2. Etap TOKİ Konutları', '3. Etap Geniş Kapsamlı TOKİ'],
      levelCostMultipliers: [1, 2.0, 3.5],
      upgradeCostMultipliers: [0, 1.2, 2.0],
      levelEffectsMultipliers: [1, 2, 3]
    },
    { id: 'kentsel_donusum', name: 'Kentsel Dönüşüm Pilot Alanı', baseCost: 4.0 * 1000000000, baseDuration: 36, effects: { publicSupport: +0.4, gdpGrowth: +0.2 } },
  ],
  ulastirma: [
    { id: 'otoyol_giseleri', name: 'Otoyol Kontrol Merkezi', baseCost: 0.6 * 1000000000, baseDuration: 12, effects: { gdpGrowth: +0.05 } },
    { id: 'bolunmus_yol', name: 'Bölünmüş Yol', baseCost: 1.5 * 1000000000, baseDuration: 18, effects: { gdpGrowth: +0.1, publicSupport: +0.2 } },
    { id: 'yht_gari', name: 'YHT Garı', baseCost: 2.5 * 1000000000, baseDuration: 24, effects: { gdpGrowth: +0.2, publicSupport: +0.2 } },
    { id: 'liman', name: 'Konteyner Limanı Modernizasyonu', baseCost: 4.0 * 1000000000, baseDuration: 30, effects: { gdpGrowth: +0.3 } },
    { id: 'havalimani_terminal', name: 'Havalimanı Yeni Terminal Binası', baseCost: 5.0 * 1000000000, baseDuration: 36, effects: { gdpGrowth: +0.2 } },
    { id: 'kopru', name: 'Asma Köprü / Viyadük', baseCost: 6.0 * 1000000000, baseDuration: 36, effects: { gdpGrowth: +0.3, publicSupport: +0.3 } },
    { id: 'havalimani', name: 'Bölgesel Havalimanı', baseCost: 8.0 * 1000000000, baseDuration: 48, effects: { gdpGrowth: +0.4, publicSupport: +0.5 } },
    { id: 'metro_hatti', name: 'Şehir İçi Metro Hattı', baseCost: 12.0 * 1000000000, baseDuration: 60, effects: { gdpGrowth: +0.5, publicSupport: +0.8 } },
  ],
  enerji: [
    { id: 'trafo_merkezi', name: 'Bölgesel Trafo Merkezi', baseCost: 0.8 * 1000000000, baseDuration: 12, effects: { gdpGrowth: +0.1 } },
    { id: 'komur_santrali', name: 'Termik Santral Filtrasyon Tesisi', baseCost: 1.5 * 1000000000, baseDuration: 24, effects: { psychology: { generalHappiness: +0.1 } } },
    { id: 'ges_tarlasi', name: 'Güneş Enerjisi Santrali (GES)', baseCost: 2.0 * 1000000000, baseDuration: 18, effects: { gdpGrowth: +0.2, psychology: { futureHope: +0.1 } } },
    { id: 'res_tarlasi', name: 'Rüzgar Enerjisi Santrali (RES)', baseCost: 2.5 * 1000000000, baseDuration: 20, effects: { gdpGrowth: +0.2, psychology: { futureHope: +0.1 } } },
    { id: 'jeotermal', name: 'Jeotermal Enerji Santrali', baseCost: 3.0 * 1000000000, baseDuration: 24, effects: { gdpGrowth: +0.2 } },
    { id: 'nukleer_arge', name: 'Nükleer Teknoloji Ar-Ge Merkezi', baseCost: 4.0 * 1000000000, baseDuration: 36, effects: { authority: +0.2, psychology: { futureHope: +0.1 } } },
    { id: 'hes', name: 'Hidroelektrik Santrali', baseCost: 4.5 * 1000000000, baseDuration: 36, effects: { gdpGrowth: +0.3 } },
    { id: 'dogalgaz_depo', name: 'Doğalgaz Depolama Tesisi', baseCost: 5.0 * 1000000000, baseDuration: 40, effects: { stability: +0.2, gdpGrowth: +0.1 } },
  ],
  disisleri: [
    { id: 'vize_merkezi', name: 'Vize İşlem Merkezi', baseCost: 0.2 * 1000000000, baseDuration: 6, effects: { publicSupport: +0.05 } },
    { id: 'kultur_merkezi_yurtdisi', name: 'Yunus Emre Enstitüsü Merkezi', baseCost: 0.3 * 1000000000, baseDuration: 12, effects: { publicSupport: +0.05 } },
    { id: 'yurt_disi_turkler', name: 'YTB Koordinasyon Merkezi', baseCost: 0.4 * 1000000000, baseDuration: 10, effects: { publicSupport: +0.1 } },
    { id: 'konsolosluk', name: 'Yeni Konsolosluk Binası', baseCost: 0.5 * 1000000000, baseDuration: 12, effects: { authority: +0.05 } },
    { id: 'diplomasi_akademisi', name: 'Diplomasi Akademisi', baseCost: 0.6 * 1000000000, baseDuration: 14, effects: { psychology: { futureHope: +0.05 } } },
    { id: 'gocmen_koordinasyon', name: 'Uluslararası Göç Koordinasyon Merkezi', baseCost: 0.8 * 1000000000, baseDuration: 16, effects: { socialTension: -0.1 } },
    { id: 'buyukelcilik', name: 'Yeni Büyükelçilik Kompleksi', baseCost: 1.2 * 1000000000, baseDuration: 24, effects: { authority: +0.1 } },
    { id: 'uluslararasi_kongre', name: 'Uluslararası Zirve Kongre Merkezi', baseCost: 2.0 * 1000000000, baseDuration: 24, effects: { authority: +0.2 } },
  ],
  genclik_spor: [
    { id: 'semt_sahasi', name: 'Semt Spor Sahaları', baseCost: 0.15 * 1000000000, baseDuration: 6, effects: { psychology: { generalHappiness: +0.1 } } },
    { id: 'genclik_merkezi', name: 'Gençlik Merkezi', baseCost: 0.3 * 1000000000, baseDuration: 8, effects: { psychology: { youthAnxiety: -0.2 }, publicSupport: +0.1 } },
    { 
      id: 'spor_salonu', 
      name: 'Kapalı Spor Salonu', 
      baseCost: 0.8 * 1000000000, 
      baseDuration: 14, 
      effects: { psychology: { generalHappiness: +0.2 } },
      maxLevel: 3,
      levelNames: ['Yerel Spor Salonu', 'Tam Donanımlı Spor Kompleksi', 'Olimpik Düzey Spor Salonu'],
      levelCostMultipliers: [1, 1.8, 3.5],
      upgradeCostMultipliers: [0, 1.0, 2.0],
      levelEffectsMultipliers: [1, 2, 4]
    },
    { id: 'e_spor_arenasi', name: 'Ulusal E-Spor Arenası', baseCost: 1.0 * 1000000000, baseDuration: 16, effects: { psychology: { youthAnxiety: -0.3 }, publicSupport: +0.2 } },
    { id: 'olimpik_havuz', name: 'Tam Olimpik Yüzme Havuzu', baseCost: 1.2 * 1000000000, baseDuration: 18, effects: { psychology: { generalHappiness: +0.1 } } },
    { id: 'kamp_merkezi', name: 'Milli Takımlar Kamp Merkezi', baseCost: 2.0 * 1000000000, baseDuration: 24, effects: { publicSupport: +0.1 } },
    { id: 'stadyum', name: 'Şehir Stadyumu', baseCost: 2.5 * 1000000000, baseDuration: 24, effects: { publicSupport: +0.4 } },
    { id: 'mega_stadyum', name: 'Mega Stadyum', baseCost: 5.0 * 1000000000, baseDuration: 36, effects: { publicSupport: +0.6 } },
  ],
  aile_sosyal: [
    { id: 'aile_danisma', name: 'Aile Danışma Merkezi', baseCost: 0.15 * 1000000000, baseDuration: 6, effects: { sociology: { divorceRate: -0.1 }, psychology: { generalHappiness: +0.1 } } },
    { id: 'kadin_siginma', name: 'Kadın Sığınma Evi', baseCost: 0.2 * 1000000000, baseDuration: 6, effects: { psychology: { generalHappiness: +0.1 }, socialTension: -0.1 } },
    { id: 'sosyal_yardim_merkezi', name: 'Sosyal Yardımlaşma Merkezi', baseCost: 0.3 * 1000000000, baseDuration: 8, effects: { publicSupport: +0.2 } },
    { id: 'huzurevi', name: 'Huzurevi', baseCost: 0.4 * 1000000000, baseDuration: 10, effects: { psychology: { generalHappiness: +0.2 } } },
    { id: 'gunduz_bakimevi', name: 'Gündüz Bakımevi ve Kreş', baseCost: 0.4 * 1000000000, baseDuration: 10, effects: { sociology: { womenEmployment: +0.2 }, publicSupport: +0.1 } },
    { id: 'cocuk_sevgi_evi', name: 'Çocuk Sevgi Evleri Kompleksi', baseCost: 0.5 * 1000000000, baseDuration: 12, effects: { psychology: { futureHope: +0.1 } } },
    { id: 'rehabilitasyon_sosyal', name: 'Madde Bağımlılığı Rehabilitasyon', baseCost: 0.8 * 1000000000, baseDuration: 16, effects: { socialTension: -0.2, psychology: { generalHappiness: +0.1 } } },
    { id: 'kapsamli_sosyal_tesis', name: 'Kapsamlı Sosyal Yaşam Kampüsü', baseCost: 2.0 * 1000000000, baseDuration: 24, effects: { psychology: { generalHappiness: +0.4 } } },
  ],
  sanayi_teknoloji: [
    { id: 'kuluçka_merkezi', name: 'Girişimcilik Kuluçka Merkezi', baseCost: 0.3 * 1000000000, baseDuration: 10, effects: { gdpGrowth: +0.1, psychology: { futureHope: +0.1 } } },
    { id: 'sanayi_meslek_test', name: 'Sanayi Kalite ve Test Merkezi', baseCost: 1.0 * 1000000000, baseDuration: 16, effects: { gdpGrowth: +0.1 } },
    { id: 'teknopark', name: 'Teknopark', baseCost: 1.5 * 1000000000, baseDuration: 18, effects: { gdpGrowth: +0.2, psychology: { youthAnxiety: -0.1 } } },
    { id: 'yapay_zeka_merkezi', name: 'Ulusal Yapay Zeka Enstitüsü', baseCost: 2.5 * 1000000000, baseDuration: 24, effects: { gdpGrowth: +0.2 } },
    { id: 'osb', name: 'Organize Sanayi Bölgesi Altyapısı', baseCost: 3.5 * 1000000000, baseDuration: 24, effects: { gdpGrowth: +0.4, unemployment: -0.2 } },
    { id: 'veri_merkezi', name: 'Ulusal Bulut Veri Merkezi', baseCost: 4.0 * 1000000000, baseDuration: 30, effects: { stability: +0.1, gdpGrowth: +0.2 } },
    { id: 'uzay_ussu_arastirma', name: 'Uzay Araştırma Merkezi', baseCost: 5.0 * 1000000000, baseDuration: 48, effects: { authority: +0.2, psychology: { futureHope: +0.3 } } },
    { id: 'mega_osb', name: 'Mega Endüstri Bölgesi', baseCost: 8.0 * 1000000000, baseDuration: 40, effects: { gdpGrowth: +0.8, unemployment: -0.5 } },
  ],
  kultur_turizm: [
    { 
      id: 'kutuphane', 
      name: 'Halk Kütüphanesi', 
      baseCost: 0.2 * 1000000000, 
      baseDuration: 8, 
      effects: { sociology: { educationLevels: { middleSchoolAndBelow: +0.1 } }, psychology: { generalHappiness: +0.1 } },
      maxLevel: 3,
      levelNames: ['Semt Kütüphanesi', 'İlçe Halk Kütüphanesi', 'Büyük Şehir Kütüphanesi'],
      levelCostMultipliers: [1, 1.8, 4.0],
      upgradeCostMultipliers: [0, 1.0, 2.5],
      levelEffectsMultipliers: [1, 2, 4]
    },
    { id: 'restorasyon', name: 'Tarihi Eser Restorasyonu', baseCost: 0.3 * 1000000000, baseDuration: 12, effects: { publicSupport: +0.1 } },
    { id: 'muze', name: 'Arkeoloji Müzesi', baseCost: 1.0 * 1000000000, baseDuration: 16, effects: { psychology: { generalHappiness: +0.1 } } },
    { id: 'turizm_tesis', name: 'Kamu Turizm Tesisleri', baseCost: 1.2 * 1000000000, baseDuration: 18, effects: { gdpGrowth: +0.1 } },
    { id: 'kultur_merkezi', name: 'Kültür ve Kongre Merkezi', baseCost: 1.5 * 1000000000, baseDuration: 20, effects: { psychology: { generalHappiness: +0.2 } } },
    { id: 'tiyatro_opera', name: 'Opera ve Devlet Tiyatrosu', baseCost: 2.0 * 1000000000, baseDuration: 24, effects: { psychology: { generalHappiness: +0.2 } } },
    { id: 'tema_park', name: 'Tarihi Tema Parkı', baseCost: 3.0 * 1000000000, baseDuration: 30, effects: { publicSupport: +0.2, psychology: { generalHappiness: +0.2 } } },
    { id: 'dev_kutuphane', name: 'Milli Kütüphane Kompleksi', baseCost: 4.0 * 1000000000, baseDuration: 36, effects: { sociology: { educationLevels: { highSchool: +0.3 } }, psychology: { futureHope: +0.2 } } },
  ],
  ticaret: [
    { id: 'esnaf_kredi', name: 'Esnaf Kefalet Binası', baseCost: 0.2 * 1000000000, baseDuration: 8, effects: { publicSupport: +0.1 } },
    { id: 'ticaret_odasi', name: 'Ticaret ve Sanayi Odası Kompleksi', baseCost: 0.6 * 1000000000, baseDuration: 12, effects: { publicSupport: +0.1 } },
    { id: 'hal_binasi', name: 'Modern Yaş Sebze Meyve Hali', baseCost: 0.8 * 1000000000, baseDuration: 14, effects: { inflation: -0.1 } },
    { id: 'gumruk_kapisi', name: 'Gümrük Kapısı Modernizasyonu', baseCost: 1.2 * 1000000000, baseDuration: 14, effects: { gdpGrowth: +0.1 } },
    { id: 'e_ticaret_us', name: 'E-Ticaret Dağıtım Üssü', baseCost: 1.5 * 1000000000, baseDuration: 18, effects: { gdpGrowth: +0.1 } },
    { id: 'lojistik_merkezi', name: 'Lojistik Merkezi', baseCost: 2.0 * 1000000000, baseDuration: 18, effects: { gdpGrowth: +0.2 } },
    { id: 'fuar_alani', name: 'Uluslararası Fuar Alanı', baseCost: 3.0 * 1000000000, baseDuration: 24, effects: { gdpGrowth: +0.3, publicSupport: +0.1 } },
    { id: 'serbest_bolge', name: 'Serbest Ticaret Bölgesi', baseCost: 5.0 * 1000000000, baseDuration: 36, effects: { gdpGrowth: +0.5, unemployment: -0.2 } },
  ],
};

export const MUNICIPAL_STRUCTURES: MinistryStructure[] = [
  { id: 'itfaiye', name: 'İtfaiye İstasyonu', baseCost: 0.1 * 1000000000, baseDuration: 4, effects: { publicSupport: +0.1 }, maxLevel: 3, levelNames: ['Küçük İstasyon', 'Tam Donanımlı İtfaiye', 'Bölge İtfaiye Merkezi'], levelCostMultipliers: [1, 2, 4], upgradeCostMultipliers: [0, 1.5, 3], levelEffectsMultipliers: [1, 2, 3] },
  { id: 'kent_parki', name: 'Kent Parkı ve Mesire Alanı', baseCost: 0.2 * 1000000000, baseDuration: 6, effects: { psychology: { generalHappiness: +0.2 }, publicSupport: +0.1 }, maxLevel: 3, levelNames: ['Mahalle Parkı', 'Semt Parkı', 'Büyük Kent Parkı'], levelCostMultipliers: [1, 2.5, 5], upgradeCostMultipliers: [0, 1.5, 3], levelEffectsMultipliers: [1, 2.5, 4] },
  { id: 'halk_ekmek', name: 'Halk Ekmek Fabrikası', baseCost: 0.15 * 1000000000, baseDuration: 6, effects: { inflation: -0.1, psychology: { generalHappiness: +0.1 } }, maxLevel: 2, levelNames: ['Ekmek Fırını', 'Büyük Ekmek Fabrikası'], levelCostMultipliers: [1, 3], upgradeCostMultipliers: [0, 2], levelEffectsMultipliers: [1, 3] },
  { id: 'kati_atik', name: 'Katı Atık Ayrıştırma Tesisi', baseCost: 0.4 * 1000000000, baseDuration: 12, effects: { psychology: { generalHappiness: +0.1 } } },
  { id: 'su_aritma', name: 'İleri Biyolojik Atıksu Arıtma', baseCost: 0.8 * 1000000000, baseDuration: 18, effects: { publicSupport: +0.2 } },
  { id: 'kultur_merkezi_bel', name: 'Belediye Kültür ve Sanat Merkezi', baseCost: 0.3 * 1000000000, baseDuration: 10, effects: { psychology: { generalHappiness: +0.2 } }, maxLevel: 3, levelNames: ['Küçük Kültür Merkezi', 'Kültür Sarayı', 'Dev Kongre ve Kültür Merkezi'], levelCostMultipliers: [1, 3, 6], upgradeCostMultipliers: [0, 2, 4], levelEffectsMultipliers: [1, 3, 5] },
  { id: 'toplu_tasima', name: 'Toplu Taşıma Garajı ve Filosu', baseCost: 1.0 * 1000000000, baseDuration: 14, effects: { inflation: -0.1, gdpGrowth: +0.1, publicSupport: +0.2 } },
  { id: 'as_evi', name: 'Aşevi ve Sosyal Yardım Merkezi', baseCost: 0.1 * 1000000000, baseDuration: 4, effects: { psychology: { generalHappiness: +0.3 }, publicSupport: +0.1 } },
  { id: 'spor_tesisi', name: 'Semt Spor Kompleksi', baseCost: 0.25 * 1000000000, baseDuration: 8, effects: { psychology: { generalHappiness: +0.1, youthAnxiety: -0.1 } }, maxLevel: 3, levelNames: ['Halı Saha ve Tesis', 'Spor Salonu', 'Olimpik Spor Kompleksi'], levelCostMultipliers: [1, 2.5, 6], upgradeCostMultipliers: [0, 1.5, 3], levelEffectsMultipliers: [1, 2, 4] },
];
