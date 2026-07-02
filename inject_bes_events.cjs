const fs = require('fs');

const events = {
  "bes_repeal_1": {
    id: "bes_repeal_1",
    sender: "Sermaye Piyasası Kurulu (SPK)",
    subject: "Kriz: Borsa Çakıldı, Tasarruflar Kaçıyor",
    message: "Sayın Cumhurbaşkanım,\n\nBES %30 devlet katkısının kaldırılmasıyla vatandaşlar sistemden hızla çıkmaya başladı. Emeklilik fonları panikle hisse senedi ve tahvil satmak zorunda kalıyor, Borsa İstanbul çakıldı. Çekilen milyarlarca lira dövize ve yastık altı altına gidiyor. Sermaye piyasaları can çekişiyor, ne yapalım?",
    choices: [
      {
        id: "bes_repeal_1_A",
        label: "Sistemden Çıkışlara Ağır Vergi: Çıkış yapmak isteyenlere %40 stopaj vergisi getirelim, paranın sistemde kalmasını zorlayalım.",
        nextEventId: "bes_vergi_2",
        effects: {
          publicSupport: -5,
          stability: 5,
          authority: 5,
          socialTension: 10,
          news: [{ title: "BES'ten Çıkışa Vergi Şoku", message: "Bireysel Emeklilik Sisteminden çıkışlara %40 stopaj vergisi getirildi, vatandaşlar isyanda.", type: "error" }]
        }
      },
      {
        id: "bes_repeal_1_B",
        label: "Fonları Devlet Tahviline Zorla: Emeklilik fonlarının borsadan çıkışını durdurmak için portföylerinin %80'ini zorunlu olarak düşük faizli devlet tahviline yatırmalarını isteyelim.",
        nextEventId: "bes_tahvil_2",
        effects: {
          internalDebt: -50000000000,
          stability: -5,
          gdpGrowth: -1,
          news: [{ title: "BES Fonlarına Tahvil Zorunluluğu", message: "Emeklilik fonları devleti finanse etmek için tahvil almaya zorlanıyor, borsada çöküş hızlandı.", type: "warning" }]
        }
      },
      {
        id: "bes_repeal_1_C",
        label: "Çıkan Para Tüketime Gitsin: Bırakın çeksinler. KDV ve ÖTV indirimleri yaparak çıkan paranın harcamaya gitmesini sağlayalım, iç piyasa canlansın.",
        nextEventId: "bes_tuketim_2",
        effects: {
          gdpGrowth: 3,
          inflation: 5,
          budget: -30000000000,
          publicSupport: 5,
          news: [{ title: "Tüketim Çılgınlığı", message: "BES'ten çekilen paralar ve vergi indirimleriyle AVM'ler ve otomobil bayileri dolup taştı.", type: "info" }]
        }
      }
    ]
  },

  "bes_vergi_2": {
    id: "bes_vergi_2",
    sender: "Türkiye Bankalar Birliği",
    subject: "Sisteme Hapis ve Güven Krizi",
    message: "Sayın Cumhurbaşkanım,\n\nÇıkışlara getirdiğimiz %40 stopaj vergisi borsadaki çöküşü yavaşlattı ancak halk parasını devletin gasp ettiğini düşünüyor. Kimse bankalara yeni tasarruf yatırmıyor, herkes elindekini yastık altına çekti. Bankacılık sistemi mevduat sıkıntısı çekiyor, kredi veremez hale geldik.",
    choices: [
      {
        id: "bes_vergi_2_A",
        label: "Yastık Altı Altın Tahvili: Halkı ikna etmek için devlet garantili, çok yüksek faizli altın tahvilleri çıkaralım. Yastık altındaki altını ekonomiye kazandıralım.",
        nextEventId: "bes_altin_tahvil_3",
        effects: {
          reserves: 5,
          internalDebt: 50000000000,
          publicSupport: 2,
          news: [{ title: "Altın Tahvili İhracı", message: "Yastık altı altınlar için cazip faizli yeni devlet tahvilleri piyasaya sürüldü.", type: "info" }]
        }
      },
      {
        id: "bes_vergi_2_B",
        label: "Bankalara Kredi Kısıtlaması: Mevduat yoksa kredi de yok. Bankaların kredi vermesini sınırlayalım, ekonomi soğusun ama bankalar batmasın.",
        nextEventId: "bes_kredi_kisit_3",
        effects: {
          gdpGrowth: -3,
          inflation: -5,
          stability: 5,
          news: [{ title: "Kredi Muslukları Kapandı", message: "Bankalar ihtiyaç ve ticari kredileri tamamen durdurdu.", type: "warning" }]
        }
      },
      {
        id: "bes_vergi_2_C",
        label: "Sermaye Kontrolü Getir: İnsanların bankalardan döviz ve nakit çekmesini engellemek için günlük çekim limitleri ve yurt dışı çıkış harçlarını devasa artıralım.",
        nextEventId: "bes_sermaye_kontrol_3",
        effects: {
          reserves: 10,
          socialTension: 15,
          authority: 10,
          publicSupport: -10,
          news: [{ title: "Nakit Çekimine Limit", message: "Bankamatiklerden ve şubelerden nakit çekimine günlük katı kısıtlamalar getirildi.", type: "error" }]
        }
      }
    ]
  },

  "bes_tahvil_2": {
    id: "bes_tahvil_2",
    sender: "Borsa İstanbul Yönetimi",
    subject: "Borsada Yabancı Kaçışı ve İflaslar",
    message: "Sayın Cumhurbaşkanım,\n\nFonları zorla devlet tahviline yönlendirmemiz devleti rahatlattı ancak Borsa İstanbul'da likidite kalmadı. Özel şirketler sermaye bulamıyor, hisse değerleri sıfırlandı. Yabancı yatırımcı bu müdahaleyi 'serbest piyasanın sonu' olarak algılayıp ülkeden tamamen kaçtı.",
    choices: [
      {
        id: "bes_tahvil_2_A",
        label: "Borsayı Varlık Fonuna Devret: Batan şirketleri kurtarmak için Türkiye Varlık Fonu (TVF) Merkez Bankası'ndan alacağı nakitle piyasadan devasa hisse toplasın.",
        nextEventId: "bes_varlik_fonu_3",
        effects: {
          monthlyMoneyPrintingDelta: 50000000000,
          authority: 15,
          gdpGrowth: -1,
          news: [{ title: "Varlık Fonu Kurtarıcı Oldu", message: "Türkiye Varlık Fonu çöken borsaya müdahale ederek şirketlerin ana ortağı haline geliyor.", type: "warning" }]
        }
      },
      {
        id: "bes_tahvil_2_B",
        label: "Şirketlere Merkez Bankası Kredisi: Borsadan sermaye bulamayan sanayici ve büyük holdinglere doğrudan Merkez Bankası'ndan karşılıksız, sıfır faizli reeskont kredisi dağıtalım.",
        nextEventId: "bes_mb_kredi_3",
        effects: {
          monthlyMoneyPrintingDelta: 100000000000,
          inflation: 15,
          exchangeRate: 5,
          news: [{ title: "Matbaalar Şirketler İçin Çalışıyor", message: "Şirket kurtarmaları için emisyon hacmi rekor seviyelere çıkarıldı.", type: "error" }]
        }
      },
      {
        id: "bes_tahvil_2_C",
        label: "Yabancıya Taviz Ver: Yabancı fonları geri getirmek için dolar bazında %15 gibi devasa tefeci faizleriyle yurtdışından sendikasyon kredileri bulalım.",
        nextEventId: "bes_londra_tefeci_3",
        effects: {
          reserves: 20,
          internalDebt: 200000000000,
          stability: 5,
          countryRelations: { usa: 5, eu: 5 },
          news: [{ title: "Tarihi Borçlanma", message: "Hazine yurtdışı piyasalardan rekor faizle dolar borçlanmasına gitti.", type: "info" }]
        }
      }
    ]
  },

  "bes_tuketim_2": {
    id: "bes_tuketim_2",
    sender: "Ticaret Bakanlığı",
    subject: "İthalat Patlaması ve Cari Açık",
    message: "Sayın Cumhurbaşkanım,\n\nÇekilen milyarlarca liralık BES tasarrufu vergi indirimleriyle birlikte doğrudan lüks otomobile, akıllı telefona ve ithal elektroniğe aktı. Büyüme fırladı ama ithalat patladı! Cari açık rekor kırıyor, Merkez Bankası döviz talebine yetişemiyor.",
    choices: [
      {
        id: "bes_tuketim_2_A",
        label: "Kurları Patlat, İthalatı Kes: Dövize müdahale etmeyi bırakalım. Kurlar o kadar artsın ki kimse ithal ürün alamasın, piyasa kendi kendini dengelesin.",
        nextEventId: "bes_kur_patlamasi_3",
        effects: {
          exchangeRate: 10,
          inflation: 20,
          reserves: 5,
          news: [{ title: "Kurlar Serbest Düşüşte", message: "Merkez Bankası müdahaleyi bıraktı, döviz kurları tüm zamanların zirvesini tazeledi.", type: "error" }]
        }
      },
      {
        id: "bes_tuketim_2_B",
        label: "ÖTV Sopası: Tüketim çılgınlığını durdurmak için otomotiv, elektronik ve beyaz eşyaya tek gecede %200 ek ÖTV getirelim.",
        nextEventId: "bes_otv_soku_3",
        effects: {
          taxRatesDelta: { otv: 50 },
          budget: 50000000000,
          publicSupport: -15,
          socialTension: 15,
          news: [{ title: "ÖTV Depremi!", message: "Gece yarısı kararnamesiyle lüks tüketim vergilerinde devasa artışlar yapıldı.", type: "error" }]
        }
      },
      {
        id: "bes_tuketim_2_C",
        label: "Yeni Konut Kampanyası: Çıkan parayı ithalattan ziyade yerli inşaat sektörüne yönlendirmek için kamu bankalarından %0.50 faizli konut kredisi kampanyası başlatalım.",
        nextEventId: "bes_beton_ekonomisi_3",
        effects: {
          budget: -100000000000,
          gdpGrowth: 4,
          inflation: 10,
          news: [{ title: "Dev Konut Kampanyası", message: "Cumhuriyet tarihinin en büyük ucuz konut kredisi kampanyası başlatıldı, emlak ofisleri kilitlendi.", type: "success" }]
        }
      }
    ]
  },

  "bes_altin_tahvil_3": {
    id: "bes_altin_tahvil_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Altın Borç Batağı",
    message: "Yüksek faizli altın tahvilleri geçici olarak yastık altındaki altını çıkardı ancak devletin borcu altın cinsinden katlandı. Küresel piyasalarda altın fiyatları fırlayınca Hazine faizleri ödeyemez duruma geldi. Ekonomi iflasın eşiğinde.",
    choices: [
      {
        id: "bes_altin_tahvil_3_end",
        label: "Devletin borç yükü devasa boyutlara ulaştı.",
        nextEventId: null,
        effects: {
          internalDebt: 300000000000,
          budget: -150000000000,
          stability: -10,
          publicSupport: -10,
          news: [{ title: "Altın Borcu Beli Büktü", message: "Hazine, altın endeksli tahvillerin ağır maliyeti altında eziliyor.", type: "error" }]
        }
      }
    ]
  },

  "bes_kredi_kisit_3": {
    id: "bes_kredi_kisit_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Derin Resesyon",
    message: "Bankaların kredi vermeyi durdurmasıyla binlerce işletme nakitsizlikten battı. İşsizlik patladı, ekonomi derin bir resesyona girdi. Tasarrufları korumaya çalışırken sanayinin çarklarını kırdık.",
    choices: [
      {
        id: "bes_kredi_kisit_3_end",
        label: "Ekonomi durma noktasına geldi.",
        nextEventId: null,
        effects: {
          gdpGrowth: -5,
          stability: -15,
          socialTension: 20,
          inflation: -10,
          publicSupport: -15,
          news: [{ title: "Ekonomide Buz Devri", message: "Kredisiz kalan piyasada yaprak kımıldamıyor, işsizlik rekor seviyede.", type: "warning" }]
        }
      }
    ]
  },

  "bes_sermaye_kontrol_3": {
    id: "bes_sermaye_kontrol_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Mali İzolasyon ve Karaborsa",
    message: "Sermaye kontrolleriyle yurt dışına para çıkışını ve nakit çekimini yasakladık. Ülke ekonomisi dünyadan izole oldu. Resmi kurlarla kimse işlem yapmıyor, Tahtakale'de döviz fiyatları Merkez Bankası kurunun üç katına çıktı.",
    choices: [
      {
        id: "bes_sermaye_kontrol_3_end",
        label: "Karaborsa ekonomisine geçiş yapıldı.",
        nextEventId: null,
        effects: {
          gdpGrowth: -4,
          reserves: 10,
          stability: -10,
          socialTension: 15,
          news: [{ title: "Karaborsa Döviz Fırladı", message: "Resmi kur ile serbest piyasa arasındaki makas koptu, ikili kur sistemi oluştu.", type: "error" }]
        }
      }
    ]
  },

  "bes_varlik_fonu_3": {
    id: "bes_varlik_fonu_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Çürük Şirketler Devleti",
    message: "Varlık Fonu aracılığıyla borsadaki değersiz hisseleri toplayarak piyasayı kurtardık ancak fonun içi tamamen boşaldı. Devlet, iflas etmiş veya verimsiz şirketlerin devasa bir mezarlığına dönüştü. Otorite arttı ama hazinenin yükü dayanılmaz.",
    choices: [
      {
        id: "bes_varlik_fonu_3_end",
        label: "Devlet her şeyin sahibi ama kasası boş.",
        nextEventId: null,
        effects: {
          budget: -200000000000,
          internalDebt: 150000000000,
          authority: 10,
          stability: -5,
          news: [{ title: "Devlet Borsayı Yuttu", message: "Varlık Fonu pek çok şirketin ana hissedarı oldu ancak şeffaflık eleştirileri büyüyor.", type: "info" }]
        }
      }
    ]
  },

  "bes_mb_kredi_3": {
    id: "bes_mb_kredi_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Hiperenflasyon Sarmalı",
    message: "Şirketlere Merkez Bankası'ndan dağıtılan karşılıksız paralar üretime değil, kaçış için dövize ve altına gitti. Paranın değeri pul oldu. Hiperenflasyon dönemi resmen başladı, halkın maaşı saatler içinde eriyor.",
    choices: [
      {
        id: "bes_mb_kredi_3_end",
        label: "TL değerini tamamen yitirdi.",
        nextEventId: null,
        effects: {
          monthlyMoneyPrintingDelta: 200000000000,
          inflation: 30,
          exchangeRate: 15,
          gdpGrowth: -3,
          publicSupport: -25,
          news: [{ title: "Hiperenflasyon Gerçeği", message: "Kontrolsüz para basımı Türk Lirasını pula çevirdi, asgari ücretin bir hükmü kalmadı.", type: "error" }]
        }
      }
    ]
  },

  "bes_londra_tefeci_3": {
    id: "bes_londra_tefeci_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Tefecilerin Pençesinde",
    message: "Yabancı fonları geri çekmek için tefeci faizleriyle borçlandık. Gelen milyarlarca dolarlık sıcak parayla piyasa rahatladı, dolar düştü ancak ülkenin gelecekteki 10 yıllık geliri Londra'daki fonlara ipotek edildi.",
    choices: [
      {
        id: "bes_londra_tefeci_3_end",
        label: "Geçici ferahlama, kalıcı esaret.",
        nextEventId: null,
        effects: {
          reserves: 30,
          internalDebt: 400000000000,
          exchangeRate: -5,
          stability: 15,
          publicSupport: -5,
          news: [{ title: "Sıcak Para Rahatlığı", message: "Ülkeye giren sıcak para doları düşürdü ancak gelecek nesillerin vergileri faize gidecek.", type: "warning" }]
        }
      }
    ]
  },

  "bes_kur_patlamasi_3": {
    id: "bes_kur_patlamasi_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Kur Kırbacı ve Yoksulluk",
    message: "İthalatı durdurmak için kurları bilerek serbest bıraktık. İthalat gerçekten durdu, cari açık kapandı ancak vatandaşın temel gıdaya, ilaca ve enerjiye bile erişimi imkansızlaştı. Toplum hızla fakirleşti.",
    choices: [
      {
        id: "bes_kur_patlamasi_3_end",
        label: "Cari açık kapandı, halk fakirleşti.",
        nextEventId: null,
        effects: {
          exchangeRate: 20,
          inflation: 25,
          socialTension: 25,
          gdpGrowth: -4,
          publicSupport: -20,
          news: [{ title: "Fakirleşerek Küçülüyoruz", message: "Cari fazla veriyoruz ama vatandaş temel ihtiyaçlarını bile karşılayamaz hale geldi.", type: "error" }]
        }
      }
    ]
  },

  "bes_otv_soku_3": {
    id: "bes_otv_soku_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Vergi Cehennemi",
    message: "%200'lük ek ÖTV zammı tüketimi anında kesti. İnsanlar sıfır araç, elektronik veya beyaz eşya almayı tamamen bıraktı. Devletin dolaylı vergi gelirleri çakıldı, otomotiv ve teknoloji bayileri art arda iflas etti.",
    choices: [
      {
        id: "bes_otv_soku_3_end",
        label: "Tüketim çöktü, esnaf battı.",
        nextEventId: null,
        effects: {
          gdpGrowth: -5,
          publicSupport: -25,
          authority: 10,
          stability: -5,
          budget: -80000000000,
          news: [{ title: "Ticaret Durdu", message: "ÖTV zamları sonrası galeriler ve teknoloji mağazaları sinek avlıyor, iflaslar başladı.", type: "warning" }]
        }
      }
    ]
  },

  "bes_beton_ekonomisi_3": {
    id: "bes_beton_ekonomisi_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Şişkin Emlak Balonu",
    message: "%0.50 faizli ucuz konut kredileri inşaat sektörünü kurtardı ve kağıt üzerinde büyümeyi patlattı. Ancak ev fiyatları bir gecede üçe katlandı. Barınma krizi had safhada; gençler ve memurlar artık kenar mahallelerde bile ev kiralayamıyor.",
    choices: [
      {
        id: "bes_beton_ekonomisi_3_end",
        label: "Barınma krizi kontrolden çıktı.",
        nextEventId: null,
        effects: {
          inflation: 15,
          socialTension: 30,
          gdpGrowth: 5,
          publicSupport: -15,
          budget: -150000000000,
          news: [{ title: "Ev Sahibi Olmak Hayal", message: "Kredi furyası ev fiyatlarını uçurdu, kiralık ev bulmak bile imkansız hale geldi.", type: "error" }]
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
console.log('Done injecting bes events');
