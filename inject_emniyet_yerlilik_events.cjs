const fs = require('fs');

const events = {
  "po_10_repeal_1": {
    id: "po_10_repeal_1",
    sender: "İçişleri Bakanlığı",
    subject: "Kriz: Emniyet Teçhizatında Dışa Bağımlılık ve Döviz Krizi",
    message: "Sayın Cumhurbaşkanım,\n\nEmniyet teşkilatının yerli araç ve telsiz/silah kullanımından vazgeçilip yabancı menşeli lüks ekipman alımına dönülmesiyle birlikte maliyetler döviz kuru üzerinden astronomik rakamlara ulaştı. Satıcı yabancı ülkeler kota uygulamaya başladı. Emniyetin araç, çelik yelek ve mühimmat stoku eriyor. Polislerimiz sahada araçsız kalmak üzere.",
    choices: [
      {
        id: "po_10_repeal_1_A",
        label: "İthalatı Sürdür ve Bütçeyi Artır (Borçlan): Yabancı alımlara ne pahasına olursa olsun devam edelim, hazineden emniyete milyarlarca lira ek döviz ödeneği çıkaralım.",
        nextEventId: "po10_ithalat_devam_2",
        effects: {
          budget: -40000000000,
          reserves: -5,
          publicSupport: 2,
          authority: 5,
          inflation: 5,
          news: [{ title: "Polise Lüks İthal Araçlar", message: "Emniyete alınan yabancı menşeli lüks devriye araçları büyük bir döviz çıkışına neden oldu.", type: "warning" }]
        }
      },
      {
        id: "po_10_repeal_1_B",
        label: "Sahada Ekipman Küçülmesine Git (Araçları Çek): Bütçemiz yok. Polislerin motorlu devriye araçlarını garaja çekelim, tamamen yaya devriyeye geçip yakıttan ve araçtan tasarruf edelim.",
        nextEventId: "po10_yaya_devriye_2",
        effects: {
          budget: 15000000000,
          authority: -10,
          socialTension: 15,
          stability: -10,
          publicSupport: -10,
          news: [{ title: "Polis Artık Yürüyerek Devriyede", message: "Tasarruf tedbirleri kapsamında polis araçları garaja çekildi, asayiş olaylarına müdahale süreleri çok uzadı.", type: "error" }]
        }
      },
      {
        id: "po_10_repeal_1_C",
        label: "Doğu Blokundan Ucuz ve Kalitesiz Alım Yap: Batılı şirketlerin pahalı teçhizatları yerine Asya pazarından siber güvenliği tartışmalı, ucuz ve kopya teknolojiler alalım.",
        nextEventId: "po10_dogu_bloku_2",
        effects: {
          budget: -10000000000,
          authority: 5,
          publicSupport: -5,
          reserves: -2,
          news: [{ title: "Emniyette Ucuz Asya Teknolojisi", message: "Polis teşkilatının iletişim ağı tamamen ucuz ve güvensiz Asya malı cihazlarla değiştirildi.", type: "info" }]
        }
      }
    ]
  },

  "po10_ithalat_devam_2": {
    id: "po10_ithalat_devam_2",
    sender: "Emniyet İstihbarat",
    subject: "Yedek Parça Ambargosu ve Kilitlenen Araçlar",
    message: "Sayın Cumhurbaşkanım,\n\nMilyarlarca dolar ödeyerek aldığımız yabancı polis araçları ve gelişmiş iletişim teknolojilerine, satıcı ülkeler 'insan hakları ihlalleri' gerekçesiyle yedek parça ve yazılım güncelleme ambargosu başlattı. Aldığımız devasa zırhlı araçlar yazılım kilidiyle uzaktan durduruldu, çalışmaz haldeler.",
    choices: [
      {
        id: "po10_ithalat_devam_2_A",
        label: "Gizli Karaborsadan Yedek Parça Al (Yüksek Maliyet): Ambargoyu delmek için aracı paravan şirketler üzerinden fahiş fiyatlarla yazılım kırmak için korsan ve yedek parça getirtelim.",
        nextEventId: "po10_karaborsa_3_end",
        effects: {
          budget: -35000000000,
          reserves: -4,
          authority: -5,
          stability: -5,
          news: [{ title: "Emniyet Karaborsaya Düştü", message: "Devlet, kendi polis araçlarını çalıştırabilmek için karaborsadan fahiş fiyatla yazılım satın alıyor.", type: "error" }]
        }
      },
      {
        id: "po10_ithalat_devam_2_B",
        label: "Ambargocu Şirketlerin Ülkedeki Varlıklarına El Koy: Madem bize parça vermiyorlar, bu şirketlerin Türkiye'deki tüm fabrikalarına ve banka hesaplarına kayyum atayıp el koyalım.",
        nextEventId: "po10_elkoyma_3_end",
        effects: {
          authority: 25,
          publicSupport: 15,
          gdpGrowth: -5,
          reserves: -10,
          stability: -15,
          psychologyDelta: { politicalPolarization: 10 },
          news: [{ title: "Yabancı Şirketlere Operasyon", message: "Polis teçhizatına ambargo koyan şirketlerin ülkedeki varlıklarına devlet tarafından el konuldu, yatırımcılar kaçıyor.", type: "warning" }]
        }
      },
      {
        id: "po10_ithalat_devam_2_C",
        label: "Araçları Hurdaya Çıkar ve Yeni Vergilerle Telafi Et: Çalışmayan milyarlık teçhizatları hurdaya ayıralım. Ortaya çıkan devasa zararı karşılamak için Özel Tüketim Vergisi'ni (ÖTV) artıralım.",
        nextEventId: "po10_vergi_3_end",
        effects: {
          taxRatesDelta: { ozt: 5 },
          budget: 20000000000,
          inflation: 10,
          publicSupport: -25,
          authority: -10,
          news: [{ title: "Polisin Faturası Halka Kesildi: ÖTV'ye Dev Zam", message: "Hükümet, çalışmayan polis araçlarının zararını çıkarmak için araç ve teknoloji ÖTV'sine büyük zam yaptı.", type: "error" }]
        }
      }
    ]
  },

  "po10_yaya_devriye_2": {
    id: "po10_yaya_devriye_2",
    sender: "Emniyet Genel Müdürlüğü",
    subject: "Suç Çetelerinin Sokakları Ele Geçirmesi",
    message: "Sayın Cumhurbaşkanım,\n\nPolisin devriye araçlarını garaja çekip yaya devriyeye dönmesinin ardından sokaklar, ağır silahlı uyuşturucu kartellerinin ve mafya gruplarının kontrolüne geçti. Polisler yaya olarak bu zırhlı çetelere yetişemiyor. Birçok mahallede çeteler kendi 'vergi'lerini toplamaya başladı, güvenlik tamamen çöktü.",
    choices: [
      {
        id: "po10_yaya_devriye_2_A",
        label: "Özel Güvenlik Şirketlerini Serbest Bırak (Paralı Askerler): Devlet yetemiyorsa, zengin mahalleler ve büyük şirketlerin kendi silahlı milislerini (özel güvenlik) kurmalarına izin verelim.",
        nextEventId: "po10_ozel_guvenlik_3_end",
        effects: {
          stability: -25,
          authority: -25,
          socialTension: 20,
          gdpGrowth: 2,
          publicSupport: -15,
          news: [{ title: "Zenginlere Özel Ordu İzni", message: "Devlet güvenliği sağlayamayınca zengin siteler kendi silahlı özel güvenlik birimlerini kurdu. Eşitsizlik zirvede.", type: "warning" }]
        }
      },
      {
        id: "po10_yaya_devriye_2_B",
        label: "Orduyu Şehir İçi Güvenliğe Çek: Emniyet yetersizse, Jandarma ve askeri zırhlı birlikleri şehir merkezlerindeki asayiş görevlerine sürelim.",
        nextEventId: "po10_asker_sehirde_3_end",
        effects: {
          authority: 30,
          stability: -10,
          socialTension: 30,
          publicSupport: -5,
          psychologyDelta: { stressLevel: 25 },
          news: [{ title: "Asker Şehir Merkezinde", message: "Mafya ve çetelere karşı ordu birlikleri tanklarla şehir içlerinde devriyeye başladı. Ülke savaş alanı gibi.", type: "error" }]
        }
      },
      {
        id: "po10_yaya_devriye_2_C",
        label: "Mahalle Bekçilerini Ağır Silahlandır (Yerel Milisler): Mahalle bekçilerine ve sivillere otomatik silah verip asayişi yerelden ve kuralsızca sağlayalım.",
        nextEventId: "po10_milis_3_end",
        effects: {
          budget: -10000000000,
          authority: -20,
          socialTension: 40,
          stability: -30,
          psychologyDelta: { politicalPolarization: 30 },
          news: [{ title: "Sokaklarda Silahlı Milisler", message: "Hükümetin dağıttığı ağır silahlarla donanan bekçiler, mahallelerde kendi kurallarını koymaya başladı.", type: "error" }]
        }
      }
    ]
  },

  "po10_dogu_bloku_2": {
    id: "po10_dogu_bloku_2",
    sender: "MİT (Milli İstihbarat Teşkilatı)",
    subject: "Siber Casusluk ve Devasa Veri Sızıntısı",
    message: "Sayın Cumhurbaşkanım,\n\nEmniyetin kullandığı Doğu bloku menşeli ucuz telsiz, kamera ve yüz tanıma sistemlerinde 'arka kapı' (backdoor) tespit edildi. Tüm polis operasyon iletişimimiz, gizli dosyalar ve vatandaşların biyometrik verileri doğrudan yabancı bir devletin istihbarat servislerinin eline geçmiş durumda.",
    choices: [
      {
        id: "po10_dogu_bloku_2_A",
        label: "Sistemi Tamamen Kapat ve Elle Kayıt Tut: Teknolojiden tamamen vazgeçip sunucuların fişini çekelim. Tüm polis tutanakları ve asayiş istihbaratı kağıt-kalemle daktiloyla tutulsun.",
        nextEventId: "po10_kagit_kalem_3_end",
        effects: {
          authority: -15,
          stability: -10,
          socialTension: 10,
          publicSupport: -15,
          news: [{ title: "Emniyette Dijital Karanlık", message: "Veri sızıntısını önlemek için polis teşkilatında tüm bilgisayarlar kapatıldı, daktilolu günlere dönüldü.", type: "warning" }]
        }
      },
      {
        id: "po10_dogu_bloku_2_B",
        label: "Yabancı İstihbaratla Anlaş (Bağımlılığı Kabul Et): Verilerimiz zaten onlarda; bu devasa sızıntıyı gizleyelim ve o ülkenin servisleriyle siyasi-istihbari olarak tam bir itaat anlaşması yapalım.",
        nextEventId: "po10_isbirligi_3_end",
        effects: {
          authority: 10,
          stability: 15,
          socialTension: -5,
          publicSupport: -30,
          psychologyDelta: { generalHappiness: -20 },
          news: [{ title: "Dijital Mandacılık Suçlaması", message: "Hükümetin tüm verileri yabancı bir ülkeye kendi rızasıyla bıraktığı iddiaları, milliyetçi kesimde büyük infial yarattı.", type: "error" }]
        }
      },
      {
        id: "po10_dogu_bloku_2_C",
        label: "Ülkenin Yurtdışı İnternet Çıkışını Kes (Büyük Ateş Duvarı): Dışarıya veri sızıntısını durdurmak için interneti kapalı devre hale getirelim. Ülkenin yurtdışı dijital bağlantısını fiziksel olarak keselim.",
        nextEventId: "po10_sansur_3_end",
        effects: {
          gdpGrowth: -10,
          authority: 30,
          stability: -25,
          socialTension: 45,
          publicSupport: -40,
          news: [{ title: "Türkiye İnternetten Koptu", message: "Veri hırsızlığını bahane eden hükümet, ülkenin dünyayla olan internet bağlantısını tamamen kesti.", type: "error" }]
        }
      }
    ]
  },

  "po10_karaborsa_3_end": {
    id: "po10_karaborsa_3_end",
    sender: "Ekonomi Bakanlığı",
    subject: "Sonuç: Bütçe Deliği ve Güvenlik Zaafiyeti",
    message: "Karaborsadan alınan pahalı yazılımlar devasa bir bütçe açığı yarattı. Üstelik korsan yazılımlar sık sık çöktüğü için kritik operasyonlarda araçlar ve iletişim ağları donuyor, birçok polis memuru bu aksaklıklar yüzünden şehit oldu.",
    choices: [
      {
        id: "po10_karaborsa_3_end_finish",
        label: "Ekonomik kayıp ve kaybedilen canlar.",
        nextEventId: null,
        effects: {
          budget: -15000000000,
          stability: -10,
          publicSupport: -15,
          psychologyDelta: { generalHappiness: -10 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { budget: -1000000000, stability: -1 }
          }],
          news: [{ title: "Korsan Yazılım Polisleri Şehit Etti", message: "Emniyetin milyarlık araçları karaborsa yazılımlar yüzünden operasyon ortasında çökünce facialar yaşandı.", type: "error" }]
        }
      }
    ]
  },

  "po10_elkoyma_3_end": {
    id: "po10_elkoyma_3_end",
    sender: "Dışişleri Bakanlığı",
    subject: "Sonuç: Ağır Yaptırımlar ve Ekonomik İzolasyon",
    message: "Yabancı şirketlere polis zoruyla el konulması, uluslararası alanda ülkeyi 'haydut devlet' kategorisine soktu. İhracatımız tamamen durduruldu, ülkedeki tüm yabancı sermaye bir gecede kaçtı. Ekonomi çöktü.",
    choices: [
      {
        id: "po10_elkoyma_3_end_finish",
        label: "Gururlu bir iflas.",
        nextEventId: null,
        effects: {
          gdpGrowth: -12,
          reserves: -20,
          unemployment: 8,
          inflation: 30,
          socialTension: 20,
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { gdpGrowth: -2, inflation: 5, unemployment: 1 }
          }],
          news: [{ title: "Ekonomik Demir Perde", message: "Yabancı sermayeye el konulmasının ardından Türkiye dünyadan tamamen izole edildi, ihracat sıfırlandı.", type: "error" }]
        }
      }
    ]
  },

  "po10_vergi_3_end": {
    id: "po10_vergi_3_end",
    sender: "Sosyoloji Raporu",
    subject: "Sonuç: Öfkeli Yoksullaşma",
    message: "ÖTV'ye yapılan devasa zamlar, otomobil ve teknoloji alımını imkansız hale getirdi. Hükümetin kötü politikalarının faturasının her defasında halka kesilmesi büyük bir toplumsal öfke birikimine neden oldu. Sokaklar protestolarla kaynıyor.",
    choices: [
      {
        id: "po10_vergi_3_end_finish",
        label: "Halkın sabrı tükeniyor.",
        nextEventId: null,
        effects: {
          socialTension: 30,
          publicSupport: -25,
          stability: -15,
          psychologyDelta: { generalHappiness: -20 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { socialTension: 2, publicSupport: -2 }
          }],
          news: [{ title: "Fatura Yine Vatandaşa", message: "Emniyetin zarar eden hamlelerinin faturasını vergilerle ödeyen halk, ülke çapında kepenk kapatıyor.", type: "warning" }]
        }
      }
    ]
  },

  "po10_ozel_guvenlik_3_end": {
    id: "po10_ozel_guvenlik_3_end",
    sender: "Emniyet Genel Müdürlüğü",
    subject: "Sonuç: Derebeylikler ve Kast Sistemi",
    message: "Zengin mahalleler ve şirketler yüksek teknoloji donanımlı kendi paralı ordularını kurdu. Fakir mahalleler ise uyuşturucu çetelerinin eline bırakıldı. Devletin 'şiddet tekeli' parçalandı. Ülke, ortaçağ derebeylikleri gibi güvenlik zonlarına bölündü.",
    choices: [
      {
        id: "po10_ozel_guvenlik_3_end_finish",
        label: "Devletin çöküş ve feodalleşme.",
        nextEventId: null,
        effects: {
          authority: -40,
          stability: -30,
          socialTension: 40,
          psychologyDelta: { trustInJustice: -45, politicalPolarization: 25 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { authority: -2, socialTension: 3 }
          }],
          news: [{ title: "Parası Olana Güvenlik, Olmayana Ölüm", message: "Devletin güvenlik tekeli çöktü, zenginler kendi silahlı ordularıyla korunaklı sitelere çekildi.", type: "error" }]
        }
      }
    ]
  },

  "po10_asker_sehirde_3_end": {
    id: "po10_asker_sehirde_3_end",
    sender: "İstihbarat Raporu",
    subject: "Sonuç: De Facto Askeri Yönetim",
    message: "Ordunun sokağa inmesiyle birlikte çeteler temizlendi ancak asker kışlaya geri dönmeyi reddetti. Generaller şehir yönetimlerine, valiliklere ve belediyelere doğrudan müdahale etmeye başladı. Sivillerin siyasi otoritesi fiilen sona erdi.",
    choices: [
      {
        id: "po10_asker_sehirde_3_end_finish",
        label: "Silah kimdeyse güç ondadır.",
        nextEventId: null,
        effects: {
          authority: 40,
          stability: -25,
          publicSupport: -20,
          gdpGrowth: -4,
          psychologyDelta: { generalHappiness: -25 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { stability: -2, gdpGrowth: -0.5 }
          }],
          news: [{ title: "Tankların Gölgesinde Siyaset", message: "Asayişi sağlamak için sokağa inen ordu, ülkenin yönetiminde fiilen tek söz sahibi haline geldi.", type: "error" }]
        }
      }
    ]
  },

  "po10_milis_3_end": {
    id: "po10_milis_3_end",
    sender: "Adalet Bakanlığı",
    subject: "Sonuç: Paramiliter Şiddet Sarmalı",
    message: "Ağır silahlandırılan bekçiler ve mahalle milisleri, kendilerine hasım gördükleri masum insanları yargısız infaz etmeye başladı. Gruplar arası silahlı çatışmalar yaşanıyor. Hukuk tamamen devreden çıktı, sokak kuralları geçerli.",
    choices: [
      {
        id: "po10_milis_3_end_finish",
        label: "Hukukun bitişi ve linç kültürü.",
        nextEventId: null,
        effects: {
          stability: -50,
          authority: -30,
          socialTension: 50,
          publicSupport: -35,
          gdpGrowth: -5,
          psychologyDelta: { stressLevel: 40, trustInJustice: -50 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { stability: -3, socialTension: 4 }
          }],
          news: [{ title: "Sokaklarda Yargısız İnfaz", message: "Ağır silahlı milisler mahallelerde kendi kanunlarını uyguluyor, suçsuz insanlar hedefte.", type: "error" }]
        }
      }
    ]
  },

  "po10_kagit_kalem_3_end": {
    id: "po10_kagit_kalem_3_end",
    sender: "Emniyet Genel Müdürlüğü",
    subject: "Sonuç: Suç Patlaması ve Kaos",
    message: "Dijital altyapının kapatılmasıyla polis teşkilatı felç oldu. Sabıka kayıtları bulunamıyor, parmak izi eşleşmeleri aylar sürüyor. Suçlular yakalansa bile evrak eksikliğinden serbest kalıyor. Suç oranları tarihi bir rekor kırdı.",
    choices: [
      {
        id: "po10_kagit_kalem_3_end_finish",
        label: "Suçlular için cennet.",
        nextEventId: null,
        effects: {
          stability: -30,
          authority: -25,
          socialTension: 25,
          psychologyDelta: { stressLevel: 20 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { stability: -2, socialTension: 2 }
          }],
          news: [{ title: "Polis Kör ve Sağır", message: "Teknolojiden vazgeçen Emniyet, adi suçlularla bile baş edemez hale geldi.", type: "warning" }]
        }
      }
    ]
  },

  "po10_isbirligi_3_end": {
    id: "po10_isbirligi_3_end",
    sender: "Siyasi Rapor",
    subject: "Sonuç: Uydu Devlet",
    message: "Yabancı istihbaratla yapılan anlaşma sonrası hükümetin her attığı adım, rakip siyasetçilerin kasetleri ve devlet sırları bu ülkenin kontrolüne geçti. Dış politikada hiçbir bağımsız hareket edemiyoruz. Ülke fiilen bir uydu devlet (vasal) statüsüne düştü.",
    choices: [
      {
        id: "po10_isbirligi_3_end_finish",
        label: "Tam bağımsızlığın kaybedilişi.",
        nextEventId: null,
        effects: {
          authority: 20,
          stability: 20,
          socialTension: 10,
          publicSupport: -40,
          psychologyDelta: { politicalPolarization: 20, generalHappiness: -25 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { publicSupport: -2 }
          }],
          news: [{ title: "Bağımsızlık Sadece Sözde Kaldı", message: "Yabancı istihbaratın şantajlarıyla rehin alınan hükümet, ülkeyi bir uydu devlete dönüştürdü.", type: "error" }]
        }
      }
    ]
  },

  "po10_sansur_3_end": {
    id: "po10_sansur_3_end",
    sender: "Ekonomi ve Bilişim Raporu",
    subject: "Sonuç: Kuzey Kore Modeli ve Çöküş",
    message: "İnternetin dışarıya kapatılması bilişim, yazılım ve e-ticaret sektörlerini bir günde yok etti. Milyonlarca genç işsiz kaldı. Şirketler kapandı. Ülke karanlık çağlara döndü. Ekonomik ve zihinsel tecrit yaşanıyor.",
    choices: [
      {
        id: "po10_sansur_3_end_finish",
        label: "Dijital tecrit ve sefalet.",
        nextEventId: null,
        effects: {
          gdpGrowth: -15,
          unemployment: 12,
          socialTension: 40,
          stability: -35,
          authority: 35,
          psychologyDelta: { generalHappiness: -40 },
          gradualEffectsDelta: [{
             durationMonths: 12,
             effects: { gdpGrowth: -2, unemployment: 1.5, stability: -3 }
          }],
          news: [{ title: "Dijital Hapis Hayatı", message: "Küresel internetle bağı koparılan Türkiye'de devasa bir bilişim iflası ve yoksulluk dalgası yaşanıyor.", type: "error" }]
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
console.log('Done injecting emniyet yerlilik events');
