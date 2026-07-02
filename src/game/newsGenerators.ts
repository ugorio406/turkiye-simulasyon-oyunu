import { Policy } from '../types';

export function generateInflationNews(prevState: any, newInflation: number, deltaInflation: number) {
  let news = [];

  const addNews = (pool: { title: string; message: string }[], type: 'success' | 'error' | 'info') => {
    const selected = pool[Math.floor(Math.random() * pool.length)];
    news.push({
      id: Math.random().toString(),
      type,
      title: selected.title.replace('{val}', newInflation.toFixed(1)),
      message: selected.message.replace('{val}', newInflation.toFixed(1)).replace('{delta}', deltaInflation.toFixed(1))
    });
  };

  // Absolute Thresholds
  if (prevState.inflation < 25 && newInflation >= 25) {
    addNews([
      { title: 'Tarihi Eşik: %{val} Enflasyon', message: '%{val} ENFLASYON BARAJI AŞILDI: Çeyrek asırlık oran! Ekonomistler merkez bankasını acil toplantıya çağırıyor. Fiyatlar hızla tırmanırken sokakta panik hakim.' },
      { title: 'Ekonomide Alarm: Enflasyon %{val}', message: 'Uzun zaman sonra enflasyon %{val} seviyesine vurdu! Vatandaşlar maaş erozyonundan şikayetçi, sendikalar ek zam talebiyle masaya oturmaya hazırlanıyor.' },
      { title: '%{val} Enflasyon: Piyasalar Gergin', message: 'Resmi rakamların %{val} seviyesini bulması piyasalarda soğuk duş etkisi yarattı. İnsanlar tasarruflarını korumak için alternatif yatırım araçlarına yöneliyor.' },
      { title: 'Psikolojik Sınır Kırıldı: %{val}', message: 'Enflasyonda %{val} sınırı resmen aşıldı! Muhalefet ekonomi yönetimini sert sözlerle eleştirirken, dar gelirlilerin yardım talepleri çığ gibi büyüyor.' },
      { title: 'Fiyat İstikrarı Kayboldu: %{val}', message: 'Enflasyon %{val} oldu. Üreticiler maliyet hesaplamakta zorlanıyor. Raflardaki ürünlerin fiyatı haftadan haftaya bariz şekilde değişmeye başladı.' }
    ], 'error');
  }
  if (prevState.inflation < 50 && newInflation >= 50) {
    addNews([
      { title: 'Yarı Yarıya Erime: %{val} Enflasyon', message: 'Paranın alım gücü yarı yarıya düştü! Enflasyon %{val} seviyesine ulaşarak insanları umutsuzluğa sürükledi. Orta sınıf hızla kayboluyor.' },
      { title: 'Kabusa Doğru: %50 Aşıldı', message: 'Enflasyonda korkulan oldu, oran %{val} rakamını gördü! Vatandaşın cüzdanındaki para resmen alev alev yanıyor. Kiralar ve gıda fiyatları ulaşılmaz seviyelerde.' },
      { title: '%{val} Enflasyon ile Kriz Derinleşiyor', message: 'Resmi oran %{val} oldu! Çalışan kesim "Maaşlarımız elimize geçmeden eriyor" diye isyan ediyor. Sokaklarda geçim sıkıntısı en çok konuşulan tek konu.' },
      { title: 'Durum Vahim: Yüzde {val} Enflasyon', message: 'Uzmanlar uyarıyor: %{val} enflasyon ülkenin üretim çarklarını bozuyor! Tasarruf edenlerin resmen cezalandırıldığı bir dönemden geçiyoruz.' },
      { title: 'Alım Gücü Çakıldı: %{val}', message: 'Paranın değeri serbest düşüşte. Enflasyon %{val} olarak açıklandı. Asgari ücretliler temel gıda maddelerine ulaşmakta büyük bir zorluk çekiyor, sosyal yardım kuyrukları uzuyor.' }
    ], 'error');
  }
  if (prevState.inflation < 75 && newInflation >= 75) {
    addNews([
      { title: 'Fiyat Algısı Tamamen Kayboldu: %{val}', message: 'Deprem etkisi! Enflasyon %{val} seviyesini buldu. Çarşı pazar yangın yeri. Kimse bir şeyin ucuz mu pahalı mı olduğunu bilemiyor. Tüketici kör uçuş yapıyor.' },
      { title: 'Kontrolden Çıkan Ekonomi: %{val}', message: 'Enflasyon oranı %{val} olarak duyuruldu! "Fiyat algısı felci" yaşanıyor. Bir kahve veya ekmek için ödenen paralar bile mantık sınırlarını aştı.' },
      { title: '%{val} Enflasyon: Etiketler Çıldırdı', message: 'Sistem çöküyor mu? %{val} enflasyon ile işletmeler fiyat belirleyemiyor. Satıcılar "Zararına satıyoruz, yerine yenisini koyamıyoruz" feryadında.' },
      { title: 'Büyük Çöküş: %{val} Seviyesi Görüldü', message: 'Halk umutsuz! Enflasyon %{val} seviyesine çıktı. Ev araba almak bir yana, beyaz eşya almak bile artık sadece hayal. Gelir dağılımında dev uçurumlar oluştu.' },
      { title: 'Korkunç Gerçek: Yüzde {val}!', message: 'Resmi verilere göre enflasyon %{val}! İnsanların tek gayesi bugünü kurtarmak oldu. Gelecek planları iptal, tasarruf kelimesi tamamen lügattan silindi.' }
    ], 'error');
  }
  if (prevState.inflation < 100 && newInflation >= 100) {
    addNews([
      { title: '3 Haneli Kabus: %{val} Enflasyon', message: 'Türkiye resmi olarak 3 haneli (%{val}) enflasyonla yüzleşiyor! Marketler günde 3 kez etiket değiştiriyor. Hiperenflasyon tehlikesi kapıda, halk şokta!' },
      { title: 'Yüzde {val}: Ülke Tarihine Geçti', message: 'Korkulan eşik aşıldı: 3 haneli enflasyon, tam %{val}! Paranın üzerinde yazan sıfırların artık hiçbir anlamı yok. İnsanlar paralarını mala yatırmak için çırpınıyor.' },
      { title: 'Psikolojik Yıkım: %{val} Enflasyon', message: 'Resmi rakam %{val}! Sokaklarda tam bir umutsuzluk ve öfke hakim. Ücretli çalışanlar bir aylık maaşıyla sadece birkaç günlük pazar alışverişi yapabiliyor.' },
      { title: 'Kontrol Tamamen Kaybedildi: %100 Aşıldı', message: '%{val} oranındaki enflasyonla merkez bankasının tüm hedefleri çöp oldu! Ekonomik aktivite durma noktasına geldi, belirsizlik insanları boğuyor.' },
      { title: 'Hiperenflasyonun Ayak Sesleri: %{val}', message: 'Enflasyon 3 haneli sayılara (%{val}) ulaştı. Maaşlar yattığı gün tamamen erimiş oluyor. Ülkenin dört bir yanından sert protesto çağrıları yükseliyor.' }
    ], 'error');
  }
  if (prevState.inflation < 150 && newInflation >= 150) {
    addNews([
      { title: 'TL Pul Oldu: %{val} Enflasyon', message: 'HİPERENFLASYON (%{val})! Türk lirası resmen pul oldu! İnsanlar maaşlarını aldıkları saniye harcamak için mağazalara koşuyor. Tasarruf eden batıyor!' },
      { title: 'Ekonomik Tuhaf Dönem: %{val}', message: 'Yüzde {val} enflasyon ile sistem raydan çıktı! Maaşlar çuvalla ödenme sınırına geldi. Temel bir ürünün fiyatı dünden bugüne iki katına çıkabiliyor.' },
      { title: 'Halkın Alım Gücü Sıfırlandı: %{val}', message: 'Enflasyon %{val}! Sabit gelirliler kelimenin tam anlamıyla hayatta kalma mücadelesi veriyor. Ulusal çapta grev ve boykot çağrıları gündemden düşmüyor.' },
      { title: 'Fiyat Etiketleri Yetişemiyor: Yüzde {val}', message: 'Market çalışanlarının mesaisi sırf etiket değiştirmekle geçiyor. %{val} enflasyon ortamında ürünler reyonlara dizilmeden barkod fiyatları zamlanıyor.' },
      { title: 'Büyük Sefalet: %{val} Enflasyon', message: 'Para bir fonksiyonunu tamamen yitirdi! Yüzde {val} enflasyon rakamları dış basında manşet oluyor. Ekonomistler "Bu bir buhran tablosudur" görüşünde.' }
    ], 'error');
  }
  if (prevState.inflation < 200 && newInflation >= 200) {
    addNews([
      { title: 'Sistem İflas Etti: %{val} Enflasyon', message: 'SİSTEM İFLAS ETTİ (%{val}+): Artık paranın bir değeri kalmadı. İnsanlar bazı bölgelerde takas usulüne geri döndü. Uluslararası kurumlar acil müdahale talep ediyor!' },
      { title: 'Tarihi Çöküş: Enflasyon %{val}', message: 'Akılalmaz rakamlar! Yüzde {val} enflasyonla birlikte nakit kullanımı adeta bitti. İnsanlar ellerindeki kağıt paralardan bir an önce kurtulmaya çalışıyor.' },
      { title: 'Takas Devri Yeniden: Yüzde {val}', message: 'Enflasyon %{val} seviyesine gelince para fonksiyonunu sıfırladı! Kimi yerlerde hizmet karşılığı altın, yakıt veya kuru gıda ile ödeme yapılmaya başlandı.' },
      { title: 'Kıyamet Senaryosu Gerçekleşti: %{val}', message: 'Sokaklar boş, fabrikalar sessiz! Tüketim tamamen çöktü. %{val} enflasyon ülkeyi ekonomik olarak yoğun bakıma soktu, umutlar tükeniyor.' },
      { title: 'Para Kağıt Parçasından İbaret', message: 'Enflasyon oranı %{val}! İnsanlar desteyle para verip tek bir ekmek alabiliyor. Dünyanın gözü kırılganlaşan ve çöken bu ekonomi modelinin üzerinde.' }
    ], 'error');
  }

  // Delta based shocks
  if (deltaInflation >= 21) {
    addNews([
      { title: 'Aylık Hiperenflasyon Şoku', message: 'HİPERENFLASYON: Paranın değeri buharlaşıyor! Sadece bu ay enflasyon {delta} puan fırladı. Fiyatlar gün içinde defalarca değişiyor, halk tam bir panik havasında!' },
      { title: 'Akılalmaz Fiyat Artışları', message: 'Bir ayda tam {delta} puanlık fırlama! Cüzdanlar saniyeler içinde eridi, vatandaşın sabrı taştı. Ekonomistlerden şok uyarılar peş peşe geliyor.' },
      { title: 'Tsunami Şiddetinde Zamlar', message: 'Fiyatlar şelale gibi yükseliyor! Bu ayki {delta} puanlık hiper zıplama herkesi hazırlıksız yakaladı. Temel ihtiyaç ürünlerinde büyük kıtlık riski.' },
      { title: 'Piyasalar Kontrolü Tamamen Yitirdi', message: 'Sadece 30 günde enflasyon {delta} puan arttı. Tedarik zincirleri dondu, kimse fiyat veremiyor. Sokaklarda gerginlik tırmanıyor.' },
      { title: 'Görülmemiş Uçuş', message: 'Aylık bazda rekor kıran fırlama: {delta} puan artış! Hiçbir maaş, hiçbir yatırım bu hıza yetişemiyor. Halk tamamen çaresiz hissediyor.' }
    ], 'error');
  } else if (deltaInflation >= 11 && deltaInflation <= 20) {
    addNews([
      { title: 'Enflasyon Alev Alev', message: 'EKONOMİ ALEV ALEV: Paranın değeri her gün göz göre göre düşüyor. Sadece bu ay {delta} puan artış oldu! Temel ihtiyaç maddeleri artık lüks kategorisine girdi.' },
      { title: 'Gelirler Eridi Gitti', message: 'Muazzam bir enflasyon dalgası! {delta} puanlık son sıçrama cebimizdeki paranın dörtte birini adeta buharlaştırdı. Feryatlar yükseliyor.' },
      { title: 'Mutfakta Yangın Var', message: 'Aylık artış şoku! Gıda fiyatlarına yetişmek imkansız. {delta} puanlık genel enflasyon artışı hane halkı bütçelerinde büyük kara delikler açtı.' },
      { title: 'Büyük Çaresizlik', message: 'Fiyatlamalar kontrolden çıkıyor. {delta} puan artan enflasyon tüm tasarrufları eritti. Vatandaş "Ne yapacağımızı şaşırdık" diyor.' },
      { title: 'Fiyat Sabitlemek İmkansız', message: 'Esnaf isyanda, tüketici şokta! {delta} puan yükselen enflasyon ortamında ürün almak da zor satmak da. Kredi kartı limitleri tamamen doldu.' }
    ], 'error');
  } else if (deltaInflation >= 5 && deltaInflation <= 10) {
    addNews([
      { title: 'Fiyat Şoku', message: 'FİYAT ŞOKU: Düşen alım gücü ve yükselen etiketler vatandaşı isyan noktasına getirdi. Aylık {delta} puanlık ivmelenme ile pazarlarda çeyrek kilo dönemi başladı.' },
      { title: 'Sert Enflasyon Dalgası', message: 'Hissedilir zam yağmuru! Enflasyon {delta} puan yukarı fırladı. Sabit gelirliler ayakta kalmak için ek iş aramaya yöneldi.' },
      { title: 'Filesi Boş Kalanlar', message: 'Pazar tezgahları el yakıyor! Bu ay enflasyon endeksi {delta} puan zıpladı. Porsiyonlar küçüldü, kaliteli beslenme lüks haline geldi.' },
      { title: 'Ev Sahibi-Kiracı Kavgaları', message: 'Enflasyon şoklarının etkisiyle kira krizi büyüyor. {delta} puanlık enflasyon sıçraması adliye koridorlarını kiracı-ev sahibi davalarıyla doldurdu.' },
      { title: 'Alım Gücü Geri Gidiyor', message: 'Geçen aya göre cüzdanlar {delta} puan daha fakir. Market alışverişleri sepetlerden tekrar raflara bırakılıyor. İnsanlar mutsuz ve karamsar.' }
    ], 'error');
  } else if (deltaInflation <= -5) {
    addNews([
      { title: 'Tam İstihdam Mucizesi / Fiyatlarda Düşüş', message: 'CÜZDANLAR NEFES ALDI: Fiyatlarda yaşanan {delta} puanlık devasa düşüş, vatandaşa uzun zaman sonra bayram havası yaşattı! Raflardaki indirimler yüzleri güldürdü.' },
      { title: 'Piyasalarda Büyük Rahatlama', message: 'Enflasyon şok edici bir şekilde {delta} puan geriledi! İnsanlar aylar sonra ilk kez ürün fiyatlarının düştüğünü gördü. Tüketici güveni rekor kırıyor.' },
      { title: 'Maliyetler Üzerindeki Yük Kalkıyor', message: 'Ekonomide bahar havası! {delta} puan düşen enflasyon üreticinin maliyetlerini, tüketicinin ise faturalarını rahatlattı. Büyük bir sevinç dalgası hakim.' },
      { title: 'Pazar Sepetleri Nihayet Doldu', message: 'Üst üste gelen indirimlerle enflasyon {delta} puan aşağılara çekildi. Pazar tezgahlarında bereket, hanelerde huzur var!' },
      { title: 'Ekonomi Yönetimine Büyük Alkış', message: 'Sert fren başarılı! Enflasyonda {delta} puanlık sert gerileme, geleceğe dair umutları zirveye taşıdı. Vatandaş fiyat istikrarından çok memnun.' }
    ], 'success');
  }

  return news;
}

export function generateYearlyDecisionNews(minWageChange: number, civilChange: number, pensionChange: number, currentInflation: number) {
  let news: any[] = [];

  const addNews = (pool: { title: string; message: string }[], type: 'success' | 'error' | 'info', titlePrefix: string = 'Köşe Yazısı: ') => {
    const selected = pool[Math.floor(Math.random() * pool.length)];
    news.push({
      id: Math.random().toString(),
      type,
      title: titlePrefix + selected.title,
      message: selected.message
    });
  };

  const minWagePercent = minWageChange * 100;

  if (minWagePercent > currentInflation + 5) {
    addNews([
      { title: 'İşçiye Beklenen Müjde Geldi', message: 'Hükümet asgari ücrette beklentilerin üzerinde bir artışa giderek enflasyonun üzerinde, refah payı içeren bir zam açıkladı. İşçi sendikaları kararı "tarihi" olarak nitelerken, milyonların yüzü güldü.' },
      { title: 'Alım Gücü Yeniden Yükselişte', message: 'Yapılan yüksek maaş zammı piyasalara bayram havası getirdi. Memur ve emekliler de dahil olmak üzere geniş kitlelerin gelirlerindeki bu devasa artış, tüketim ekonomisine can suyu olacak.' },
      { title: 'Büyük Zam, İşverenleri Düşündürüyor', message: 'Çalışan kesim bayram ederken, işveren sendikalarından uyarılar geliyor: "Enflasyonun oldukça üzerindeki bu artış oranları, üretim maliyetlerini katlayacak ve bazı işletmeleri kapanma noktasına getirebilir."' },
      { title: 'Refah Payı Geldi, Sokak Şenlendi', message: 'Maaşlara yapılan enflasyon üstü zamlar sonrası sokakta esnafın yüzü güldü. Vatandaşlar artan alım gücüyle birlikte uzun süredir erteledikleri harcamaları yapmaya başladı.' },
      { title: 'Cömert Zam Sonrası Gözler Enflasyonda', message: 'Hükümet kesenin ağzını açtı ve enflasyonu ezen bir zam oranı açıkladı. Ekonomistler bu güçlü maaş artışlarının sarmal bir enflasyonist baskı yaratıp yaratmayacağını tartışıyor.' }
    ], 'success');
  } else if (minWagePercent < currentInflation - 5) {
    addNews([
      { title: 'Hayal Kırıklığı: Maaşlar Enflasyona Yenildi', message: 'Açıklanan asgari ücret ve memur maaş zamları enflasyonun çok altında kaldı. Milyonlarca çalışan ve emekli açıklanan rakamlara büyük tepki gösterdi.' },
      { title: 'Sendikalardan Grev Çağrısı', message: 'Yeni yıl zamlarının enflasyon karşısında erimesinin ardından işçi sendikaları acil toplantı kararı aldı. "Bu rakamlarla geçinmek imkansız" diyen sendikalar eylem planlıyor.' },
      { title: 'Dar Gelirliye Kemer Sıkma Dönemi', message: 'Bütçe disiplini gerekçesiyle enflasyonun altında tutulan maaş zamları, sabit gelirlilerin alım gücüne büyük bir darbe vurdu. Çarşı pazardaki durgunluk giderek derinleşiyor.' },
      { title: 'Büyük Öfke: Zammın Eriyip Gitmesi', message: 'Enflasyon canavarına ezilen asgari ücretli ve emekliler isyanda. Hükümetin bütçeyi toparlama hedefi doğrultusunda faturayı çalışana kestiği eleştirileri yükseliyor.' },
      { title: 'Maaş Artışları Değil, Düşüşleri', message: 'Reel olarak bakıldığında vatandaşın cebine giren para enflasyon karşısında değer kaybetti. Uzmanlar, alım gücündeki bu dramatik düşüşün toplumsal huzursuzluğa yol açabileceği konusunda uyarıyor.' }
    ], 'error');
  } else {
    addNews([
      { title: 'Enflasyona Paralel Artış Geldi', message: 'Yeni yılda maaşlara enflasyon oranında zam yapıldı. İşçi ve memur kesimi enflasyona ezdirilmezken, piyasa beklentilerine uygun, dengeli bir karar alındı.' },
      { title: 'Sürpriz Yok: Zamlar Beklendiği Gibi', message: 'Açıklanan ücret zamları tam olarak yıl sonu enflasyonuna endekslendi. Ne fazla ne eksik. Vatandaşlar "en azından alım gücümüzü koruduk" diyerek duruma temkinli yaklaşıyor.' },
      { title: 'Dengeli Bütçe, Dengeli Zam', message: 'Hükümet, ne işvereni çok zorlayacak ne de işçiyi enflasyona ezdirecek orta yolu buldu. Maaş artışlarının piyasa dinamikleriyle uyumlu olması ekonomistler tarafından olumlu karşılandı.' },
      { title: 'Ücretler Enflasyonla Başa Baş', message: 'Asgari ücret ve kamu çalışanlarının maaşları enflasyon oranında güncellendi. Sokaktaki vatandaş refah payı beklerken sadece enflasyon farkı verilmesiyle yetinmek zorunda kaldı.' },
      { title: 'Maliyet ve Gelir Terazisi Korundu', message: 'Karar alma sürecinde işçi ve işveren taraflarının uzun süren pazarlıkları sonucunda tam enflasyon düzeyinde bir artış sağlandı. Ekonomideki hassas denge korunmuş oldu.' }
    ], 'info');
  }

  return news;
}

export function generateUnemploymentNews(prevState: any, newUnemployment: number, deltaUnemployment: number) {
  let news = [];

  const addNews = (pool: { title: string; message: string }[], type: 'success' | 'error' | 'info') => {
    const selected = pool[Math.floor(Math.random() * pool.length)];
    news.push({
      id: Math.random().toString(),
      type,
      title: selected.title.replace('{val}', newUnemployment.toFixed(1)),
      message: selected.message.replace('{val}', newUnemployment.toFixed(1)).replace('{delta}', deltaUnemployment.toFixed(1))
    });
  };

  // Absolute Thresholds
  if (prevState.unemployment < 12 && newUnemployment >= 12) {
    addNews([
      { title: 'Çift Haneli İşsizlik Bekamız: %{val}', message: 'İşsizlik inatçı bir şekilde %{val} seviyesini buldu! Kariyer siteleri çökmüş durumda, üniversite mezunları dahi diplomalarını saklayıp vasıfsız iş arıyor.' },
      { title: 'İşsizlik Tırmanışı: %{val} Görüldü', message: 'Resmi oran %{val}! İki basamaklı işsizlik rakamları toplumsal yapıyı zedelemeye başladı. İŞKUR merkezleri önünde umut bekleyişleri uzun kuyruklar oluşturuyor.' },
      { title: 'Umutsuz Bekleyiş: %{val} İşsiz', message: 'İstihdam piyasası donuk. İşsizlik %{val} seviyesini aştı. Aileler gençlerine harçlık vermekte zorlanıyor, eve ekmek götüremeyen babaların feryatları artıyor.' },
      { title: 'Sokakta Issızlık, Evde İşsizlik: %{val}', message: 'Üretimdeki yavaşlama kendini %{val} işsizlik oranı ile belli etti. Sosyal devlete duyulan ihtiyaç her zamankinden daha kritik bir seviyede.' },
      { title: 'Kritik Eşik Aşıldı: Yüzde {val}', message: 'İnsan kaynakları uzmanları şaşkın! Bir açık pozisyona binlerce başvuru yağıyor. %{val} işsizlik seviyesi ekonominin kırmızı alarm verdiğinin en net göstergesi.' }
    ], 'error');
  }
  if (prevState.unemployment < 15 && newUnemployment >= 15) {
    addNews([
      { title: 'İstihdamda Çöküş: %{val}', message: 'Her altı kişiden biri işsiz! %{val} işsizlik oranı ülkenin genel moralini altüst etti. Sosyal yardımlaşma fonları tamamen tükenmiş durumda.' },
      { title: 'İş Bulmak Mucize: %{val} İşsizlik', message: 'Patronlar kepenk kapattıkça işsizlik ordusu çığ gibi büyüyüp %{val} seviyesine vardı. Kayıp bir nesil yaratılıyor uyarısı yapılıyor.' },
      { title: 'Gençler Umutsuz: Yüzde {val} İşsiz!', message: 'Özellikle genç işsizliğinin vurduğu %{val} seviyesi beyin göçünü tetikledi! Vizelere hücum var, umudunu kesen milyonlar çareyi karanlıkta arıyor.' },
      { title: 'Toplumsal Bunalım Belirtisi: %{val}', message: 'İstihdam yaratılamıyor! Yüzde {val} işsizlik oranı suç ve güvensizlik oranlarını körükleyecek diye büyük endişe hakim.' },
      { title: 'Tarihi Rekora Gidiliyor: %{val}', message: 'Sanayi durma noktasına geldi. %{val} işsizlik oranı ile milyonlarca nitelikli el evde boş oturuyor. Ekonomi çok büyük bir kan kaybı yaşıyor.' }
    ], 'error');
  }
  if (prevState.unemployment < 20 && newUnemployment >= 20) {
    addNews([
      { title: 'Büyük Bunalım: %{val} İşsizlik', message: 'BÜYÜK BUNALIM! İşsizlik %{val} oranını buldu, bu her 5 kişiden 1\'inin boşta olduğu anlamına geliyor. Sosyal gerilim had safhada!' },
      { title: 'İnsanlık Dramı: İşsizlik %{val}', message: 'Açlık ve sefalet kapıda! %{val} işsizlik ortamında hane halkı tamamen borç sarmalına girdi. Ödenemeyen krediler bankacılık sistemini bile sarsıyor.' },
      { title: '%{val} İşsiz: Yıkılan Hayaller', message: 'Evlenme, araba alma, çocuk yapma gibi planların tamamı rafa kalktı. %{val} işsizlik oranı koca bir ülkenin üzerine karabasan gibi çöktü.' },
      { title: 'Ulusal Acil Durum: Yüzde {val}', message: 'Sendikalar ve halk ayakta! Yüzde {val} oranına vuran işsizlik ordusu hükümetin acil iş imkanı yaratması için sokak gösterilerine başladı.' },
      { title: 'İstihdam Piyasası Felç: %{val}', message: 'Hiçbir fabrika eleman almıyor, aksine çıkarıyor. İşsizlik yüzde {val} barajını kırarak sosyal bir felaketi resmiyete döktü.' }
    ], 'error');
  }
  if (prevState.unemployment < 30 && newUnemployment >= 30) {
    addNews([
      { title: 'Toplumsal Yıkım: %{val} İşsiz!', message: 'KIYAMET GİBİ! %{val} İşsizlik. Sokaklar iş ve umut arayan kitlelerle dolu. Hırsızlık ve yağmalama olaylarında tarihi sıçramalar yaşanıyor!' },
      { title: 'Çalışan Bulunmuyor: Yüzde {val} İşsiz', message: 'Her üç kişiden biri işsiz! Ülke adeta devasa bir işçi bekleme salonuna dönüştü. Sosyal yardım sistemi çöktü. Tüm istikrar yerle bir!' },
      { title: 'Ekonomik Komada: İşsizlik %{val}', message: 'Ekonomi yoğun bakıma alındı. Yüzde {val} işsizlikle üretim ve büyüme diye bir kavram kalmadı. Ulusal üretim gücü tamamen felç oldu.' },
      { title: 'Genel Grev ve Kaos: %{val}', message: 'Aşırı yüksek işsizlik (%{val}) toplumsal isyana dönüşüyor. Sendikalar genel grev ilan etti ancak ortada grev yapılacak işyeri kalmadı!' },
      { title: 'Umutların Bittiği Yer: İşsizlik Yüzde {val}', message: 'Halk kaderine terk edilmiş hissediyor. İstihdam oranı %{val} çöküş yaşarken dış yatırımlar ülkeyi ışık hızıyla terk ediyor.' }
    ], 'error');
  }


  // Delta based shocks
  if (deltaUnemployment >= 5) {
    addNews([
      { title: 'İşsizlik Tsunamisi', message: 'İŞSİZLİK TSUNAMİSİ: Şirketler toplu kepenk indiriyor! Sadece bir ayda işsizlik {delta} puan arttı. Yüz binlerce kişi bir anda sokağa döküldü, izdiham korkunç!' },
      { title: 'Acı Dolu İşten Çıkarmalar', message: 'Bir ayda {delta} puanlık fırlama. Fabrikalarda makineler sustu, ofisler boşaldı. Tarihin en sert toplu çıkarma dalgasına şahitlik ediyoruz.' },
      { title: 'Sokaklar İşsiz Doldu Taştı', message: 'İstihdam felaketi! İşsizlikte ani {delta} puanlık sıçrama. Şirketler maliyetleri bahane edip kitleler halinde çalışanlarıyla yollarını ayırdı.' },
      { title: 'Kariyer Planları Çöktü', message: 'Tam anlanda bir kıyım. Enflasyon veya durgunluk derken {delta} puanlık işsizlik dalgası umutları yerle bir etti. Yaka gözetmeksizin herkes işten atılıyor.' },
      { title: 'Sistem Kilitlendi: Şok Artış!', message: 'İstihdam piyasası adeta kalbinden vuruldu. {delta} puanlık bu artış hızı böyle sürerse çok daha ağır toplumsal krizler patlak verebilir!' }
    ], 'error');
  } else if (deltaUnemployment >= 3 && deltaUnemployment < 5) {
    addNews([
      { title: 'Toplu İşten Çıkarmalar', message: 'İSTİHDAM KAN AĞLIYOR: Toplu işten çıkarmalar başladı! {delta} puan artan işsizlik, fabrikalar ve ofislerin boşalmasıyla çığ gibi büyüyor.' },
      { title: 'Büyük İnsan Kaybı', message: 'Piyasalar küçüldü fatura çalışana kesildi. {delta} puanlık işsizlik zıplaması, binlerce ailenin evine ateş düşürdü. Gidişat endişe verici.' },
      { title: 'Sert Tasarruf Önlemleri', message: 'Devlet ve özel sektör kemer sıkıyor. Bir ayda {delta} puan artan işsizlik verisi, daralmanın faturasının emekçiye ödetildiğini gösteriyor.' },
      { title: 'Tedirgin Eden Tablo', message: '{delta} puanlık artışla işsizlik tırmanıyor! İşini hala koruyanlarda ise "Sıra bana ne zaman gelecek?" korkusu psikolojik buhrana sebep oluyor.' },
      { title: 'Makineler Duruyor', message: 'Üretimdeki düşüşün bedeli ağır oldu! {delta} puanlık sıçrama sanayide şok düşüşler yaşandığının net kanıtı. Milyonlar geleceksiz hissediyor.' }
    ], 'error');
  } else if (deltaUnemployment >= 1.5 && deltaUnemployment < 3) {
    addNews([
      { title: 'Daralma Sinyali', message: 'EKONOMİDE DARALMA SİNYALİ: İş ilanları bıçak gibi kesildi, mevcut çalışanlar diken üstünde. Şirketlerin küçülmeye gitmesiyle işsizlik {delta} puan arttı.' },
      { title: 'Sinsi Küçülme Dalgası', message: 'Firmalar performans diyerek hafiften kıyım yapıyor. {delta} puan artış küçük gibi görünse de uzun vadede büyük bir resesyonun habercisi olabilir.' },
      { title: 'İşe Alımlar Durduruldu', message: 'Şirketler yeni alımları rafa kaldırdı, emeklilik veya istifa edenlerin yeri doldurulmuyor. Sonuç: {delta} puanlık net bir işsizlik artışı.' },
      { title: 'Emek Piyasasında Soğuma', message: 'Artan maliyetlere karşı patronlar küçülerek savunmaya geçti. İşsizlerin arasına bu ay {delta} puanlık yeni ancak kuvvetli bir grup daha eklendi.' },
      { title: 'Zor Günler Başlıyor: İşten Atılmalar Hızlandı', message: 'Çalışanlar için kabus gibi aylar! İstihdam endeksi {delta} puan kayıpla sinyal veriyor. Önümüzdeki günlerin daha zorlu geçeceği aşikar.' }
    ], 'error');
  } else if (deltaUnemployment <= -3) {
    addNews([
      { title: 'Tam İstihdam Mucizesi', message: 'TAM İSTİHDAM MUCİZESİ: Şirketler çalıştıracak işçi bulamıyor! Her yer "eleman aranıyor" ilanlarıyla dolu. İşsizlik {delta} puan eridi!' },
      { title: 'Büyük İstihdam Seferberliği', message: 'Tarihi düşüş! {delta} puan gerileyen işsizlik sosyal yardımlara ihtiyacı bitirdi. Yeni fabrikalar ve yatırımlar halka müthiş iş kapıları açtı.' },
      { title: 'Altın Çağ: Herkese İş Var!', message: 'İstihdam verilerindeki {delta} puanlık azalış milyonları sevindirdi. Kariyer siteleri rekor trafik yaşıyor, maaşlar yetenek bulmak için artırılıyor!' },
      { title: 'İşsizlik Tarihe Karışıyor', message: 'Görülmemiş bir iyimserlik rüzgarı. İşsizlik {delta} puan buharlaşıp gitti. Piyasada vasıflı vasıfsız herkes emeğinin karşılığını fazlasıyla alıyor.' },
      { title: 'Ekonominin Motoru Tam Gaz', message: 'Toplumda büyük umut yeşerdi! Fabrikalarda üç vardiya dönemi başladı, işsiz sayısı {delta} puanlık inanılmaz bir gerileme ile dip yaptı.' }
    ], 'success');
  } else if (deltaUnemployment <= -1.5 && deltaUnemployment > -3) {
    addNews([
      { title: 'İşe Alım Rüzgarı', message: 'İŞE ALIM RÜZGARI: Şirketler agresif büyümeye geçti, peş peşe dev personel alımları yapılıyor. İş bulmak artık çok daha kolay. Oran {delta} puan azaldı.' },
      { title: 'Yeni Nesil Yatırımlar Meyvesini Verdi', message: 'Kısa sürede çarklar döndü, işsizlik {delta} puan şaşılacak derecede hızlı düştü. İŞKUR kayıtlarında işe yerleşme rekoru kırıldı!' },
      { title: 'İstihdamda Bahar Havası', message: 'Gençler için dev fırsatlar. {delta} puanlık işsizlik düşüşü şirketlerin genişleme politikalarının bir sonucu. Ekonomi ısınmaya devam ediyor.' },
      { title: 'Taze Kan Piyasaya Girdi', message: 'Özellikle teknoloji ve üretim sektörlerindeki hızlı işe alımlar sonucu işsizlik {delta} puan indi. Toplumun yüzü gülüyor, özgüven artıyor.' },
      { title: 'Fabrikalar İşçi Bekliyor', message: 'Sanayi bölgelerinde servis araçları dolup taşıyor. {delta} puanlık işsizlik azalışı ekonomik büyümenin istikrarlı bir şekilde tabana yayıldığını gösteriyor.' }
    ], 'success');
  }

  return news;
}

export function generateWorkerNewspaperNews(policy: Policy, actionType: 'enact' | 'repeal') {
  const allowedCategories = ['Aile', 'Çevre', 'Eğitim', 'Emniyet', 'Enerji', 'Gümrük', 'Hayvancılık', 'Tarım', 'Konut ve Emlak', 'Kültür Sanat', 'Madencilik', 'Sağlık', 'Savunma', 'Ordu', 'Askeriye', 'Sosyal Güvenlik', 'Çalışma', 'Turizm', 'Ulaşım', 'Yargı'];
  if (!allowedCategories.includes(policy.category)) {
    return null; // Sadece bu kategoriler
  }

  // İşçi Gazetesi formatı
  // Sol yaklaşımları destekler, sağ yaklaşımları sertçe eleştirir, karma yaklaşımlara şüpheyle yaklaşır.
  
  let type: 'success' | 'error' | 'info' = 'info';
  let title = '';
  let message = '';
  
  const isEnacting = actionType === 'enact';
  const getRandom = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  if (policy.alignment === 'Sol') {
    if (isEnacting) {
       type = 'success';
       title = getRandom([
          'İŞÇİ GAZETESİ | Devrim Gibi Karar!',
          'İŞÇİ GAZETESİ | Emeğin Tarihi Zaferi!',
          'İŞÇİ GAZETESİ | Halk Mecliste Kazandı!',
          'İŞÇİ GAZETESİ | Sömürüye Ağır Darbe!'
       ]);
       message = getRandom([
          `Halkın büyük zaferi! "${policy.title}" meclisten geçti. Sermaye ve gericiler kahrolsun, emekçiler derin bir nefes alacak. Alanlarda kazandığımızı mecliste de tescilledik!`,
          `Burjuvazinin korkulu rüyası gerçek oldu! Yıllardır mücadelesini verdiğimiz "${policy.title}" nihayet onaylandı. İşçi sınıfının kararlı duruşu sonuç verdi!`,
          `Emekçilerin kanıyla, canıyla savunduğu "${policy.title}" yasalaştı. Sömürü çarklarına çomak sokuldu, aydınlık yarınlara bir adım daha yaklaştık!`,
          `Sınıf mücadelesi meyvelerini veriyor! "${policy.title}" yürürlükte. Patronların uykusunun kaçacağı o büyük günler hızla yaklaşıyor.`
       ]);
    } else {
       type = 'error';
       title = getRandom([
          'İŞÇİ GAZETESİ | İhanet Yasası!',
          'İŞÇİ GAZETESİ | Emeğe Büyük Darbe!',
          'İŞÇİ GAZETESİ | Sermaye Yine Kazandı!',
          'İŞÇİ GAZETESİ | Tarihi Gasp!'
       ]);
       message = getRandom([
          `Sermaye kazandı, halk kaybetti! Emekçinin hakkı olan "${policy.title}" iptal edildi. Patronların ve yobazların yüzü gülüyor ancak sokaklarda hesabını soracağız!`,
          `Kara bir gün! Kâr hırsıyla gözü dönmüş azınlık, "${policy.title}" ile elde ettiğimiz o büyük kazanımları utanmazca gasp etti. Direnişi fabrikalara, meydanlara yayacağız!`,
          `Meclisteki elitler yine halka sırtını döndü. "${policy.title}" rafa kaldırıldı. Burjuva demokrasisinin çirkin maskesi bir kez daha düşmüştür!`,
          `Emek düşmanları iş başında! Haklı talebimiz "${policy.title}" rafa kalktı. Bu iptal kararı emekçilere savaş ilanıdır; genel grev şalterlerini indirme vaktidir!`
       ]);
    }
  } else if (policy.alignment === 'Sağ') {
    if (isEnacting) {
       type = 'error';
       title = getRandom([
          'İŞÇİ GAZETESİ | Karanlık Bir Gün Daha!',
          'İŞÇİ GAZETESİ | Faşizm Yasalaştı!',
          'İŞÇİ GAZETESİ | Patronların Düzeni İşliyor!',
          'İŞÇİ GAZETESİ | Emeğe Savaş İlanı!'
       ]);
       message = getRandom([
          `Patronların ve rantçıların meclisi yine halkı sırtından bıçakladı. "${policy.title}" gibi gerici ve baskıcı bir yasa onaylandı. Faşizme ve sömürüye karşı direniş devam edecek!`,
          `Sermaye devleti tırnaklarını çıkarttı. Halkı soymak ve susturmak için kurgulanan "${policy.title}" yürürlükte. Yenilen pehlivan güreşe doymaz, bu hesabı sokakta göreceğiz!`,
          `Gericiler, faşistler ve liberaller el ele verdi, faturayı yine emeğe kesti! "${policy.title}" tam bir ihanet fermanıdır. Boyun eğmeyeceğiz, hesap soracağız!`,
          `Sömürü baronları kadeh kaldırıyor! Halkın boğazına çöken "${policy.title}" yasalaştı. Tüm emekçileri bu kölelik dayatmasına karşı örgütlenmeye çağırıyoruz!`
       ]);
    } else {
       type = 'success';
       title = getRandom([
          'İŞÇİ GAZETESİ | Baskıcılara Tokat!',
          'İŞÇİ GAZETESİ | Gericilik Püskürtüldü!',
          'İŞÇİ GAZETESİ | Halk Rantçıları Durdurdu!',
          'İŞÇİ GAZETESİ | Zafer İşçilerin!'
       ]);
       message = getRandom([
          `Halkın tepkisi sonuç verdi! Sermayedarın ve devletin zorbalığını meşrulaştıran "${policy.title}" yasası çöpe atıldı. Rantçılara, sömürücülere ve faşist yasalara geçit yok!`,
          `Burjuvazinin hevesi kursağında kaldı! "${policy.title}" eylemlerimiz sayesinde püskürtüldü ve kirli oyunları bozuldu. Direnen emekçiler her zaman kazanır!`,
          `Kan emicilerin fermanı yırtılıp çöpe atıldı! Büyük tepki çeken "${policy.title}" iptal olmak zorunda kaldı. Boyun eğmeyen işçi sınıfı tarih yazmaya devam ediyor!`,
          `Zulüm yasası paramparça! Sarayın siparişi olan "${policy.title}" rafa kalktı. Bu zafer, grev çadırlarında ve barikatlarda direnen yiğit halkımızındır.`
       ]);
    }
  } else {
    // Karma veya Merkez
    if (isEnacting) {
       type = 'info';
       title = getRandom([
          'İŞÇİ GAZETESİ | Yine Göz Boyama!',
          'İŞÇİ GAZETESİ | Sahte Reform Mecliste!',
          'İŞÇİ GAZETESİ | Makyajlı Düzen Çabası'
       ]);
       message = getRandom([
          `Dostlar alışverişte görsün... "${policy.title}" yasalaştı ancak temel sorunlara neşter vurmaktan uzak. Sistemin cilasını tazeleyip halkın gazını almaya çalışıyorlar.`,
          `Kapitalizmin krizi pansumanla geçmez! "${policy.title}" ile bir iki sadaka dağıtıp işçi sınıfını uyutacaklarını sanıyorlar ama yanılıyorlar.`,
          `Düzen partilerinin uyduruk vitrin düzenlemesi: "${policy.title}". İşsizlik ve açlık sürerken böyle sahte reformlarla halkın öfkesini dindiremezsiniz!`
       ]);
    } else {
       type = 'info';
       title = getRandom([
          'İŞÇİ GAZETESİ | Çürük Yasa İptal',
          'İŞÇİ GAZETESİ | Sahte Balon Söndü',
          'İŞÇİ GAZETESİ | Makyaj Aktı!'
       ]);
       message = getRandom([
          `Hiçbir yaraya merhem olmayan "${policy.title}" iptal edildi. Ne kapitalistlere yaradı ne de halka. Biz köklü ve devrimci değişimler istiyoruz, makyaj değil!`,
          `Burjuva siyasetinin trajikomedisi: Kendi çıkardıkları "${policy.title}" yasasını yine kendileri bozdu. Sistemin yapısal çürümesi her hamlede tel tel dökülüyor!`,
          `Ucuz vitrin süsü çöktü! İçi boş bir balon olan "${policy.title}" rafa kaldırıldı. İşçi sınıfının karın tokluğuna karnı tok, biz devrim peşindeyiz!`
       ]);
    }
  }

  // Bazı politikalara özel metinler eklenebilir
  if (isEnacting) {
     if (policy.id === 'yeg-11') { // Özel okulların kamulaştırılması
        message = getRandom([
           'Tarihi gün! Özel okul patronlarının sömürü düzeni bitti, eğitim kamulaştırıldı. Kapitalistlerin eğitimdeki ticarethane dönemi resmen çöktü!',
           'Sınıfsal ayrımcı eğitimin sonu! Özel okul baronları kovuldu, eğitim sadece kamu eliyle ve eşit şartlarda sağlanacak. Eğitim haktır!',
           'Parayla satılan sahte diplomaların devri kapanmıştır! Bilimsel, laik ve parasız eğitim devrimi için kamulaştırılan okulların kapısında kırmızı bayraklar dalgalanıyor!'
        ]);
     } else if (policy.id === 'yeg-21') { // Voucher sistemi (Sağ)
        message = getRandom([
           'Eğitimi tamamen tüccarlara peşkeş çekiyorlar! Eğitim çeki bahanesiyle yoksulun vergisi holding okullarına akıtılacak. Bu düpedüz soygundur!',
           'Voucher kandırmacasıyla halkı uyutuyorlar! Okulları birer ticarethaneye çeviren bu sağcı zihniyet, çocukların geleceğini tarikatlara ve patronlara satıyor!',
           'Kamusal eğitim katlediliyor! Kupon sistemi denilen bu rezaletle, işçi çocuklarının nitelikli eğitim hakkı ellerinden alınıp zengin çocuklarına fon olarak aktarılıyor!'
        ]);
     } else if (policy.id === 'yal-19') { // Eşit Miras (Sol)
        message = getRandom([
           'Karanlığa bir darbe daha! Kadının mirastaki hakkını gasp eden feodal ve yobaz tabular yıkıldı. Kadınlar kendi ayakları üzerinde duracak!',
           'Tarihsel bir pranga sökülüp atıldı! Eril tahakkümün yasal kalkanı olan miras eşitsizliği kalktı. Emekçi kadınlar direne direne kazandığı haklarını kutluyor.',
           'Gerici ataerkil düzenin köklerine kibrit suyu! Eşit miras hakkıyla beraber sermaye sınıfının ve tarikatların kadınları köleleştirme planı ağır yara almıştır.'
        ]);
     } else if (policy.id === 'yal-27' || policy.id === 'yal-2') { // Teşvik
        message = getRandom([
           'Kadını sadece kuluçka makinesi olarak gören erkek egemen sermaye devleti yine prim dağıtıyor. Kreş açmak yerine sadaka veriyorlar!',
           'Kadın emeğini eve hapseden patron güzellemeleri! Doğurganlık teşviki diye sattıkları şey, kadını üretimden koparıp ucuz işgücü deposuna geri yollama projesidir!',
           'Kapitalist sistemin çaresiz çırpınışı! İşçi kadınların güvenceli istihdamı ve kreş hakkı yerine, sadaka kültürünü meşrulaştırıp kadını aile kurumuna mahkum ediyorlar.'
        ]);
     } else if (policy.category === 'Çevre' || policy.category === 'Enerji') { 
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Ülkeyi patronlar için koca bir şantiyeye çevirecekler! Doğayı katlederek kâr hırslarını doyuracak bu yasaya karşı ormanlarda, madenlerde direniş çağrısı yapıyoruz!`,
              `Nehirlerimiz, ormanlarımız, topraklarımız kapitalistlerin yağmasına açıldı! Ekolojik yıkıma ferman çıkaran bu doğa katliamı yasasına karşı yeşil direniş başlıyor!`,
              `Enerji baronları için yaşam alanlarımız feda ediliyor! Rantçılara geçit vermeyeceğiz!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Sermayenin doğa talanına dur dedik! Enerji ve çevre lordlarının sömürü çarklarına büyük bir çomak sokuldu. Doğamız satılık değildir!`,
              `Doğanın ve emeğin müşterek zaferi! Gözünü kâr hırsı bürümüş şirketlerin yıkım projeleri durduruldu, ekolojik tahribatın önüne halkın iradesiyle set çekildi.`,
              `Nehirler özgür akacak, ormanlar halkın kalacak! Çevre yağmasına karşı çıkarılan bu devrimci koruma yasası, yeşil sermayenin korkulu rüyası oldu!`
           ]);
        }
     } else if (policy.category === 'Emniyet') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Polis devletine giden yolda bir taş daha döşendi! Emniyet adı altında toplumsal muhalefeti ezmek ve özgürlükleri tırpanlamak için getirilen bu yasa faşizmin ayak sesidir!`,
              `Zulüm aygıtına sınırsız yetki! Karakolları işkencehaneye çevirecek, grevleri kanla bastırmayı hedefleyen bu cop ve biber gazı yasasına boyun eğmeyiz!`,
              `Faşizmin kurumsallaşması hızlanıyor! Temel insan haklarını hiçe sayan polis devleti yasası meclisten geçirildi; ancak alanlarda devrimci iradenin karşısında ezilecekler!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Devletin sopası kısaltıldı! Özgürlüklerimizi kısıtlayan ve polis şiddetini meşrulaştıran zihniyete büyük bir darbe vuruldu. Toplumsal adalet için alanlardayız!`,
              `Sokaklarımız despotizmin ablukasından kurtuluyor! Emniyet aygıtının keyfi zorbalığına ket vuran bu yasa, işçi sınıfının demokratik özgürlük mücadelesinin bir meyvesidir.`,
              `Faşist otoriteye tarihi darbe! Baskı ve korku imparatorluğunun kurumsal araçları tırpanlandı. Copun ve korkunun değil, özgürlüklerin ve emeğin güvencesi kazandı!`
           ]);
        }
     } else if (policy.category === 'Gümrük') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Gümrük kapıları emperyalist sömürüye sonuna kadar açılıyor! Yerli üretimi bitirecek ve patronların kârlılığını artıracak bu yasa, emekçiyi işsizliğe mahkum edecektir!`,
              `Uluslararası sermayenin yerli işbirlikçileri iş başında! Serbest ticaret masallarıyla gümrükleri emperyalist mallara açıp, ulusal sanayimizi iflasa sürüklüyorlar!`,
              `Yeni sömürgecilik yasalaştı! Gümrükleri sıfırlayan patron lobisi, ülkenin kaynaklarını dış hammaddeye peşkeş çekerek işçileri yabancı sermayenin kölesi yapıyor!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Emperyalist tekellere büyük darbe! Sermayenin serbest dolaşımını kısıtlayan ve yerli emeği koruyan bu hamle ile dışa bağımlılıktan kurtuluş yürüyüşümüz hızlanıyor!`,
              `Kapitalistlerin serbest piyasa adı altındaki talanına son! Gümrük denetimleri ile emperyalist kuşatma kırılıyor, ulusal üretim ve işçi emeği güvence altına alınıyor.`,
              `Küresel sömürü zinciri kopuyor! İthalatçı baronların hortumunu kesip yerli üreticiyi ve emeği önceleyen bu gümrük devrimi, emperyalist odakları çileden çıkaracak!`
           ]);
        }
     } else if (policy.category === 'Tarım' || policy.category === 'Hayvancılık') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Köyü ve köylüyü gıda baronlarına peşkeş çekiyorlar! Küçük üreticiyi yok edecek ve tarımı holdinglerin tekeline sokacak bu faşist tarım politikalarına karşı üretimden gelen gücümüzü kullanacağız!`,
              `Toprak ağaları ve tarım tekelleri bayram ediyor! Köylüyü toprağından sürecek, gıda bağımsızlığımızı yok edecek bu neo-liberal ihanet yasasını protesto ediyoruz!`,
              `Gıda emperyalizmine teslimiyet! Yerli tohumu yasaklayıp, meraları holdinglere peşkeş çeken bu yasa yüzünden emekçi köylü şehirlere işsiz yığınlar olarak göçe zorlanıyor.`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Toprak işleyenin, su kullananın! Tarımda şirketleşmeye karşı köylünün ve halkın gıda hakkını savunan bu yasayla, sömürü düzenine tırpan vurulmuştur!`,
              `Ağalık düzeni yıkılıyor! Endüstriyel gıda tekellerini ezip küçük üreticiyi ve köylü kooperatiflerini destekleyen devrimci tarım hamlesi kırsala can suyu olacak!`,
              `Köylü milletin efendisi, değil sermayenin kölesidir! Gıda egemenliğini halkın eline verip, tefecilerin toprak sömürüsünü bitiren bu tarihi adımı alkışlıyoruz!`
           ]);
        }
     } else if (policy.category === 'Konut ve Emlak') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Barınma haktır, ticaret değil! İnşaat baronlarını zenginleştirmek için halkı beton yığınları arasına fahiş kiralara mahkum eden bu rantçı yasayı tanımıyoruz!`,
              `Beşli çete ve emlak kodamanları yine köşe dönüyor! Yoksulun barınma krizini derinleştiren, kentleri beton canavarına çeviren iğrenç bir rant yasası daha geçti!`,
              `TOKİ müteahhitlerine ve emlak simsarlarına gün doğdu! İşçi sınıfını gecekondudan bile tahliye edecek acımasız soylulaştırma hamlesi kanımızla durdurulacak!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `İnşaat sermayesine ağır darbe! Rant çarkları kırılıyor; fahiş kiralara ve spekülatörlere dur diyen bu tasarıyla halkın barınma hakkı güvenceye alınmıştır.`,
              `Ev alıp rant sağlayan parazitler panikte! Barınmayı bir temel insan hakkı olarak garanti altıne alan sosyalist konut atılımıyla kent yoksulları rahat bir nefes alıyor.`,
              `Zengin emlak baronlarının fahiş kira sömürüsü bitti! Kentlerin rantçı müteahhitlerin değil halkın olduğunu perçinleyen tarihi ve komünal bir zafer kazandık!`
           ]);
        }
     } else if (policy.category === 'Kültür Sanat') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Gerici sansür ve yandaş sanat dayatması! Kültürü yozlaştıran, halkın özgür sanatını boğmaya çalışan bu faşist sansür yasalarına karşı sanat cephesinde direneceğiz!`,
              `Toplumsal aydınlanmaya yobaz tırpanı! Yönetmenleri, yazarları, tiyatrocuları susturup sanatı sarayın borazanı yapmayı hedefleyen bu ortaçağ karanlığını yırtıp atacağız!`,
              `Özgür sanata pranga vuruluyor! Tiyatro sahnelerini kapatıp kültürel çölleşme yaratan sansürcü iktidara inat; fabrikalarda, sokaklarda kendi devrimci sanatımızı büyüteceğiz!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Sarayın değil, halkın sanatı! Sanat emekçilerinin haklarını koruyan, piyasa ve devlet sansürünü yıkan bu ilerici adımla kültürel devrimin fitili ateşlenmiştir.`,
              `Aydınlık ve özgür yarınların kültürü filizleniyor! Tiyatroları sansür batağından kurtaran, bağımsız sanatçılara nefes aldıran aydınlanmacı yasa halkın ufkunu açacak!`,
              `Sanat özgürleştikçe halk da özgürleşir! Sermayenin eğlence endüstrisi tekeline darbe vuran, emekçi kültür sanat merkezlerinin önünü açan büyük bir zafer günündeyiz.`
           ]);
        }
     } else if (policy.category === 'Madencilik') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Vahşi kapitalizm yerin altında can alacak! Madenleri patronlara peşkeş çeken, işçi sağlığını hiçe sayıp köle düzeni kuran bu kanlı madencilik yasasını durduracağız!`,
              `Soma'nın, Ermenek'in katilleri bir yasa daha çıkardı! Madenleri uluslararası sermayeye satan, maden işçisinin kanı üzerinden kâr sağlayan bu sömürü fermanına lanet olsun!`,
              `İşçi cinayetlerine davetiye! Güvenlik önlemlerini maliyet görüp, denetimleri rafa kaldıran vahşi madencikik yasası tam anlamıyla canice bir patron cinayetidir!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Madenler halkındır! Özel sektörün kan emici tekelleri yeraltından defediliyor. Emekçinin alın terini koruyan özyönetim hamlesi, maden lordlarını tir tir titretecek!`,
              `Karanlık dehlizlere güneş doğuyor! Patronların kölelik düzeni bitti, madenlerde işçi denetimi ve can güvenliğini önceliğe alan sosyalist kamulaştırma hamlesi tamamlandı.`,
              `Hiçbir kâr insan hayatından değerli olamaz! Taşerona ve ranta kapatılan madenler artık işçi sağlığı komitelerinin güvencesine alındı. Emekçilerin yüzü kömür karası değil aydınlıktır!`
           ]);
        }
     } else if (policy.category.includes('Sağlık')) {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Canımız parayla satılamaz! Hastaneleri ticarethaneye, hastaları müşteriye çeviren bu piyasacı sağlık katliamına karşı, herkes için ücretsiz sağlığı savunacağız!`,
              `Paran kadar sağlık rezaleti! Özel hastane zincirlerini zenginleştirmek için kamu sağlığını çökerten bu neo-liberal ucube yasa tam bir sınıf katliamıdır!`,
              `Sağlığımız sermayenin insafına terk edildi! Parası olmayanın hastane kapılarında ölmeye terk edileceği bu vahşi sağlık özelleştirmelerine karşı alanlardayız!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Sağlık haktır, satılamaz! Özel hastanelerin kâr çarklarını paramparça eden ve halkın ücretsiz, eşit sağlık hizmetine erişimini garantileyen devrimci bir zafer!`,
              `Hastanelerde tıp patronlarının fişi çekildi! Tıp şirketlerinin sömürüsüne son veren ve sosyalist sağlık modelini getiren bu yasa yoksul halkımızın zaferidir.`,
              `Eşit ve kamusal sağlık devrimi! Şifa dağıtması gereken kurumların holdingleşmesini engelleyip, insana ve yaşama öncelik veren muazzam bir adım atıldı!`
           ]);
        }
     } else if (policy.category.includes('Savunma') || policy.category.includes('Ordu') || policy.category.includes('Askeriye')) {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Militarizm ve emperyalizmin savaş tamtamları! Eğitimden, sağlıktan, ekmekten kesilen bütçenin silah tüccarlarına peşkeş çekilmesine ve halk çocuklarının cepheye sürülmesine hayır!`,
              `Savaş çığırtkanı paşalar ve silah sanayicileri cebini dolduruyor! Barışı sabote eden ve ülkeyi korku imparatorluğuna çeviren bu militarist yasa halka ihanettir!`,
              `Halkın parası silaha ve kana akıtılıyor! Şovenist hezeyanlarla içerde baskıyı, dışarda savaşı kışkırtan silahlanma yarışı ancak ve ancak kapitalist generallere hizmet eder!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Barışa ve özgürlüğe alan açılıyor! Ordunun vesayetini kıran, savaş harcamalarını tırpanlayan ve gücü üniformalılardan alıp halka veren bu tarihi adım emperyalistleri çıldırtacak!`,
              `Militarist oligarşiye darbe! Bütçenin silaha değil, eğitime ve işçiye ayrılmasını sağlayan bu barışçıl ve antimilitarist yasa ile emperyal savaş planları rafa kalktı.`,
              `Dünyaya barış fışkırıyor! Ordunun bütçesini kısıp, silah tekellerinin tekerine çomak sokan halkın ve işçi sınıfının enternasyonalist kardeşliği zaferle taçlandı!`
           ]);
        }
     } else if (policy.category.includes('Sosyal Güvenlik') || policy.category.includes('Çalışma')) {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Küresel sermayenin taşeronluğudur bu yasa! Emeklilik hakkımızı çalan, esnek çalışmayla modern köleliği getiren güvencesizleştirme saldırısına karşı genel grev şalterlerini indirme vaktidir!`,
              `Mezarda emeklilik dayatması yasalaştı! Patron sınıfı sömürsün diye sosyal haklarımızı tek kalemde çizen ve güvencesiziliği legallaştıran bu faşist çalışma yasasını tanımıyoruz!`,
              `Sermaye güvende, işçi tetikte! Taşeronluğu, sözleşmeli köleliği ve işten atmaları kolaylaştıran bu rezil düzenleme, tarihe kapitalizmin utanç belgesi olarak geçecek!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `İşçi sınıfının tarihi kazanımı! Güvencesizliği çöpe atan, patronların taşeron cehennemini yıkan ve emeğin onurlu emeklilik/çalışma hakkını sökerek alan bir sınıf zaferi!`,
              `Kıdem tazminatı hırsızları ve taşeron ağaları kaybetti! Sendikal örgütlenmenin önünü açan, insanca yaşanacak çalışma koşullarını dayatan devrimci yasa alkışlarla yürürlükte!`,
              `Baskı, sömürü, esnek çalışma son buldu! Kapitalist modern köleliğin zincirleri kırılarak, işçinin alın terinin teminat altına alındığı sendikal bahar resmen başladı!`
           ]);
        }
     } else if (policy.category === 'Turizm') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Kıyılarımız sermayeye peşkeş çekiliyor! Halkın plajlarını paralı hale getiren, sahilleri otel patronlarına kapatan bu soyguncu turizm anlayışına karşı kıyılar halkındır diyeceğiz!`,
              `Sahillere beton yığma, ormanları otel yapma yasası mecliste! Doğal güzelliklerimizi üç kuruş kur ve rant için peşkeş çeken kapitalizmin yağma turizmini reddediyoruz!`,
              `Turizm eliti saltanatı kuruyor! Yoksul halkın deniz yüzü görmesine engel olup koylarımızı lüks marka otellere özel mülk diye satan komprador burjavaziye boyun eğmeyeceğiz!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Kıyılar ve doğa özgürleşiyor! Rantçı otel zincirlerinin tahakkümünü kıran, halkın ucuz ve adil tatil hakkını savunan bu yasayla turizmde patronların fermanı yırtılıp atıldı!`,
              `Sermayenin beton otelleri değil, halkın kampları! Doğa katliamını ve özel plaj derebeyliğini bitirerek tatili insani bir sosyal hak ilan eden tasarı tüm emekçilere kutlu olsun!`,
              `Sahillerdeki tel örgüler kesilip atılıyor! Herkesin ortak malı olan denizlerin şezlong tüccarları ve beş yıldızlı yağmacılardan kurtarılması komünal bir uyanışın işaretidir!`
           ]);
        }
     } else if (policy.category === 'Ulaşım') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Ulaşım bir hak değil gasp aracına döndü! Köprüleri, yolları yandaş müteahhitlere döviz garantili bağlayan bu haraç sistemini tarihin çöplüğüne gömeceğiz! Müşteri değil, yolcuyuz!`,
              `Geçsek de geçmesek de patronlara para ödüyoruz! Halka hizmet için değil, holding kurtarmak ve yandaş otoyol tekellerini zengin etmek için çıkarılan soygun yasası kanımızı emiyor!`,
              `Toplu taşıma zam yağmuruna tutulacak! Özelleştirmeci, ulaştırmayı holdinglere devreden ve tren yollarını kapatıp asfalt ranta tapan çürümüş düzene isyan ediyoruz!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Deli dumrul köprüleri yıkılıyor! Ulaşımın temel bir insan hakkı olarak görülüp ücretsiz ve kamusal raylı sistemlere öncelik verildiği bu yasa halkın zaferidir! Şoför esnafı kölelikten kurtuluyor!`,
              `Raylı sistemlerin ve kamusal ulaşımın şafağı! Döviz garantili rantçı otoyol patronlarının hortumlarını keserek, halka parasız, çevreci ve onurlu bir ulaşım hakkı iade ediliyor!`,
              `Bilet parasına son, yolculuk halka haktır! Devletin şirket felsefesini ezip geçen, kooperatifleşmeyi ve toplu taşımadaki ücretsiz ulaşım tahayyülünü gerçekleştiren muazzam bir adım!`
           ]);
        }
     } else if (policy.category === 'Yargı') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Hukuk katlediliyor, adalet borsası kuruluyor! Yargıyı sarayın arka bahçesi yapan, muhaliflere korku salmak için icat edilen bu baskıcı ve faşist düzenlemeler direnişi büyütecek!`,
              `Özel yetkili giyotin devrede! Muhalif düşünceyi hapislere tıkan, katillere, patronlara cezasızlık şilti giydiren ve faşizmin hukukunu kurumsallaştıran bu kararlar paçavradır!`,
              `Bağımsız mahkemeler yerine saray yargıçları atanıyor! İşçinin grevini yasaklayacak, muhalif sendikaları kapatacak anti-demokratik yargı düzenlemelerine karşı onurla direneceğiz!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Adalet Saraylarının değil, halkın adaleti! Üstünlerin hukukunu yerle yeksan eden, siyasi tutsaklara umut olan ve hukukun üstünlüğünü tesis eden gerçek bir demokratikleşme dalgası!`,
              `Düşünce suçlusu kavramı tarihin çöplüğünde! Faşizan ceza kanunlarını parçalayan, patron kollayan mahkeme diktalarını ezip işçiye onurlu savunma hakkı veren devrimci adımlar atıldı!`,
              `Hukuk oligarşisine kırmızı kart! Bağımsız ve evrensel hukuku esas alıp, saray talimatlı savcıların oyununu bozan bu tarihi hukuk devrimi özgürleşme meşalesini yaktı!`
           ]);
        }
     }
  }

  return {
    id: Math.random().toString(),
    type,
    title,
    message
  };
}

export function generateDoguNewspaperNews(policy: Policy, actionType: 'enact' | 'repeal') {
  const allowedCategories = ['Aile', 'Çevre', 'Eğitim', 'Emniyet', 'Enerji', 'Gümrük', 'Hayvancılık', 'Tarım', 'Konut ve Emlak', 'Kültür Sanat', 'Madencilik', 'Sağlık', 'Savunma', 'Ordu', 'Askeriye', 'Sosyal Güvenlik', 'Çalışma', 'Turizm', 'Ulaşım', 'Yargı'];
  if (!allowedCategories.includes(policy.category)) {
    return null;
  }

  let type: 'success' | 'error' | 'info' = 'info';
  let title = '';
  let message = '';
  
  const isEnacting = actionType === 'enact';
  const getRandom = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  if (policy.alignment === 'Sağ') {
    if (isEnacting) {
       type = 'success';
       title = getRandom([
          'DOĞU GAZETESİ | Milli İradenin Şahlanışı!',
          'DOĞU GAZETESİ | Muhteşem Bir Adım!',
          'DOĞU GAZETESİ | Manevi Kalkınma Hamlesi!',
          'DOĞU GAZETESİ | Millet Mecliste Kazandı!'
       ]);
       message = getRandom([
          `Milletimizin köklerine dönüş müjdesi! "${policy.title}" meclisten geçti. Batı özentisi zihniyete büyük bir tokat atılarak, ecdadımızın izinde yeni bir Türkiye'nin kapıları aralandı!`,
          `Hamdolsun, karanlık günleri geride bırakıyoruz. "${policy.title}" yasalaştı. Ailemizi, değerlerimizi ve inancımızı hedef alanlara karşı meclisten muazzam bir cevap verildi!`,
          `Milli ve yerli bir uyanışın ayak sesleri! "${policy.title}" ile ülkemiz küresel prangalarından kurtuluyor. Aziz milletimizin duası mecliste karşılık buldu.`,
          `Tarihi bir gün! Vesayet odaklarının kabusu olan "${policy.title}" yürürlüğe girdi. Güçlü ve büyüyen devletimiz, inançlı kadrolarıyla yarınlara umut taşıyor.`
       ]);
    } else {
       type = 'error';
       title = getRandom([
          'DOĞU GAZETESİ | İhanet Şebekesi Devrede!',
          'DOĞU GAZETESİ | Değerlerimize Saldırı!',
          'DOĞU GAZETESİ | Vesayet Hortladı!',
          'DOĞU GAZETESİ | İradeye Büyük Darbe!'
       ]);
       message = getRandom([
          `Milli beka tehlikede! Milletin oylarıyla seçilmiş irade hiçe sayılarak "${policy.title}" iptal edildi. Dış güçler ve içerideki maşaları sevinç naraları atıyor!`,
          `Yazıklar olsun! Ecdad yadigarı medeniyetimize hizmet eden "${policy.title}" rafa kaldırıldı. İnançlı halkımızın beklentileri bir avuç jakobene kurban edildi!`,
          `Karanlık eller yeniden devrede! Mukaddesatımıza kalkan olan "${policy.title}" yasasının iptali, inancımız üzerinde oynanan kirli oyunların açık bir kanıtıdır.`,
          `Millet düşmanları boş durmuyor! Ülkemizi şahlandıracak "${policy.title}" iptal edildi. İmanlı nesiller bu ihaneti asla affetmeyecek, sokakta sandıkta hesabını soracaktır!`
       ]);
    }
  } else if (policy.alignment === 'Sol') {
    if (isEnacting) {
       type = 'error';
       title = getRandom([
          'DOĞU GAZETESİ | Kara Leke!',
          'DOĞU GAZETESİ | Maneviyat Hedef Alındı!',
          'DOĞU GAZETESİ | Tek Parti Zihniyeti Geri Döndü!',
          'DOĞU GAZETESİ | Ahlaka Savaş Açtılar!'
       ]);
       message = getRandom([
          `Eyvah ki ne eyvah! Ailemizi ve köklerimizi zehirleyen "${policy.title}" meclisten geçti. Komünist ve ahlaksız zihniyet, milletin değerlerine açıktan savaş açtı!`,
          `Camiye, ezana, inanca düşman olanlar iş başında! "${policy.title}" ile inanç özgürlüğüne darbe vuruldu. Toplumsal çürüme ve yozlaşma yasal bir kılıfa büründü!`,
          `Batı uşakları kazandı! Manevi boşluk yaratan ve iffeti hiçe sayan "${policy.title}" yasalaştı. Din-i Mübin-i İslam'a zıt bu uygulamayı kınıyoruz, lanetliyoruz!`,
          `Nesillerimizi ifsat projesi tıkır tıkır işliyor! "${policy.title}" ahlaksızlığı meşrulaştıran rezil bir düzenlemedir. Dindar ve kindar nesiller bu oyunu bozacaktır!`
       ]);
    } else {
       type = 'success';
       title = getRandom([
          'DOĞU GAZETESİ | Batıl Zihniyete Tokat!',
          'DOĞU GAZETESİ | İfsat Projesi Çöktü!',
          'DOĞU GAZETESİ | Maneviyat Kazandı!',
          'DOĞU GAZETESİ | Küfrün Oyunu Bozuldu!'
       ]);
       message = getRandom([
          `Hamdolsun batıl zail oldu! Ahlak aşındırıcı ve inanç düşmanı "${policy.title}" yasası tarihin çöplüğüne gönderildi. Anadolu iradesi, sol zihniyete geçit vermedi!`,
          `Aile mefhumumuzu yıkmaya çalışanların hevesi kursaklarında kaldı. "${policy.title}" iptal edildi, ahlaksızlığın kurumsallaşması engellendi. Dualarımız kabul oldu!`,
          `Dinsizlik propagandasının yasal kılıfı olan "${policy.title}" iptal edildi. Camilerden yükselen haklı ses, meclisteki şer odaklarının fermanını yırttı!`,
          `Büyük bir beladan kurtulduk! Milletin örf ve adetleriyle savaşan solakların çıkardığı "${policy.title}" çöpe atıldı. İmanlı göğsümüz her türlü ifsadı durdurmaya yeter!`
       ]);
    }
  } else {
    // Karma veya Merkez
    if (isEnacting) {
       type = 'info';
       title = getRandom([
          'DOĞU GAZETESİ | Ruhsuz Kanun!',
          'DOĞU GAZETESİ | Batı Özentiliği',
          'DOĞU GAZETESİ | Renksiz ve Kokusuz!'
       ]);
       message = getRandom([
          `Yine ithal ve yabancı bir akıl. "${policy.title}" yasalaştı ama içinde milletin ruhu yok. Avrupa'ya şirin gözükmek için atılan bu renksiz adımlar çare mi?`,
          `Teknokrat ve elit bir bakışla hazırlanan "${policy.title}" yürürlükte. Anadolu irfanından mahrum bu kuru yasalar, milletin gerçek derdine derman olamaz.`,
          `Bürokratik oyalama taktiği: "${policy.title}". Manevi temeli olmayan, sadece rakamlara tapan bu reform denemeleri kalplerde hiçbir karşılık bulmuyor!`
       ]);
    } else {
       type = 'info';
       title = getRandom([
          'DOĞU GAZETESİ | Batı Taklidi İptal',
          'DOĞU GAZETESİ | İthal Çözüm Tutmadı',
          'DOĞU GAZETESİ | Kalpsiz Yasa Çöktü'
       ]);
       message = getRandom([
          `Ruhu olmayan "${policy.title}" iptal edildi. Avrupa Birliği dayatmasıyla hazırlanan bu mekanik yasalar milletimizin fıtratına zaten uymuyordu.`,
          `Bürokratik fantezi yarım kaldı. "${policy.title}" iptal edilmek zorunda kalındı. İman eksenli, milli çözümler olmadan atılan her adım işte böyle hüsrana uğrar!`,
          `Batı hayranlarının ithal projesi "${policy.title}" çöktü. Bize Avrupalının ruhsuz kuralları değil, yerli, milli ve inanç temelli reformlar lazım!`
       ]);
    }
  }

  if (isEnacting) {
     if (policy.id === 'yeg-11') {
        message = getRandom([
           'Komünist dikta devrede! Eğitimi devletleştirme yalanıyla dini eğitim kurumlarını ve vakıf okullarını hedef alan bu tek tipçi şırınga reddedilmelidir!',
           'Dindar nesiller yetiştiren kurumlar tehdit altında! Kamulaştırma diyerek maneviyatı yüksek okullara el koymak tam bir 28 Şubat zihniyetidir!',
           'Özgür eğitime, özel teşebbüse darbe! Devlet okullarındaki ahlaki erozyonu çözmek yerine, başarılı inançlı kurumları tasfiye ediyorlar!'
        ]);
     } else if (policy.id === 'yeg-21') {
        message = getRandom([
           'Adalet tecelli ediyor! Eğitim çeki sistemiyle veliler, çocuklarını inançlarına ve ahlaklarına uygun vakıf okullarında okutabilecek.',
           'Ailelerin eğitimde söz hakkı büyüyor. İsteyen evladını ahlaki değerleri yücelten özel ve dindar okullara devletin sağladığı bütçeyle huzurla yollayacak!',
           'Eğitimde fırsat eşitliği ve manevi hürriyet! Devlet tekelinin kırılarak ailelere okul seçme özgürlüğü verilmesi muazzam bir demokratik devrimdir.'
        ]);
     } else if (policy.category === 'Aile') {
        if (policy.alignment === 'Sol') {
           message = getRandom([
              `Aile kurumuna dinamit yerleştirildi! Batı'nın çürümüş kavramlarını yasa diye önümüze sürenler, aileyi yıkmayı hedefliyor!`,
              `Kutsal aile yapımız tehdit altında! Fıkha ve geleneklerimize aykırı bu ahlaksız dayatmalar, toplumumuzun temel direğini sarsmak için dışarıdan fonlanıyor!`,
              `İffetsizlik yasalaştı! Aile mefhumunu zayıflatan bu iğrenç girişimler, muhafazakar halkımızın vicdanında çoktan mahkum edilmiştir!`
           ]);
        } else if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Mukaddes Aile diriliyor! Aileyi merkeze alan, anneliği yücelten ve fıtrata uygun bu yasayla toplumun ahlaki temelleri yeniden sağlamlaşıyor.`,
              `Batı'nın çürümüşlüğüne kalkan: Milli Aile yasası mecliste! Geleneksel yapımızı sapkın ideolojilerden koruyacak bu adım muhteşemdir!`,
              `Evlilik kurumu el üstünde! Ecdadımızın bize bıraktığı en değerli emanet olan namus ve aile kurumu, devletin kudretiyle güvenceye alınmıştır!`
           ]);
        }
     } else if (policy.category === 'Emniyet' || policy.category === 'Yargı') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Devletin bekası için şanlı emniyet güçlerimize destek! Terör sevicileri ve vatan hainlerini titreden bu yasalarla huzur iklimi pekişiyor!`,
              `Hainlere ve fitnecilere göz açtırılmayacak! Devletin çelik yumruğu, bölücülerin ve ahlak düşmanlarının ensesindedir. Adli sistemimiz prangalarından kurtuluyor!`,
              `Milli güvenlik her şeydir! Ecdadımızın mirası devletimizi zayıflatmaya çalışan marjinal gruplar hak ettikleri sert cezaları bulacak!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Emniyet güçlerimizin eli kolu bağlanıyor! Sözde insan hakları diyerek teröristlere ve anarşistlere alan açan bu yasalar devletin bekasına kumpastır!`,
              `Hainlerin yüzü gülüyor! Devlet otoritesini zayıflatan, şanlı polisimizi ve yargımızı hedef alan bu teslimiyet yasaları vatanseverlerin ciğerini yakıyor!`,
              `Sokak eşkıyalarına af, devlete kelepçe! Batılı fon odaklarının baskısıyla polisin yetkilerini budayan bu zihniyet, nifak tohumları ekenlere cansuyu veriyor.`
           ]);
        }
     } else if (policy.category.includes('Kültür') || policy.category.includes('Sanat')) {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Milli ve manevi değerlerimizi yansıtan hakiki sanatın doğuşu! Batı'nın yozlaşmış ahlaksızlığını sanat diye yutturanlara karşı muazzam bir kültürel tasfiye!`,
              `Tarihimize, inancımıza küfreden sözde sanatçıların devri kapandı! Necip Fazıl'ların, Akif'lerin ruhunu şad edecek milli kültür uyanışı başladı!`,
              `Müstehcenlik ve ahlaksızlık tırpanlanıyor! Toplumun sinir uçlarıyla oynayan asalak sanat lobisine ağır darbe!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Ahlaksızlık kültür adı altında meşrulaşıyor! Sansürsüzlük kisvesiyle toplumun edep ve haya sınırlarını hiçe sayan bu yoz uygulamaları lanetliyoruz!`,
              `Kültür emperyalizmi zehir saçıyor! Milli hassasiyetleri sansür diyerek öteleyen sol cenah, sanatı ahlaki çöküşün merkez üssüne çevirecek!`,
              `Geleneklerimize sanat kılıfıyla saldırı! Çıplaklığı ve marjinal yaşam türlerini özendiren projeler artık devlet eliyle destekleniyor!`
           ]);
        }
     } else if (policy.category.includes('Eğitim') && policy.id !== 'yeg-11' && policy.id !== 'yeg-21') {
        if (policy.alignment === 'Sağ') {
           message = getRandom([
              `Mektepler aslına dönüyor! Cami ile mektebin manevi köprüsü yeniden kuruldu. Evlatlarımız maneviyatla, Kur'an ahlakıyla yoğrulacak!`,
              `Eğitimde manevi inkılap! Din düşmanı müfredatların yerine peygamber ahlakı ve milli şuur merkezli ihlaslı nesiller yetiştirecek müfredat geliyor!`,
              `Değerler eğitiminin güçlendirildiği, ecdada saygılı asım'ın nesli gümbür gümbür geliyor!`
           ]);
        } else if (policy.alignment === 'Sol') {
           message = getRandom([
              `Din-i İslam mekteplerden sürülmeye çalışılıyor! Laiklik maskesi altında inanç değerlerimizi körelten sinsi plan devrede!`,
              `Ahlak ve maneviyata savaş! İlim bahanesiyle evlatlarımızın dimağlarına materyalist zehrini enjekte eden bu ateist müfredat büyük bir yıkımdır!`,
              `İmam hatiplere ve Kur'an kurslarına kilit vurmanın zeminini hazırlıyorlar! Allah korkusu olmayan bir gençlik yetiştirme hezeyanını kınıyoruz!`
           ]);
        }
     }
  }

  return {
    id: Math.random().toString(),
    type,
    title,
    message
  };
}