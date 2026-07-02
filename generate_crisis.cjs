const fs = require('fs');

const events = {};

function createTree(depth, prefix) {
  if (depth > 9) return null;
  
  const id = `ev_${prefix}`;
  
  const aCount = prefix.split('').filter(c => c === 'A').length;
  const bCount = prefix.split('').filter(c => c === 'B').length;
  const cCount = prefix.split('').filter(c => c === 'C').length;
  
  const isAntiWest = aCount > bCount && aCount > cCount;
  const isProWest = bCount > aCount && bCount > cCount;
  const isNeutral = cCount > aCount && cCount > bCount || (aCount === bCount && cCount === aCount);
  
  const extremeAntiWest = aCount >= 5;
  const extremeProWest = bCount >= 5;
  const extremeNeutral = cCount >= 5;
  
  let subject = "";
  let message = "";
  let sender = "Dışişleri Bakanlığı İstihbarat Raporu";
  
  if (depth === 1) {
      subject = "Acil Kod: Orta Doğu'da Çatışmalar Şiddetlendi";
      message = "Sayın Cumhurbaşkanım,\n\nİsrail ordusu, Gazze ve Batı Şeria'da eşzamanlı ve çok geniş çaplı bir kara operasyonu başlattı. ABD Başkanı Jim Turner, yaptığı ulusa sesleniş konuşmasında İsrail'in kendini savunma hakkını 'koşulsuz ve sınırsız' olarak desteklediklerini duyurdu. Bölgedeki sivil kayıplar hızla artarken, uluslararası kamuoyu bizden net bir tepki bekliyor. Bu kriz, dış politikamızda bir dönüm noktası olabilir.\n\nNasıl bir pozisyon alalım?";
  } else if (depth === 2) {
      subject = "İlk Tepkilerin Yansımaları";
      if (prefix.endsWith('A')) {
          message = "Ticareti durdurma ve sert kınama kararımız Washington'da soğuk duş etkisi yarattı. Başkan Jim Turner'ın ulusal güvenlik danışmanları, Türkiye'ye yönelik bazı teknoloji ambargolarını masaya yatırdı. İsrail lobisi Kongre'de aleyhimize tasarılar hazırlıyor. Diğer yandan Arap sokağında büyük bir prestij kazandık.\n\nABD'nin olası ambargosuna karşı nasıl bir yol izlemeliyiz?";
      } else if (prefix.endsWith('B')) {
          message = "İtidal ve ateşkes çağrımız ABD tarafında memnuniyetle karşılansa da, iç kamuoyunda ve Arap dünyasında 'pasif kalmakla' suçlanıyoruz. Bazı büyük şehirlerimizde protestolar başladı. İsrail ise operasyonlarını genişleterek devam ettiriyor ve diplomatik çağrılara kulak tıkıyor.\n\nİç baskıları hafifletmek ve süreci yönetmek için ne yapalım?";
      } else {
          message = "BM'yi acil toplantıya çağırmamız ve dolaylı diplomatik kanalları kullanmamız uluslararası arenada zaman kazandırdı. Ancak sahadaki kan akmaya devam ediyor. Taraflar bizim bu 'bekle-gör' ve kurumsal yaklaşımımızı kendi lehlerine yorumlamaya çalışıyor.\n\nBir sonraki hamlemiz ne olmalı?";
      }
  } else if (depth === 3) {
      subject = "Genişleyen Kriz ve Uluslararası Baskı";
      message = "Sayın Cumhurbaşkanım,\n\nAttığımız adımlar sonrası bölgedeki tansiyon farklı bir boyuta taşındı. ABD ve İsrail ekseni ile Doğu/İslam bloku arasındaki fay hatları derinleşiyor. Ekonomik göstergelerimiz ve iç siyasetteki hararet doğrudan kararlarımıza endeksli hale geldi.\n\nYeni bir stratejik karar eşiğindeyiz:";
  } else if (depth === 4) {
      subject = "Diplomatik Kırılma Noktası";
      message = `Ortadoğu'daki ateş çemberi giderek büyüyor. Kararlarımız bizi ${isAntiWest ? "yeni bir Doğu Paktı'na veya tam bağımsız bir yalnızlığa" : (isProWest ? "NATO şemsiyesi altında pragmatik bir güvenceye" : "çok taraflı, riskli ama esnek bir denge arayışına")} doğru itti. ABD Başkanı Jim Turner, Avrupa müttefiklerine Türkiye'nin tutumu hakkında kapalı kapılar ardında brifingler veriyor.\n\nKrizin seyrini değiştirecek kritik bir eşikteyiz:`;
  } else if (depth === 5) {
      subject = "Yeni İttifaklar Zirvesi";
      message = `Sayın Cumhurbaşkanım,\n\nBölgede vekil güçler üzerinden asimetrik savaş başladı. Sınırlarımızda yeni mülteci dalgaları oluşma riski var. ${isAntiWest ? "ABD, Türkiye'yi Doğu Akdeniz'de yalnız bırakmak için Yunanistan-Güney Kıbrıs-İsrail üçlüsüyle yeni bir tatbikat başlattı." : (isProWest ? "ABD ile yürüttüğümüz diplomasi sayesinde ekonomik yaptırımlardan şimdilik kurtulduk ancak İslam dünyasında itibarımız zedeleniyor." : "Uluslararası platformlardaki mekik diplomasimiz sürüyor, herkesle konuşuyoruz ama kimse bize tam güvenmiyor.")}\n\nBu aşamada nasıl bir hamle yapalım?`;
  } else if (depth === 6) {
      subject = "Ekonomik Savaş ve Küresel Daralma";
      message = `Sayın Cumhurbaşkanım,\n\nSıcak çatışmalar yerini ekonomik yıpratma savaşına bıraktı. Küresel tedarik zincirleri tıkandı, enerji fiyatları fırladı. ${isAntiWest ? "Batılı fonlar piyasalarımızdan hızla çıkıyor. Çin ve Katar'dan swap hattı teklifleri var ancak ağır siyasi tavizler içeriyor." : (isProWest ? "Batı sermayesi ülkemizde güvenli liman arıyor ancak bu fonlar siyasi boyunduruk hissini artırıyor." : "Piyasalar tedirgin, yatırımcılar net bir yön tayin edemiyor. Sıcak para giriş çıkışları çok dalgalı.")}\n\nEkonomik güvenliğimizi sağlamak için ne karar verelim?`;
  } else if (depth === 7) {
      subject = "Askeri Tehdit ve Sınır Güvenliği";
      message = `Sayın Cumhurbaşkanım,\n\nİsrail operasyonları Suriye ve Lübnan'a sıçradı. Güney sınırlarımız doğrudan tehdit altında. ABD Başkanı Turner, bölgedeki müttefiklerini korumak için sistemlerini aktifleştirdi. ${isAntiWest ? "NATO müttefikleri bize istihbarat paylaşımını durdurdu. Kendi göbeğimizi kendimiz kesmek zorundayız." : (isProWest ? "NATO şemsiyesi altındayız ancak ABD, güney sınırımızdaki bazı terör unsurlarını 'İran'a karşı denge unsuru' olarak kullanmaya başladı." : "Bölgedeki bağımsız operasyon yeteneğimiz masada, ancak herhangi bir askeri hamle tüm dengeyi bozabilir.")}\n\nMilli güvenliğimiz için atacağımız adımı belirlemeliyiz:`;
  } else if (depth === 8) {
      subject = "Tarihi Karar Arefesi";
      message = `Sayın Cumhurbaşkanım, yorucu kriz serüveninin son ve en kritik kavşağına girdik. Başkan Jim Turner, kapsamlı bir 'Bölgesel Barış ve Düzen' planı açıkladı ancak bu plan tamamen tek taraflı dayatmalardan oluşuyor. Bizim şu ana kadarki pozisyonumuz sayesinde masada ya güçlü bir aktörüz ya da tamamen dışlanmak üzereyiz. Bu son hamlemiz, önümüzdeki 10 yılın dış politikasını şekillendirecek.\n\nSon sözünüz nedir?`;
  } else if (depth === 9) {
      subject = "Krizin Sonu ve Yeni Dünya Düzeni";
      
      if (extremeAntiWest) {
          message = "Sayın Cumhurbaşkanım,\n\nKrizin sonunda Türkiye, tam bir Anti-Emperyalist ve Avrasyacı çizgiye oturdu. İsrail ile ilişkiler tamamen koptu, NATO ile köprüler atıldı. İçeride büyük bir ekonomik buhran yaşandı, ancak Rusya ve Çin ile yeni bir \"Doğu Paktı\" kurduk. Ülke fakirleşti ancak dış vesayet prangalarından kurtulduğunu iddia ediyor. (Sonuç: Tam Bağımsızlık ve İzolasyon)";
      } else if (extremeProWest) {
          message = "Sayın Cumhurbaşkanım,\n\nTürkiye, Batı blokuna ve ABD'ye sadık bir politika izleyerek NATO'nun ileri karakolu rolünü perçinledi. Ekonomiye devasa sıcak para girişleri oldu, refah seviyemiz hızla arttı. Ancak Arap dünyasında 'Siyonizmin suç ortağı' olarak damgalandık. İsrail bölgede istediğini aldı. Ülkemiz zengin, ancak onuru yaralı hissediyor. (Sonuç: Ekonomik Refah ve Bölgesel Teslimiyet)";
      } else if (extremeNeutral) {
          message = "Sayın Cumhurbaşkanım,\n\nKriz boyunca inanılmaz bir bürokratik tarafsızlık ve orta yol politikası izledik. Hiçbir şeye tam itiraz etmedik, kimseyi de tam desteklemedik. Bunun sonucunda ülke dışı sıcak çatışmalardan tamamen korunduk ama uluslararası masalarda silik bir figüre dönüştük. Ekonomi kendi halinde stabil kaldı, ancak Türkiye'nin bölgesel güç olma hayalleri rafa kalktı. (Sonuç: Silik İstikrar ve Diplomatik Hareketsizlik)";
      } else {
          if (isAntiWest) {
              message = "Sayın Cumhurbaşkanım,\n\nBatı'ya karşı sert, ancak pragmatik açık kapılar bırakan bir vizyon izledik. 'Kontrollü gerginlik' politikası, Türkiye'yi bölgede oyun kurucu yaptı. Avrupa ve ABD, Türkiye'yi kaybetmemek için tavizler vermek zorunda kaldı. Ekonomimiz yara alsa da onurlu ve dengeli bir güç projeksiyonu çizdik. (Sonuç: Etkin Bölgesel Güç ve Kontrollü Kopuş)";
          } else if (isProWest) {
              message = "Sayın Cumhurbaşkanım,\n\nGenel olarak Batı ittifakıyla uyumlu, ancak kendi çıkarlarımızı da diplomasi masasında savunan bir yol izledik. Türkiye ekonomisi dış fonlarla büyürken, Filistin meselesinde sadece retorikte kaldık. Zenginleşirken komşularımızdaki krizlere göz yumduk. Tarih bizi pragmatist tüccar olarak hatırlayacak. (Sonuç: Tam Pragmatizm ve Refah)";
          } else {
              message = "Sayın Cumhurbaşkanım,\n\nZorlu kriz sürecini tam bir denge oyunuyla atlattık. Ateşkes anlaşmalarında arabulucu olarak imzamız var. Kimse bizi tam anlamıyla müttefik görmese de düşman da ilan etmedi. Zaman zaman zikzaklar çizmemiz güvenilirliğimizi zedelese de, fırtınayı en az hasarla atlattık. (Sonuç: İnce İpte Yürüyüş ve Arabuluculuk)";
          }
      }
  }

  const nextA = createTree(depth + 1, prefix + 'A');
  const nextB = createTree(depth + 1, prefix + 'B');
  const nextC = createTree(depth + 1, prefix + 'C');

  let labelA = "Radikal/Sert Hamle";
  let labelB = "Ilımlı/Müttefik Hamlesi";
  let labelC = "Orta Yolcu/Kurumsal Hamle";

  if (depth === 1) {
      labelA = "İsrail'i sertçe kına ve ticareti tamamen durdur.";
      labelB = "Tarafları itidale çağır ve NATO ile eşgüdümlü hareket et.";
      labelC = "Birleşmiş Milletler'i acil toplantıya çağırıp uluslararası hukuku vurgula.";
  } else if (depth === 2) {
      labelA = "Geri adım yok! ABD üslerinin statüsünü tartışmaya açalım.";
      labelB = "Gizli diplomasi yürütüp Washington'a güvence verelim.";
      labelC = "Uluslararası Ceza Mahkemesi'ne resmi başvuruda bulunalım.";
  } else if (depth === 3) {
      labelA = "Brest-Litovsk misali: ABD bankacılık sisteminden kademeli çıkış planı açıklayalım.";
      labelB = "Ekonomik kurmayları Washington'a gönderip perde arkası uzlaşma arayalım.";
      labelC = "Bölgesel aktörlerle (Mısır, Suudi Arabistan) ortak komisyon kuralım.";
  } else if (depth === 4) {
      labelA = "Rusya ve Çin ile acil güvenlik zirvesi toplayalım.";
      labelB = "ABD ile ortak bir barış gücü inisiyatifi başlatalım.";
      labelC = "İslam İşbirliği Teşkilatı'nı ortak bildiriye zorlayalım.";
  } else if (depth === 5) {
      labelA = "Doğu Akdeniz'deki tüm sismik gemilerimize donanma koruması verelim.";
      labelB = "İsrail ile enerji işbirliği görüşmelerini yeniden başlatalım.";
      labelC = "Kıbrıs merkezli yeni bir BM destekli arabuluculuk misyonu önerelim.";
  } else if (depth === 6) {
      labelA = "BRICS üyeliği için resmi süreci hızlandıralım ve doları ticaretten çıkaralım.";
      labelB = "Merkez Bankası'na Batılı fonları çekmek için faiz artırımı yetkisi verelim.";
      labelC = "AB ile Gümrük Birliği güncellemesi için müzakere isteyelim.";
  } else if (depth === 7) {
      labelA = "Suriye'deki ABD destekli terör unsurlarına karşı kapsamlı hava harekatı başlatalım.";
      labelB = "NATO şemsiyesine güvenip sınırlarımızdaki askeri hareketliliği asgariye indirelim.";
      labelC = "Sınır hattında güvenli bölgeyi BM gücü ile genişletmeyi talep edelim.";
  } else if (depth === 8) {
      labelA = "Başkan Turner'ın planını reddedip kendi bölgesel doktrinimizi ilan edelim!";
      labelB = "Planı aynen kabul edip ABD ile masaya oturalım.";
      labelC = "Plandaki maddelerin esnetilmesi için garantör ülkelerle müzakere başlatalım.";
  }

  // Define effects
  const generateNews = (choiceType) => {
     let title, message, type;
     if (choiceType === 'A') {
         title = "Radikal Kararların Yankıları";
         message = "Türkiye'nin aldığı sert kararlar dış basında 'Ankara'nın Batı'dan kopuşu' olarak yorumlanırken, milliyetçi ve muhafazakar tabanda heyecan yarattı.";
         type = "error";
     } else if (choiceType === 'B') {
         title = "Diplomatik Bahar Havası";
         message = "Batı dünyasıyla uzlaşmacı adımlar piyasalarda olumlu karşılandı. Türk Lirası değer kazandı, ancak muhalefet 'taviz verildiğini' iddia ediyor.";
         type = "success";
     } else {
         title = "Orta Yol Arayışları Sürüyor";
         message = "Ankara'nın diplomatik ve kurumsal çözüm arayışları devam ediyor. Uzmanlar 'Türkiye kimseyi karşısına almadan süreci yönetmeye çalışıyor' değerlendirmesinde bulundu.";
         type = "info";
     }
     
     if (depth === 1) {
         if (choiceType === 'A') {
             title = "Köşe Yazısı: Eksen Kayması mı, Dik Duruş mu?";
             message = "Türkiye'nin İsrail'e karşı aldığı sert yaptırımlar piyasalarda deprem etkisi yarattı. Ünlü analist C.A. 'Hükümet Batı ile ipleri tamamen koparmayı göze almış görünüyor' dedi.";
         } else if (choiceType === 'B') {
             title = "Köşe Yazısı: Pasifizm Sınavı";
             message = "Hükümetin Ortadoğu'da artan katliamlara sadece 'itidal' çağrısı yapması, muhafazakar tabanda büyük hayal kırıklığı yarattı. Borsada ise ılımlı rüzgarlar esiyor.";
         } else {
             title = "Kurumsal Diplomasi Dönemi";
             message = "BM'yi göreve çağıran Ankara, uluslararası hukuku merkeze alıyor. Diplomatlar 'Türkiye doğru olanı yaptı ama BM bu krizi çözebilir mi şüpheli' diyor.";
         }
     }
     return [{ title, message, type }];
  };

  const effectsA = {
      publicSupport: 1.0,
      countryRelations: { usa: -8, israel: -12, palestine: 12, russia: 5, china: 5 },
      gdpGrowth: -0.2,
      inflation: 0.8,
      news: generateNews('A')
  };
  
  const effectsB = {
      publicSupport: -0.5,
      countryRelations: { usa: 5, israel: 5, palestine: -8, eu: 3 },
      gdpGrowth: 0.15,
      inflation: -0.4,
      news: generateNews('B')
  };

  const effectsC = {
      publicSupport: 0.2,
      countryRelations: { usa: -1, israel: -2, palestine: 4, un: 5 },
      gdpGrowth: 0.0,
      inflation: 0.1,
      news: generateNews('C')
  };

  if (depth === 9) {
      events[id] = {
        id,
        sender,
        subject,
        message,
        choices: [
          {
            id: id + '_END',
            label: "Raporu Kapat ve Sonucu Kabullen",
            nextEventId: null,
            effects: {
              news: [{
                title: "ÖZEL HABER: Kriz Sona Erdi",
                message: "Uzun süren Ortadoğu krizi, Türkiye'nin son kararlarıyla tamamen yeni bir faza evrildi. Tüm dünya Ankara'nın bu tarihi hamlelerini ve sonuçlarını konuşuyor.",
                type: "info"
              }]
            }
          }
        ]
      };
  } else {
      events[id] = {
        id,
        sender,
        subject,
        message,
        choices: [
          {
            id: id + '_A',
            label: labelA,
            nextEventId: nextA,
            effects: effectsA
          },
          {
            id: id + '_B',
            label: labelB,
            nextEventId: nextB,
            effects: effectsB
          },
          {
            id: id + '_C',
            label: labelC,
            nextEventId: nextC,
            effects: effectsC
          }
        ]
      };
  }
  
  return id;
}

createTree(1, "1");

const fileContent = `export interface CrisisChoice {
  id: string;
  label: string;
  nextEventId: string | null;
  effects: {
    publicSupport?: number;
    budget?: number;
    reserves?: number;
    gdpGrowth?: number;
    stability?: number;
    socialTension?: number;
    inflation?: number;
    countryRelations?: Record<string, number>;
    news?: { title: string; message: string; type: "info" | "success" | "error" }[];
  };
}

export interface CrisisEvent {
  id: string;
  sender: string;
  subject: string;
  message: string;
  choices: [CrisisChoice] | [CrisisChoice, CrisisChoice] | [CrisisChoice, CrisisChoice, CrisisChoice];
}

export const CRISIS_EVENTS: Record<string, CrisisEvent> = ${JSON.stringify(events, null, 2)};
`;

fs.writeFileSync('src/data/crisisEvents.ts', fileContent);
