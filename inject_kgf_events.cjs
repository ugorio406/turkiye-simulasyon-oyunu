const fs = require('fs');

const events = {
  "kgf_repeal_1": {
    id: "kgf_repeal_1",
    sender: "Sanayi ve Teknoloji Bakanlığı",
    subject: "Kriz: KOBİ'ler Kredisiz Kaldı",
    message: "Sayın Cumhurbaşkanım,\n\nKredi Garanti Fonu'nun (KGF) aniden durdurulmasıyla bankalar teminatsız KOBİ'lere kredileri kesti. Nakit akışı bozulan binlerce işletme çeklerini ödeyemedi. İflas zinciri tehlikesi kapıda, ticaret durma noktasına geldi. Ne yapalım?",
    choices: [
      {
        id: "kgf_repeal_1_A",
        label: "Bankalara Zorunluluk Getir: Özel bankaları, KGF olmasa da KOBİ'lere kredi vermeye zorlayacak cezai yaptırımlar (Aktif Rasyosu benzeri) getirelim.",
        nextEventId: "kgf_banka_zorlama_2",
        effects: {
          publicSupport: -2,
          stability: -5,
          authority: 5,
          gdpGrowth: -1,
          news: [{ title: "Bankalara Kredi Sopası!", message: "Hükümet, KOBİ'lere kredi vermeyen bankalara ağır cezalar getiren yeni bir düzenleme açıkladı.", type: "warning" }]
        }
      },
      {
        id: "kgf_repeal_1_B",
        label: "Sadece İhracatçıya Kredi: Kaynakları kısıtlı tutalım, sadece döviz kazandıran ihracatçı KOBİ'lere Merkez Bankası üzerinden reeskont kredisi açalım.",
        nextEventId: "kgf_ihracatci_2",
        effects: {
          budget: -50000000000,
          reserves: -2,
          gdpGrowth: 1,
          socialTension: 5,
          news: [{ title: "İç Piyasa Kan Ağlıyor", message: "Krediler sadece ihracatçıya yönlendirildi, iç piyasaya çalışan esnaf kaderine terk edildi.", type: "info" }]
        }
      },
      {
        id: "kgf_repeal_1_C",
        label: "Piyasayı Bırak: 'Zombi şirketler' batsın, piyasa temizlensin. Güçlü olanlar ayakta kalır.",
        nextEventId: "kgf_serbest_piyasa_2",
        effects: {
          gdpGrowth: -3,
          inflation: -2,
          socialTension: 10,
          publicSupport: -8,
          news: [{ title: "İflaslar Peş Peşe Geliyor", message: "Krediye ulaşamayan binlerce şirket konkordato ilan etti. İşsizlik artıyor.", type: "error" }]
        }
      }
    ]
  },

  "kgf_banka_zorlama_2": {
    id: "kgf_banka_zorlama_2",
    sender: "BDDK",
    subject: "Bankacılık Krizi Büyüyor",
    message: "Sayın Cumhurbaşkanım,\n\nBankalara getirdiğimiz kredi zorunluluğu sektörü sarstı. Riskli şirketlere zorla kredi veren bazı orta ölçekli bankaların sermaye yeterlilik oranları tehlike sınırının altına indi. Yabancı yatırımcılar banka hisselerinden hızla çıkıyor. Sistemik bir bankacılık krizi kapıda!",
    choices: [
      {
        id: "kgf_banka_zorlama_2_A",
        label: "Sorunlu Bankalara El Koy: TMSF'yi devreye sokalım. Sermayesi eriyen bankalara el koyup yönetimlerini değiştirelim.",
        nextEventId: "kgf_banka_elkoyma_3",
        effects: {
          publicSupport: -5,
          stability: -10,
          authority: 15,
          gdpGrowth: -2,
          news: [{ title: "Bankalara El Konuldu!", message: "Sermayesi eriyen bazı özel bankaların yönetimi TMSF'ye devredildi. Piyasalar şokta.", type: "error" }]
        }
      },
      {
        id: "kgf_banka_zorlama_2_B",
        label: "Kredileri Hazineye Al: Bankaları batıramayız. Sorunlu kredileri 'Varlık Yönetim Şirketi' altında toplayıp faturayı Hazine'ye keselim.",
        nextEventId: "kgf_hazine_varlik_3",
        effects: {
          budget: -250000000000,
          internalDebt: 250000000000,
          stability: 5,
          news: [{ title: "Batık Krediler Hazineye Yıkıldı", message: "Bankaların tahsil edemediği milyarlarca liralık kredi borcunu devlet üstlendi.", type: "warning" }]
        }
      },
      {
        id: "kgf_banka_zorlama_2_C",
        label: "MB'den Likidite: Karşılıksız para basarak bankaların likidite açığını kapatalım. Sistem çökmesin.",
        nextEventId: "kgf_likidite_3",
        effects: {
          monthlyMoneyPrintingDelta: 150000000000,
          inflation: 15,
          stability: 5,
          news: [{ title: "Matbaalar Fazla Mesaide", message: "Merkez Bankası bankaları kurtarmak için rekor seviyede para basmaya başladı.", type: "warning" }]
        }
      }
    ]
  },

  "kgf_ihracatci_2": {
    id: "kgf_ihracatci_2",
    sender: "Ticaret Bakanlığı",
    subject: "İç Piyasa Çöküşü ve Karaborsa",
    message: "Sayın Cumhurbaşkanım,\n\nSadece ihracatçıyı destekleme kararımızla dış ticaret rakamları iyileşti ama iç pazara çalışan on binlerce esnaf ve üretici iflas etti. Piyasada temel tüketim mallarının arzı daraldı, enflasyon fırladı. İhracatçılar ise ucuz krediyi alıp dövize yatırıyor!",
    choices: [
      {
        id: "kgf_ihracatci_2_A",
        label: "Dövize Geçişi Yasakla: Verilen kredilerin dövize gitmemesi için sermaye kontrollerini sıkılaştıralım. Kurumsal hesaplara ağır kısıtlamalar getirelim.",
        nextEventId: "kgf_sermaye_kontrol_3",
        effects: {
          reserves: 5,
          stability: -10,
          gdpGrowth: -2,
          authority: 10,
          news: [{ title: "Sermaye Kontrolleri Geldi", message: "Şirketlerin döviz alımına ağır kısıtlamalar getirildi. Serbest piyasa askıya alındı.", type: "error" }]
        }
      },
      {
        id: "kgf_ihracatci_2_B",
        label: "Tavan Fiyat Getir: Çöken iç piyasada artan fiyatları durdurmak için temel tüketim ürünlerine sert fiyat sabitlemesi getirelim.",
        nextEventId: "kgf_tavan_fiyat_3",
        effects: {
          publicSupport: 5,
          socialTension: 10,
          inflation: -5,
          news: [{ title: "Rafta Ürün Yok!", message: "Hükümetin tavan fiyat uygulaması sonrası market rafları boşaldı, karaborsa oluştu.", type: "error" }]
        }
      },
      {
        id: "kgf_ihracatci_2_C",
        label: "Asgari Ücrete Zam: İç talebi canlandırmak ve esnafı kurtarmak için maaşlara devasa bir seyyanen zam yapalım.",
        nextEventId: "kgf_dev_zam_3",
        effects: {
          minimumWageDelta: 40,
          budget: -150000000000,
          inflation: 20,
          news: [{ title: "Maaşlara Dev Zam", message: "İç piyasayı canlandırmak için maaşlara tarihi oranda zam yapıldı.", type: "success" }]
        }
      }
    ]
  },

  "kgf_serbest_piyasa_2": {
    id: "kgf_serbest_piyasa_2",
    sender: "Çalışma ve Sosyal Güvenlik Bakanlığı",
    subject: "Zombi Şirketler Battı, İşsizlik Patladı",
    message: "Sayın Cumhurbaşkanım,\n\nPiyasayı kendi haline bırakmamızla 'zombi' verimsiz KOBİ'ler arka arkaya iflas bayrağını çekti. Ekonomi gerçekten 'temizleniyor' ancak bunun bedeli 2 ayda 1 milyon yeni işsiz oldu. Sendikalar ve iş dünyası isyanda, protestolar başlıyor.",
    choices: [
      {
        id: "kgf_serbest_piyasa_2_A",
        label: "İşten Çıkarma Yasağı: Batan şirketlerin işçilerini sokakta bırakamayız. Çıkarılan bir kararname ile işten çıkarmaları yasaklayalım (Kısa çalışma ödeneği).",
        nextEventId: "kgf_isten_cikarma_3",
        effects: {
          publicSupport: 10,
          budget: -200000000000,
          socialTension: -10,
          news: [{ title: "İşten Çıkarma Yasaklandı", message: "Hükümet işsizlik dalgasını durdurmak için işten çıkarmaları yasakladı ve maaş desteği başlattı.", type: "info" }]
        }
      },
      {
        id: "kgf_serbest_piyasa_2_B",
        label: "Yabancı Sermayeye Peşkeş: Batan yerli şirketleri yok pahasına satın almaları için yabancı fonlara sınırsız imtiyaz ve vergi muafiyeti verelim.",
        nextEventId: "kgf_yabanci_sermaye_3",
        effects: {
          reserves: 15,
          gdpGrowth: 3,
          socialTension: 15,
          publicSupport: -15,
          news: [{ title: "Yerli Şirketler Yabancılara Satılıyor", message: "Batan fabrikalar ve işletmeler kelepir fiyata yabancı fonların eline geçti.", type: "warning" }]
        }
      },
      {
        id: "kgf_serbest_piyasa_2_C",
        label: "Taviz Verme: Ekonomik daralma kaçınılmazdır. Acı reçetenin tamamlanması şart, protestoları polis zoruyla bastıralım.",
        nextEventId: "kgf_aci_recete_3",
        effects: {
          stability: 5,
          authority: 10,
          socialTension: 20,
          publicSupport: -10,
          news: [{ title: "Polis Protestoculara Müdahale Etti", message: "İşsiz kalan vatandaşların eylemlerine güvenlik güçleri sert müdahalede bulundu.", type: "error" }]
        }
      }
    ]
  },

  "kgf_banka_elkoyma_3": {
    id: "kgf_banka_elkoyma_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Finansal Sistem Devletleştirildi",
    message: "TMSF'nin bankalara el koymasıyla yabancı sermaye ülkeyi tamamen terk etti. Piyasada özel sektör kalmadı. Kredileri artık sadece devlet siyasi saiklerle dağıtıyor. İstikrar sağlandı ama ekonomi %5 küçüldü.",
    choices: [
      {
        id: "kgf_banka_elkoyma_3_end",
        label: "Devletçi ekonomiye dönüş.",
        nextEventId: null,
        effects: {
          gdpGrowth: -5,
          stability: 10,
          authority: 15,
          reserves: -10,
          news: [{ title: "Özel Sektör Bitti", message: "Finans sisteminin devlet kontrolüne geçmesiyle serbest piyasa rafa kalktı.", type: "error" }]
        }
      }
    ]
  },

  "kgf_hazine_varlik_3": {
    id: "kgf_hazine_varlik_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Hazineye Dev Yük",
    message: "Sorunlu kredilerin Hazine'ye devri, kamu borcunu patlattı. Gelecek on yılın vergileri bu batıkları kapatmak için harcanacak. Bankalar kurtuldu ama devletin beli büküldü.",
    choices: [
      {
        id: "kgf_hazine_varlik_3_end",
        label: "Bedeli halk ödeyecek.",
        nextEventId: null,
        effects: {
          budget: -100000000000,
          internalDebt: 200000000000,
          inflation: 5,
          publicSupport: -10,
          news: [{ title: "Geleceğimiz İpotek Altında", message: "Kurtarılan bankaların faturası, yüksek vergiler olarak vatandaşa geri döndü.", type: "error" }]
        }
      }
    ]
  },

  "kgf_likidite_3": {
    id: "kgf_likidite_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Hiperenflasyon Ateşi",
    message: "Merkez Bankası'nın karşılıksız para basıp bankaları fonlaması, kurları ve enflasyonu uzaya gönderdi. Sistem çökmedi ama paranın değeri pul oldu. Halk hızla fakirleşiyor.",
    choices: [
      {
        id: "kgf_likidite_3_end",
        label: "Para değersizleşti.",
        nextEventId: null,
        effects: {
          inflation: 20,
          monthlyMoneyPrintingDelta: 200000000000,
          publicSupport: -15,
          stability: -10,
          news: [{ title: "Enflasyon Canavarı Uyandı", message: "Kontrolsüz para basımı nedeniyle fiyatlar her gün artıyor, maaşlar eriyor.", type: "error" }]
        }
      }
    ]
  },

  "kgf_sermaye_kontrol_3": {
    id: "kgf_sermaye_kontrol_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Kapalı Ekonomi Rejimi",
    message: "Sıkı sermaye kontrolleriyle ihracatçıların dolar alması engellendi. Ancak bu durum kayıt dışı döviz piyasasının (Tahtakale) patlamasına neden oldu. Ülke fiilen kapalı bir ekonomiye dönüştü.",
    choices: [
      {
        id: "kgf_sermaye_kontrol_3_end",
        label: "Kayıt dışı ekonomi patladı.",
        nextEventId: null,
        effects: {
          gdpGrowth: -3,
          reserves: 5,
          socialTension: 10,
          stability: -5,
          news: [{ title: "Karaborsa Döviz Fırladı", message: "Sermaye kontrolleri nedeniyle resmi kur ile tahtakale kuru arasındaki makas inanılmaz açıldı.", type: "error" }]
        }
      }
    ]
  },

  "kgf_tavan_fiyat_3": {
    id: "kgf_tavan_fiyat_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Karaborsa Cehennemi",
    message: "İç piyasada uygulanan tavan fiyatlar, rafların tamamen boşalmasına ve devasa bir karaborsanın doğmasına yol açtı. İnsanlar temel gıdaya ulaşmak için tezgâh altı fahiş fiyatlar ödüyor.",
    choices: [
      {
        id: "kgf_tavan_fiyat_3_end",
        label: "Üretim durdu.",
        nextEventId: null,
        effects: {
          inflation: 15,
          publicSupport: -20,
          socialTension: 15,
          authority: 5,
          news: [{ title: "Kuyruklar Geri Döndü", message: "Tavan fiyat uygulaması sonrası un, yağ, şeker gibi ürünler karaborsaya düştü.", type: "error" }]
        }
      }
    ]
  },

  "kgf_dev_zam_3": {
    id: "kgf_dev_zam_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Maaş-Fiyat Sarmalı",
    message: "Asgari ücrete yapılan devasa zam iç talebi anlık olarak canlandırdı ancak maliyetleri katlanan ihracatçılar tek tek şalter indirdi. Yeni maaşlar bir ay içinde enflasyonla eridi gitti.",
    choices: [
      {
        id: "kgf_dev_zam_3_end",
        label: "Kısır döngüye girildi.",
        nextEventId: null,
        effects: {
          minimumWageDelta: 25,
          inflation: 25,
          gdpGrowth: -3,
          budget: -100000000000,
          news: [{ title: "Zamlar Eridi", message: "Maaş zamları henüz cebe girmeden iğneden ipliğe gelen dev zamlarla buharlaştı.", type: "error" }]
        }
      }
    ]
  },

  "kgf_isten_cikarma_3": {
    id: "kgf_isten_cikarma_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Devlet Destekli İşsizlik",
    message: "İşten çıkarma yasağı ve kısa çalışma ödeneği, milyonlarca işsizin yükünü devlete yıktı. Bütçe açığı rekor seviyelere çıkarken insanlar çalışmadan maaş almaya alıştı.",
    choices: [
      {
        id: "kgf_isten_cikarma_3_end",
        label: "Bütçe iflas noktasında.",
        nextEventId: null,
        effects: {
          budget: -150000000000,
          publicSupport: 5,
          gdpGrowth: -4,
          internalDebt: 100000000000,
          news: [{ title: "Devletin Sırtında Ağır Yük", message: "Kısa çalışma ödeneği bütçe dengelerini alt üst etti, hazinede alarm zilleri çalıyor.", type: "warning" }]
        }
      }
    ]
  },

  "kgf_yabanci_sermaye_3": {
    id: "kgf_yabanci_sermaye_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Varlıkların Satışı",
    message: "Batan şirketlerin yabancı fonlara yok pahasına satılması piyasaya sıcak döviz soktu ve ekonomiyi canlandırdı. Ancak milliyetçi kesimler 'ülke satılıyor' diyerek büyük bir muhalefet başlattı.",
    choices: [
      {
        id: "kgf_yabanci_sermaye_3_end",
        label: "Siyasi kriz büyüdü.",
        nextEventId: null,
        effects: {
          reserves: 10,
          gdpGrowth: 2,
          publicSupport: -10,
          socialTension: 15,
          budget: 50000000000,
          news: [{ title: "Ülke Yabancılara Satılıyor İsyanı", message: "Milli şirketlerin yabancı fonlara devri sokaklarda büyük tepkiyle karşılandı.", type: "error" }]
        }
      }
    ]
  },

  "kgf_aci_recete_3": {
    id: "kgf_aci_recete_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Acı Sonuç - Küçülme ve İflaslar",
    message: "Hiçbir taviz verilmedi. Piyasalar sert bir şekilde temizlendi, enflasyon düştü ama on binlerce şirket kapandı, milyonlarca insan işsiz kaldı. Acı reçete toplumu derinden sarstı.",
    choices: [
      {
        id: "kgf_aci_recete_3_end",
        label: "Hastalık tedavi edildi ama hasta yoğun bakımda.",
        nextEventId: null,
        effects: {
          inflation: -10,
          gdpGrowth: -6,
          publicSupport: -20,
          stability: -5,
          socialTension: 20,
          news: [{ title: "Ekonomide Derin Dondurucu", message: "Enflasyon ateşi düştü ancak ekonomi buz kesti. İflaslar ve işsizlik en büyük sorun.", type: "info" }]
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
console.log('Done injecting KGF events');
