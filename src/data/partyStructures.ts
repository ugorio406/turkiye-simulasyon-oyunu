export interface PartyStructure {
  id: string;
  name: string;
  description: string;
  cost: number;
  monthlyCost: number;
  effect: string;
  maxCount?: number;
  baseDuration: number;
  emoji: string;
}

export const PARTY_STRUCTURES: Record<string, PartyStructure> = {
  'il_baskanligi': {
    id: 'il_baskanligi',
    name: 'İl Başkanlığı Ana Binası',
    description: 'İldeki parti faaliyetlerinin merkez üssü. Üye kazanımını ve genel parti görünürlüğünü büyük oranda artırır.',
    cost: 5000000,
    monthlyCost: 200000,
    effect: 'Parti popülaritesine ve teşkilat gücüne doğrudan etki eder.',
    maxCount: 1,
    baseDuration: 6,
    emoji: '🏢'
  },
  'genclik_kollari': {
    id: 'genclik_kollari',
    name: 'Gençlik Kolları Merkezi',
    description: 'Gençleri partiye kazandırmak için kültürel ve sosyal etkinliklerin düzenlendiği merkez.',
    cost: 1500000,
    monthlyCost: 75000,
    effect: 'Eğitim ve genç işsizliği kaynaklı memnuniyetsizlikleri azaltır, gençlerden gelen desteği artırır.',
    baseDuration: 3,
    emoji: '🏃‍♂️'
  },
  'kadin_kollari': {
    id: 'kadin_kollari',
    name: 'Kadın Kolları Merkezi',
    description: 'Kadınların siyasi yaşama katılımını destekleyen, sosyal yardım projelerinin yürütüldüğü merkez.',
    cost: 1500000,
    monthlyCost: 75000,
    effect: 'Sosyal refah algısını iyileştirir, kadın seçmen desteğini artırır.',
    baseDuration: 3,
    emoji: '👩‍💼'
  },
  'secim_koordinasyon': {
    id: 'secim_koordinasyon',
    name: 'Seçim Koordinasyon Merkezi (SKM)',
    description: 'Seçim dönemlerinde strateji belirlenen ve kampanyaların yürütüldüğü operasyon üssü.',
    cost: 3000000,
    monthlyCost: 150000,
    effect: 'Seçim dönemlerindeki kampanya etkisini ve sandık güvenliğini maksimize eder.',
    maxCount: 1,
    baseDuration: 4,
    emoji: '📊'
  },
  'parti_okulu': {
    id: 'parti_okulu',
    name: 'Parti Eğitim ve Kültür Merkezi',
    description: 'Partililere siyaset, iletişim ve yerel yönetim eğitimlerinin verildiği kompleks.',
    cost: 4000000,
    monthlyCost: 100000,
    effect: 'Yerel teşkilatların hata yapma oranını düşürür (random negatif eventleri azaltır).',
    maxCount: 1,
    baseDuration: 5,
    emoji: '🎓'
  },
  'mahalle_teskilati': {
    id: 'mahalle_teskilati',
    name: 'Mahalle İrtibat Bürosu',
    description: 'Halkla doğrudan temas kurulan, yerel sorunların dinlendiği küçük temsilcilikler.',
    cost: 500000,
    monthlyCost: 25000,
    effect: 'Taban desteğini artırır, muhalefetin ildeki etkisini kırar.',
    baseDuration: 1,
    emoji: '🏘️'
  },
  'sosyal_yardim': {
    id: 'sosyal_yardim',
    name: 'Sosyal Yardım Koordinasyon Ofisi',
    description: 'İhtiyaç sahiplerine gıda, giysi ve maddi yardımların organize edildiği birim.',
    cost: 1000000,
    monthlyCost: 250000,
    effect: 'Enflasyon ve yoksulluğun popülarite üzerindeki yıkıcı etkisini hafifletir.',
    baseDuration: 2,
    emoji: '🤝'
  },
  'medya_iletisim': {
    id: 'medya_iletisim',
    name: 'Medya ve İletişim Ofisi',
    description: 'Yerel basınla ilişkilerin yürütüldüğü ve sosyal medya kampanyalarının yönetildiği merkez.',
    cost: 2000000,
    monthlyCost: 100000,
    effect: 'İldeki olumlu haberlerin etkisini artırır, kriz anlarında kamuoyu tepkisini yumuşatır.',
    maxCount: 1,
    baseDuration: 3,
    emoji: '📡'
  }
};
