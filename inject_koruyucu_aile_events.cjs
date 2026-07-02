const fs = require('fs');

const events = {
  "koruyucu_aile_repeal_1": {
    id: "koruyucu_aile_repeal_1",
    sender: "Aile Bakanlığı",
    subject: "Kriz: Koruyucu Aile Sistemi Çöktü, Binlerce Çocuk Ortada",
    message: "Sayın Cumhurbaşkanım,\n\nKoruyucu aile teşviklerinin kaldırılmasıyla sistem tamamen çöktü. Binlerce koruyucu aile, artan maliyetler nedeniyle çocukları devlete iade etmeye başladı. Sevgi evleri ve yurtlarda kapasite kalmadı. Çocuklar sokaklarda kalma tehlikesiyle karşı karşıya. Acil bir model belirlemeliyiz.",
    choices: [
      {
        id: "koruyucu_aile_repeal_1_A",
        label: "Devasa Devlet Yetimhaneleri Kur (Bütçeyi Zorla): 90'lı yılların koğuş tipi devasa devlet yetimhanelerine geri dönelim ve dev bütçeler ayıralım.",
        nextEventId: "koruyucu_aile_yetimhane_2",
        effects: {
          budget: -35000000000,
          publicSupport: -5,
          socialTension: 5,
          authority: 10,
          gdpGrowth: -1,
          news: [{ title: "Koğuş Tipi Yetimhanelere Dönüş", message: "Devlet on binlerce çocuk için devasa yetimhaneler inşa etmeye başladı, eski travmalar geri dönüyor.", type: "warning" }]
        }
      },
      {
        id: "koruyucu_aile_repeal_1_B",
        label: "Çocukları Dini Vakıf ve Tarikat Yurtlarına Devret: Maliyetten kaçınmak için tüm çocukların bakımını ve denetimini protokollerle dini vakıflara bırakalım.",
        nextEventId: "koruyucu_aile_vakif_2",
        effects: {
          budget: 5000000000,
          socialTension: 15,
          publicSupport: -10,
          stability: -10,
          psychologyDelta: { politicalPolarization: 15 },
          news: [{ title: "Çocukların Bakımı Tarikatlara Emanet", message: "Devlet kimsesiz çocukların bakımını tamamen dini vakıf yurtlarına devretti.", type: "info" }]
        }
      },
      {
        id: "koruyucu_aile_repeal_1_C",
        label: "Yurtdışına Evlatlık Verilmesini Serbest Bırak (Döviz Getirisi): Çocukların uluslararası evlatlık olarak zengin Batılı ailelere verilmesinin önünü açalım ve işlem başı döviz alalım.",
        nextEventId: "koruyucu_aile_yurtdisi_2",
        effects: {
          reserves: 3,
          budget: 10000000000,
          publicSupport: -20,
          socialTension: 20,
          authority: -10,
          news: [{ title: "Kimsesiz Çocuklar İhraç Ediliyor", message: "Devlet, kimsesiz çocukları döviz karşılığı uluslararası ailelere evlatlık vermeye başladı.", type: "error" }]
        }
      }
    ]
  },

  "koruyucu_aile_yetimhane_2": {
    id: "koruyucu_aile_yetimhane_2",
    sender: "Emniyet Genel Müdürlüğü",
    subject: "Yetimhanelerde Şiddet ve Kapasite Aşımı Skandalları",
    message: "Sayın Cumhurbaşkanım,\n\nKoğuş tipi dev yetimhanelerde kapasitenin aşılması ve yetersiz personel nedeniyle şiddet olayları patlak verdi. Büyük çocukların küçükleri ezdiği, personelin yetersiz kalıp şiddete başvurduğu görüntüler medyaya sızdı. Halk sokaklara döküldü.",
    choices: [
      {
        id: "koruyucu_aile_yetimhane_2_A",
        label: "Askeri Disiplin ve Katı Kurallar Getir: Olayları durdurmak için yetimhanelere eski askerleri atayalım ve askeri okul disiplini uygulayalım.",
        nextEventId: "koruyucu_aile_askeri_3_end",
        effects: {
          authority: 20,
          socialTension: -5,
          publicSupport: -5,
          psychologyDelta: { generalHappiness: -10, stressLevel: 15 },
          news: [{ title: "Yetimhanelerde Kışla Düzeni", message: "Şiddet olaylarını bastırmak için kurumlarda sert askeri disipline geçildi.", type: "warning" }]
        }
      },
      {
        id: "koruyucu_aile_yetimhane_2_B",
        label: "Ek Vergi Koyup Daha Fazla Personel Al: Sorunu medeni yollarla çözmek için yeni 'Çocuk Bakım Vergisi' getirerek binlerce pedagog atayalım.",
        nextEventId: "koruyucu_aile_vergi_3_end",
        effects: {
          budget: 15000000000,
          inflation: 5,
          taxRatesDelta: { income: 3, corporate: 2 },
          publicSupport: -15,
          stability: 10,
          news: [{ title: "Maaşlara Yeni Kesinti: Çocuk Bakım Vergisi", message: "Yetimhaneleri düzeltmek için tüm maaşlardan yeni bir vergi kesilmeye başlandı.", type: "error" }]
        }
      },
      {
        id: "koruyucu_aile_yetimhane_2_C",
        label: "16 Yaşını Dolduranları Sokağa Sal (Kapasiteyi Boşalt): Kapasite sorununu çözmek için yaş sınırını düşürüp, 16 yaşına gelenleri hiçbir eğitim vermeden sokağa bırakalım.",
        nextEventId: "koruyucu_aile_sokak_3_end",
        effects: {
          budget: 10000000000,
          socialTension: 25,
          stability: -15,
          publicSupport: -20,
          gdpGrowth: -2,
          news: [{ title: "Çocuklar Sokağa Atıldı", message: "Devlet, 16 yaşına giren çocukları yetimhanelerden sokağa atmaya başladı. Suç oranları fırladı.", type: "error" }]
        }
      }
    ]
  },

  "koruyucu_aile_vakif_2": {
    id: "koruyucu_aile_vakif_2",
    sender: "Adalet Bakanlığı",
    subject: "Vakıf Yurtlarında İstismar ve Eğitim Dışı Skandallar İfşası",
    message: "Sayın Cumhurbaşkanım,\n\nÇocukların teslim edildiği vakıf yurtlarında çocuklara yönelik ağır istismar, şiddet ve zorla ideolojik/dini eğitim baskıları belgesellerle ifşa oldu. Türkiye ayağa kalktı. Milyonlarca insan vakıflara karşı öfke kusuyor.",
    choices: [
      {
        id: "koruyucu_aile_vakif_2_A",
        label: "Tüm Vakıf Yurtlarını Acilen Kapatıp Devlete Al: Geri adım atıp tüm çocukları derhal devlet korumasına alalım, sorumluları yargılayalım.",
        nextEventId: "koruyucu_aile_vakif_kapat_3_end",
        effects: {
          budget: -40000000000,
          publicSupport: 15,
          socialTension: -10,
          authority: 10,
          psychologyDelta: { trustInJustice: 20 },
          news: [{ title: "Devlet Vakıf Yurtlarına El Koydu", message: "Skandalların ardından tüm vakıf yurtları kapatıldı, çocuklar devlet yurduna taşındı.", type: "success" }]
        }
      },
      {
        id: "koruyucu_aile_vakif_2_B",
        label: "Sıkı Denetim ve Kameralı Takip Zorunluluğu Getir: Kapatmak yerine yurtların içine kameralar yerleştirip bakanlık müfettişleriyle 7/24 denetleyelim.",
        nextEventId: "koruyucu_aile_vakif_denetim_3_end",
        effects: {
          budget: -10000000000,
          stability: 10,
          publicSupport: 5,
          psychologyDelta: { politicalPolarization: 5 },
          news: [{ title: "Yurtlarda Biri Bizi Gözetliyor", message: "Vakıf yurtlarına getirilen sıkı takip sistemi olayları büyük ölçüde durdurdu.", type: "info" }]
        }
      },
      {
        id: "koruyucu_aile_vakif_2_C",
        label: "Vakıfları Savun ve Medyaya Yayın Yasağı Getir: 'Bir kereden bir şey olmaz' diyerek vakıflara arka çıkalım ve konuyu haber yapanlara hapis cezası getirelim.",
        nextEventId: "koruyucu_aile_sansur_3_end",
        effects: {
          authority: 25,
          socialTension: 40,
          publicSupport: -35,
          stability: -25,
          psychologyDelta: { politicalPolarization: 30, trustInJustice: -30 },
          news: [{ title: "İstismara Yayın Yasağı", message: "Hükümet skandalları örtbas etmek için medyaya devasa bir sansür ve tutuklama dalgası başlattı.", type: "error" }]
        }
      }
    ]
  },

  "koruyucu_aile_yurtdisi_2": {
    id: "koruyucu_aile_yurtdisi_2",
    sender: "Dışişleri Bakanlığı",
    subject: "Çocuk Satışı Skandalı ve Uluslararası Tepki",
    message: "Sayın Cumhurbaşkanım,\n\nDöviz karşılığı yurtdışına evlatlık verilen çocukların bazılarının suç örgütlerinin ve organ mafyalarının eline düştüğü, uluslararası insan hakları örgütleri tarafından raporlandı. Türkiye, 'çocuk ticareti yapan devlet' olarak kara listeye alınmak üzere.",
    choices: [
      {
        id: "koruyucu_aile_yurtdisi_2_A",
        label: "Anlaşmaları İptal Et ve Geri İste (Diplomatik Kriz): Süreci hemen durduralım ve gönderilen çocukları devlet gücüyle yabancı ailelerden geri isteyelim.",
        nextEventId: "koruyucu_aile_diplomatik_3_end",
        effects: {
          reserves: -5,
          socialTension: -5,
          publicSupport: 10,
          gdpGrowth: -3,
          news: [{ title: "Büyük Diplomatik Kriz", message: "Hükümetin yurtdışındaki çocukları geri istemesi, batılı devletlerle büyük bir yaptırım krizine yol açtı.", type: "warning" }]
        }
      },
      {
        id: "koruyucu_aile_yurtdisi_2_B",
        label: "Süreci Tamamen Yasallaştırıp Lisanslı Ajanslara Devret: Sorunları görmezden gelerek, bu ticareti yasal ve lisanslı kurumlar üzerinden resmileştirip vergilendirelim.",
        nextEventId: "koruyucu_aile_ajans_3_end",
        effects: {
          budget: 15000000000,
          inflation: 5,
          publicSupport: -25,
          stability: -15,
          socialTension: 20,
          news: [{ title: "Yasal Çocuk Ticareti Ajansları", message: "Türkiye, yasal ajanslar aracılığıyla çocuk ticaretini resmileştiren ilk ülke oldu. Vicdanlar yaralı.", type: "error" }]
        }
      },
      {
        id: "koruyucu_aile_yurtdisi_2_C",
        label: "İçerideki Fakir Ailelere Çocuk Başına Para Ver (Satışı İçerde Yap): Dış tepkilerden kaçmak için evlatlık sürecini içerideki fakirlere yönlendirelim, ailelere çocukları almaları için yüklü maaş bağlayalım.",
        nextEventId: "koruyucu_aile_para_dagit_3_end",
        effects: {
          budget: -50000000000,
          inflation: 15,
          gdpGrowth: 1,
          socialTension: 10,
          publicSupport: -5,
          news: [{ title: "Maaş İçin Evlatlık Patlaması", message: "Devletin çocuk başına bağladığı devasa maaş, sırf para için çocuk alan istismarcı aileler türetti.", type: "warning" }]
        }
      }
    ]
  },

  "koruyucu_aile_askeri_3_end": {
    id: "koruyucu_aile_askeri_3_end",
    sender: "Eğitim Raporu",
    subject: "Sonuç: Travmalı ve Öfkeli Bir Nesil",
    message: "Yetimhanelerde uygulanan askeri kışla disiplini görünürde şiddeti durdurdu ancak içeride duygusuz, sevgiden mahrum ve topluma öfkeli bir nesil yetiştirdi. Bu çocuklar 18 yaşına gelip sokağa çıktıklarında organize suç örgütlerinin bir numaralı tetikçisi olmaya başladılar.",
    choices: [
      {
        id: "koruyucu_aile_askeri_3_end_finish",
        label: "Sevgisizlik suçu doğurdu.",
        nextEventId: null,
        effects: {
          stability: -20,
          socialTension: 25,
          publicSupport: -10,
          psychologyDelta: { stressLevel: 20 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { socialTension: 2, stability: -1 }
          }],
          news: [{ title: "Tetikçi Fabrikası: Yetimhaneler", message: "Askeri disiplinle büyüyen kimsesiz çocuklar yeraltı dünyasının yeni askerleri haline geldi.", type: "error" }]
        }
      }
    ]
  },

  "koruyucu_aile_vergi_3_end": {
    id: "koruyucu_aile_vergi_3_end",
    sender: "Ekonomi Bakanlığı",
    subject: "Sonuç: Ağır Vergi Yükü ve Orta Sınıfın Çöküşü",
    message: "Yetimhaneleri insani standartlara ulaştırmak için alınan yeni vergiler, zaten zor durumda olan orta sınıfın belini tamamen kırdı. Kalite arttı ancak ülke ekonomisinde ciddi bir satın alma gücü düşüşü yaşandı.",
    choices: [
      {
        id: "koruyucu_aile_vergi_3_end_finish",
        label: "İnsani çözümün ekonomik faturası çok ağır oldu.",
        nextEventId: null,
        effects: {
          gdpGrowth: -4,
          inflation: 5,
          publicSupport: -20,
          psychologyDelta: { generalHappiness: -15 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { gdpGrowth: -0.5, inflation: 1 }
          }],
          news: [{ title: "Vergiler Altında Ezilen Halk", message: "Yetimhaneleri fonlamak için getirilen ek vergiler halkı yoksulluğa sürüklüyor.", type: "warning" }]
        }
      }
    ]
  },

  "koruyucu_aile_sokak_3_end": {
    id: "koruyucu_aile_sokak_3_end",
    sender: "İstihbarat Raporu",
    subject: "Sonuç: Sokak Çeteleri ve Kaos",
    message: "16 yaşında hiçbir meslek ve eğitim almadan sokağa atılan on binlerce çocuk büyükşehirlerde devasa gasp ve hırsızlık çeteleri kurdu. Geceleri sokağa çıkmak imkansız hale geldi, güvenlik çöktü.",
    choices: [
      {
        id: "koruyucu_aile_sokak_3_end_finish",
        label: "Bütçe tasarrufu, sokaklarda kan akmasına neden oldu.",
        nextEventId: null,
        effects: {
          socialTension: 35,
          stability: -30,
          authority: -25,
          publicSupport: -30,
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { socialTension: 3, stability: -2 }
          }],
          news: [{ title: "Çete Savaşları Sokakları Esir Aldı", message: "Sokağa atılan kimsesiz çocuklar şehirlerde terör estiriyor.", type: "error" }]
        }
      }
    ]
  },

  "koruyucu_aile_vakif_kapat_3_end": {
    id: "koruyucu_aile_vakif_kapat_3_end",
    sender: "Maliye Bakanlığı",
    subject: "Sonuç: Adalet Yerini Buldu, Bütçe Delindi",
    message: "Tüm çocukların devlete geri alınması büyük bir bütçe kara deliği yarattı ancak toplumun vicdanı rahatladı. İstismarcılar cezalandırıldı. Laiklik ve adalet vurgusu güçlendi.",
    choices: [
      {
        id: "koruyucu_aile_vakif_kapat_3_end_finish",
        label: "Ekonomik bedel ödendi, ahlaki çöküş engellendi.",
        nextEventId: null,
        effects: {
          budget: -30000000000,
          inflation: 5,
          stability: 20,
          psychologyDelta: { trustInJustice: 15, generalHappiness: 10 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { budget: -1000000000, stability: 1 }
          }],
          news: [{ title: "Vicdanlar Rahat, Kasalar Boş", message: "Devlet çocuklarına sahip çıktı, ancak bunun ekonomik faturası ağır oldu.", type: "info" }]
        }
      }
    ]
  },

  "koruyucu_aile_vakif_denetim_3_end": {
    id: "koruyucu_aile_vakif_denetim_3_end",
    sender: "Sosyoloji Raporu",
    subject: "Sonuç: İsteksiz Vakıflar ve Gizli Baskılar",
    message: "Kameralı denetim açık şiddeti bitirdi ancak vakıflar bu durumdan çok rahatsız oldu. Psikolojik baskı, kamera olmayan kör noktalarda devam ediyor. Sorun tamamen çözülmedi, sadece halının altına süpürüldü.",
    choices: [
      {
        id: "koruyucu_aile_vakif_denetim_3_end_finish",
        label: "Dostlar alışverişte görsün denetimi.",
        nextEventId: null,
        effects: {
          socialTension: 10,
          publicSupport: -5,
          psychologyDelta: { stressLevel: 5 },
          gradualEffectsDelta: [{
             durationMonths: 6,
             effects: { socialTension: 1, publicSupport: -1 }
          }],
          news: [{ title: "Yurtlarda Görüntü Var Ses Yok", message: "Kameralı denetime rağmen vakıf yurtlarında çocuklara yönelik gizli baskılar sürüyor.", type: "warning" }]
        }
      }
    ]
  },

  "koruyucu_aile_sansur_3_end": {
    id: "koruyucu_aile_sansur_3_end",
    sender: "İstihbarat Raporu",
    subject: "Sonuç: Otoriterleşme ve Patlama Noktası",
    message: "Sansür ve hapis cezalarıyla skandalların üstü örtüldü ancak toplumun öfkesi yeraltına indi. İnsanlar hükümete karşı derin bir nefret besliyor. Ülke her an büyük bir halk isyanına gebeyken uluslararası alanda yalnızlaştık.",
    choices: [
      {
        id: "koruyucu_aile_sansur_3_end_finish",
        label: "Baskı rejimi karanlık bir gelecek hazırladı.",
        nextEventId: null,
        effects: {
          socialTension: 45,
          stability: -40,
          authority: 25,
          publicSupport: -40,
          gdpGrowth: -5,
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { socialTension: 3, stability: -3, publicSupport: -2 }
          }],
          news: [{ title: "Derin Sessizlik ve Öfke", message: "Yayın yasağı ve tutuklamalarla toplum susturuldu, ancak büyük bir fırtına yaklaşıyor.", type: "error" }]
        }
      }
    ]
  },

  "koruyucu_aile_diplomatik_3_end": {
    id: "koruyucu_aile_diplomatik_3_end",
    sender: "Dışişleri Bakanlığı",
    subject: "Sonuç: Ambargo ve Ekonomik Daralma",
    message: "Batılı devletler, Türkiye'nin evlat edinilmiş çocukları devlet gücüyle geri istemesini 'Uluslararası hukukun ihlali' sayarak ağır ekonomik yaptırımlar uyguladı. İhracat durdu, ekonomi büyük darbe aldı.",
    choices: [
      {
        id: "koruyucu_aile_diplomatik_3_end_finish",
        label: "Çocuklarımızı geri aldık ama ülke fakirleşti.",
        nextEventId: null,
        effects: {
          gdpGrowth: -8,
          reserves: -10,
          inflation: 20,
          unemployment: 5,
          publicSupport: 15,
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { gdpGrowth: -1, unemployment: 1, reserves: -1 }
          }],
          news: [{ title: "Çocuklar Geri Döndü, Ekonomi Çöktü", message: "Yaptırımlar nedeniyle ekonomi durma noktasına gelse de halkın milli gururu okşandı.", type: "warning" }]
        }
      }
    ]
  },

  "koruyucu_aile_ajans_3_end": {
    id: "koruyucu_aile_ajans_3_end",
    sender: "Sosyoloji Raporu",
    subject: "Sonuç: Ülkenin Utanç Lekesi",
    message: "Yasallaşan çocuk satışı sayesinde hazine doldu ancak Türkiye dünyada insan ticaretiyle anılan bir ülke haline geldi. Toplumdaki ahlaki çürüme zirveye ulaştı, milli gurur tamamen ayaklar altında.",
    choices: [
      {
        id: "koruyucu_aile_ajans_3_end_finish",
        label: "Döviz için insanlığımızı sattık.",
        nextEventId: null,
        effects: {
          socialTension: 35,
          publicSupport: -45,
          stability: -25,
          psychologyDelta: { generalHappiness: -30, trustInJustice: -40 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { socialTension: 2, psychologyDelta: { generalHappiness: -2 } }
          }],
          news: [{ title: "Satılık Çocuklar", message: "Ülkenin resmi kurumları üzerinden çocuk ticaretinin yapılması toplumu derin bir depresyona soktu.", type: "error" }]
        }
      }
    ]
  },

  "koruyucu_aile_para_dagit_3_end": {
    id: "koruyucu_aile_para_dagit_3_end",
    sender: "İçişleri Bakanlığı",
    subject: "Sonuç: İstismar ve Parçalanan Hayatlar",
    message: "Sırf devletten yüklü maaş almak için çocuk evlat edinen eğitimsiz aileler, o çocukları köle gibi çalıştırmaya, dilendirmeye ve istismar etmeye başladı. Sokaklar dilendirilen sahte 'evlatlık' çocuklarla doldu.",
    choices: [
      {
        id: "koruyucu_aile_para_dagit_3_end_finish",
        label: "Maaş tuzağı çocukları cehenneme sürükledi.",
        nextEventId: null,
        effects: {
          socialTension: 40,
          stability: -20,
          publicSupport: -30,
          psychologyDelta: { stressLevel: 25 },
          budget: -60000000000,
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { socialTension: 2, budget: -2000000000 }
          }],
          news: [{ title: "Evlatlık Değil Köle", message: "Para için evlat edinilen çocuklar sokaklarda mendil satmaya ve dilenmeye zorlanıyor.", type: "error" }]
        }
      }
    ]
  }
};

let content = fs.readFileSync('./src/data/crisisEvents.ts', 'utf8');

let eventsString = Object.entries(events).map(([key, val]) => {
  return `  "${key}": ${JSON.stringify(val, null, 4)}`;
}).join(',\n');

content = content.replace(/};\s*$/, `,\n${eventsString}\n};`);

fs.writeFileSync('./src/data/crisisEvents.ts', content);
console.log('Done injecting koruyucu aile events');
