export function generatePersonnelNews(minId: string, minName: string, changeType: 'increase' | 'decrease') {
  const num = Math.floor(Math.random() * 8000) + 1200;
  const numFormatted = new Intl.NumberFormat('tr-TR').format(num);

  const increaseNews = [
    { title: `Atama Müjdesi! ${minName} Bakanlığı'na ${numFormatted} Yeni Kadro`, message: `Yüz binlerce adayın beklediği haber geldi. ${minName} bünyesinde çalışmak üzere tam ${numFormatted} yeni personel alınacağı açıklandı.` },
    { title: `${numFormatted} Memur ${minName} Bakanlığı'nda Göreve Başlıyor`, message: `Devlet kurumlarında istihdam hamlesi sürüyor. Bakanlık teşkilatına katılacak ${numFormatted} yeni memurla hizmet kalitesinin artması hedefleniyor.` },
    { title: `Gençlere İş Kapısı: ${minName} Bakanlığı ${numFormatted} Kişi Alacak`, message: `İstihdama can suyu! ${minName} Bakanlığı ${numFormatted} kişilik personel alımına imza atarak gençlere yeni bir gelecek sundu.` },
    { title: `${minName} Bakanlığı'ndan Büyük Atama: ${numFormatted} Kişi`, message: `Atama bekleyenlere büyük müjde! Tam ${numFormatted} yeni memur ${minName} Bakanlığı saflarında göreve başlayacak.` },
    { title: `Memur Sayısında Artış: ${minName} Büyüyor`, message: `Kamu hizmetlerinin daha verimli yürütülmesi amacıyla ${minName} Bakanlığı ${numFormatted} kişilik yeni atama kararı aldı.` },
    { title: `Devlette ${numFormatted} Yeni Kadro Açıldı`, message: `${minName} teşkilatı ülke genelinde eksik kadroları doldurmak için ${numFormatted} yeni memur atıyor. İşsizliğe olumlu yansıyacak.` },
    { title: `Bakanlık Koridorları Şenleniyor`, message: `Uzun süredir personel yetersizliğinden şikayet edilen ${minName} Bakanlığı, ${numFormatted} kişilik alımla derin bir nefes alacak.` },
    { title: `Kariyer Fırsatı: ${numFormatted} Kamu Personeli Alımı`, message: `Devlet kapısında iş arayanlar için muazzam bir fırsat doğdu. ${minName} Bakanlığı ${numFormatted} memur alımı için düğmeye bastı.` },
    { title: `Hizmet Kalitesi İçin ${numFormatted} Yeni İstihdam`, message: `Vatandaşa sunulan hizmetin hızlanması adına ${minName} Bakanlığı ${numFormatted} kişilik dev bir kadro genişlemesine gitti.` },
    { title: `${minName} Personel Alımı Sınavları Yaklaşıyor`, message: `KPSS hazırlıkları hızlandı! ${minName} Bakanlığı tarafından alınacak ${numFormatted} kişilik kadroya girmek isteyen adaylar dershanelere akın etti.` },
    { title: `Bakanlık'tan İstihdam Müjdesi: ${numFormatted} Kişi Aranıyor`, message: `${minName} bünyesinde açılacak yeni birimler için tam ${numFormatted} memur aranıyor. Gençler umutlu.` },
    { title: `Kamuda Büyüme Devam Ediyor`, message: `Devlet mekanizması büyüyor! ${minName} Bakanlığı'nın ${numFormatted} kişilik yeni personel alımı piyasalarda olumlu karşılandı.` },
    { title: `Atama Heyecanı: ${minName} ${numFormatted} Kadro Açtı`, message: `Sosyal medyada günlerdir trend olan atama talebi sonuç verdi. Bakanlık nihayet ${numFormatted} kişilik yeni kadro onayını verdi.` },
    { title: `${numFormatted} Yeni Memur Göreve Başlıyor`, message: `${minName} Bakanlığı tarafından atanan ${numFormatted} personel, bu ay itibariyle ülkenin dört bir yanında mesaiye başladı.` },
    { title: `Personel Takviyesi Geldi: ${numFormatted} Atama`, message: `İş yükü altında ezilen ${minName} Bakanlığı çalışanlarına müjde! ${numFormatted} kişilik personel alımıyla iş yükü hafifliyor.` },
    { title: `İstihdama Büyük Katkı: ${minName}`, message: `İşsizlik rakamlarını aşağı çekecek dev bir adım atıldı. Bakanlık ${numFormatted} kişilik alımla devlete taze kan pompalıyor.` },
    { title: `Memur Alımında Rekor Kırıldı: ${numFormatted} Kişi`, message: `${minName} Bakanlığı ${numFormatted} kişilik eşsiz bir personel alım kampanyasıyla genç işsizliğe merhem oldu.` },
    { title: `${numFormatted} Kadro Müjdesi Gençleri Sevindirdi`, message: `Atama bekleyen üniversite mezunları ${minName} Bakanlığı'nın açıkladığı ${numFormatted} kadroyla bayram sevinci yaşıyor.` },
    { title: `Devlet Kadrosuna Katılma Fırsatı: ${numFormatted} Alım`, message: `KPSS puanlarıyla atanmayı bekleyen adaylara dev fırsat. ${minName} Bakanlığı kapılarını ardına kadar açtı.` },
    { title: `Bakanlık Kapasitesini Artırıyor`, message: `Artan nüfus ve ihtiyaçlar doğrultusunda ${minName} Bakanlığı ${numFormatted} memur alarak kapasite artırımına gitti.` },
    { title: `Yeni İş Kapısı: Kamuda ${numFormatted} İstihdam`, message: `Ekonomiye can suyu. ${minName} Bakanlığı'nın genişlemesiyle ${numFormatted} kişi düzenli bir gelire kavuşacak.` },
    { title: `${minName} Personel Sayısı Zirvede`, message: `Yapılan son ${numFormatted} kişilik atamayla personel sayısında zirveye ulaşan bakanlık, vatandaşa daha iyi hizmet sözü verdi.` },
    { title: `${numFormatted} Atama Gerçekleşti: Yüzler Gülüyor`, message: `${minName} Bakanlığı'nda göreve başlayacak olan ${numFormatted} yeni memurun kura çekimleri ve atamaları başarıyla tamamlandı.` },
    { title: `Gelecek Güvencesi: Memurluk`, message: `Özel sektördeki belirsizliklerden kaçan gençler için ${minName} Bakanlığı'nın açtığı ${numFormatted} yeni kadro bir sığınak oldu.` },
    { title: `Bakanlık'tan Dev İstihdam Hamlesi: ${numFormatted} Memur`, message: `Ülke ekonomisine ve istihdama yön verecek olan bu büyük personel alımı ${minName} çatısı altında gerçekleşiyor.` }
  ];

  const decreaseNews = [
    { title: `Şok Karar: ${numFormatted} Memur ${minName} Bakanlığından İşten Çıkartıldı!`, message: `Kamuda deprem! ${minName} Bakanlığı'nda bütçe kesintileri nedeniyle tam ${numFormatted} memurun görevine son verildi.` },
    { title: `Memur Kıyımı! ${minName} Bakanlığı ${numFormatted} Personel Çıkardı`, message: `Kemer sıkma politikaları devlete sıçradı. ${minName} Bakanlığı'nda çalışan ${numFormatted} memur bir gecede işsiz kaldı.` },
    { title: `Devlette Küçülme: ${minName} Daralıyor`, message: `Kamu kurumlarında tasarruf tedbirleri kapsamında ${minName} Bakanlığı ${numFormatted} kişilik bir personel kesintisine gitti.` },
    { title: `${numFormatted} Çalışan Sokağa Döküldü`, message: `İşten çıkarılan ${numFormatted} memur bakanlık binası önünde eylem yapıyor. Sendikalar ayağa kalktı!` },
    { title: `Kamuda İş Güvencesi Bitti mi?`, message: `${minName} Bakanlığı'nın toplu işten çıkarmaları, ${numFormatted} memuru vururken 'ömür boyu iş garantisi' efsanesini yıktı geçti.` },
    { title: `Tasarruf Faturası ${numFormatted} Memura Kesildi`, message: `Ekonomik zorlukların faturasını ${minName} Bakanlığı memurları ödedi. ${numFormatted} kişi artık işsizler ordusunun bir parçası.` },
    { title: `İşsizlik Artacak: ${minName} Bakanlığı'ndan ${numFormatted} Çıkarma`, message: `Özel sektörden sonra devlet de eleman çıkarıyor. Bakanlıktan yapılan ${numFormatted} kişilik işten çıkarmanın işsizlik oranını fırlatması bekleniyor.` },
    { title: `Gözyaşları Sel Oldu: ${numFormatted} Kişi İhraç Edildi`, message: `Yıllarını devlete veren ${numFormatted} memur ${minName} Bakanlığı tarafından kapı önüne kondu. Aileler perişan.` },
    { title: `Bakanlık Koridorları Boş Kaldı`, message: `${numFormatted} kişilik devasa işten çıkarmalar sonrası ${minName} Bakanlığı'nda işler durma noktasına geldi. Vatandaşlar hizmet alamıyor.` },
    { title: `Memur Sendikalarından Grev Tehdidi`, message: `${minName} Bakanlığı'ndaki ${numFormatted} memuru kapsayan kıyım sonrası sendikalar genel grev ilan etmeye hazırlanıyor.` },
    { title: `Devlette Küçülme Acı Oldu`, message: `Verimlilik bahanesiyle ${minName} Bakanlığı'ndan gönderilen ${numFormatted} kişi şimdi kara kara kara düşünüyor.` },
    { title: `${minName} Bakanlığı'nda Neler Oluyor?`, message: `Bakanlık içerisindeki bu ${numFormatted} kişilik personel tasfiyesi siyasetin de bir numaralı gündemi haline geldi.` },
    { title: `Kamu Hizmetlerinde Aksama Uyarısı`, message: `Uzmanlar uyarıyor: ${minName} Bakanlığı'nın ${numFormatted} deneyimli personelini işten çıkarması, sistemin çökmesine neden olabilir.` },
    { title: `KPSS Mağdurlarına Yeni Bir Darbe`, message: `Zar zor devlete kapak atan memurlar, ${minName} Bakanlığı'nın acımasız tasarruf tırpanına kurban gitti. Tam ${numFormatted} kişi atıldı.` },
    { title: `Devlet Memurluğu Hayal Kırıklığı Oldu`, message: `İş güvencesi var diye memur olan binlerce vatandaş, ${minName} Bakanlığı'nın ${numFormatted} kişilik ihraç kararıyla şaşkına döndü.` },
    { title: `Ekonomik Kriz Devleti Vurdu`, message: `${minName} Bakanlığı bütçesini denkleştirmek için ${numFormatted} personeline kıydı. Çıkarılanlar sosyal medyadan isyan ediyor.` },
    { title: `Memurluktan İşsizliğe Keskin Düşüş`, message: `Dün saygın bir devlet memuruyken bugün İŞKUR kapılarında sıraya giren ${numFormatted} bakanlık eski çalışanı çaresiz.` },
    { title: `Tasfiye Dalgası ${minName}'nı Vurdu`, message: `Kamu kurumlarında başlayan tasfiye dalgasının en büyük kurbanı ${numFormatted} kişi ile ${minName} Bakanlığı çalışanları oldu.` },
    { title: `Bakanlıkta Şok Tasarruf Tedbirleri`, message: `Tasarruf etmek için ilk akla gelen şeyin ${numFormatted} personeli çıkarmak olması, çalışanları derinden yaraladı.` },
    { title: `Memurlar İş Bekliyor, Devlet ${numFormatted} Kişiyi Kovuyor`, message: `Milyonlar atama beklerken, içerideki ${numFormatted} çalışanını kovan ${minName} Bakanlığı eleştiri oklarının hedefinde.` },
    { title: `İhraç Listeleri Yayınlandı: ${numFormatted} Kişi Çıkarıldı`, message: `Gece yarısı yayınlanan ihraç listelerinde adını gören ${numFormatted} bakanlık çalışanı büyük bir şok yaşadı.` },
    { title: `Kamu Vicdanı Yaralandı`, message: `Hiçbir gerekçe gösterilmeden, sadece bütçe kısılması sebebiyle ${numFormatted} memurun ekmeğiyle oynandı.` },
    { title: `Devlette İşten Çıkarmalar Başladı`, message: `Sıra kime gelecek korkusu tüm kamu kurumlarını sardı. ${minName} Bakanlığı'ndaki ${numFormatted} kişilik ihraç dalgası bir başlangıç olabilir.` },
    { title: `İşsizler Ordusuna ${numFormatted} Beyaz Yakalı Akını`, message: `Özel yeteneklere ve diplomaya sahip ${numFormatted} memur, zorlu iş piyasasına atılmak zorunda bırakıldı.` },
    { title: `Bakanlık Bütçesi Çalışanın Cebinden Çıktı`, message: `Delik deşik olan bütçeyi toparlamak için ${minName} Bakanlığı kolaya kaçtı ve ${numFormatted} personeli kapı dışarı etti.` }
  ];

  const pool = changeType === 'increase' ? increaseNews : decreaseNews;
  const selected = pool[Math.floor(Math.random() * pool.length)];
  return {
    id: Math.random().toString(),
    title: selected.title,
    message: selected.message,
    type: changeType === 'increase' ? 'success' as const : 'error' as const
  };
}

export function generateProjectCompletionNews(projectName: string, minId: string, minName: string) {
  const pool = [
    { title: `Dev Proje Hizmete Girdi: ${projectName}`, message: `${minName} Bakanlığı tarafından yürütülen ${projectName} projesi büyük bir coşkuyla açıldı. Ülke ekonomisine ve istihdama katkısı şimdiden hissediliyor.` },
    { title: `Açılış Heyecanı: ${projectName}`, message: `Uzun süredir yapımı devam eden ${projectName} tamamlandı. Vatandaşlar projeye yoğun ilgi gösteriyor, bölgesel kalkınma hız kazanacak.` },
    { title: `${minName} Bakanlığı'ndan Dev Eser: ${projectName}`, message: `Söz verildiği gibi ${projectName} bitirildi ve halkın hizmetine sunuldu. Bu hamlenin ulusal prestiji artırması bekleniyor.` },
    { title: `Yatırımlar Meyvesini Veriyor: ${projectName}`, message: `Bütçeden ayrılan dev kaynaklarla tamamlanan ${projectName} projesinin açılışı yapıldı. Gelecek nesillere miras niteliğinde bir eser.` },
    { title: `${projectName} Tamamlandı, Mutluluk Gözyaşları`, message: `Bölge halkının yıllardır beklediği ${projectName} sonunda gerçek oldu. Açılış töreninde duygusal anlar yaşandı.` }
  ];
  const selected = pool[Math.floor(Math.random() * pool.length)];
  return {
    id: Math.random().toString(),
    title: selected.title,
    message: selected.message,
    type: 'success' as const
  };
}
