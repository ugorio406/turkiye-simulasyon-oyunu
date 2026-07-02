const fs = require('fs');

const events = {
  "exim_repeal_1": {
    id: "exim_repeal_1",
    sender: "Türkiye İhracatçılar Meclisi (TİM)",
    subject: "Kriz: İhracat Durma Noktasında",
    message: "Sayın Cumhurbaşkanım,\n\nReeskont kredileri ve Eximbank desteklerinin kaldırılmasıyla ihracatçımız uluslararası pazarlarda rekabet edemez hale geldi. Finansman maliyetleri çok yüksek olduğu için siparişleri rakiplerimize (Çin, Hindistan) kaptırıyoruz. Fabrikalar vardiya düşürmeye başladı. Döviz girişimiz aniden bıçak gibi kesildi. Acil müdahale gerekiyor!",
    choices: [
      {
        id: "exim_repeal_1_A",
        label: "Döviz Kurunu Serbest Bırak: Kurun yukarı gitmesine izin verelim. Değersizleşen TL ihracatçıya fiyat avantajı sağlar.",
        nextEventId: "exim_kur_serbest_2",
        effects: {
          publicSupport: -3,
          inflation: 5,
          exchangeRate: 5,
          gdpGrowth: 1,
          news: [{ title: "Döviz Kuru Fırladı", message: "Hükümetin kura müdahaleyi bırakmasıyla döviz piyasalarında sert yükseliş yaşandı.", type: "warning" }]
        }
      },
      {
        id: "exim_repeal_1_B",
        label: "İthalata Ek Vergi: İhracattaki kaybı dengelemek ve iç pazarı korumak için ithal ürünlere rekor seviyede ek gümrük vergileri (İGV) getirelim.",
        nextEventId: "exim_ithalat_vergi_2",
        effects: {
          publicSupport: 2,
          budget: 50000000000,
          inflation: 8,
          countryRelations: { eu: -5, usa: -2 },
          news: [{ title: "İthalata Gümrük Duvarı", message: "Gümrük vergilerine getirilen ek zamlarla ithalat zorlaştırıldı. Avrupa Birliği'nden tepkiler geliyor.", type: "info" }]
        }
      },
      {
        id: "exim_repeal_1_C",
        label: "Zorunlu Döviz Devri: İhracatçıyı destekleyemiyorsak bari dövizi devlete alalım. İhracat bedellerinin %100'ünün Merkez Bankası'na satılmasını zorunlu yapalım.",
        nextEventId: "exim_doviz_bozdurma_2",
        effects: {
          reserves: 10,
          gdpGrowth: -2,
          authority: 5,
          socialTension: 5,
          news: [{ title: "İhracatçıya Döviz Bozdurma Şoku", message: "Elde edilen dövizin tamamının devlete devredilmesi kararı ihracatçıları öfkelendirdi.", type: "error" }]
        }
      }
    ]
  },

  "exim_kur_serbest_2": {
    id: "exim_kur_serbest_2",
    sender: "Merkez Bankası",
    subject: "Kur Şoku ve Yabancı Para Talebi",
    message: "Sayın Cumhurbaşkanım,\n\nKuru serbest bıraktık ancak kontrolden çıktı. İhracatçılar seviniyor fakat ithalata bağımlı sanayicimiz maliyet şoku yaşıyor. Vatandaş paniğe kapılıp döviz bürolarına hücum etti. Bu gidişat hiperenflasyonu tetikleyebilir.",
    choices: [
      {
        id: "exim_kur_serbest_2_A",
        label: "Faiz Şoku ile Kuru Frenle: Sürpriz bir toplantıyla faizleri tek seferde 1000 baz puan artırarak kur ateşini söndürelim.",
        nextEventId: "exim_kur_krizi_3",
        effects: {
          interestRate: 10,
          exchangeRate: -3,
          gdpGrowth: -3,
          publicSupport: -5,
          stability: 5,
          news: [{ title: "Faiz Şoku!", message: "Merkez Bankası dövizi durdurmak için tarihin en sert faiz artışlarından birini yaptı.", type: "warning" }]
        }
      },
      {
        id: "exim_kur_serbest_2_B",
        label: "Maaşlara Ara Zam: Kur artışının yarattığı enflasyona karşı memur ve emekliye yüklü bir ara zam vererek halkı rahatlatalım.",
        nextEventId: "exim_kur_krizi_3",
        effects: {
          minimumWageDelta: 25,
          budget: -100000000000,
          inflation: 15,
          publicSupport: 10,
          news: [{ title: "Enflasyon Zammı Ceplere Girmeden Eridi", message: "Yapılan büyük maaş zammı, kurun tetiklediği hiperenflasyonla anında buharlaştı.", type: "error" }]
        }
      },
      {
        id: "exim_kur_serbest_2_C",
        label: "Piyasaya Müdahale Etme: Yüksek kur yeni normalimiz olsun. Ucuz iş gücü cenneti olup yabancı sermayeyi çekeceğiz.",
        nextEventId: "exim_kur_krizi_3",
        effects: {
          exchangeRate: 5,
          inflation: 10,
          gdpGrowth: 3,
          socialTension: 15,
          publicSupport: -15,
          news: [{ title: "Ucuz İş Gücü Ülkesi", message: "Türk Lirasının tarihi değer kaybı sonrası yabancı fabrikalar üretime akın ediyor ama halk fakirleşti.", type: "warning" }]
        }
      }
    ]
  },

  "exim_ithalat_vergi_2": {
    id: "exim_ithalat_vergi_2",
    sender: "Sanayi ve Teknoloji Bakanlığı",
    subject: "Hammadde Krizi",
    message: "Sayın Cumhurbaşkanım,\n\nGetirdiğimiz yüksek ithalat vergileri nedeniyle sanayici ara malı ve hammadde bulamıyor. İç piyasaya çalışan üreticiler şalter indiriyor. Yerli üretim dedik ancak hammadde ithal olduğu için her şeyin fiyatı üçe katlandı. Karaborsa oluştu.",
    choices: [
      {
        id: "exim_ithalat_vergi_2_A",
        label: "Vergileri Geri Al: Sanayicinin çökmesini engelleyemeyiz. Ek vergileri iptal edip geri adım atalım.",
        nextEventId: "exim_enflasyon_3",
        effects: {
          budget: -50000000000,
          authority: -10,
          inflation: -5,
          publicSupport: 5,
          news: [{ title: "Hükümet Geri Adım Attı", message: "Tepkiler üzerine ithalata getirilen ek gümrük vergileri iptal edildi.", type: "info" }]
        }
      },
      {
        id: "exim_ithalat_vergi_2_B",
        label: "Stokçulara Baskın: Halka 'Fırsatçılara boyun eğmeyiz' diyelim. Depolara polis baskınları düzenleyip el konulan ürünleri tanzim satalım.",
        nextEventId: "exim_enflasyon_3",
        effects: {
          socialTension: 5,
          publicSupport: 8,
          stability: -5,
          authority: 10,
          news: [{ title: "Stokçu Avı Başladı!", message: "Karaborsaya karşı ülke genelinde dev depolara polis baskınları düzenleniyor.", type: "warning" }]
        }
      },
      {
        id: "exim_ithalat_vergi_2_C",
        label: "Para Bas ve Dağıt: Şirketlere maliyetleri karşılamaları için sıfır faizli, karşılıksız basılmış krediler dağıtalım.",
        nextEventId: "exim_enflasyon_3",
        effects: {
          monthlyMoneyPrintingDelta: 100000000000,
          inflation: 20,
          gdpGrowth: 2,
          stability: -10,
          news: [{ title: "Sanayiciye Kredi Yağmuru", message: "Matbaalar hammadde krizini aşmak için harıl harıl para basıyor, enflasyon çıldırdı.", type: "error" }]
        }
      }
    ]
  },

  "exim_doviz_bozdurma_2": {
    id: "exim_doviz_bozdurma_2",
    sender: "Hazine ve Maliye Bakanlığı",
    subject: "Kayıt Dışı Ekonomi Patlaması",
    message: "Sayın Cumhurbaşkanım,\n\nİhracatçının dövizine el koyma hamlemiz çok kötü tepti. Şirketler ihracat gelirlerini yurtdışında tutmaya başladı. Tahtakale'de devasa bir karaborsa döviz piyasası oluştu. Bankacılık sisteminden milyarlarca dolar kaçış var. Yabancı yatırımlar da ülkeyi terk ediyor.",
    choices: [
      {
        id: "exim_doviz_bozdurma_2_A",
        label: "Tam Sermaye Kontrolü: Yurt dışına para çıkışını tamamen yasaklayalım. Şahsi döviz hesaplarına bile kısıtlama getirelim.",
        nextEventId: "exim_sermaye_kacisi_3",
        effects: {
          reserves: 15,
          gdpGrowth: -5,
          socialTension: 20,
          authority: 15,
          publicSupport: -15,
          news: [{ title: "Paranıza Dokunamazsınız!", message: "Vatandaşların ve şirketlerin döviz hesaplarına ağır kısıtlamalar getirildi. Panik havası hakim.", type: "error" }]
        }
      },
      {
        id: "exim_doviz_bozdurma_2_B",
        label: "Vergi Barışı/Varlık Barışı: Yurt dışındaki paraları getirenlere 'kaynağını sormayacağız' diyerek %0 vergi ile varlık barışı ilan edelim.",
        nextEventId: "exim_sermaye_kacisi_3",
        effects: {
          reserves: 5,
          budget: 20000000000,
          publicSupport: -5,
          news: [{ title: "Kara Para Cenneti Eleştirisi", message: "Yeni ilan edilen Varlık Barışı muhalefet tarafından 'kara para aklama' olarak eleştirildi.", type: "info" }]
        }
      },
      {
        id: "exim_doviz_bozdurma_2_C",
        label: "Geri Adım At: Hata ettik. Zorunlu bozdurma oranını %10'a düşürüp serbest piyasaya güven mesajı verelim.",
        nextEventId: "exim_sermaye_kacisi_3",
        effects: {
          reserves: -10,
          authority: -10,
          stability: 10,
          exchangeRate: 2,
          news: [{ title: "İhracatçının Zaferi", message: "Zorunlu döviz bozdurma kararından geri dönüldü, piyasalar bir nebze rahatladı.", type: "success" }]
        }
      }
    ]
  },

  "exim_kur_krizi_3": {
    id: "exim_kur_krizi_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Kur Şokunun Enkazı",
    message: "İhracatçıyı desteksiz bırakıp kuru serbest bıraktığımız bu yolun sonunda enflasyon kontrol edilemez boyutlara ulaştı. Satın alma gücü yerle bir olurken, yoksulluk sınırı rekor kırdı. Türkiye artık ucuz iş gücü ile ayakta durmaya çalışan bir asgari ücretliler ülkesi.",
    choices: [
      {
        id: "exim_kur_krizi_3_end",
        label: "Halk ağır bedel ödedi.",
        nextEventId: null,
        effects: {
          inflation: 20,
          publicSupport: -15,
          stability: -10,
          socialTension: 15,
          news: [{ title: "Satın Alma Gücü Çöktü", message: "Kontrolden çıkan kurlar nedeniyle halkın satın alma gücü dibe vurdu. Orta sınıf yok oldu.", type: "error" }]
        }
      }
    ]
  },

  "exim_enflasyon_3": {
    id: "exim_enflasyon_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Kapalı Devre Ekonomi",
    message: "İthalatın zorlaştırılması yerli üreticiyi değil, karaborsacıları zengin etti. Kalitesiz mallara fahiş fiyatlar ödeyen halk öfkeli. Ülke ekonomisi dünyadan koptu, büyüme durdu ve enflasyon kalıcı bir hastalığa dönüştü.",
    choices: [
      {
        id: "exim_enflasyon_3_end",
        label: "Dünyadan izole olduk.",
        nextEventId: null,
        effects: {
          gdpGrowth: -4,
          inflation: 15,
          publicSupport: -10,
          countryRelations: { eu: -5, usa: -5 },
          news: [{ title: "Kapalı Ekonomi Duvarı", message: "Türkiye dünya ticaretiyle entegrasyonunu büyük ölçüde kopardı. Ürün çeşitliliği azaldı, fiyatlar tavan.", type: "error" }]
        }
      }
    ]
  },

  "exim_sermaye_kacisi_3": {
    id: "exim_sermaye_kacisi_3",
    sender: "Ekonomi Değerlendirme Raporu",
    subject: "Sonuç: Güven Erozyonu",
    message: "Devletin ihracatçı dövizine zorla el koyma girişimi ve sonrasındaki panik hamleler, yatırımcı güvenini onarılmaz şekilde zedeledi. Milyarlarca dolar yurtdışına kaçtı. Ekonomi daraldı, hazine tamtakır.",
    choices: [
      {
        id: "exim_sermaye_kacisi_3_end",
        label: "Sermaye ülkeyi terk etti.",
        nextEventId: null,
        effects: {
          reserves: -20,
          gdpGrowth: -5,
          stability: -15,
          authority: -5,
          news: [{ title: "Sermaye Kaçışı", message: "Bozulan güven ortamı nedeniyle milyarlarca dolarlık yerli ve yabancı sermaye ülkeyi terk etti.", type: "error" }]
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
console.log('Done injecting exim events');
