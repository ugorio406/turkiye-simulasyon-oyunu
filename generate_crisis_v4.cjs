const fs = require('fs');

const events = {};

function createTree(depth, prefix) {
  if (depth > 6) return null; // reduced to 6 to prevent bundle size issues
  
  const id = `ev_${prefix}`;
  
  const aCount = prefix.split('').filter(c => c === 'A').length;
  const bCount = prefix.split('').filter(c => c === 'B').length;
  const cCount = prefix.split('').filter(c => c === 'C').length;
  
  const isAntiWest = aCount > bCount && aCount > cCount;
  const isProWest = bCount > aCount && bCount > cCount;
  const isNeutral = cCount > aCount && cCount > bCount || (aCount === bCount && cCount === aCount);
  
  const extremeAntiWest = aCount >= 4;
  const extremeProWest = bCount >= 4;
  const extremeNeutral = cCount >= 4;
  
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
      subject = "Askeri Tehdit ve Sınır Güvenliği";
      message = `Sayın Cumhurbaşkanım,\n\nİsrail operasyonları Suriye ve Lübnan'a sıçradı. Güney sınırlarımız doğrudan tehdit altında. ABD Başkanı Turner, bölgedeki müttefiklerini korumak için sistemlerini aktifleştirdi. ${isAntiWest ? "NATO müttefikleri bize istihbarat paylaşımını durdurdu. Kendi göbeğimizi kendimiz kesmek zorundayız." : (isProWest ? "NATO şemsiyesi altındayız ancak ABD, güney sınırımızdaki bazı terör unsurlarını 'İran'a karşı denge unsuru' olarak kullanmaya başladı." : "Bölgedeki bağımsız operasyon yeteneğimiz masada, ancak herhangi bir askeri hamle tüm dengeyi bozabilir.")}\n\nMilli güvenliğimiz için atacağımız adımı belirlemeliyiz:`;
  } else if (depth === 7) {
      subject = "Tarihi Karar Arefesi";
      message = `Sayın Cumhurbaşkanım, yorucu kriz serüveninin son ve en kritik kavşağına girdik. Başkan Jim Turner, kapsamlı bir 'Bölgesel Barış ve Düzen' planı açıkladı ancak bu plan tamamen tek taraflı dayatmalardan oluşuyor. Bizim şu ana kadarki pozisyonumuz sayesinde masada ya güçlü bir aktörüz ya da tamamen dışlanmak üzereyiz. Bu son hamlemiz, önümüzdeki 10 yılın dış politikasını şekillendirecek.\n\nSon sözünüz nedir?`;
  } else if (depth === 6) {
      subject = "Krizin Sonu ve Yeni Dünya Düzeni";
      
      if (extremeAntiWest) {
          message = "Sayın Cumhurbaşkanım,\n\nOrtadoğu krizinin tozu dumanı dağılırken, dünyada yeni sınırlar ve ittifaklar çoktan çizildi. ABD Başkanı Turner liderliğinde İsrail ve Batılı müttefikler 'Ortadoğu İstikrar Paktı'nı kurarak yeni bir güvenlik ve ticaret ağı oluşturdular. Türkiye olarak biz bu anlaşmayı kesin bir dille reddettik ve masayı terk ettik. \n\nBunun yerine Rusya, Çin ve İran ile 'Avrasya Savunma İşbirliği' antlaşmasını imzalayarak kendi alternatif doktrinimizi ilan ettik. İsrail ile diplomatik ve ticari ilişkiler tamamen koparıldı, NATO üyeliğimiz fiilen donduruldu. Ülkemize ağır Batı yaptırımları uygulanıyor ve ciddi bir ekonomik buhran içindeyiz. Ancak dışa bağımlılığımız azaldı, kendi mühimmatımızla kendi sınırlarımızı koruyoruz. Yoksul ama tam bağımsız, izole ama başı dik bir ülke konumundayız. Tarih, bu dönemi 'Türkiye'nin Büyük Kopuşu' olarak yazacak. (Sonuç: Tam Bağımsızlık ve İzolasyon)";
      } else if (extremeProWest) {
          message = "Sayın Cumhurbaşkanım,\n\nOrtadoğu krizinin ardından, ABD öncülüğünde İsrail ve ılımlı Arap devletlerinin katılımıyla 'Camp David 2.0 - Bölgesel Entegrasyon' antlaşması imzalandı. Türkiye olarak bu antlaşmanın en büyük destekçilerinden biri olduk ve kurucu imzacı sıfatıyla masada yerimizi aldık. \n\nABD ile 'Geliştirilmiş Stratejik Ortaklık' belgesini imzalayarak NATO'nun Doğu Akdeniz'deki ileri karakolu rolümüzü pekiştirdik. İsrail ile vizeler kaldırıldı, Doğu Akdeniz doğalgazı Ceyhan üzerinden Avrupa'ya akmaya başladı. Batılı dev fonlar ülkemize akın ediyor, borsa her gün rekor kırıyor. Ekonomi şahlanmış durumda. Ancak İslam dünyası ve küresel güney tarafından 'Siyonizmin kalkanı' ve 'Batı'nın taşeronu' olarak damgalandık. İçerideki muhalif sesleri kısmak zorunda kaldık. Ülkemiz çok zengin, ancak onuru ve bağımsızlık hissi yaralı. (Sonuç: Ekonomik Refah ve Bölgesel Teslimiyet)";
      } else if (extremeNeutral) {
          message = "Sayın Cumhurbaşkanım,\n\nKanlı krizin ardından BM Gücü gözetiminde 'Cenevre Ortadoğu Ateşkes Protokolü' imzalandı. ABD, İsrail ve Filistinli temsilciler kerhen masaya oturdu. Türkiye olarak bu süreçte tamamen 'Uluslararası Hukuk Gözlemcisi' statüsünde kaldık. Ne doğrudan destek verdik, ne de masayı devirdik. \n\nTürkiye hiçbir angajmana girmeyerek çatışmanın ekonomik ve askeri yıkımından korundu. Ancak masada sözümüz geçmedi, yeni kurulan bölgesel ticaret yollarından dışlandık. Herkesin 'güvenilir ama etkisiz' gördüğü, İsviçre modeline benzer silik bir bölgesel aktöre dönüştük. Ekonomi kendi halinde stabil, sınırlarımız güvenli ama Türkiye'nin 'Bölgesel Lider' olma hayalleri tamamen rafa kalktı. Yeni dünya düzeni bizsiz kuruluyor ve biz sadece izliyoruz. (Sonuç: Silik İstikrar ve Diplomatik Hareketsizlik)";
      } else {
          if (isAntiWest) {
              message = "Sayın Cumhurbaşkanım,\n\nKrizin ardından ABD'nin dayattığı tek taraflı barış planı bölgede çöktü. Kısmi bir ateşkes sağlansa da kalıcı bir çözüm üretilemedi. Türkiye olarak Batı'nın dayatmalarına karşı sert çıktık, ancak tamamen kopuşa izin vermedik. \n\nKendi öncülüğümüzde Mısır, Katar ve Suudi Arabistan'ı da ikna ederek 'Bölgesel İnisiyatif Platformu'nu kurduk ve kendi barış şartlarımızı, 'Ankara Doktrini'ni masaya koyduk. Avrupa ve ABD, Türkiye'yi kaybetmemek için bu doktrini zımnen kabul etmek ve bize diplomatik tavizler vermek zorunda kaldı. Ekonomimiz yara aldı, enflasyon yükseldi ama siyasi olarak büyük bir zafer kazandık. Türkiye artık Ortadoğu'da onay makamı olmadan hiçbir iş yapılamayan gerçek bir 'Oyun Kurucu' güce ulaştı. (Sonuç: Etkin Bölgesel Güç ve Kontrollü Kopuş)";
          } else if (isProWest) {
              message = "Sayın Cumhurbaşkanım,\n\nKriz, ABD ve İsrail ekseninin 'Yeni Ortadoğu Vizyonu' antlaşmasıyla sonuçlandı. Batı ittifakıyla uyumlu kalarak bu vizyonda yerimizi aldık ve 'Ticari Entegrasyon' faslını imzaladık. \n\nMasada kendi çıkarlarımızı sonuna kadar savunduk; ABD'den F-35 programına geri dönüş ve gümrük muafiyetleri kopardık. Ekonomi hızla toparlanıyor, dış yatırımlar artıyor. Ancak Filistin meselesinde sadece retorikte kaldık. Komşularımız yangın yeriyken biz ticaretimize baktık. Arap dünyasıyla siyasi ilişkilerimiz soğudu. Halkımız zenginleşiyor ama vicdanen rahatsız. Tarih bizi pragmatist ve fırsatçı bir tüccar devlet olarak hatırlayacak. (Sonuç: Tam Pragmatizm ve Refah)";
          } else {
              message = "Sayın Cumhurbaşkanım,\n\nUluslararası toplumun zorlamasıyla 'Madrid 2 - Kapsamlı Barış Konferansı' düzenlendi. Zorlu kriz sürecini tam bir denge oyunuyla atlattık. Ateşkes anlaşmalarında 'Ana Garantör' olarak bizim de imzamız var. \n\nNe Batı ile ipleri kopardık, ne de Doğu'yu karşımıza aldık. Zaman zaman çizdiğimiz zikzaklar diplomatik güvenilirliğimizi zedelemiş olsa da, kimse bizi tam anlamıyla müttefik görmediği gibi düşman da ilan edemedi. Ülkemizi sıcak savaştan ve ekonomik çöküşten koruduk. Yeni bir ticaret rotasında kilit arabulucu olduk. İnce bir ipte yürüyerek fırtınayı en az hasarla ve kârlı bir şekilde atlattık. (Sonuç: İnce İpte Yürüyüş ve Etkin Arabuluculuk)";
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
      labelA = "Suriye'deki ABD destekli terör unsurlarına karşı kapsamlı hava harekatı başlatalım.";
      labelB = "NATO şemsiyesine güvenip sınırlarımızdaki askeri hareketliliği asgariye indirelim.";
      labelC = "Sınır hattında güvenli bölgeyi BM gücü ile genişletmeyi talep edelim.";
  } else if (depth === 7) {
      labelA = "Başkan Turner'ın planını reddedip kendi 'Ankara Doktrini'mizi ilan edelim!";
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

  if (depth === 8) {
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
                title: "ÖZEL HABER: Krizin Küresel Sonuçları",
                message: "Aylardır süren krizin ardından yeni dünya düzeni ve antlaşmalar şekillendi. Türkiye'nin attığı adımların tarihsel faturası belli oldu.",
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

function createInflationTree(depth, prefix) {
  if (depth > 5) return null;
  
  const id = `ev_inf_${prefix}`;
  
  const aCount = prefix.split('').filter(c => c === 'A').length; // Populist / Soft
  const bCount = prefix.split('').filter(c => c === 'B').length; // Market / Hard
  const cCount = prefix.split('').filter(c => c === 'C').length; // Mixed / Price Control
  
  let subject = "";
  let message = "";
  let sender = "Hazine ve Maliye Bakanlığı Acil Durum Masası";
  
  if (depth === 1) {
      subject = "Hiperenflasyon Uyarısı: Fiyat Kontrolü Kaybedildi!";
      message = "Sayın Cumhurbaşkanım,\n\nYıllık enflasyon oranı %100'ü aşarak tehlikeli bir eşiği geçti. Piyasada fiyatlama davranışı tamamen bozuldu. Temel gıda maddelerinde dahi günlük fiyat değişimleri yaşanıyor. Halkın alım gücü çakılmış durumda ve sokaklarda homurdanmalar artıyor. Acil ve sert bir müdahale paketi açıklamazsak, ekonomi tam anlamıyla hiperenflasyon sarmalına girecek.\n\nİlk adım olarak ne yapalım?";
  } else if (depth === 2) {
      subject = "Sokakların Nabzı ve Ekonomik Reaksiyon";
      message = "Sayın Cumhurbaşkanım,\n\nBir önceki kararımızın piyasadaki ilk dalgaları vurmaya başladı. Ancak enflasyon ateşi halen %100'ün üzerinde seyrediyor. Dar gelirliler geçinemediklerini haykırırken, sanayici maliyetleri öngöremediği için şalter indirmeye hazırlanıyor. Muhalefet erken seçim çağrılarını sıklaştırdı. Ekonomik kriz artık bir rejim krizine dönüşme potansiyeli taşıyor.\n\nİkinci aşama eylem planımız nedir?";
  } else if (depth === 3) {
      subject = "Kritik Eşik: Kurumların Çöküşü mü, Acı Reçete mi?";
      message = "Mevcut tabloda enflasyonist süreç kurumların inandırıcılığını tamamen yok etti. Merkez Bankası'nın açıklamaları piyasa tarafından dikkate alınmıyor. İnsanlar maaşlarını aldıkları gün dövize veya mala saldırıyor. Sendikalar genel grev ilan etmek üzere. Dış güçlerin kur atakları da işin tuzu biberi oldu. Eğer şimdi çok radikal bir karar almazsak kontrolü tamamen yitireceğiz.\n\nNe yapıyoruz?";
  } else if (depth === 4) {
      subject = "Uçurumun Kenarında Bilanço";
      message = "Sayın Cumhurbaşkanım,\n\nHiperenflasyon kontrolden çıkmak üzere veya acı reçete ekonomiyi tamamen durdurdu. Toplumun sabrı tükeniyor ve maliye bürokrasisi yeni bir yönlendirme bekliyor. Kararlarınızın geri dönüşü olmayan sonuçları olacak. \n\nDördüncü aşamada atacağımız adım ülkenin kaderini belirleyecek:";
  } else if (depth === 5) {
      subject = "Son Şans: Hiperenflasyonun Zirvesinde";
      
      let endingMessage = "Sayın Cumhurbaşkanım, hiperenflasyon dönemini geride bırakacak veya ülkeyi tamamen batıracak son tarihi kararın eşiğindeyiz. \n\n";
      if (aCount >= 3) {
          endingMessage += "Uyguladığımız popülist politikalar, para basarak maaşlara zam yapma stratejimiz geçici bir rahatlama sağlasa da fiyatlar genel seviyesini tamamen uçurdu. Ülke bir hiperenflasyon sarmalına hapsoldu. Türk Lirası kağıt parçasına döndü. Sokaklarda kaos var. (Sonuç: Ekonomik Çöküş ve Toplumsal İnfial)";
      } else if (bCount >= 3) {
          endingMessage += "Aldığımız çok acı reçete kararları ve şok faiz artışları enflasyonun belini kırmaya başladı, ancak on binlerce şirket battı, milyonlar işsiz kaldı. Ekonomi durma noktasına geldi. Piyasa stabiliteye kavuşuyor ancak faturası çok ağır oldu. (Sonuç: Şok Tedavisi ve Ağır Resesyon)";
      } else if (cCount >= 3) {
          endingMessage += "Polisiye tedbirler, fiyat kontrolleri ve serbest piyasadan kopuşumuz karaborsayı patlattı. Ülkede çift kur sistemi oluştu. Mallar raflarda yok, ancak el altından çok daha pahalıya satılıyor. Ekonomi Sovyet modeline kaydı ancak enflasyon rakamları kağıt üzerinde düşmeye başladı. (Sonuç: Karaborsa ve Fiyat İllüzyonu)";
      } else {
          endingMessage += "Uyguladığımız zikzaklı politikalar herkesin kafasını karıştırdı. Ne tam bir acı reçete uygulayabildik, ne de tamamen popülizme kaydık. Enflasyon yüksek platoda yapışkan hale geldi ve yavaş yavaş düşmesini beklemekten başka çaremiz kalmadı. Yıllar sürecek bir stagflasyona girdik. (Sonuç: Kayıp Onyıl ve Stagflasyon)";
      }
      
      events[id] = {
        id,
        sender,
        subject,
        message: endingMessage,
        choices: [
          {
            id: id + '_END',
            label: "Raporu Kapat ve Sonucu Kabullen",
            nextEventId: null,
            effects: {
              news: [{
                title: "Hiperenflasyon Süreci ve Sonuçları",
                message: "Aylardır süren yıkıcı enflasyon krizinde hükümetin aldığı son kararlar tarihe geçti. Ülke ekonomisinin nasıl bir yola gireceği artık netleşti.",
                type: "info"
              }]
            }
          }
        ]
      };
      return id;
  }
  
  const nextA = createInflationTree(depth + 1, prefix + 'A');
  const nextB = createInflationTree(depth + 1, prefix + 'B');
  const nextC = createInflationTree(depth + 1, prefix + 'C');

  let labelA = "Popülist/Genişlemeci: Para Bas ve Zam Yap";
  let labelB = "Ortodoks/Acı Reçete: Şok Faiz Artışı ve Kemer Sıkma";
  let labelC = "Kontrolcü/Polisiye: Fiyat Sabitlemesi ve Zabıta Baskını";

  if (depth === 1) {
      labelA = "Memur ve emekliye derhal %50 ara zam yapın. Para basarak finanse edeceğiz.";
      labelB = "Merkez Bankası faizleri %20 daha artırsın, kamu harcamalarını dondurun.";
      labelC = "Temel tüketim maddelerine tavan fiyat getirin, stokçulara hapis cezası verin.";
  } else if (depth === 2) {
      labelA = "Asgari ücreti yeniden belirleyip vergi afları çıkarın, halkı ezemeyiz.";
      labelB = "Dolaylı vergileri artırın, kamu personel alımını tamamen durdurun.";
      labelC = "Market zincirlerine kayyum atayın, döviz işlemlerini kısıtlayın.";
  } else if (depth === 3) {
      labelA = "Vatandaşa doğrudan nakit desteği paketini açıklayın (Helikopter para).";
      labelB = "IMF heyetini gizlice Ankara'ya davet edip standby anlaşması zeminini arayın.";
      labelC = "Zorunlu Döviz Bozdurma kararnamesi çıkarın ve ithalata kotalar koyun.";
  } else if (depth === 4) {
      labelA = "Bütçeyi tamamen salın, tarım ve esnaf desteklerini üçe katlayın.";
      labelB = "Kamu bankalarını kredileri durdurmaya zorlayın, sert bütçe kesintisi yapın.";
      labelC = "Temel ihtiyaç maddelerinin ihracatını yasaklayıp iç piyasaya verin.";
  }

  const effectsA = {
      publicSupport: 2.0,
      inflation: 8.0,
      gdpGrowth: 1.0,
      budget: -20000000000,
      news: [{ title: "Hükümetten Müjde!", message: "Artan enflasyona karşı vatandaşı ezdirmemek adına devasa destek paketleri açıklandı.", type: "success" }]
  };
  
  const effectsB = {
      publicSupport: -4.0,
      inflation: -5.0,
      gdpGrowth: -2.0,
      budget: 10000000000,
      news: [{ title: "Acı Reçete Devrede", message: "Ekonomide sert fren! Kemer sıkma politikaları ve şok faiz artışları iş dünyasını vurdu.", type: "error" }]
  };

  const effectsC = {
      publicSupport: -1.0,
      inflation: -2.0,
      gdpGrowth: -3.0,
      socialTension: 3.0,
      news: [{ title: "Marketlere Baskın!", message: "Hükümet enflasyonun faturasını stokçulara ve zincir marketlere kesti, raflar boşalmaya başladı.", type: "info" }]
  };

  if (depth === 1) {
      effectsA.minimumWageDelta = 50; // Memur ve emekliye %50 zam, asgari ücrete de yansısın
      effectsA.monthlyMoneyPrintingDelta = 100000000000; // Para basımı
  } else if (depth === 2) {
      effectsA.minimumWageDelta = 30; // Asgari ücrete %30 zam
      effectsA.budget = -20000000000;
      effectsB.taxRatesDelta = { kdv: 5, otv: 10 }; // Dolaylı vergileri artırın
  } else if (depth === 3) {
      effectsA.monthlyMoneyPrintingDelta = 50000000000; // Helikopter para, aylık 50 milyar TL ekstra basım
  } else if (depth === 4) {
      effectsA.budget = -50000000000; // Bütçeyi salın
  }

  events[id] = {
    id,
    sender,
    subject,
    message,
    choices: [
      { id: id + '_A', label: labelA, nextEventId: nextA, effects: effectsA },
      { id: id + '_B', label: labelB, nextEventId: nextB, effects: effectsB },
      { id: id + '_C', label: labelC, nextEventId: nextC, effects: effectsC }
    ]
  };
  
  return id;
}

createTree(1, "1");
createInflationTree(1, "1");

const stream = fs.createWriteStream('src/data/crisisEvents.ts');

stream.write(`export interface CrisisChoice {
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
    minimumWageDelta?: number;
    monthlyMoneyPrintingDelta?: number;
    taxRatesDelta?: Record<string, number>;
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

export const CRISIS_EVENTS: Record<string, CrisisEvent> = `);

stream.write(JSON.stringify(events, null, 2));
stream.write(`;\n`);
stream.end(() => {
  console.log("File written successfully.");
});

