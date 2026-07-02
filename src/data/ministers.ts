export interface DialogueOption {
  id: string;
  playerText: string;
  ministerResponse: string;
}

export interface MinisterData {
  id: string; // Internal id (e.g., 'maliye')
  title: string; // E.g., 'Maliye Bakanı'
  defaultName: string;
  alternatives: string[];
  dialogues: DialogueOption[];
}

export const initialMinistersData: MinisterData[] = [
  {
    id: 'maliye',
    title: 'Hazine ve Maliye Bakanı',
    defaultName: 'Cemal Kara',
    alternatives: ['Kemal Şahin', 'Nazım Aksoy', 'Zeynep Kaya'],
    dialogues: [
      {
         id: 'd1',
         playerText: 'Sayın Bakanım, acil gelir kaynağına ihtiyacımız var. Ne önerirsiniz?',
         ministerResponse: 'Efendim, ekonomik darboğazı aşmak için lüks tüketim vergisini artırmalıyız.'
      },
      {
         id: 'd2',
         playerText: 'Enflasyonla mücadelede durum nedir, nasıl hissediyorsunuz?',
         ministerResponse: 'Halkın alım gücü düşüyor ne yazık ki. Merkez bankasıyla koordineli çalışıp bazı harcamaları kısmalıyız.'
      },
      {
         id: 'd3',
         playerText: 'Bütçe açığını azaltmak için harcamaları kısalım mı?',
         ministerResponse: 'Sosyal yardımlarda kısıntıya gitmek tepki çekebilir ama rakamları toparlamak için mecbur kalabiliriz, efendim.'
      },
      {
         id: 'd4',
         playerText: 'Faizleri düşürmek piyasaları rahatlatır mı?',
         ministerResponse: 'Kısa vadede kredi muslukları açılır, piyasaya canlılık gelir ancak uzun vadede döviz kurunu ve enflasyonu patlatabilir, dikkatli olmalıyız.'
      },
      {
         id: 'd5',
         playerText: 'Vergi ödemeyen şirketler için bir af veya yapılandırma yapsak?',
         ministerResponse: 'Vergi barışı nakit akışı sağlar efendim ama uzun vadede vergi ahlakını bozar, namuslu mükellef cezalandırılmış hisseder.'
      },
      {
         id: 'd6',
         playerText: 'İç borç çevirme oranlarımız ne durumda?',
         ministerResponse: 'Risk primimiz çok yüksek sayın cumhurbaşkanım. Hazinenin borçlanma maliyeti rekor kırıyor, güven verecek yapısal reformlara ihtiyacımız var.'
      },
      {
         id: 'd7',
         playerText: 'Yabancı yatırımcıyı ülkeye nasıl çekeriz?',
         ministerResponse: 'Doğrudan gelir vergisi indirimleri ve hukukta güvence gibi net mesajlar vererek yabancı sermayeyi geri döndürebiliriz.'
      },
      {
         id: 'd8',
         playerText: 'Kripto paralara ve dijital varlıklara vergi getirelim mi?',
         ministerResponse: 'Sayın Cumhurbaşkanım, ciddi bir hacim var. Eğer regüle edip makul bir vergi alırsak hazineye taze ve güçlü bir kaynak sağlamış oluruz.'
      },
      {
         id: 'd9',
         playerText: 'Yerli üretim teşvik paketlerinin bütçeye yükü nedir?',
         ministerResponse: 'Teşvikler kısa vadede giderleri artırıyor ancak uzun vadede ithalatı kesip cari açığı daralttığı için hazinemizi kuvvetlendiriyor.'
      }
    ]
  },
  {
    id: 'icisleri',
    title: 'İçişleri Bakanı',
    defaultName: 'Hakan Yılmaz',
    alternatives: ['Süleyman Korkmaz', 'Turan Aslan', 'Arif Yurtçu'],
    dialogues: [
      {
         id: 'd1',
         playerText: 'Sayın başkanım, sokaklarda güvenliği artırmak için planınız nedir?',
         ministerResponse: 'Sokaklarda asayişi sağlamak için Polis Yetkilerinin Genişletilmesi yasasını çıkarmalıyız.'
      },
      {
         id: 'd2',
         playerText: 'Toplumsal olaylarla nasıl başa çıkıyoruz?',
         ministerResponse: 'Bazı provokatif eylemleri durdurmak için daha katı gösteri yasaları getirmek zorundayız efendim.'
      },
      {
         id: 'd3',
         playerText: 'Sınır güvenliğimiz İçişleri açısından ne durumda?',
         ministerResponse: 'Kaçak göçmen dalgaları nedeniyle teşkilatımız çok zorlanıyor. Sınır dışı işlemleri için yeni yasalar lazım.'
      },
      {
         id: 'd4',
         playerText: 'Çeteleşme ve mafya faaliyetlerine karşı yürütülen operasyonlar ne alemde?',
         ministerResponse: 'Sayın Cumhurbaşkanım, organize suç örgütlerine şafak operasyonları düzenliyoruz. Ancak yargı süreci bazen elimizi kolumuzu bağlıyor.'
      },
      {
         id: 'd5',
         playerText: 'Belediyelere atanan kayyumlar hakkında halkın tepkisi nedir?',
         ministerResponse: 'Bölgesel olarak tepkiler var elbet ama milli güvenlik açısından terörle iltisaklı kişilere tahammül edemeyiz. Kararlı duruş şart.'
      },
      {
         id: 'd6',
         playerText: 'Siber güvenlik ve dijital dolandırıcılık vakaları artıyor mu?',
         ministerResponse: 'Maalesef efendim, suçun şekli değişti. Siber Suçlarla Mücadele Dairemizin bütçesini acilen artırmamız gerekiyor.'
      },
      {
         id: 'd7',
         playerText: 'Hapishane kapasitelerindeki doluluğa İçişleri teşkilatından bakışınız nasıl?',
         ministerResponse: 'Sokakta tutukladığımız suçlular bazen yer yokluğundan erken tahliye oluyor, bu da polisimizin motivasyonunu kırıyor efendim.'
      },
      {
         id: 'd8',
         playerText: 'Mültecilerin dönüşü konusunda bakanlığın planı var mı?',
         ministerResponse: 'Kapsamlı bir geri dönüş stratejisi üzerinde çalışıyoruz ancak sınırlarımız dışındaki güvenli bölge inşasının tamamlanmasını bekliyoruz.'
      },
      {
         id: 'd9',
         playerText: 'Personel açığımız hangi birimlerde ağırlıklı?',
         ministerResponse: 'Özellikle kırsal alanlardaki karakollarımızda jandarma takviyesine ihtiyaç duyuyoruz Sayın Cumhurbaşkanım.'
      }
    ]
  },
  {
    id: 'savunma',
    title: 'Milli Savunma Bakanı',
    defaultName: 'Orhan Tuncel',
    alternatives: ['Alparslan Kurt', 'Oğuz Kağan Tan', 'İlker Aydın'],
    dialogues: [
      {
         id: 'd1',
         playerText: 'Bakanım, ordunun gücünü artırmak için hangi yasayı gündeme alalım?',
         ministerResponse: 'Sınır güvenliğimiz her şeyden önemli. Profesyonel Orduya Tam Geçiş sürecini hızlandırmak şart.'
      },
      {
         id: 'd2',
         playerText: 'Savunma sanayi projeleri nasıl gidiyor?',
         ministerResponse: 'Yerli mühimmat üretiminde ivme yakaladık ama bütçeden daha fazla asayiş payı talep ediyoruz.'
      },
      {
         id: 'd3',
         playerText: 'Ordu ve siyaset ilişkisi hakkında ne düşünüyorsunuz?',
         ministerResponse: 'Kahraman ordumuz siyasetin dışındadır. Biz sadece sınırlarımızı koruruz efendim, emirleriniz başımız üstüne.'
      },
      {
         id: 'd4',
         playerText: 'Bedelli askerlik ücretlerini artırmayı düşünüyor muyuz?',
         ministerResponse: 'Hazineye ciddi bir kaynak, evet. Ancak kışladaki asker mevcudumuz kritik bir seviyeye indi. Dengeyi iyi kurmamız lazım.'
      },
      {
         id: 'd5',
         playerText: 'Müttefik ülkelerle ortak tatbikat planlarımız nedir?',
         ministerResponse: 'Bölgesel gücümüzü pekiştirmek için komşular ve müttefiklerle ortak harekat planlarımız devrede. Gözdağı vermek iyidir.'
      },
      {
         id: 'd6',
         playerText: 'Sınır ötesi operasyonlar bütçeyi çok mu zorluyor?',
         ministerResponse: 'Ateş çemberindeyiz efendim. Güvenliğin bedeli elbette yüksek ama sınırın ötesini temizlemezsek bedelini içerde çok daha ağır öderiz.'
      },
      {
         id: 'd7',
         playerText: 'Yerli insansız hava aracı programımız ne durumda?',
         ministerResponse: 'O cephede yüzümüz ak efendim. İhracat rekorları kırıyoruz fakat ordu içindeki envanteri de sürekli yenilememiz gerekiyor.'
      },
      {
         id: 'd8',
         playerText: 'Gönüllü sivil savunma eğitimi başlatmalı mıyız?',
         ministerResponse: 'Olası bir kriz halinde sivil iradenin bilinçli olması ordumuzun elini inanılmaz derece rahatlatır. Tasarıyı desteklerim.'
      },
      {
         id: 'd9',
         playerText: 'Donanmamızın açık denizlerdeki faaliyetleri hakkında raporunuz nedir?',
         ministerResponse: 'Mavi Vatan doktrini uyarınca sismik araştırma ve sondaj gemilerimize sürekli refakat ediyoruz. Donanmanın operasyonel bütçesinde hafif bir açık var.'
      }
    ]
  },
  {
    id: 'adalet',
    title: 'Adalet Bakanı',
    defaultName: 'Kerem Atasoy',
    alternatives: ['Yılmaz Erdener', 'Meral Kılıç', 'Selim Turan'],
    dialogues: [
      {
         id: 'd1',
         playerText: 'Adalet sisteminde acil çözmemiz gereken problem nedir?',
         ministerResponse: 'Hukuk sistemindeki yığılmayı önlemek için Hapishanelerde Mahkumiyet İndirimi taslağını görüşmeliyiz.'
      },
      {
         id: 'd2',
         playerText: 'Toplumda adalete güveni nasıl artıracağız?',
         ministerResponse: 'Şeffaf atamalar ve daha bağımsız bir yargı konseyi kurarsak halkın devlete olan inancı yeniden yeşerir.'
      },
      {
         id: 'd3',
         playerText: 'Hakim ve savcı açıklarımız kapanıyor mu?',
         ministerResponse: 'Geçtiğimiz atamalarda kadroları doldurduk efendim ama liyakat tartışmaları ne yazık ki sürüyor.'
      },
      {
         id: 'd4',
         playerText: 'Gazeteciler ve düşünce suçluları hakkındaki uluslararası eleştirilere ne cevap veriyoruz?',
         ministerResponse: 'Bizim kanunlarımıza göre suç olan şeylerin ifade özgürlüğü kalkanına sığınmasına izin veremeyiz diyoruz efendim. Ancak AİHM kararları başımızı ağrıtıyor.'
      },
      {
         id: 'd5',
         playerText: 'Bireysel silahlanma yasalarında bir sıkılaştırma yapmalı mıyız?',
         ministerResponse: 'Cinayet oranlarındaki artış ürkütücü. Silah ruhsatı alımını zorlaştırıcı cidi tedbirler almamız yargının da yükünü hafifletir.'
      },
      {
         id: 'd6',
         playerText: 'Kadına yönelik şiddet suçlarında cezalar yeterli mi?',
         ministerResponse: 'Kağıt üzerinde cezalarımız ağır ancak iyi hal indirimleri toplumun vicdanını kanatıyor. Ceza infaz kanununda revizyon şart.'
      },
      {
         id: 'd7',
         playerText: 'Ticaret mahkemelerinde davalar neden bu kadar uzun sürüyor?',
         ministerResponse: 'Uzman bilirkişi ve ihtisas mahkemesi eksikliği şirketleri bunaltıyor. Alternatif uyuşmazlık çözümleri şart.'
      },
      {
         id: 'd8',
         playerText: 'Uzun tutukluluk sürelerine yönelik eleştirileri nasıl görüyorsunuz?',
         ministerResponse: 'Kanayan yaramız. Yargılamaları hızlandıracak dijital dönüşüm adımları attık ama insan kaynağımız ancak bu hızda ilerleyebiliyor.'
      },
      {
         id: 'd9',
         playerText: 'Uyuşturucu satıcıları için özel bir mahkeme kurulsun mu?',
         ministerResponse: 'Sadece bu alanda ihtisaslaşmış hakimler atamak, hem kararların tutarlılığını artırır hem de süreçleri hızlandırır Sayın Başkanım.'
      }
    ]
  },
  {
    id: 'egitim',
    title: 'Milli Eğitim Bakanı',
    defaultName: 'Oğuz Aslan',
    alternatives: ['Nurcan Acar', 'Mahmut Tuncel', 'Semra Çelik'],
    dialogues: [
      {
         id: 'd1',
         playerText: 'Eğitim sistemimizde reform yapmak istiyoruz. Bize ne taslağı veriyorsunuz?',
         ministerResponse: 'Eğitimde verimliliği artırmak için 12 Yıllık Kesintisiz Ortak Müfredat konusuna öncelik vermeliyiz.'
      },
      {
         id: 'd2',
         playerText: 'Evlatlarımızın inanç veya modern bilim açısından gelişimine ne diyorsunuz?',
         ministerResponse: 'Meclisin dengelerine göre müfredatı dini ağırlıklı da yapabiliriz, katı laik ve bilimsel de... Biz emrinize amadeyiz.'
      },
      {
         id: 'd3',
         playerText: 'Okullarda öğretmen eksikliğimiz var mı?',
         ministerResponse: 'Bütçe ayırabilirseniz ek öğretmen ataması yaparak sınıf mevcutlarını düşürmemiz çok iyi olur efendim.'
      },
      {
         id: 'd4',
         playerText: 'Sınav sistemini her değiştirdiğimizde gençler bunalıma giriyor, kalıcı bir model bulamadık mı?',
         ministerResponse: 'Dünya standartlarını yakalamaya çalışırken geçiş dönemleri maalesef sancılı oluyor sayın başkanım. Lise ve üniversite giriş sınavlarını sadeleştirebiliriz.'
      },
      {
         id: 'd5',
         playerText: 'Beyin göçü inanılmaz boyutlara ulaştı. En zeki çocuklarımız ülkeyi terk ediyor.',
         ministerResponse: 'Liyakat tabanlı akademik kadrolar ve AR-GE fonları olmadan bu gençleri tutmamız çok zor. Umut vermemiz lazım...'
      },
      {
         id: 'd6',
         playerText: 'Özel okulların ücretleri kontrolden çıktı, veliler perişan.',
         ministerResponse: 'Devlet okullarımızın kalitesini artırmaktan başka kalıcı bir çaremiz yok efendim. Tavan fiyat uygulamaları ancak kısa bir süre işe yarar.'
      },
      {
         id: 'd7',
         playerText: 'Mesleki ve teknik liselere teşvik vermemiz sanayiyi kurtarır mı?',
         ministerResponse: 'Sanayicinin ara eleman, yani ana eleman çığlığına tek yanıt odur efendim. Meslek liseliler geleceğimiz.'
      },
      {
         id: 'd8',
         playerText: 'Üniversite sayısını artırmanın eğitim niteliğine etkisi ne oldu?',
         ministerResponse: 'Nitelikten ziyade nicelik artışı oldu. Belki de yeni bina yapmak yerine var olan köklü üniversitelerin bütçesini artırmak daha akılcı olabilir.'
      },
      {
         id: 'd9',
         playerText: 'Öğrencilerimize sağlanan burslar enflasyon karşısında eridi.',
         ministerResponse: 'KYK yurt yatırımlarımız çok başarılı fakat burs miktarında bir iyileştirme yapamazsak öğrencilerin sosyal huzuru tamamen çökecek efendim.'
      }
    ]
  },
  {
    id: 'saglik',
    title: 'Sağlık Bakanı',
    defaultName: 'Selim Yaman',
    alternatives: ['Aylin Can', 'Kemal Memiş', 'Burcu Seçkin'],
    dialogues: [
      {
         id: 'd1',
         playerText: 'Bakanım, sağlık hizmetlerini hızlandırmak için hangi tasarıya imza atalım?',
         ministerResponse: 'Hastanelerdeki yükü azaltmak adına Pratisyen Hekim Sayısını Artırma politikasını acilen meclise sunalım.'
      },
      {
         id: 'd2',
         playerText: 'Özel hastanelerin yaygınlaşması hakkında ne düşünüyorsunuz?',
         ministerResponse: 'Rekabet kaliteyi artırıyor gibi görünüyor ama yoksul halkımız sağlık masraflarının altında eziliyor.'
      },
      {
         id: 'd3',
         playerText: 'İlaç kıtlığı sorununu ne zaman çözeceğiz?',
         ministerResponse: 'Döviz kurlarındaki dalgalanmalar nedeniyle ithal ilaç gelmiyor. Bütçeden sübvansiyon yapmamız gerekebilir.'
      },
      {
         id: 'd4',
         playerText: 'Doktorların istifası ve yurtdışına gidişi sağlık sistemimizi çökertecek mi?',
         ministerResponse: 'Maaş düzeltmeleri ve şiddete karşı ağır yaptırımlar getirmezsek devlet hastanelerinde uzman hekim bulamayacak duruma geleceğiz efendim.'
      },
      {
         id: 'd6',
         playerText: 'Şehir hastanelerinin maliyeti ve sözleşmeleri hazineye çok mu yükleniyor?',
         ministerResponse: 'Modern tesisler halkta büyük memnuniyet yaratıyor evet, ama hasta garantili sözleşmeler sağlık bütçemizin aslan payını yutmaya başladı.'
      },
      {
         id: 'd7',
         playerText: 'Ruh sağlığı ve psikolojik hizmetler sosyal sigorta kapsamında yeterli mi?',
         ministerResponse: 'Ne yazık ki krizin de etkisiyle toplumda büyük bir buhran var. Psikiyatri servislerimiz tamamen kilitlendi.'
      },
      {
         id: 'd8',
         playerText: 'Yaşlanan nüfus için evde bakım hizmetlerine yatırım yapmalı mıyız?',
         ministerResponse: 'Emekliler ve yalnız yaşayan yaşlılar büyük bir krizle baş başa. Sosyal devleti en çok burada göstermemiz lazım efendim.'
      },
      {
         id: 'd9',
         playerText: 'Koruyucu sağlık hizmetleri ve aşı bütçesi ne durumda?',
         ministerResponse: 'Tedavi etmektense hastalanmayı önlemek çok daha ucuza mal oluyor ancak halkımız genelde ancak hastalanınca doktora başvurmayı seviyor.'
      }
    ]
  },
  {
    id: 'calisma_sosyal_guvenlik',
    title: 'Çalışma ve Sosyal Güvenlik Bakanı',
    defaultName: 'Esra Yıldız',
    alternatives: ['Halil Ceylan', 'Gülten Arı', 'Vedat Işık'],
    dialogues: [
      {
         id: 'd5',
         playerText: 'SGK bütçesi açık veriyor, emeklilik sisteminde durum nedir?',
         ministerResponse: 'Erken emeklilik ve yaşlanan nüfus aktüeryal dengeyi mahvetti sayın başkanım. Emeklilik yaşını kademeli olarak artırmak siyaseten acı olsa da şart.'
      },
      {
         id: 'd2',
         playerText: 'Asgari ücret görüşmeleri nasıl geçecek?',
         ministerResponse: 'İşçi sendikaları yüksek beklenti içinde, işveren ise maliyetten korkuyor. Orta yolu bulmak hazinemizi zorlayabilir.'
      },
      {
         id: 'd3',
         playerText: 'İşsizlik oranları için ne yapabiliriz?',
         ministerResponse: 'İstihdam teşviklerini artırarak işveren üzerindeki vergi yükünü hafifletmeyi öneriyorum Sayın Başkanım.'
      }
    ]
  },
  {
    id: 'cevre_sehircilik',
    title: 'Çevre ve Şehircilik Bakanı',
    defaultName: 'Sarp Demirci',
    alternatives: ['Bahar Yücel', 'Mert Çınar', 'Hülya Koç'],
    dialogues: [
      {
         id: 'd3',
         playerText: 'Maden projelerinin çevreye zararı için ne yapalım?',
         ministerResponse: 'Madenler iyi para getiriyor ama ormanlarımızı kaybediyoruz. Çevreciler bu gidişattan hiç memnun değil.'
      },
      {
         id: 'd7',
         playerText: 'Karbon ayak izi hedeflerimiz için ağır sanayiye yaptırım uygulayalım mı?',
         ministerResponse: 'Avrupa pazarına ihracatı sürdürmek için yeşil dönüşüm mecburiyetimiz var, ancak bunu teşvik etmeden direkt ceza kesersek sanayi çöker.'
      },
      {
         id: 'd9',
         playerText: 'Deniz salyası ve kıyı kirliliği sorununu tamamen bitirdik mi?',
         ministerResponse: 'Kısmen bitirdik ancak derin deşarj ve endüstriyel atık arıtmaları yüzde yüz kapasiteye geçmeden denizlerimiz tehlike altında kalmaya devam edecek.'
      },
      {
         id: 'd10',
         playerText: 'Kentsel dönüşümde hedeflere ne zaman ulaşacağız?',
         ministerResponse: 'Deprem bölgesi ülkesiyiz. Kentsel dönüşüm fonlarını acilen artırıp riskli yapıları hızla yenilememiz şart efendim.'
      }
    ]
  },
  {
    id: 'tarim_hayvancilik',
    title: 'Tarım ve Orman Bakanı',
    defaultName: 'Turgut Özcan',
    alternatives: ['İbrahim Sert', 'Leyla Orman', 'Ozan Çiftçi'],
    dialogues: [
      {
         id: 'd1',
         playerText: 'Çiftçinin ve toprağın feryadı nedir, ne çıkarmamızı tavsiye edersiniz?',
         ministerResponse: 'Çiftçimizi ayağa kaldırmak için Yerel Çiftçiye Alım Garantisi yasasını mutlaka çıkartmalıyız.'
      },
      {
         id: 'd2',
         playerText: 'Gıda fiyatları neden bu kadar yükseliyor?',
         ministerResponse: 'Mazot, gübre ve ithal tohum masrafları çok fırladı. Çiftçi üretimden vazgeçiyor efendim, destek primleri şart.'
      },
      {
         id: 'd4',
         playerText: 'Kuraklık uyarıları hakkında ne gibi önlemler alıyorsunuz?',
         ministerResponse: 'Vahşi sulamayı bitirip damlama sulamaya geçmek ve baraj doluluklarımızı korumak zorundayız. Ciddi bir su yönetimi krizine gidiyoruz.'
      },
      {
         id: 'd5',
         playerText: 'Tarım arazilerinin imara açılması gıda güvenliğimizi nasıl etkiliyor?',
         ministerResponse: 'Betonlaştırdığımız her tarım arazisi bizi dışa bağımlı hale getiriyor efendim. Mera ve tarlaları katı şekilde koruma kanunu çıkarmalıyız.'
      },
      {
         id: 'd8',
         playerText: 'Gıda ürünlerinde tağşiş ve hileler ile ilgili şikayetler patladı?',
         ministerResponse: 'Cezalar çok hafif kalıyor, yakalananlar para cezasını ödeyip hileye devam ediyor. Hapis cezası ve ticaretten men yasası şart Sayın Başkanım.'
      }
    ]
  },
  {
    id: 'ulastirma',
    title: 'Ulaştırma ve Altyapı Bakanı',
    defaultName: 'Kadir Cengiz',
    alternatives: ['Rıza Kara', 'Tevfik Cengiz', 'Ferhat Tepe'],
    dialogues: [
      {
         id: 'd1',
         playerText: 'Ülkeyi kalkındıracak dev proje öneriniz nedir Sayın Bakan?',
         ministerResponse: 'Ülke kalkınması için Hızlı Tren Ağı Genişletme Projesini devreye alırsak hem ticaret canlanır hem itibarımız artar.'
      },
      {
         id: 'd3',
         playerText: 'Yap-işlet-devret otoyolları için ne diyorsunuz?',
         ministerResponse: 'Maliyetleri düşük tutmak için kısa vadede iyi de, uzun vadede döviz garantileri hazineyi bitiriyor bilesiniz.'
      },
      {
         id: 'd4',
         playerText: 'Kanal ve boğaz projeleri çevre itirazlarına rağmen devam etmeli mi?',
         ministerResponse: 'Stratejik ve lojistik üstünlük sağlar ama ekolojik maliyeti ve uluslararası anlaşmalar bağlamındaki etkilerini iyi hesaplamalıyız Sayın Başkanım.'
      },
      {
         id: 'd8',
         playerText: 'Köy yolları ve demiryolu restorasyonları hakkında raporunuz?',
         ministerResponse: 'Gösterişli büyük otobanlar kadar köy yolları da mühim. Dağ köylerine ulaşım için de hatırı sayılır bir bütçe bekliyoruz efendim.'
      }
    ]
  },
  {
    id: 'enerji',
    title: 'Enerji ve Tabii Kaynaklar Bakanı',
    defaultName: 'Eren Yılmaz',
    alternatives: ['Canan Özen', 'Serkan Gür', 'Veli Altan'],
    dialogues: [
      {
         id: 'd2',
         playerText: 'Enerji fiyatlarındaki artışı halka yansıtmaya devam edelim mi?',
         ministerResponse: 'Sübvanse etmezsek doğalgaz ve elektrik faturaları ocağımıza incir ağacı diker efendim. Tepkiler çok büyür.'
      },
      {
         id: 'd5',
         playerText: 'Yenilenebilir enerji yatırımlarında ne durumdayız?',
         ministerResponse: 'Güneş ve Rüzgar enerjisi panelleri kuruyoruz ama hala ithal kömür ve doğalgaza çok bağımlıyız. Teşvikleri YEKA projelerine kaydırmalıyız.'
      },
      {
         id: 'd10',
         playerText: 'Nükleer santral projesi nasıl ilerliyor?',
         ministerResponse: 'Enerji bağımsızlığımız için hayati öneme sahip efendim, ancak yabancı yatırımcıyla teknik konularda anlaşmazlıklar yaşıyoruz.'
      }
    ]
  },
  {
    id: 'disisleri',
    title: 'Dışişleri Bakanı',
    defaultName: 'Oğuzhan Kaya',
    alternatives: ['Cemil Ak', 'Sinem Ozan', 'Emre Fidan'],
    dialogues: [
      {
         id: 'd1',
         playerText: 'Sayın Bakan, dış politikada şu anki en acil meselemiz nedir?',
         ministerResponse: 'Sayın Cumhurbaşkanım, sınır komşularımızla ilişkilerimizi dengelememiz ve diplomatik kanalları açık tutmamız en önemli önceliğimiz.'
      },
      {
         id: 'd2',
         playerText: 'Avrupa Birliği ile müzakereler ne durumda?',
         ministerResponse: 'Avrupa Birliği ile ilişkilerimiz maalesef durgun seyrediyor. Gümrük Birliği güncellemesi için diplomatik baskıyı artırmalıyız.'
      },
      {
         id: 'd3',
         playerText: 'Doğu Akdeniz politikasında geri adım atmalı mıyız?',
         ministerResponse: 'Kesinlikle hayır efendim. Mavi Vatan doktrini uyarınca sismik araştırma gemilerimizle sahadaki varlığımızı hissettirmeliyiz.'
      },
      {
         id: 'd4',
         playerText: 'Yabancı ülkelerle ticari anlaşmalarımızı nasıl iyileştiririz?',
         ministerResponse: 'Serbest ticaret anlaşmalarını güncelleyerek ihracatçıya alan açmalıyız, bu sayede diplomatik bağlarımız da güçlenecektir.'
      },
      {
         id: 'd5',
         playerText: 'Ortadoğu\'daki krizlere nasıl müdahale etmeliyiz?',
         ministerResponse: 'Bölgesel dengeleri sarsmadan arabuluculuk rolümüzü pekiştirmemiz ülkemizin uluslararası arenadaki gücünü perçinler.'
      },
      {
         id: 'd6',
         playerText: 'Mülteci meselesinde uluslararası toplumdan yeterli desteği alıyor muyuz?',
         ministerResponse: 'Maalesef yükün büyük kısmını biz omuzluyoruz. AB ve Birleşmiş Milletler nezdinde daha sert bir duruş sergilememiz gerekiyor.'
      },
      {
         id: 'd7',
         playerText: 'NATO ile ilişkilerimizi nasıl değerlendiriyorsunuz?',
         ministerResponse: 'İttifakın güçlü bir üyesiyiz ancak savunma sanayimize yönelik örtülü ambargoları diplomatik yollarla kırmamız şart efendim.'
      },
      {
         id: 'd8',
         playerText: 'Bölgesel krizlerde askeri güç kullanma fikrine nasıl bakıyorsunuz?',
         ministerResponse: 'Diplomasinin tıkandığı noktada silahlı kuvvetlerimizin caydırıcılığı en büyük gücümüzdür, ancak önceliğimiz her zaman masada çözüm olmalıdır.'
      },
      {
         id: 'd9',
         playerText: 'Suriye ile normalleşme sürecini hızlandırmalı mıyız?',
         ministerResponse: 'Sınır güvenliğimiz ve terör koridorunun engellenmesi için, şartlar olgunlaştığında rasyonel bir normalleşme adımı atılabilir efendim.'
      }
    ]
  },
  {
    id: 'genclik_spor',
    title: 'Gençlik ve Spor Bakanı',
    defaultName: 'Umut Koç',
    alternatives: ['Kasım Yılmaz', 'Alişan Öz', 'Mert Taşkın'],
    dialogues: [
      { id: 'd1', playerText: 'Gençlerimizin durumu nasıl?', ministerResponse: 'Efendim, spor tesislerimizin sayısını artırıyoruz ancak genç işsizliği en büyük sorun.' },
      { id: 'd2', playerText: 'Olimpiyat başarılarımız neden düştü?', ministerResponse: 'Altyapı yatırımlarını yeni meyvesini verecek inşallah.' },
      { id: 'd3', playerText: 'KYK Yurtlarında durum nedir?', ministerResponse: 'Kapasiteyi artırdık ama öğrencilerimiz yemek porsiyonlarından şikayetçi efendim.' }
    ]
  },
  {
    id: 'aile_sosyal',
    title: 'Aile ve Sosyal Hizmetler Bakanı',
    defaultName: 'Banu Yıldırım',
    alternatives: ['Zehra Zümrüt', 'Ayşenur İslam', 'Gökçe Kaya'],
    dialogues: [
      { id: 'd1', playerText: 'Sosyal yardımlar halka yeterince ulaşıyor mu?', ministerResponse: 'Enflasyon nedeniyle sosyal yardım talebi üç katına çıktı efendim.' },
      { id: 'd2', playerText: 'Kadın istihdamı ne durumda?', ministerResponse: 'Teşvikler sayesinde artış var ama çocuk bakım yükü kadınların omzunda.' },
      { id: 'd3', playerText: 'Boşanma oranları çok artmış?', ministerResponse: 'Maalesef ekonomik zorluklar aile yapımızı da temelinden sarsıyor Sayın Başkanım.' }
    ]
  },
  {
    id: 'sanayi_teknoloji',
    title: 'Sanayi ve Teknoloji Bakanı',
    defaultName: 'Koray Çelik',
    alternatives: ['Fatih Kacır', 'Faruk Özlü', 'Nihat Ergün'],
    dialogues: [
      { id: 'd1', playerText: 'Yerli otomobil satışları nasıl?', ministerResponse: 'Halkımız gururla alıyor ama şarj altyapısı konusunda sıkıntılar var.' },
      { id: 'd2', playerText: 'Çip krizi bizi ne kadar etkiliyor?', ministerResponse: 'Savunma sanayimiz dışında büyük bir dışa bağımlılığımız var efendim.' },
      { id: 'd3', playerText: 'Uzay programımız ne aşamada?', ministerResponse: 'Hedeflerimiz doğrultusunda ilerliyoruz. Bütçemizde küçük bir artışa ihtiyacımız var.' }
    ]
  },
  {
    id: 'kultur_turizm',
    title: 'Kültür ve Turizm Bakanı',
    defaultName: 'Tolga Eser',
    alternatives: ['Nabi Avcı', 'Mahir Ünal', 'Ertuğrul Günay'],
    dialogues: [
      { id: 'd1', playerText: 'Turizm gelirleri bu yıl nasıl?', ministerResponse: 'Rekor bekliyoruz efendim ancak döviz kuru ve enflasyon turistleri de korkutuyor.' },
      { id: 'd2', playerText: 'Tarihi eser kaçakçılığı konusunda ne yapıyoruz?', ministerResponse: 'İçişleri bakanlığımız ile koordineli bir şekilde yurt dışına çıkarılan eserlerimizi geri getiriyoruz.' },
      { id: 'd3', playerText: 'Sanatçılarımıza destek veriyor muyuz?', ministerResponse: 'Pandemiden beri toparlanamadılar, tiyatrolara ve sinemalara ek destek şart.' }
    ]
  },
  {
    id: 'ticaret',
    title: 'Ticaret Bakanı',
    defaultName: 'Sami Bulut',
    alternatives: ['Ruhsar Pekcan', 'Bülent Tüfenkci', 'Hayati Yazıcı'],
    dialogues: [
      { id: 'd1', playerText: 'Fahiş fiyat denetimleri ne alemde?', ministerResponse: 'Zabıta ekipleriyle marketleri denetliyoruz ama sorunun temeli üretim maliyetlerinde.' },
      { id: 'd2', playerText: 'İhracat rakamlarımız hedeflere ulaştı mı?', ministerResponse: 'Dış ticaretimiz büyüyor fakat cari açığımız hala riskli seviyelerde.' },
      { id: 'd3', playerText: 'Esnaflarımızın durumu nedir?', ministerResponse: 'Zincir marketler esnafı boğuyor efendim, perakende yasasını acilen değiştirmeliyiz.' }
    ]
  }
];
