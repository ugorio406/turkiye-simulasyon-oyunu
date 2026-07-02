import { Treaty } from "../types";

export const initialTreaties: Treaty[] = [
  // --- GREECE (7 treaties) ---
  {
    id: "tr_gr_customs_union",
    countryId: "greece",
    name: "Gümrük Birliği Genişletme Ek Protokolü",
    type: "trade",
    description:
      "Ege üzerinden ticareti artırmak amacıyla gümrük prosedürlerinin hafifletilmesi ve bölgesel ürün kotalarının artırılması.",
    durationMonths: 60,
    remainingMonths: 24,
    isIndefinite: true,
    isActive: true,
    effects: { gdpGrowth: 0.05, relationBonus: 5 },
  },
  {
    id: "tr_gr_tourism_pact",
    countryId: "greece",
    name: "Ege Turizm Teşvik ve Vize Kolaylığı",
    type: "cultural",
    description:
      "Kapıda vize uygulaması ve ortak tur paketleriyle iki ülke vatandaşlarının seyahatlerini kolaylaştıran sosyo-kültürel anlaşma.",
    durationMonths: 36,
    remainingMonths: 15,
    isActive: true,
    effects: { publicSupport: 1.0, relationBonus: 8 },
  },
  {
    id: "tr_gr_border_security",
    countryId: "greece",
    name: "Ortak Sınır ve Göç Yönetimi Mutabakatı",
    type: "military",
    description:
      "Meriç nehri ve Ege denizindeki düzensiz göçle mücadelede ortak devriye ve anlık istihbarat paylaşımı.",
    durationMonths: 48,
    remainingMonths: 30,
    isActive: true,
    effects: { stability: 1.5, relationBonus: 6 },
  },
  {
    id: "tr_gr_energy_transit",
    countryId: "greece",
    name: "Doğu Akdeniz Enerji Transit Ön Anlaşması",
    type: "trade",
    description:
      "Doğu Akdeniz gazının Avrupa'ya aktarılmasında Yunanistan üzerinden ortak bir boru hattı çalışma grubu oluşturulması.",
    durationMonths: 24,
    remainingMonths: 10,
    isActive: true,
    effects: { gdpGrowth: 0.1, relationBonus: 4 },
  },
  {
    id: "tr_gr_disaster_relief",
    countryId: "greece",
    name: "Afet Müdahale ve Sivil Koruma İşbirliği",
    type: "social",
    description:
      "Orman yangınları ve depremlerde ilk 24 saat içinde şartsız karşılıklı arama-kurtarma ve uçak desteği.",
    durationMonths: 120,
    remainingMonths: 80,
    isActive: true,
    effects: { publicSupport: 0.5, stability: 0.5, relationBonus: 10 },
  },
  {
    id: "tr_gr_minority_rights",
    countryId: "greece",
    name: "Batı Trakya ve İstanbul Azınlık Hakları Gözlem Metni",
    type: "political",
    description:
      "Karşılıklı olarak azınlık okullarının, ibadethanelerinin restorasyonu ve kültürel hakların korunması taahhüdü.",
    durationMonths: 60,
    remainingMonths: 45,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 7 },
  },
  {
    id: "tr_gr_aegean_moratorium",
    countryId: "greece",
    name: "Ege Askeri Tatbikat Moratoryumu",
    type: "military",
    description:
      "Turizm sezonu olan yaz aylarında Ege denizinde büyük çaplı askeri tatbikatların askıya alınması.",
    durationMonths: 12,
    remainingMonths: 4,
    isActive: true,
    effects: { stability: 2.0, relationBonus: 12 },
  },

  // --- BULGARIA (8 treaties) ---
  {
    id: "tr_bg_kapikule_trade",
    countryId: "bulgaria",
    name: "Kapıkule-Kaptan Andreevo Modernizasyon Anlaşması",
    type: "trade",
    description:
      "Sınır kapısında tır geçişlerini hızlandıracak yeni peronların ve ortak elektronik gümrük altyapısının kurulması.",
    durationMonths: 48,
    remainingMonths: 36,
    isActive: true,
    effects: { gdpGrowth: 0.08, relationBonus: 5 },
  },
  {
    id: "tr_bg_balkan_railway",
    countryId: "bulgaria",
    name: "Balkan Ekspresi Demiryolu Entegrasyonu",
    type: "trade",
    description:
      "İstanbul-Sofya arası hızlı yük taşımacılığı için demiryolu hatlarının standartlaştırılması ve kapasite artırımı.",
    durationMonths: 72,
    remainingMonths: 50,
    isActive: true,
    effects: { gdpGrowth: 0.07, inflation: -0.1, relationBonus: 6 },
  },
  {
    id: "tr_bg_energy_interconnect",
    countryId: "bulgaria",
    name: "Elektrik Şebekesi Enterkoneksiyon Sözleşmesi",
    type: "trade",
    description:
      "Kış aylarında veya kriz durumlarında karşılıklı elektrik alım-satımını kolaylaştıran enerji ağı birleşimi.",
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 4 },
  },
  {
    id: "tr_bg_cultural_heritage",
    countryId: "bulgaria",
    name: "Ortak Kültürel Mirasın Korunması",
    type: "cultural",
    description:
      "Osmanlı dönemi eserleri ve Trakya kültürünün korunması, ortak müzecilik ve restorasyon fonu kurulması.",
    durationMonths: 36,
    remainingMonths: 20,
    isActive: true,
    effects: { publicSupport: 0.5, relationBonus: 7 },
  },
  {
    id: "tr_bg_defense_industry",
    countryId: "bulgaria",
    name: "Savunma Sanayii ve Tedarik Mutabakatı",
    type: "military",
    description:
      "Zırhlı araç modernizasyonunda ortak üretim ve parça tedarik ağının kurulması.",
    durationMonths: 48,
    remainingMonths: 25,
    isActive: true,
    effects: { gdpGrowth: 0.03, stability: 1.0, relationBonus: 8 },
  },
  {
    id: "tr_bg_agricultural_quota",
    countryId: "bulgaria",
    name: "Tarımsal Ürünler Kota Serbestisi",
    type: "trade",
    description:
      "Belirli tarımsal ürünlerde (ayçiçeği, buğday) karşılıklı gümrük vergisi muafiyeti.",
    durationMonths: 24,
    remainingMonths: 12,
    isActive: true,
    effects: { inflation: -0.2, relationBonus: 5 },
  },
  {
    id: "tr_bg_student_exchange",
    countryId: "bulgaria",
    name: "Balkanlar Üniversiteler Arası Değişim Programı",
    type: "cultural",
    description:
      "YÖK ve Bulgar Eğitim Bakanlığı arasında öğrenci, akademisyen değişimi ve diploma denklik kolaylığı.",
    durationMonths: 60,
    remainingMonths: 55,
    isActive: true,
    effects: { publicSupport: 0.5, relationBonus: 6 },
  },
  {
    id: "tr_bg_organized_crime",
    countryId: "bulgaria",
    name: "Sınır Aşan Suçlarla Mücadele Protokolü",
    type: "political",
    description:
      "Uyuşturucu kaçakçılığı ve insan ticaretiyle mücadelede ortak operasyon odalarının kurulması.",
    durationMonths: 48,
    remainingMonths: 30,
    isActive: true,
    effects: { stability: 1.5, relationBonus: 9 },
  },

  // --- GEORGIA (7 treaties) ---
  {
    id: "tr_ge_free_trade",
    countryId: "georgia",
    name: "Genişletilmiş Serbest Ticaret Anlaşması",
    type: "trade",
    description:
      "Sanayi ürünleri ve bazı hizmet sektörlerinde gümrük vergilerinin tamamen sıfırlanması.",
    durationMonths: 120,
    remainingMonths: 60,
    isActive: true,
    effects: { gdpGrowth: 0.06, relationBonus: 10 },
  },
  {
    id: "tr_ge_passport_free",
    countryId: "georgia",
    name: "Kimlikle Seyahat ve Sınır Geçiş Kolaylığı",
    type: "cultural",
    description:
      "Vatandaşların sadece çipli kimlik kartlarıyla iki ülke arasında pasaportsuz ve vizesiz seyahat edebilmesi.",
    durationMonths: 999, // indefinite essentially
    remainingMonths: 120,
    isActive: true,
    effects: { publicSupport: 1.0, relationBonus: 15 },
  },
  {
    id: "tr_ge_baku_tbilisi_kars",
    countryId: "georgia",
    name: "Bakü-Tiflis-Kars Demiryolu İşletme Protokolü",
    type: "trade",
    description:
      "Demiryolu hattının kapasitesinin artırılması ve gümrük tarifelerinin ortak belirlenmesi.",
    durationMonths: 60,
    remainingMonths: 45,
    isActive: true,
    effects: { gdpGrowth: 0.1, relationBonus: 8 },
  },
  {
    id: "tr_ge_military_training",
    countryId: "georgia",
    name: "Ortak Askeri Eğitim ve Destek Mutabakatı",
    type: "military",
    description:
      "Gürcistan silahlı kuvvetleri personelinin Türkiye'de eğitilmesi ve NATO standartlarına adaptasyon desteği.",
    durationMonths: 48,
    remainingMonths: 18,
    isActive: true,
    effects: { stability: 0.5, relationBonus: 12 },
  },
  {
    id: "tr_ge_black_sea_security",
    countryId: "georgia",
    name: "Karadeniz Deniz Güvenliği ve İstihbarat Paktı",
    type: "military",
    description:
      "Karadeniz'de kaçakçılık ve güvenlik tehditlerine karşı sahil güvenlik komutanlıklarının ortak devriyesi.",
    durationMonths: 36,
    remainingMonths: 24,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 7 },
  },
  {
    id: "tr_ge_health_tourism",
    countryId: "georgia",
    name: "Sağlık Turizmi ve Tedavi İşbirliği",
    type: "social",
    description:
      "Gürcistan vatandaşlarının Türkiye'deki şehir hastanelerinde indirimli tedavi görebilmesi ve tıbbi malzeme hibesi.",
    durationMonths: 60,
    remainingMonths: 38,
    isActive: true,
    effects: { publicSupport: -0.5, gdpGrowth: 0.05, relationBonus: 14 }, // Slight public support hit due to perceived preference, but good for economy and relations
  },
  {
    id: "tr_ge_energy_transit_protection",
    countryId: "georgia",
    name: "Enerji Hatları Güvenlik Koordinasyonu",
    type: "political",
    description:
      "TANAP ve Bakü-Tiflis-Ceyhan boru hatlarının güvenliğinin ortak teknolojik altyapıyla sağlanması.",
    durationMonths: 60,
    remainingMonths: 50,
    isActive: true,
    effects: { stability: 1.5, gdpGrowth: 0.02, relationBonus: 8 },
  },

  // --- AZERBAIJAN (8 treaties) ---
  {
    id: "tr_az_shusha_declaration",
    countryId: "azerbaijan",
    name: "Şuşa Beyannamesi (Askeri ve Siyasi İttifak)",
    type: "military",
    description:
      "İki ülkeden birine üçüncü bir devlet tarafından saldırı olması halinde ortak savunma taahhüdü.",
    durationMonths: 120,
    remainingMonths: 100,
    isActive: true,
    effects: { stability: 2.0, publicSupport: 1.0, relationBonus: 20 },
  },
  {
    id: "tr_az_tanap",
    countryId: "azerbaijan",
    name: "TANAP Doğalgaz Boru Hattı Anlaşması",
    type: "trade",
    description:
      "Şahdeniz-2 sahasından çıkarılan doğalgazın Türkiye üzerinden Avrupa'ya taşınması.",
    durationMonths: 240,
    remainingMonths: 180,
    isActive: true,
    effects: { gdpGrowth: 0.15, inflation: -0.1, relationBonus: 10 },
  },
  {
    id: "tr_az_preferential_trade",
    countryId: "azerbaijan",
    name: "Tercihli Ticaret Anlaşması",
    type: "trade",
    description:
      "Belirli tarım ve sanayi ürünlerinde karşılıklı gümrük vergilerinin sıfırlanması veya indirilmesi.",
    durationMonths: 120,
    remainingMonths: 90,
    isActive: true,
    effects: { gdpGrowth: 0.08, relationBonus: 5 },
  },
  {
    id: "tr_az_id_travel",
    countryId: "azerbaijan",
    name: "Kimlikle Seyahat Anlaşması",
    type: "cultural",
    description:
      "Pasaport gerekmeksizin sadece yeni tip çipli kimlik kartlarıyla karşılıklı turistik seyahat imkanı.",
    durationMonths: 120,
    remainingMonths: 110,
    isActive: true,
    effects: { publicSupport: 0.5, relationBonus: 8 },
  },
  {
    id: "tr_az_joint_military_drills",
    countryId: "azerbaijan",
    name: "Ortak Askeri Tatbikatlar Anlaşması",
    type: "military",
    description:
      'Her yıl düzenli olarak "TurAz Kartalı" ve benzeri ortak hava ve kara tatbikatlarının icra edilmesi.',
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 7 },
  },
  {
    id: "tr_az_media_coordination",
    countryId: "azerbaijan",
    name: "Ortak Medya Platformu Sözleşmesi",
    type: "cultural",
    description:
      "Dezenformasyonla mücadele ve uluslararası arenada ortak kamu diplomasisi yürütülmesi.",
    durationMonths: 48,
    remainingMonths: 36,
    isActive: true,
    effects: { publicSupport: 0.3, relationBonus: 4 },
  },
  {
    id: "tr_az_education_exchange",
    countryId: "azerbaijan",
    name: "Türkiye-Azerbaycan Üniversitesi Kuruluşu",
    type: "social",
    description:
      "Bakü'de ortak bir üniversite kurularak bilim, teknoloji ve mühendislik alanında uzman yetiştirilmesi.",
    durationMonths: 999,
    remainingMonths: 120,
    isActive: true,
    effects: { gdpGrowth: 0.02, relationBonus: 6 },
  },
  {
    id: "tr_az_defense_production",
    countryId: "azerbaijan",
    name: "Ortak Savunma Sanayii Üretimi",
    type: "trade",
    description:
      "İHA/SİHA ve diğer kritik savunma sanayii ürünlerinin Azerbaycan'da ortak tesiste üretilmesi.",
    durationMonths: 60,
    remainingMonths: 50,
    isActive: true,
    effects: { gdpGrowth: 0.05, stability: 1.0, relationBonus: 10 },
  },

  // --- IRAN (7 treaties) ---
  {
    id: "tr_ir_border_security",
    countryId: "iran",
    name: "Yüksek Düzeyli Sınır Güvenliği Protokolü",
    type: "military",
    description:
      "Sınır aşan terör örgütlerine karşı anlık istihbarat paylaşımı ve eşzamanlı operasyon yetkisi.",
    durationMonths: 36,
    remainingMonths: 15,
    isActive: true,
    effects: { stability: 1.5, relationBonus: 5 },
  },
  {
    id: "tr_ir_gas_import",
    countryId: "iran",
    name: "Uzun Vadeli Doğalgaz Alım Sözleşmesi",
    type: "trade",
    description:
      "Türkiye'nin enerji ihtiyacının belirli bir yüzdesinin İran üzerinden sabit fiyatlı boru hatlarıyla sağlanması.",
    durationMonths: 120,
    remainingMonths: 30,
    isActive: true,
    effects: { inflation: -0.15, gdpGrowth: 0.05, relationBonus: 4 },
  },
  {
    id: "tr_ir_barter_trade",
    countryId: "iran",
    name: "Yerel Parayla ve Takasla Ticaret Mutabakatı",
    type: "trade",
    description:
      "Uluslararası yaptırımlara takılmamak adına altın veya yerel para birimleriyle ticaretin kolaylaştırılması.",
    durationMonths: 48,
    remainingMonths: 20,
    isActive: true,
    effects: { gdpGrowth: 0.04, relationBonus: 3 },
  },
  {
    id: "tr_ir_customs_gates",
    countryId: "iran",
    name: "Yeni Sınır Kapıları Modernizasyonu",
    type: "trade",
    description:
      "Kapıköy, Esendere ve Gürbulak sınır kapılarının kapasitesinin artırılarak 7/24 çalışma esasına geçilmesi.",
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { gdpGrowth: 0.05, relationBonus: 4 },
  },
  {
    id: "tr_ir_anti_smuggling",
    countryId: "iran",
    name: "Kaçakçılık ve Organize Suçlarla Mücadele",
    type: "political",
    description:
      "Uyuşturucu trafiğini ve yasadışı ticareti kesmek için ortak veri tabanı ve devriye mekanizmaları.",
    durationMonths: 36,
    remainingMonths: 18,
    isActive: true,
    effects: { stability: 0.5, relationBonus: 3 },
  },
  {
    id: "tr_ir_cultural_heritage",
    countryId: "iran",
    name: "Tarihi Ortak Miras Koruma Programı",
    type: "cultural",
    description:
      "Selçuklu ve Osmanlı dönemi tarihi eserlerin restorasyonu ve turizm rotalarının birleştirilmesi.",
    durationMonths: 24,
    remainingMonths: 12,
    isActive: true,
    effects: { publicSupport: 0.1, relationBonus: 2 },
  },
  {
    id: "tr_ir_water_management",
    countryId: "iran",
    name: "Sınır Aşan Sular ve Çevre Yönetimi",
    type: "political",
    description:
      "Aras nehri ve diğer sınır sularının kuraklık dönemlerinde adil kullanımına ilişkin iyi niyet çerçevesi.",
    durationMonths: 60,
    remainingMonths: 45,
    isActive: true,
    effects: { stability: 0.5, relationBonus: 5 },
  },

  // --- IRAQ (7 treaties) ---
  {
    id: "tr_iq_development_road",
    countryId: "iraq",
    name: "Kalkınma Yolu Projesi Mutabakatı",
    type: "trade",
    description:
      "Basra Körfezi'ni Türkiye üzerinden Avrupa'ya bağlayacak dev demiryolu ve otoyol ticaret koridoru projesi.",
    durationMonths: 240,
    remainingMonths: 230,
    isActive: true,
    effects: { gdpGrowth: 0.15, publicSupport: 0.5, relationBonus: 15 },
  },
  {
    id: "tr_iq_water_allocation",
    countryId: "iraq",
    name: "Dicle-Fırat Su Yönetimi Anlaşması",
    type: "political",
    description:
      "Kuraklık dönemlerinde Irak'ın tarımsal ihtiyaçlarını gözeterek barajlardan düzenli su bırakılması güvencesi.",
    durationMonths: 120,
    remainingMonths: 80,
    isActive: true,
    effects: { publicSupport: -0.2, stability: 1.0, relationBonus: 10 },
  },
  {
    id: "tr_iq_oil_pipeline",
    countryId: "iraq",
    name: "Kerkük-Ceyhan Petrol Boru Hattı İşletimi",
    type: "trade",
    description:
      "Irak petrollerinin Türkiye üzerinden dünya pazarlarına kesintisiz ihraç edilmesinin sağlanması.",
    durationMonths: 60,
    remainingMonths: 20,
    isActive: true,
    effects: { gdpGrowth: 0.08, inflation: -0.05, relationBonus: 8 },
  },
  {
    id: "tr_iq_anti_terror",
    countryId: "iraq",
    name: "Ortak Güvenlik ve Terörle Mücadele Koordinasyonu",
    type: "military",
    description:
      "Kuzey Irak'taki terör unsurlarına karşı operasyonlarda merkezi hükümet ile istihbarat ve saha koordinasyonu.",
    durationMonths: 48,
    remainingMonths: 24,
    isActive: true,
    effects: { stability: 2.0, publicSupport: 0.5, relationBonus: 5 },
  },
  {
    id: "tr_iq_visa_liberalization",
    countryId: "iraq",
    name: "İş Adamları İçin Vize Serbestisi",
    type: "trade",
    description:
      "Iraklı tüccar ve yatırımcılara çok girişli vize kolaylığı sağlanarak ticaret hacminin artırılması.",
    durationMonths: 36,
    remainingMonths: 16,
    isActive: true,
    effects: { gdpGrowth: 0.03, relationBonus: 4 },
  },
  {
    id: "tr_iq_construction_contracts",
    countryId: "iraq",
    name: "Yeniden İmar ve Müteahhitlik Çerçeve Sözleşmesi",
    type: "trade",
    description:
      "Türk inşaat firmalarına Irak'ın altyapı ve üstyapı projelerinde öncelik verilmesi.",
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { gdpGrowth: 0.06, relationBonus: 6 },
  },
  {
    id: "tr_iq_military_base",
    countryId: "iraq",
    name: "Askeri Eğitim Üsleri Statüsü (Başika)",
    type: "military",
    description:
      "Türk Silahlı Kuvvetleri'nin Irak ordusu ve yerel güçleri eğitmek üzere kurduğu üslerin resmi statüye kavuşması.",
    durationMonths: 60,
    remainingMonths: 30,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 2 },
  },

  // --- USA (7 treaties) ---
  {
    id: "tr_usa_f16_procurement",
    countryId: "usa",
    name: "F-16 Tedarik ve Modernizasyon Anlaşması",
    type: "military",
    description:
      "Yeni F-16 Blok 70 savaş uçaklarının alımı ve mevcut filonun modernizasyon kitleriyle güncellenmesi.",
    durationMonths: 60,
    remainingMonths: 48,
    isActive: true,
    effects: { stability: 1.5, relationBonus: 8 },
  },
  {
    id: "tr_usa_strategic_mechanism",
    countryId: "usa",
    name: "ABD-Türkiye Stratejik Mekanizması",
    type: "political",
    description:
      "Ekonomi, enerji, savunma ve bölgesel güvenlik konularında düzenli bakanlar düzeyinde diyalog.",
    durationMonths: 48,
    remainingMonths: 24,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 5 },
  },
  {
    id: "tr_usa_lng_import",
    countryId: "usa",
    name: "Uzun Vadeli LNG Alım Sözleşmesi",
    type: "trade",
    description:
      "Enerji tedarik çeşitliliğini artırmak için ABD'den sıvılaştırılmış doğalgaz ithalatı anlaşması.",
    durationMonths: 120,
    remainingMonths: 96,
    isActive: true,
    effects: { inflation: -0.05, gdpGrowth: 0.05, relationBonus: 4 },
  },
  {
    id: "tr_usa_fdi_promotion",
    countryId: "usa",
    name: "Karşılıklı Yatırımların Teşviki",
    type: "trade",
    description:
      "100 milyar dolarlık ticaret hacmi hedefine yönelik gümrük tarifelerinde indirim ve yatırım teşvikleri.",
    durationMonths: 60,
    remainingMonths: 36,
    isActive: true,
    effects: { gdpGrowth: 0.1, relationBonus: 5 },
  },
  {
    id: "tr_usa_counter_terrorism",
    countryId: "usa",
    name: "Küresel Terörle Mücadele İstihbarat Ağı",
    type: "military",
    description:
      "IŞİD ve El-Kaide gibi küresel terör örgütlerine karşı anlık mali ve operasyonel istihbarat paylaşımı.",
    durationMonths: 36,
    remainingMonths: 18,
    isActive: true,
    effects: { stability: 0.5, relationBonus: 3 },
  },
  {
    id: "tr_usa_nato_missile",
    countryId: "usa",
    name: "NATO Füze Kalkanı Entegrasyonu (Kürecik)",
    type: "military",
    description:
      "Kürecik radar üssünün NATO balistik füze savunma sistemine entegrasyonunun devamı.",
    durationMonths: 120,
    remainingMonths: 60,
    isIndefinite: true,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 7 },
  },
  {
    id: "tr_usa_space_cooperation",
    countryId: "usa",
    name: "Artemis Programı ve Uzay İşbirliği",
    type: "cultural",
    description:
      "Türkiye'nin ABD öncülüğündeki Ay'a dönüş projesi Artemis Anlaşmaları'na taraf olması ve teknoloji transferi.",
    durationMonths: 120,
    remainingMonths: 100,
    isActive: true,
    effects: { publicSupport: 0.5, relationBonus: 4 },
  },

  // --- CHINA (8 treaties) ---
  {
    id: "tr_cn_belt_and_road",
    countryId: "china",
    name: "Kuşak ve Yol Girişimi (Orta Koridor)",
    type: "trade",
    description:
      'Türkiye\'nin "Orta Koridor" vizyonunun Çin\'in "Kuşak ve Yol" projesiyle entegrasyonu ve altyapı fonları.',
    durationMonths: 240,
    remainingMonths: 180,
    isActive: true,
    effects: { gdpGrowth: 0.15, relationBonus: 10 },
  },
  {
    id: "tr_cn_currency_swap",
    countryId: "china",
    name: "Yuan-Lira Para Takası (Swap)",
    type: "financial_swap",
    description:
      "İkili ticarette Amerikan Doları yerine yerel para birimlerinin kullanılarak döviz rezervlerinin korunması.\n[Swap Hacmi: $6 Milyar <-> 100 Milyar TL]",
    durationMonths: 60,
    remainingMonths: 24,
    isActive: true,
    swapAmountUsd: 6,
    swapAmountTry: 100,
    effects: { inflation: -0.1, stability: 0.5, relationBonus: 5 },
  },
  {
    id: "tr_cn_nuclear_plant",
    countryId: "china",
    name: "3. Nükleer Santral İnşaası Ön Anlaşması",
    type: "trade",
    description:
      "İğneada veya belirlenecek başka bir bölgede Çin teknolojisiyle yeni bir nükleer güç santrali yapımı.",
    durationMonths: 120,
    remainingMonths: 110,
    isActive: true,
    effects: { gdpGrowth: 0.1, relationBonus: 6 },
  },
  {
    id: "tr_cn_ev_investment",
    countryId: "china",
    name: "Elektrikli Araç Üreticileri Yatırım Teşviki",
    type: "trade",
    description:
      "Çinli otomotiv markalarının Türkiye'de batarya ve araç üretim fabrikası kurmasına yönelik özel imtiyazlar.",
    durationMonths: 120,
    remainingMonths: 105,
    isActive: true,
    effects: { gdpGrowth: 0.2, publicSupport: 0.5, relationBonus: 8 },
  },
  {
    id: "tr_cn_ecommerce",
    countryId: "china",
    name: "Dijital İpek Yolu ve E-Ticaret",
    type: "trade",
    description:
      "Çinli e-ticaret devlerinin Türkiye'yi bölgesel bir lojistik dağıtım ve veri merkezi (hub) olarak kullanması.",
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { gdpGrowth: 0.08, relationBonus: 4 },
  },
  {
    id: "tr_cn_tourism_year",
    countryId: "china",
    name: "Turizm ve Kültürel Değişim Yılı",
    type: "cultural",
    description:
      "Uçuş frekanslarının artırılması ve Çinli turist kafilelerine vizelerde kolaylık sağlanması.",
    durationMonths: 24,
    remainingMonths: 12,
    isActive: true,
    effects: { gdpGrowth: 0.05, relationBonus: 3 },
  },
  {
    id: "tr_cn_shanghai_coop",
    countryId: "china",
    name: "Şanghay İşbirliği Örgütü Diyalog Ortaklığı",
    type: "political",
    description:
      "ŞİÖ toplantılarına düzenli katılım ve Asya güvenliği mimarisinde Çin ile diplomatik koordinasyon.",
    durationMonths: 60,
    remainingMonths: 30,
    isActive: true,
    effects: { stability: 0.5, relationBonus: 6 },
  },
  {
    id: "tr_cn_5g_infrastructure",
    countryId: "china",
    name: "5G ve Telekomünikasyon Altyapı Ortaklığı",
    type: "trade",
    description:
      "Çinli teknoloji firmalarının Türkiye'nin 5G geçiş altyapısına donanım ve Ar-Ge desteği sağlaması.",
    durationMonths: 48,
    remainingMonths: 20,
    isActive: true,
    effects: { gdpGrowth: 0.05, relationBonus: 5 },
  },

  // --- RUSSIA (7 treaties) ---
  {
    id: "tr_ru_akkuyu_nuclear",
    countryId: "russia",
    name: "Akkuyu Nükleer Güç Santrali İşletme Anlaşması",
    type: "trade",
    description:
      "Santralin yap-işlet-sahip ol modeliyle Rus devlet şirketi Rosatom tarafından işletilmesi.",
    durationMonths: 720,
    remainingMonths: 680,
    isActive: true,
    effects: { gdpGrowth: 0.15, inflation: -0.05, relationBonus: 10 },
  },
  {
    id: "tr_ru_turkstream",
    countryId: "russia",
    name: "TürkAkım Doğalgaz Boru Hattı Protokolü",
    type: "trade",
    description:
      "Rus gazının Karadeniz altından doğrudan Türkiye'ye ve buradan Avrupa'ya ulaştırılması.",
    durationMonths: 360,
    remainingMonths: 280,
    isActive: true,
    effects: { gdpGrowth: 0.1, inflation: -0.1, relationBonus: 8 },
  },
  {
    id: "tr_ru_s400_systems",
    countryId: "russia",
    name: "S-400 Hava Savunma Sistemleri Tedariki",
    type: "military",
    description:
      "Uzun menzilli hava savunma füzelerinin kullanımı ve kısmi teknoloji bakım anlaşması.",
    durationMonths: 120,
    remainingMonths: 70,
    isActive: true,
    effects: { stability: 2.0, relationBonus: 12 },
  },
  {
    id: "tr_ru_syria_astana",
    countryId: "russia",
    name: "Suriye'de Çatışmasızlık ve Astana Süreci",
    type: "political",
    description:
      "Suriye sahasında askeri gerilimi düşürmek için Türkiye, Rusya ve İran arasında üçlü koordinasyon.",
    durationMonths: 48,
    remainingMonths: 24,
    isActive: true,
    effects: { stability: 1.5, relationBonus: 6 },
  },
  {
    id: "tr_ru_tourism_corridor",
    countryId: "russia",
    name: "Vizesiz Turizm ve Charter Uçuşlar",
    type: "trade",
    description:
      "Milyonlarca Rus turistin Türkiye sahillerine kesintisiz ve vizesiz gelebilmesi için havacılık garantileri.",
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { gdpGrowth: 0.15, relationBonus: 5 },
  },
  {
    id: "tr_ru_agricultural_export",
    countryId: "russia",
    name: "Yaş Sebze Meyve İhracat Kotaları",
    type: "trade",
    description:
      "Türk tarım ürünlerinin Rusya pazarına engelsiz ve düşük gümrükle girişinin sağlanması.",
    durationMonths: 36,
    remainingMonths: 15,
    isActive: true,
    effects: { gdpGrowth: 0.05, publicSupport: 0.5, relationBonus: 4 },
  },
  {
    id: "tr_ru_ruble_trade",
    countryId: "russia",
    name: "Ruble-Lira ile Doğalgaz Ödeme Mekanizması",
    type: "trade",
    description:
      "Doğalgaz ödemelerinin bir kısmının Ruble ve Lira cinsinden yapılarak döviz baskısının hafifletilmesi.",
    durationMonths: 48,
    remainingMonths: 20,
    isActive: true,
    effects: { inflation: -0.1, stability: 0.5, relationBonus: 7 },
  },

  // --- GERMANY (8 treaties) ---
  {
    id: "tr_de_customs_investment",
    countryId: "germany",
    name: "Gümrük Birliği ve AB Yatırım Fonları Çerçevesi",
    type: "trade",
    description:
      "Alman şirketlerinin Türkiye'deki üretim kapasitelerini artırmaları için sağlanan vergi ve fon avantajları.",
    durationMonths: 120,
    remainingMonths: 90,
    isIndefinite: true,
    isActive: true,
    effects: { gdpGrowth: 0.15, inflation: -0.05, relationBonus: 6 },
  },
  {
    id: "tr_de_social_security",
    countryId: "germany",
    name: "Türk İşgücü Göçü ve Sosyal Güvenlik Anlaşması",
    type: "social",
    description:
      "Almanya'da çalışan Türk vatandaşlarının emeklilik ve sağlık haklarının korunması ve yeni nitelikli işgücü göçü kolaylığı.",
    durationMonths: 120,
    remainingMonths: 60,
    isActive: true,
    effects: { publicSupport: 0.5, gdpGrowth: 0.05, relationBonus: 5 },
  },
  {
    id: "tr_de_automotive_industry",
    countryId: "germany",
    name: "Alman Otomotiv ve Sanayi Yatırımları Teşviki",
    type: "trade",
    description:
      "Büyük Alman otomotiv üreticilerinin Türkiye'deki tedarik zinciri ve fabrika genişletmelerine özel destek paketleri.",
    durationMonths: 120,
    remainingMonths: 100,
    isActive: true,
    effects: { gdpGrowth: 0.2, relationBonus: 7 },
  },
  {
    id: "tr_de_vocational_education",
    countryId: "germany",
    name: "Mesleki Eğitim ve İkili Sistem Transferi",
    type: "cultural",
    description:
      'Almanya\'nın ünlü "Dual Sistem" mesleki eğitim modelinin Türkiye sanayisine entegre edilmesi.',
    durationMonths: 60,
    remainingMonths: 48,
    isActive: true,
    effects: { gdpGrowth: 0.05, publicSupport: 0.2, relationBonus: 4 },
  },
  {
    id: "tr_de_readmission_protocol",
    countryId: "germany",
    name: "Düzensiz Göç Geri Kabul Protokolü",
    type: "political",
    description:
      "Avrupa'ya yönelen düzensiz göçün Türkiye'de tutulması karşılığında mali yardım ve diplomatik destek.",
    durationMonths: 48,
    remainingMonths: 24,
    isActive: true,
    effects: {
      publicSupport: -0.5,
      stability: -0.5,
      gdpGrowth: 0.1,
      relationBonus: 10,
    },
  },
  {
    id: "tr_de_defense_export",
    countryId: "germany",
    name: "Savunma Sanayi İhracat Esnetmeleri",
    type: "military",
    description:
      "Türk savunma sanayi projeleri için motor, şanzıman ve optik sistemlerde Alman ambargolarının kaldırılması.",
    durationMonths: 60,
    remainingMonths: 36,
    isActive: true,
    effects: { stability: 1.5, relationBonus: 5 },
  },
  {
    id: "tr_de_green_energy",
    countryId: "germany",
    name: "Yeşil Enerji ve İklim Teknolojileri Ortaklığı",
    type: "trade",
    description:
      "Rüzgar ve güneş enerjisi alanında Alman firmalarının teknoloji transferi ve Türkiye'de yatırım yapması.",
    durationMonths: 120,
    remainingMonths: 110,
    isActive: true,
    effects: { gdpGrowth: 0.1, relationBonus: 6 },
  },
  {
    id: "tr_de_tau_expansion",
    countryId: "germany",
    name: "Türk-Alman Üniversitesi Genişletme Fonu",
    type: "cultural",
    description:
      "İstanbul'daki üniversitenin teknopark ve araştırma bütçesinin Alman devleti tarafından desteklenmesi.",
    durationMonths: 120,
    remainingMonths: 80,
    isActive: true,
    effects: { publicSupport: 0.2, relationBonus: 4 },
  },

  // --- UK (7 treaties) ---
  {
    id: "tr_uk_free_trade_post_brexit",
    countryId: "uk",
    name: "Serbest Ticaret Anlaşması (Brexit Sonrası)",
    type: "trade",
    description:
      "İngiltere'nin AB'den çıkışı sonrası gümrük vergisi olmadan ticaretin devamını sağlayan hayati anlaşma.",
    durationMonths: 120,
    remainingMonths: 110,
    isIndefinite: true,
    isActive: true,
    effects: { gdpGrowth: 0.15, inflation: -0.05, relationBonus: 8 },
  },
  {
    id: "tr_uk_tfx_engine",
    countryId: "uk",
    name: "Milli Muharip Uçak (TF-X) Motor İşbirliği",
    type: "military",
    description:
      "Türkiye'nin 5. nesil savaş uçağı KAAN için İngiliz BAE Systems ve Rolls-Royce ile mühendislik desteği.",
    durationMonths: 120,
    remainingMonths: 80,
    isActive: true,
    effects: { stability: 2.0, relationBonus: 10 },
  },
  {
    id: "tr_uk_finance_bridge",
    countryId: "uk",
    name: "Finans ve Yatırım Köprüsü (Londra-İstanbul)",
    type: "trade",
    description:
      "Londra merkezli fonların Türk piyasalarına girişini kolaylaştıran kurumsal ve vergisel güvenceler.",
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { gdpGrowth: 0.1, inflation: -0.1, relationBonus: 6 },
  },
  {
    id: "tr_uk_higher_ed_scholarships",
    countryId: "uk",
    name: "Chevening ve Araştırma Bursları Programı",
    type: "cultural",
    description:
      "Her yıl yüzlerce Türk öğrenci ve akademisyenin İngiliz üniversitelerinde fonlanarak eğitim görmesi.",
    durationMonths: 120,
    remainingMonths: 100,
    isActive: true,
    effects: { publicSupport: 0.3, relationBonus: 4 },
  },
  {
    id: "tr_uk_cyber_intelligence",
    countryId: "uk",
    name: "Siber Güvenlik ve İstihbarat Paylaşımı",
    type: "political",
    description:
      "Terörizm, siber saldırılar ve dezenformasyon ağlarına karşı ortak izleme ve istihbarat aktarımı.",
    durationMonths: 48,
    remainingMonths: 24,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 5 },
  },
  {
    id: "tr_uk_defense_production",
    countryId: "uk",
    name: "Donanma ve Savunma Sanayii Ortak Üretimi",
    type: "military",
    description:
      "Fırkateyn ve gelişmiş mühimmatların tasarımı ve üretimi konusunda karşılıklı parça tedariki.",
    durationMonths: 120,
    remainingMonths: 70,
    isActive: true,
    effects: { stability: 1.5, gdpGrowth: 0.05, relationBonus: 6 },
  },
  {
    id: "tr_uk_green_energy",
    countryId: "uk",
    name: "Temiz Enerji ve İklim Finansmanı",
    type: "trade",
    description:
      "İngiliz finans kuruluşlarının Türkiye'nin güneş ve hidroelektrik santrallerine yeşil kredi sağlaması.",
    durationMonths: 60,
    remainingMonths: 35,
    isActive: true,
    effects: { gdpGrowth: 0.05, relationBonus: 3 },
  },

  // --- FRANCE (7 treaties) ---
  {
    id: "tr_fr_sampt_air_defense",
    countryId: "france",
    name: "SAMP/T Hava Savunma Sistemi Ön Protokolü",
    type: "military",
    description:
      "Eurosam konsorsiyumu ile ortak hava savunma füzelerinin üretimi ve teknoloji paylaşımı müzakereleri.",
    durationMonths: 60,
    remainingMonths: 48,
    isActive: true,
    effects: { stability: 1.5, relationBonus: 7 },
  },
  {
    id: "tr_fr_mediterranean_consultation",
    countryId: "france",
    name: "Akdeniz Ortak Güvenlik İstişare Mekanizması",
    type: "political",
    description:
      "Doğu Akdeniz ve Kuzey Afrika'daki anlaşmazlıkları önlemek için düzenli diplomatik görüşmeler.",
    durationMonths: 36,
    remainingMonths: 18,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 5 },
  },
  {
    id: "tr_fr_airbus_supply_chain",
    countryId: "france",
    name: "Airbus ve Havacılık Tedarik Zinciri Anlaşması",
    type: "trade",
    description:
      "Türk sivil havacılık firmalarının Airbus uçaklarına parça üreterek küresel tedarik zincirine katılımı.",
    durationMonths: 120,
    remainingMonths: 96,
    isActive: true,
    effects: { gdpGrowth: 0.15, relationBonus: 8 },
  },
  {
    id: "tr_fr_galatasaray_univ_support",
    countryId: "france",
    name: "Galatasaray Üniversitesi Gelişim Fonu",
    type: "cultural",
    description:
      "Frankofon eğitim veren üniversite ve okulların Fransız hükümeti tarafından doğrudan mali ve akademik desteği.",
    durationMonths: 120,
    remainingMonths: 110,
    isActive: true,
    effects: { publicSupport: 0.2, relationBonus: 5 },
  },
  {
    id: "tr_fr_nuclear_safety",
    countryId: "france",
    name: "Radyolojik Güvenlik ve Enerji İşbirliği",
    type: "trade",
    description:
      "Nükleer atık yönetimi ve sivil nükleer tesis güvenliği konusunda Fransız uzmanlardan danışmanlık hizmeti.",
    durationMonths: 60,
    remainingMonths: 30,
    isActive: true,
    effects: { stability: 0.5, relationBonus: 4 },
  },
  {
    id: "tr_fr_cultural_exchange_francophonie",
    countryId: "france",
    name: "Kültürel Değişim ve Sanat Vakfı Programı",
    type: "cultural",
    description:
      "Sinema, tiyatro ve görsel sanatlarda ortak yapım fonları ve sergilerin karşılıklı düzenlenmesi.",
    durationMonths: 48,
    remainingMonths: 20,
    isActive: true,
    effects: { publicSupport: 0.3, relationBonus: 4 },
  },
  {
    id: "tr_fr_agriculture_market",
    countryId: "france",
    name: "Özellikli Tarım Ürünleri Pazar Açılımı",
    type: "trade",
    description:
      "Fındık, incir ve üzüm gibi Türk tarım ürünlerinin Fransız gıda endüstrisine doğrudan ihracatı kolaylığı.",
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { gdpGrowth: 0.05, inflation: -0.05, relationBonus: 3 },
  },

  // --- QATAR ---
  {
    id: "tr_qa_swap",
    countryId: "qatar",
    name: "Riyal-Lira Finansal Swap Anlaşması",
    type: "financial_swap",
    description:
      "Merkez Bankası rezervlerini güçlendirmek için karşılıklı para takası.\n[Swap Hacmi: $15 Milyar <-> 400 Milyar TL]",
    durationMonths: 36,
    remainingMonths: 24,
    isActive: true,
    swapAmountUsd: 15,
    swapAmountTry: 400,
    effects: { inflation: -0.3, stability: 0.5, relationBonus: 10 },
  },
  {
    id: "tr_qa_military_base",
    countryId: "qatar",
    name: "Tarık Bin Ziyad Askeri Üssü",
    type: "military",
    description:
      "Türkiye'nin Katar'daki daimi askeri üssü ve ortak savunma işbirliği.",
    durationMonths: 120,
    remainingMonths: 100,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 15 },
  },

  // --- UAE ---
  {
    id: "tr_uae_swap",
    countryId: "uae",
    name: "Dirhem-Lira Finansal Swap Anlaşması",
    type: "financial_swap",
    description:
      "Ticaret hacmini desteklemek ve döviz rezervlerini artırmak için swap hattı.\n[Swap Hacmi: $5 Milyar <-> 150 Milyar TL]",
    durationMonths: 36,
    remainingMonths: 20,
    isActive: true,
    swapAmountUsd: 5,
    swapAmountTry: 150,
    effects: { inflation: -0.1, stability: 0.2, relationBonus: 5 },
  },
  {
    id: "tr_uae_investment",
    countryId: "uae",
    name: "Kapsamlı Ekonomik Ortaklık (CEPA)",
    type: "trade",
    description:
      "50 milyar dolarlık yatırım hedefiyle savunma, enerji ve lojistik alanlarında BAE fonlarının Türkiye'ye girişi.",
    durationMonths: 60,
    remainingMonths: 55,
    isActive: true,
    effects: { gdpGrowth: 0.15, relationBonus: 8 },
  },

  // --- SOUTH KOREA ---
  {
    id: "tr_kr_swap",
    countryId: "south_korea",
    name: "Won-Lira Finansal Swap Anlaşması",
    type: "financial_swap",
    description:
      "Yerel paralarla ticaret ve Merkez Bankası rezerv takası.\n[Swap Hacmi: $2 Milyar <-> 60 Milyar TL]",
    durationMonths: 36,
    remainingMonths: 15,
    isActive: true,
    swapAmountUsd: 2,
    swapAmountTry: 60,
    effects: { inflation: -0.05, relationBonus: 3 },
  },

  // --- ARMENIA ---
  {
    id: "tr_am_air_cargo",
    countryId: "armenia",
    name: "Hava Kargo Ticareti Serbestisi",
    type: "trade",
    description:
      "İki ülke arasında doğrudan hava kargo taşımacılığının başlatılması.",
    durationMonths: 24,
    remainingMonths: 12,
    isActive: true,
    effects: { gdpGrowth: 0.01, relationBonus: 5 },
  },
  {
    id: "tr_am_normalization_talks",
    countryId: "armenia",
    name: "Özel Temsilciler Normalleşme Süreci",
    type: "political",
    description:
      "Sınır kapılarının 3. ülke vatandaşlarına açılması ve diplomatik ilişkilerin tesisi görüşmeleri.",
    durationMonths: 36,
    remainingMonths: 18,
    isActive: true,
    effects: { stability: 0.2, relationBonus: 10 },
  },

  // --- SYRIA ---
  {
    id: "tr_sy_border_humanitarian",
    countryId: "syria",
    name: "Sınır Ötesi İnsani Yardım Koridoru",
    type: "social",
    description:
      "BM gözetiminde Cilvegözü ve Öncüpınar kapılarından kesintisiz insani yardım akışı.",
    durationMonths: 12,
    remainingMonths: 6,
    isActive: true,
    effects: { publicSupport: 0.2, relationBonus: 2 },
  },
  {
    id: "tr_sy_security_zone",
    countryId: "syria",
    name: "Güvenli Bölge Mutabakatı",
    type: "military",
    description:
      "Kuzey Suriye'de terör unsurlarından arındırılmış güvenlik hattının korunması.",
    durationMonths: 48,
    remainingMonths: 24,
    isActive: true,
    effects: { stability: 1.0, relationBonus: 3 },
  },

  // --- ITALY ---
  {
    id: "tr_it_defense_coop",
    countryId: "italy",
    name: "Savunma Sanayii ve Helikopter Üretimi",
    type: "military",
    description:
      "ATAK helikopteri ve deniz platformlarında İtalyan (Leonardo) firmasıyla teknoloji işbirliği.",
    durationMonths: 120,
    remainingMonths: 60,
    isActive: true,
    effects: { stability: 0.5, gdpGrowth: 0.05, relationBonus: 7 },
  },
  {
    id: "tr_it_med_trade",
    countryId: "italy",
    name: "Akdeniz Deniz Taşımacılığı Ortaklığı",
    type: "trade",
    description:
      "Trieste ve Türk limanları arasında Ro-Ro seferleri ve lojistik kolaylıklar.",
    durationMonths: 60,
    remainingMonths: 30,
    isActive: true,
    effects: { gdpGrowth: 0.08, relationBonus: 5 },
  },

  // --- JAPAN ---
  {
    id: "tr_jp_epa",
    countryId: "japan",
    name: "Ekonomik Ortaklık Anlaşması (EPA)",
    type: "trade",
    description:
      "Japonya ve Türkiye arasında teknoloji, otomotiv ve sanayi alanlarında serbest ticaret mekanizması.",
    durationMonths: 120,
    remainingMonths: 80,
    isIndefinite: true,
    isActive: true,
    effects: { gdpGrowth: 0.1, relationBonus: 8 },
  },
  {
    id: "tr_jp_disaster_coop",
    countryId: "japan",
    name: "Deprem ve Afet Teknolojileri İşbirliği",
    type: "cultural",
    description:
      "Sismik izleme ve erken uyarı sistemleri konusunda Japon JICA kurumu ile ortaklık.",
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { stability: 0.5, publicSupport: 0.5, relationBonus: 10 },
  },

  // --- INDIA ---
  {
    id: "tr_in_trade_tech",
    countryId: "india",
    name: "Bilişim ve Teknoloji İşbirliği Protokolü",
    type: "trade",
    description:
      "Hindistan'ın yazılım sektörü ve Türk firmalarının ortak Ar-Ge projeleri yürütmesi.",
    durationMonths: 48,
    remainingMonths: 24,
    isActive: true,
    effects: { gdpGrowth: 0.05, relationBonus: 4 },
  },

  // --- BRAZIL ---
  {
    id: "tr_br_aviation",
    countryId: "brazil",
    name: "Havacılık ve Ticari İşbirliği",
    type: "trade",
    description:
      "Embraer ve TAI arasında mühendislik alışverişi ve Güney Amerika pazarına açılım.",
    durationMonths: 60,
    remainingMonths: 30,
    isActive: true,
    effects: { gdpGrowth: 0.04, relationBonus: 5 },
  },

  // --- MEXICO ---
  {
    id: "tr_mx_mikta",
    countryId: "mexico",
    name: "MIKTA Stratejik İletişim Ağı",
    type: "political",
    description:
      "Meksika, Endonezya, Güney Kore, Türkiye, Avustralya arası diplomasi ağı.",
    durationMonths: 60,
    remainingMonths: 36,
    isActive: true,
    effects: { stability: 0.1, relationBonus: 4 },
  },

  // --- INDONESIA ---
  {
    id: "tr_id_defense",
    countryId: "indonesia",
    name: "KAPLAN MT (Harimau) Tank Üretimi",
    type: "military",
    description:
      "Türk ve Endonezya savunma sanayi şirketlerinin ortak orta sınıf tank üretimi.",
    durationMonths: 120,
    remainingMonths: 60,
    isActive: true,
    effects: { gdpGrowth: 0.05, stability: 0.5, relationBonus: 12 },
  },
  {
    id: "tr_id_cepa",
    countryId: "indonesia",
    name: "Kapsamlı Ekonomik Ortaklık Anlaşması (CEPA)",
    type: "trade",
    description:
      "Karşılıklı ticarette gümrük vergisi indirimleri ve Güneydoğu Asya pazarına erişim.",
    durationMonths: 120,
    remainingMonths: 90,
    isActive: true,
    effects: { gdpGrowth: 0.08, relationBonus: 8 },
  },

  // --- SAUDI ARABIA ---
  {
    id: "tr_sa_fdi_deposit",
    countryId: "saudi_arabia",
    name: "Merkez Bankası Depo Hesabı (Mevduat)",
    type: "financial_swap",
    description:
      "Suudi Arabistan Kalkınma Fonu tarafından TCMB hesaplarına 5 Milyar Dolarlık depo girişi.",
    durationMonths: 36,
    remainingMonths: 18,
    isActive: true,
    swapAmountUsd: 5,
    swapAmountTry: 150,
    effects: { inflation: -0.2, stability: 0.5, relationBonus: 8 },
  },
  {
    id: "tr_sa_defense_export",
    countryId: "saudi_arabia",
    name: "AKINCI TİHA Tedarik Anlaşması",
    type: "trade",
    description:
      "Türk savunma sanayi tarihinin en büyük ihracat anlaşması: İHA satışı ve ortak üretim tesisi.",
    durationMonths: 84,
    remainingMonths: 70,
    isActive: true,
    effects: { gdpGrowth: 0.1, stability: 0.5, relationBonus: 10 },
  },

  // --- EGYPT ---
  {
    id: "tr_eg_eez",
    countryId: "egypt",
    name: "Doğu Akdeniz Münhasır Ekonomik Bölge Görüşmeleri",
    type: "political",
    description:
      "Deniz yetki alanlarının sınırlandırılmasına yönelik istikşafi diplomasi süreci.",
    durationMonths: 48,
    remainingMonths: 24,
    isActive: true,
    effects: { stability: 0.5, relationBonus: 12 },
  },
  {
    id: "tr_eg_trade_zone",
    countryId: "egypt",
    name: "RO-RO ve Serbest Ticaret Hattı",
    type: "trade",
    description:
      "İskenderiye ve Mersin limanları üzerinden doğrudan ticaretin yeniden canlandırılması.",
    durationMonths: 60,
    remainingMonths: 50,
    isActive: true,
    effects: { gdpGrowth: 0.07, relationBonus: 8 },
  },

  // --- SOUTH AFRICA ---
  {
    id: "tr_za_trade_invest",
    countryId: "south_africa",
    name: "Ticaret ve Yatırım Geliştirme Protokolü",
    type: "trade",
    description:
      "Madencilik ve sanayi alanlarında gümrük kolaylıkları ve karşılıklı yatırımların korunması.",
    durationMonths: 60,
    remainingMonths: 30,
    isActive: true,
    effects: { gdpGrowth: 0.03, relationBonus: 5 },
  },

  // --- NETHERLANDS ---
  {
    id: "tr_nl_investment_protection",
    countryId: "netherlands",
    name: "Yatırımların Karşılıklı Korunması",
    type: "trade",
    description:
      "Hollanda menşeli şirketlerin Türkiye'deki doğrudan yatırımlarına yasal güvence sağlanması.",
    durationMonths: 120,
    remainingMonths: 60,
    isActive: true,
    effects: { gdpGrowth: 0.1, stability: 0.2, relationBonus: 6 },
  },

  // --- BELGIUM ---
  {
    id: "tr_be_customs_logistics",
    countryId: "belgium",
    name: "Lojistik ve Gümrük İşbirliği",
    type: "trade",
    description:
      "Antwerp limanı ile Türk limanları arasında entegre dijital gümrük işlemleri.",
    durationMonths: 60,
    remainingMonths: 40,
    isActive: true,
    effects: { gdpGrowth: 0.05, relationBonus: 4 },
  },

  // --- PAKISTAN ---
  {
    id: "tr_pk_milgem",
    countryId: "pakistan",
    name: "MİLGEM Korvet İhracatı ve Savunma İşbirliği",
    type: "military",
    description:
      "Pakistan donanması için Türkiye'de üretilen 4 adet savaş gemisi projesi.",
    durationMonths: 96,
    remainingMonths: 40,
    isActive: true,
    effects: { gdpGrowth: 0.05, stability: 1.0, relationBonus: 15 },
  },
  {
    id: "tr_pk_free_trade",
    countryId: "pakistan",
    name: "Tercihli Ticaret Anlaşması (PTA)",
    type: "trade",
    description:
      "Tekstil, tarım ve kimya ürünlerinde gümrük tarifelerinin karşılıklı olarak sıfırlanması.",
    durationMonths: 120,
    remainingMonths: 100,
    isIndefinite: true,
    isActive: true,
    effects: { gdpGrowth: 0.04, relationBonus: 8 },
  },

  // --- EU (3 treaties) ---
  {
    id: "tr_eu_customs_union",
    countryId: "eu",
    name: "Gümrük Birliği Anlaşması",
    type: "trade",
    description:
      "Türkiye ve AB arasında sanayi ürünleri ve işlenmiş tarım ürünlerinde gümrük vergilerinin kaldırılması.",
    durationMonths: 120,
    remainingMonths: 110,
    isIndefinite: true,
    isActive: true,
    effects: { gdpGrowth: 0.2, inflation: -0.1, relationBonus: 10 },
  },
  {
    id: "tr_eu_refugee_deal",
    countryId: "eu",
    name: "Geri Kabul ve Mülteci Mutabakatı",
    type: "political",
    description:
      "Türkiye üzerinden AB'ye düzensiz göçün engellenmesi karşılığında mali yardım ve vize serbestisi diyaloğu.",
    durationMonths: 60,
    remainingMonths: 24,
    isActive: true,
    effects: {
      stability: -0.5,
      publicSupport: -1.0,
      gdpGrowth: 0.1,
      relationBonus: 15,
    },
  },
  {
    id: "tr_eu_ipa_funds",
    countryId: "eu",
    name: "Katılım Öncesi Mali Yardım (IPA)",
    type: "political",
    description:
      "AB standartlarına uyum sürecinde demokratikleşme, altyapı ve tarım projeleri için hibe desteği.",
    durationMonths: 84,
    remainingMonths: 40,
    isActive: true,
    effects: { gdpGrowth: 0.05, relationBonus: 5 },
  },

  // --- UN (2 treaties) ---
  {
    id: "tr_un_paris_climate",
    countryId: "un",
    name: "Paris İklim Anlaşması",
    type: "political",
    description:
      "Küresel ısınmayı 1.5°C ile sınırlandırmak için emisyon hedeflerinin belirlenmesi ve yeşil dönüşüm taahhüdü.",
    durationMonths: 120,
    remainingMonths: 110,
    isIndefinite: true,
    isActive: true,
    effects: { publicSupport: 0.5, stability: 0.5, relationBonus: 10 },
  },
  {
    id: "tr_un_refugee_support",
    countryId: "un",
    name: "BMMYK Mülteci Destek Fonu",
    type: "social",
    description:
      "Türkiye'deki sığınmacıların eğitim, sağlık ve barınma ihtiyaçları için uluslararası fon sağlanması.",
    durationMonths: 48,
    remainingMonths: 20,
    isActive: true,
    effects: { publicSupport: 0.2, stability: 0.5, relationBonus: 5 },
  },
];
