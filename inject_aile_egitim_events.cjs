const fs = require('fs');

const events = {
  "aile_egitim_repeal_1": {
    id: "aile_egitim_repeal_1",
    sender: "Aile ve Sosyal Hizmetler Bakanlığı",
    subject: "Kriz: Aile Danışmanlıkları Kapatıldı, Boşanmalar Patladı",
    message: "Sayın Cumhurbaşkanım,\n\nAile Eğitim ve Danışmanlık hizmetlerinin kaldırılmasıyla birlikte, sorun yaşayan çiftlerin başvurabileceği ücretsiz merkezler kapandı. Aile içi geçimsizlikler doğrudan mahkemelere taşınıyor. Boşanma oranlarında ani bir patlama yaşanırken, aile içi şiddet ihbarlarında da ciddi bir artış rapor edildi. Toplumun temel yapı taşı sarsılıyor!",
    choices: [
      {
        id: "aile_egitim_repeal_1_A",
        label: "Boşanmayı Zorlaştır: Boşanma davaları açılmadan önce zorunlu ve yüksek ücretli bir 'arabuluculuk' sistemi getirelim, dava sürelerini yıllara yayalım.",
        nextEventId: "aile_arabulu_2",
        effects: {
          stability: -5,
          socialTension: 5,
          authority: 5,
          publicSupport: -2,
          news: [{ title: "Boşanmak Artık Hayal!", message: "Getirilen zorunlu arabuluculuk sistemi ve uzatılan dava süreleri evlilikleri fiilen zorunlu hale getirdi.", type: "warning" }]
        }
      },
      {
        id: "aile_egitim_repeal_1_B",
        label: "Şiddete Karşı Ağır Ceza: Aile içi şiddet vakalarında cezaları iki katına çıkaralım ve polis müdahale yetkilerini olağanüstü genişletelim.",
        nextEventId: "aile_siddet_ceza_2",
        effects: {
          authority: 10,
          socialTension: -5,
          budget: -5000000000,
          publicSupport: 3,
          news: [{ title: "Aile İçi Şiddete Sıfır Tolerans", message: "Polis yetkileri genişletildi, aile içi şiddet faillerine acımasız cezalar yolda.", type: "info" }]
        }
      },
      {
        id: "aile_egitim_repeal_1_C",
        label: "Özelleştirilmiş Psikolojik Destek: Devlet yerine özel psikiyatri ve terapi kliniklerine vergi indirimi sağlayıp, halkı buralara yönlendirelim.",
        nextEventId: "aile_ozel_terapi_2",
        effects: {
          budget: -10000000000,
          gdpGrowth: 1,
          taxRatesDelta: { income: -1 },
          socialTension: 5,
          news: [{ title: "Terapiler Artık Özel Sektörde", message: "Devletin çekildiği aile danışmanlığı alanında özel klinikler pıtrak gibi çoğalıyor.", type: "info" }]
        }
      }
    ]
  },

  "aile_arabulu_2": {
    id: "aile_arabulu_2",
    sender: "Adalet Bakanlığı",
    subject: "Evlilik Hapsi ve Kayıtdışı Yaşamlar",
    message: "Sayın Cumhurbaşkanım,\n\nZorunlu arabuluculuk ve uzatılan dava süreleri resmi boşanmaları durdurdu. Ancak insanlar kağıt üzerinde evli kalarak fiilen ayrı yaşamaya başladı. Miras, nafaka ve velayet konularında devasa bir yasal karmaşa doğdu. Çaresiz kalan ve ayrılamayan çiftler arasında cinayet vakalarında ürkütücü bir artış var.",
    choices: [
      {
        id: "aile_arabulu_2_A",
        label: "Dini Nikah Düzenlemesi: Sadece dini nikahla yaşamayı serbest bırakıp, resmi nikah şartını esnetelim. İsteyen istediği gibi yaşasın.",
        nextEventId: "aile_dini_nikah_3_end",
        effects: {
          stability: -10,
          socialTension: 15,
          publicSupport: -5,
          authority: -5,
          news: [{ title: "Resmi Nikah Zorunluluğu Kalkıyor mu?", message: "Hükümetin dini nikahı yasal bir alternatif olarak sunması laiklik tartışmalarını alevlendirdi.", type: "error" }]
        }
      },
      {
        id: "aile_arabulu_2_B",
        label: "Kadın Sığınma Evleri Seferberliği: Bütçeyi sığınma evlerine akıtarak evden kaçmak zorunda kalan eşlere devasa barınma imkanları sağlayalım.",
        nextEventId: "aile_siginma_3_end",
        effects: {
          budget: -40000000000,
          socialTension: -5,
          publicSupport: 5,
          news: [{ title: "Her Mahalleye Bir Sığınma Evi", message: "Artan aile içi gerilimler sonrası devlet sığınma evlerine milyarlarca lira bütçe ayırdı.", type: "info" }]
        }
      },
      {
        id: "aile_arabulu_2_C",
        label: "Sosyal Yardımları Kes: Ayrı yaşayan ama boşanmamış çiftlerin tüm devlet yardımlarını keserek onları yeniden bir araya gelmeye zorlayalım.",
        nextEventId: "aile_yardim_kes_3_end",
        effects: {
          budget: 15000000000,
          socialTension: 20,
          publicSupport: -15,
          authority: 5,
          news: [{ title: "Ayrı Yaşayana Yardım Yok!", message: "Boşanmadan ayrı yaşayan çiftlerin sosyal yardımları tek kalemde kesildi, yoksulluk derinleşiyor.", type: "warning" }]
        }
      }
    ]
  },

  "aile_siddet_ceza_2": {
    id: "aile_siddet_ceza_2",
    sender: "İçişleri Bakanlığı",
    subject: "Cezaevleri Doldu, Hukuk Tıkandı",
    message: "Sayın Cumhurbaşkanım,\n\nAile içi şiddete yönelik acımasız cezalar ve genişletilen polis yetkileri, hapishanelerin tamamen dolmasına yol açtı. Asılsız ihbarlarla binlerce kişi aylarca tutuklu kalıyor. Ceza infaz sistemi kilitlendi. Adalet sistemi iflasın eşiğinde.",
    choices: [
      {
        id: "aile_siddet_ceza_2_A",
        label: "Yeni Mega Hapishaneler İnşa Et: Cezaevi kapasitesini devasa bir bütçeyle acilen iki katına çıkaralım.",
        nextEventId: "aile_mega_hapis_3_end",
        effects: {
          budget: -60000000000,
          authority: 10,
          stability: -5,
          news: [{ title: "Mega Hapishane Projeleri", message: "Adalet Bakanlığı yurdun dört bir yanına devasa yeni cezaevleri inşa ediyor.", type: "warning" }]
        }
      },
      {
        id: "aile_siddet_ceza_2_B",
        label: "Genel Af İlan Et: Aile içi şiddet hariç diğer hafif suçluları affedip hapishaneleri boşaltalım.",
        nextEventId: "aile_genel_af_3_end",
        effects: {
          stability: -20,
          socialTension: 25,
          authority: -15,
          publicSupport: 5,
          news: [{ title: "Hapishaneler Boşalıyor", message: "Hükümetin sürpriz genel af kararı sonrası binlerce mahkum sokaklara döndü.", type: "error" }]
        }
      },
      {
        id: "aile_siddet_ceza_2_C",
        label: "Polis Yetkilerini Geri Al: Geleneksel sisteme dönüp, şiddet vakalarını yeniden 'aile içi mesele' olarak görüp devlet müdahalesini sıfırlayalım.",
        nextEventId: "aile_polis_geri_al_3_end",
        effects: {
          socialTension: 15,
          authority: -10,
          publicSupport: -10,
          countryRelations: { eu: -10 },
          news: [{ title: "Polis Aile İçi Olaylara Karışmayacak", message: "Yeni genelge ile aile içi kavgalarda polisin yetkileri büyük oranda tırpanlandı.", type: "error" }]
        }
      }
    ]
  },

  "aile_ozel_terapi_2": {
    id: "aile_ozel_terapi_2",
    sender: "Sağlık Bakanlığı",
    subject: "Terapi Karaborsası ve Toplumsal Çöküş",
    message: "Sayın Cumhurbaşkanım,\n\nÖzel kliniklere verilen teşvikler elit bir terapi piyasası oluşturdu. Zenginler sorunlarını çözerken, asgari ücretli halk terapi alamıyor. Yoksul mahallelerde uyuşturucu, şiddet ve intihar oranları dehşet verici boyutlara ulaştı. Toplum açıkça sınıf bazlı bir travma yaşıyor.",
    choices: [
      {
        id: "aile_ozel_terapi_2_A",
        label: "Yoksullara Antidepresan Yardımı: Sorunu çözemiyoruz ama uyuşturabiliriz. Dar gelirlilere ücretsiz, reçetesiz hafif antidepresan dağıtalım.",
        nextEventId: "aile_antidepresan_3_end",
        effects: {
          budget: -20000000000,
          socialTension: -10,
          stability: -10,
          publicSupport: 2,
          news: [{ title: "Toplumsal Uyuşturma", message: "Yoksul kesimlere bedava antidepresan dağıtımı başladı, ilaç tüketimi rekor kırıyor.", type: "warning" }]
        }
      },
      {
        id: "aile_ozel_terapi_2_B",
        label: "Mahalle Bekçilerine Sosyal Yetki: Polisten ziyade bekçilere aile içi olaylara müdahale ve 'mahalle abiliği' yapma yetkisi verelim.",
        nextEventId: "aile_bekci_3_end",
        effects: {
          authority: 15,
          socialTension: 15,
          publicSupport: -5,
          news: [{ title: "Bekçiler Ahlak Polisi mi Oluyor?", message: "Mahalle bekçilerine ailevi meselelere müdahale yetkisi verilmesi büyük tepki çekti.", type: "error" }]
        }
      },
      {
        id: "aile_ozel_terapi_2_C",
        label: "Ruh Sağlığı Vergisi: Zenginlerin özel terapilerinden fahiş bir 'Ruh Sağlığı Vergisi' alıp, bu parayla devlet hastanelerine psikiyatrist dolduralım.",
        nextEventId: "aile_ruh_vergisi_3_end",
        effects: {
          taxRatesDelta: { income: 2 },
          budget: 30000000000,
          socialTension: -5,
          publicSupport: 5,
          news: [{ title: "Terapilere Lüks Vergisi", message: "Özel psikolojik danışmanlık hizmetlerine devasa ek vergiler getirildi.", type: "info" }]
        }
      }
    ]
  },

  "aile_dini_nikah_3_end": {
    id: "aile_dini_nikah_3_end",
    sender: "İçişleri Bakanlığı Raporu",
    subject: "Sonuç: Çoklu Hukuk ve Parçalanmış Toplum",
    message: "Resmi nikahın fiilen önemsizleşmesiyle ülkede çoklu hukuk sistemi oluştu. Laik aile yapısı tamamen sarsıldı. Miras ve velayet davaları arap saçına dönerken, muhafazakar kesimin iktidara desteği arttı ancak ülkenin batısı sisteme isyan ediyor.",
    choices: [
      {
        id: "aile_dini_nikah_3_end_finish",
        label: "Toplumsal sözleşme onulmaz bir yara aldı.",
        nextEventId: null,
        effects: {
          stability: -15,
          socialTension: 20,
          publicSupport: -10,
          news: [{ title: "Laik Hukuk Devleti Çatırdıyor", message: "Resmi nikahın işlevini yitirmesi medeni kanunun fiilen sonu olarak yorumlanıyor.", type: "error" }]
        }
      }
    ]
  },

  "aile_siginma_3_end": {
    id: "aile_siginma_3_end",
    sender: "Bütçe Dairesi Başkanlığı",
    subject: "Sonuç: Biten Bütçe ve Çözümsüzlük",
    message: "Kadın sığınma evlerine akıtılan devasa bütçeler hazinede kara delik yarattı. Sorunun kaynağı çözülmediği için her gün binlerce yeni kadın evden kaçarak devlete sığınıyor. Sistem bu yükü taşıyamaz hale geldi.",
    choices: [
      {
        id: "aile_siginma_3_end_finish",
        label: "Bütçe çöktü, barınma krizde.",
        nextEventId: null,
        effects: {
          budget: -50000000000,
          stability: -5,
          socialTension: 5,
          news: [{ title: "Sığınma Evleri Taştı", message: "Devletin açtığı binlerce yeni sığınma evi talebe yetişemiyor, bütçe alarm veriyor.", type: "warning" }]
        }
      }
    ]
  },

  "aile_yardim_kes_3_end": {
    id: "aile_yardim_kes_3_end",
    sender: "Emniyet Genel Müdürlüğü",
    subject: "Sonuç: Yoksulluk ve Suç Patlaması",
    message: "Sosyal yardımları kesilen aileler birleşmek yerine tamamen dağıldı. Sefalete sürüklenen yoksullar hayatta kalmak için hırsızlık, gasp ve yasadışı işlere yöneldi. Sokaklarda güvenlik kalmadı.",
    choices: [
      {
        id: "aile_yardim_kes_3_end_finish",
        label: "Yoksulluk suçu, suç da kaosu getirdi.",
        nextEventId: null,
        effects: {
          socialTension: 30,
          stability: -20,
          publicSupport: -20,
          news: [{ title: "Açlık Suçu Körükledi", message: "Yardımları kesilen yoksul kesimler suça yöneldi, asayiş olaylarında rekor artış var.", type: "error" }]
        }
      }
    ]
  },

  "aile_mega_hapis_3_end": {
    id: "aile_mega_hapis_3_end",
    sender: "Ekonomi Bakanlığı",
    subject: "Sonuç: Beton ve Demir Ülkesi",
    message: "Milyarlarca liralık kaynak eğitime veya sağlığa değil cezaevi inşaatlarına aktarıldı. Türkiye nüfusuna oranla en fazla hapishanesi olan ülke konumuna geldi. Ekonomi daralırken otoriterleşme zirveye çıktı.",
    choices: [
      {
        id: "aile_mega_hapis_3_end_finish",
        label: "Ülke devasa bir açık hava hapishanesine dönüştü.",
        nextEventId: null,
        effects: {
          budget: -70000000000,
          authority: 20,
          gdpGrowth: -2,
          stability: 5,
          news: [{ title: "Hapishane Ekonomisi", message: "Türkiye'nin en büyük yatırım kalemi mega cezaevleri oldu.", type: "info" }]
        }
      }
    ]
  },

  "aile_genel_af_3_end": {
    id: "aile_genel_af_3_end",
    sender: "İçişleri Bakanlığı",
    subject: "Sonuç: Sokaklarda Terör",
    message: "Af ile serbest kalan yüzbinlerce hükümlü iş bulamayınca hızla eski suçlarına geri döndü. Sokaklarda gasp, hırsızlık ve mafya hesaplaşmaları gündelik hale geldi. Halk devletin korumasına olan inancını tamamen yitirdi.",
    choices: [
      {
        id: "aile_genel_af_3_end_finish",
        label: "Kamu düzeni tamamen çöktü.",
        nextEventId: null,
        effects: {
          stability: -30,
          socialTension: 35,
          publicSupport: -25,
          authority: -20,
          news: [{ title: "Af Kabusa Döndü", message: "Salıverilen mahkumlar suç oranlarını patlattı, vatandaş can derdinde.", type: "error" }]
        }
      }
    ]
  },

  "aile_polis_geri_al_3_end": {
    id: "aile_polis_geri_al_3_end",
    sender: "Avrupa İnsan Hakları Mahkemesi",
    subject: "Sonuç: Uluslararası İzolasyon",
    message: "Devletin aile içi şiddete göz yumması uluslararası arenada infial yarattı. Türkiye insan hakları kara listesine alındı, Avrupa Birliği ve ABD ciddi ambargolar uygulamaya başladı. Otoritemiz sarsıldı.",
    choices: [
      {
        id: "aile_polis_geri_al_3_end_finish",
        label: "Ülke dünya genelinde izole edildi.",
        nextEventId: null,
        effects: {
          countryRelations: { eu: -30, usa: -20 },
          stability: -10,
          socialTension: 10,
          authority: -10,
          news: [{ title: "Türkiye'ye Şiddet Ambargosu", message: "Aile içi şiddete müdahalesizlik politikası Batı dünyasından ağır ambargolar getirdi.", type: "error" }]
        }
      }
    ]
  },

  "aile_antidepresan_3_end": {
    id: "aile_antidepresan_3_end",
    sender: "Sağlık Bakanlığı",
    subject: "Sonuç: Zombi Toplum",
    message: "Dağıtılan ücretsiz antidepresanlar toplumsal şiddeti azalttı ancak iş gücü verimliliğini de sıfırladı. Uyuşturulmuş bir zombi toplumu ortaya çıktı. Ülkenin üretim kapasitesi çökerken uluslararası ilaç firmaları milyarlarca dolar kazandı.",
    choices: [
      {
        id: "aile_antidepresan_3_end_finish",
        label: "Toplum uyuştu, üretim bitti.",
        nextEventId: null,
        effects: {
          gdpGrowth: -3,
          stability: 10,
          socialTension: -20,
          publicSupport: 5,
          news: [{ title: "Uyuyan Ülke", message: "Milyonlarca kişinin antidepresan bağımlısı olması ekonomide verimliliği çökertti.", type: "warning" }]
        }
      }
    ]
  },

  "aile_bekci_3_end": {
    id: "aile_bekci_3_end",
    sender: "İçişleri Bakanlığı",
    subject: "Sonuç: Mahalle Derebeylikleri",
    message: "Sosyal yetki verilen bekçiler kendi mahallelerinde küçük derebeylikler kurdu. Giyim kuşamdan özel hayata kadar halkın her şeyine karışan bir 'ahlak polisi' gücü oluştu. Laik kesimler ülkeyi terk etmeye başladı.",
    choices: [
      {
        id: "aile_bekci_3_end_finish",
        label: "Sokaklarda otoriter ahlak devri.",
        nextEventId: null,
        effects: {
          socialTension: 25,
          authority: 15,
          publicSupport: -15,
          stability: -10,
          news: [{ title: "Bekçilerin Mahalle Terörü", message: "Geniş yetkili mahalle bekçilerinin keyfi ahlak denetimleri büyük infial yaratıyor.", type: "error" }]
        }
      }
    ]
  },

  "aile_ruh_vergisi_3_end": {
    id: "aile_ruh_vergisi_3_end",
    sender: "Maliye Bakanlığı",
    subject: "Sonuç: Karaborsa ve Fişleme",
    message: "Ruh Sağlığı Vergisi nedeniyle tüm terapi sektörü yeraltına indi. İnsanlar psikolojik destek aldıklarını devletten gizliyor. Ruh sağlığı hizmeti karaborsaya düşerken, vergiden umulan gelir de elde edilemedi.",
    choices: [
      {
        id: "aile_ruh_vergisi_3_end_finish",
        label: "Sistem yeraltına indi, kriz derinleşti.",
        nextEventId: null,
        effects: {
          budget: -10000000000,
          socialTension: 10,
          stability: -5,
          news: [{ title: "Merdiven Altı Terapiler", message: "Ağır vergiler psikolojik desteği karaborsaya ve yasadışı merdiven altı kliniklere itti.", type: "warning" }]
        }
      }
    ]
  }
};

let content = fs.readFileSync('src/data/crisisEvents.ts', 'utf8');

let eventsString = Object.entries(events).map(([key, val]) => {
  return `  "${key}": ${JSON.stringify(val, null, 4)}`;
}).join(',\n');

content = content.replace(/};\s*$/, `,\n${eventsString}\n};`);

fs.writeFileSync('src/data/crisisEvents.ts', content);
console.log('Done injecting aile egitimi events');
