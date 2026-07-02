module.exports = {
  cumhurbaskanligi: {
    personel: {
      name: "Personel Giderleri",
      share: 0.2,
      defaultMultiplier: 100,
    },
    temsil: {
      name: "Temsil ve Tanıtma (Devlet Protokolü)",
      share: 0.15,
      defaultMultiplier: 150,
    },
    ortulu: {
      name: "Özel Ödenekler (Örtülü Ödenek)",
      share: 0.4,
      defaultMultiplier: 200,
    },
    saray_bakim: {
      name: "Külliye ve Köşkler Bakım Onarım",
      share: 0.15,
      defaultMultiplier: 120,
    },
    diger: {
      name: "Diğer Hizmet ve Transferler",
      share: 0.1,
      defaultMultiplier: 100,
    },
  },
  adalet: {
    personel: {
      name: "Hakim, Savcı ve Memur Maaşları",
      share: 0.5,
      defaultMultiplier: 75,
    },
    cezaevi: {
      name: "Ceza İnfaz Kurumları İşletmesi (Yemek, Barınma)",
      share: 0.25,
      defaultMultiplier: 110,
    },
    bina: {
      name: "Adliye Binaları Yapım ve Onarım",
      share: 0.15,
      defaultMultiplier: 60,
    },
    bilisim: {
      name: "UYAP ve Bilişim Altyapısı",
      share: 0.1,
      defaultMultiplier: 90,
    },
  },
  maliye: {
    personel: {
      name: "Personel ve Denetmen Giderleri",
      share: 0.1,
      defaultMultiplier: 80,
    },
    faiz: {
      name: "Borçlanma ve Faiz Giderleri",
      share: 0.5,
      defaultMultiplier: 100,
      readonly: true,
    },
    transfer: {
      name: "Kurum Transferleri",
      share: 0.3,
      defaultMultiplier: 120,
    },
    vergi_altyapi: {
      name: "Vergi Toplama ve Altyapı",
      share: 0.1,
      defaultMultiplier: 60,
    },
  },
  egitim: {
    ogretmen: {
      name: "Öğretmen ve Personel Maaşları",
      share: 0.65,
      defaultMultiplier: 75,
    },
    kirtasiye: {
      name: "Okullar Kırtasiye ve Sarf Malzemesi",
      share: 0.05,
      defaultMultiplier: 30,
    },
    tasimali: {
      name: "Taşımalı Eğitim ve Yemek",
      share: 0.1,
      defaultMultiplier: 65,
    },
    okul_yapim: {
      name: "Yeni Okul Yapımı ve Deprem Güçlendirme",
      share: 0.2,
      defaultMultiplier: 50,
    },
  },
  savunma: {
    askeri_personel: {
      name: "Askeri Personel ve Operasyon Tazminatları",
      share: 0.4,
      defaultMultiplier: 100,
    },
    silah_alim: {
      name: "Silah, Mühimmat ve Savunma Sanayii Alımları",
      share: 0.35,
      defaultMultiplier: 130,
    },
    lojistik: {
      name: "Yakıt, Lojistik ve İaşe",
      share: 0.15,
      defaultMultiplier: 100,
    },
    arg_e: {
      name: "Savunma Sanayii Ar-Ge Destekleri",
      share: 0.1,
      defaultMultiplier: 110,
    },
  },
  saglik: {
    doktor: {
      name: "Doktor ve Sağlık Çalışanı Maaşları",
      share: 0.45,
      defaultMultiplier: 75,
    },
    ilac: {
      name: "İlaç ve Aşı Alımları (SGK Dışı)",
      share: 0.2,
      defaultMultiplier: 95,
    },
    sehir_hastane: {
      name: "Şehir Hastaneleri Kullanım Bedelleri (KÖİ)",
      share: 0.25,
      defaultMultiplier: 150,
    },
    tibbi_cihaz: {
      name: "Tıbbi Cihaz ve Sarf Malzemesi",
      share: 0.1,
      defaultMultiplier: 65,
    },
  },
  icisleri: {
    polis_jandarma: {
      name: "Polis, Bekçi ve Jandarma Maaşları",
      share: 0.55,
      defaultMultiplier: 90,
    },
    arac_yakit: {
      name: "Devriye Araçları ve Yakıt Giderleri",
      share: 0.15,
      defaultMultiplier: 85,
    },
    istihbarat: {
      name: "İstihbarat ve Güvenlik Ekipmanları",
      share: 0.1,
      defaultMultiplier: 120,
    },
    afad: {
      name: "AFAD, Afet Yönetimi ve Göç İdaresi",
      share: 0.2,
      defaultMultiplier: 65,
    },
  },
  tarim_hayvancilik: {
    ciftci_destek: {
      name: "Çiftçi ve Mazot/Gübre Destekleri",
      share: 0.55,
      defaultMultiplier: 45,
    },
    tarimsal_kit: {
      name: "TMO ve Tarımsal KİT Görev Zararları",
      share: 0.25,
      defaultMultiplier: 85,
    },
    personel: { name: "Bakanlık Personeli", share: 0.2, defaultMultiplier: 65 },
  },
  cevre_sehircilik: {
    orman_yangin: {
      name: "Orman Yangınlarıyla Mücadele Araçları",
      share: 0.2,
      defaultMultiplier: 40,
    },
    kentsel_donusum: {
      name: "Kentsel Dönüşüm Destekleri",
      share: 0.4,
      defaultMultiplier: 60,
    },
    altyapi: {
      name: "Çevre ve Altyapı Yatırımları",
      share: 0.2,
      defaultMultiplier: 50,
    },
    personel: { name: "Bakanlık Personeli", share: 0.2, defaultMultiplier: 65 },
  },
  ulastirma: {
    otoyol_garanti: {
      name: "Otoyol ve Köprü Geçiş Garantileri (KÖİ)",
      share: 0.5,
      defaultMultiplier: 160,
    },
    demiryolu: {
      name: "Demiryolu ve Metro İnşaatları",
      share: 0.3,
      defaultMultiplier: 85,
    },
    koy_yolu: {
      name: "Köy Yolları ve Bakım Onarım",
      share: 0.1,
      defaultMultiplier: 45,
    },
    personel: { name: "Bakanlık Personeli", share: 0.1, defaultMultiplier: 75 },
  },
  calisma_sosyal_guvenlik: {
    issizlik_fonu: { name: "İşsizlik Fonu Transferleri", share: 0.4, defaultMultiplier: 80 },
    sgk_acigi: { name: "SGK Açığı Kapatma", share: 0.5, defaultMultiplier: 100 },
    personel: { name: "Bakanlık Personeli", share: 0.1, defaultMultiplier: 70 },
  },
  enerji: {
    saha_arastirma: { name: "Sondaj ve Saha Araştırmaları", share: 0.3, defaultMultiplier: 90 },
    sadeleştirme: { name: "Enerji Sübvansiyonları", share: 0.6, defaultMultiplier: 120 },
    personel: { name: "Bakanlık Personeli", share: 0.1, defaultMultiplier: 70 },
  },
  disisleri: {
    dis_temsilcilik: { name: "Dış Temsilcilikler ve Elçilikler", share: 0.7, defaultMultiplier: 90 },
    kuresel_yardim: { name: "Uluslararası Yardımlar", share: 0.2, defaultMultiplier: 60 },
    personel: { name: "Bakanlık Personeli", share: 0.1, defaultMultiplier: 80 },
  },
  genclik_spor: {
    kyk_yurtlari: { name: "KYK Yurt Yapımı ve İşletmesi", share: 0.5, defaultMultiplier: 80 },
    spor_tesisleri: { name: "Spor Tesisleri", share: 0.3, defaultMultiplier: 60 },
    personel: { name: "Bakanlık Personeli", share: 0.2, defaultMultiplier: 65 },
  },
  aile_sosyal: {
    sosyal_yardimlar: { name: "Sosyal Yardımlar", share: 0.8, defaultMultiplier: 110 },
    kadin_siginma: { name: "Kadın Sığınma ve Çocuk Evleri", share: 0.1, defaultMultiplier: 50 },
    personel: { name: "Bakanlık Personeli", share: 0.1, defaultMultiplier: 70 },
  },
  sanayi_teknoloji: {
    ar_ge_tesvik: { name: "Ar-Ge ve İnovasyon Teşvikleri", share: 0.4, defaultMultiplier: 70 },
    uzay_ajansi: { name: "Uzay Ajansı ve Teknoloji Geliştirme", share: 0.3, defaultMultiplier: 80 },
    kobi_destek: { name: "KOBİ Destekleri", share: 0.2, defaultMultiplier: 90 },
    personel: { name: "Bakanlık Personeli", share: 0.1, defaultMultiplier: 75 },
  },
  kultur_turizm: {
    turizm_tanitim: { name: "Turizm Tanıtım Ajansı", share: 0.4, defaultMultiplier: 80 },
    kulturel_miras: { name: "Kültürel Mirasın Korunması", share: 0.4, defaultMultiplier: 60 },
    personel: { name: "Bakanlık Personeli", share: 0.2, defaultMultiplier: 70 },
  },
  ticaret: {
    ihracat_tesvik: { name: "İhracat Teşvikleri", share: 0.6, defaultMultiplier: 100 },
    gumruk_modernizasyon: { name: "Gümrük Kapıları Modernizasyonu", share: 0.2, defaultMultiplier: 70 },
    personel: { name: "Bakanlık Personeli", share: 0.2, defaultMultiplier: 75 },
  },
};