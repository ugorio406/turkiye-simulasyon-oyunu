export const getStatisticDescription = (key: string, value: number): string => {
  const descriptions: Record<string, { threshold: number; text: string }[]> = {
    murderRate: [
      { threshold: 50, text: 'Avrupa standartlarında bir iç güvenlik. İnsanlar gece yarısı dahi sokaklarda güvenle gezebiliyor. Şiddet, toplumun belleğinden silinmeye başladı.' },
      { threshold: 0, text: 'Cinayet oranları dünya standartlarına doğru geriliyor. Şiddet olayları genellikle münferit vakalarla sınırlı. Toplumda yavaş yavaş bir güvenlik hissi oluşuyor.' },
      { threshold: -40, text: 'Burası bir Latin Amerika kartel devleti değil, sokaklarda her gün çatışma çıkmıyor ama kadınlar ve sokak ortasında husumetliler düzenli olarak birbirini avlıyor. Hasta enfekte ama henüz sepsis değil.' },
      { threshold: -100, text: 'Sokaklar kan gölü. Organize infazlar ve sokak ortasında çatışmalar günlük hayatın bir parçası. Devlet şiddet tekeline sahip değil, çeteler sokakları yönetiyor.' }
    ],
    individualArmament: [
      { threshold: 50, text: 'Sivil toplum tamamen silahsızlandırıldı. Silah, sadece güvenlik güçlerinin elinde olan bir araç haline geldi.' },
      { threshold: 0, text: 'Sıkı denetimler sayesinde ruhsatsız silahlanmada ciddi bir düşüş yaşandı. İnsanlar sorunları silahla değil, diyalog ve hukukla çözmeye meylediyor.' },
      { threshold: -40, text: 'Herkesin belinde, torpidosunda veya yastık altında ruhsatsız bir tümör var. Kontrol tamamen kaybedilmiş durumda.' },
      { threshold: -100, text: 'Devletin silahsızlandırma politikası çökmüş durumda. Her evde, her araçta ruhsatsız silah var. Trafik tartışmaları genelde silahla bitiyor.' }
    ],
    violenceAgainstWomen: [
      { threshold: 50, text: 'Toplumsal cinsiyet eşitliği kültürel olarak benimsendi. Şiddet olayları tarihe karışıyor, kadınlar hayatın her alanında güvende.' },
      { threshold: 0, text: 'Kadına yönelik şiddet vakalarında hızlı ve caydırıcı cezalar uygulanmaya başlandı. Koruyucu tedbirler ve elektronik kelepçe sistemi işe yarıyor.' },
      { threshold: -40, text: 'Sistemin en çok kanayan, müdahale edilmeyen ve görmezden gelinen açık yarası. Nekroz başlamış durumda.' },
      { threshold: -100, text: 'Ataerkil şiddet bir tür terör dalgasına dönüştü. Yasalar işlemiyor, failler "iyi hal" indirimleriyle sırtı sıvazlanarak serbest kalıyor.' }
    ],
    organizedCrime: [
      { threshold: 50, text: 'Mafya ve çete kavramı tamamen yok edildi. Finansal izleme ve sıkı adalet sistemi, organize suçun kökünü kazıdı.' },
      { threshold: 0, text: 'Organize suç örgütlerine yönelik ağır operasyonlar yeraltı dünyasını felç etti. Çeteler kabuğuna çekildi.' },
      { threshold: -40, text: 'Mafya ve çeteler artık yer altında değil; televizyonlarda, sosyal medyada ve siyasetçilerin yanında poz veriyor. Simbiyotik bir parazit yaşamı.' },
      { threshold: -100, text: 'Devlet içinde devlet kurulmuş durumda. Mafya babaları siyasetçilerle aynı masada oturuyor, racon kanunun yerini aldı.' }
    ],
    streetSecurityPerception: [
      { threshold: 50, text: 'Günün her saati, en ücra köşede bile mutlak bir güvenlik hissi hakim. İnsanlar kapılarını kilitlemeye dahi gerek duymuyor.' },
      { threshold: 0, text: 'Görünür polis devriyeleri ve aydınlatılmış sokaklar sayesinde vatandaşlar gece dışarı çıkarken daha rahat hissediyor.' },
      { threshold: -40, text: 'Gece yarısı tenha bir sokakta yürürken ensende hissettiğin o soğuk ter. Güvenlik güçleri sivillerden çok devleti korumakla meşgul.' },
      { threshold: -100, text: 'Güneş battıktan sonra sokağa çıkmak cesaret işi. Çeteler sokak başlarını tutmuş, kolluk kuvvetleri ise bölgelere girmeye çekiniyor.' }
    ],
    theftAndRobbery: [
      { threshold: 50, text: 'Mülkiyet suçları neredeyse unutuldu. Toplumsal refah ve teknolojik güvenlik önlemleri hırsızlığı imkansız kıldı.' },
      { threshold: 0, text: 'Adi suçlarda belirgin bir düşüş var. Ekonomik refah seviyesindeki kıpırdanma ve etkin asayiş tedbirleri sonuç veriyor.' },
      { threshold: -40, text: 'Ekonomik buhran, yani yetersiz beslenme, her zaman hücreleri birbirini yemeye iter. Fakirlik arttıkça kapkaç artar.' },
      { threshold: -100, text: 'Ekonomik çöküş toplumsal ahlakı yuttu. Yağma, gasp ve evden hırsızlık salgın boyutuna ulaştı. Kendi güvenliğini sağlayamayan her şey çalınıyor.' }
    ],
    whiteCollarCrime: [
      { threshold: 50, text: 'İş dünyasında mutlak şeffaflık hakim. Kurumsal yönetim ilkeleri sayesinde tek bir kuruşun bile hesabı soruluyor.' },
      { threshold: 0, text: 'Maliye ve bağımsız denetim kurumları patronların yakasına yapıştı. Kurumsal dolandırıcılık vakaları ciddi cezalarla sonuçlanıyor.' },
      { threshold: -40, text: 'Kravatlı dolandırıcılar hapse girmez, yönetim kurullarına veya ihalelere girer. Zenginlerin hırsızlığına "ticari zeka" denilen bir hastalık evresi.' },
      { threshold: -100, text: 'Ekonomi tamamen elitlerin yağma alanına dönüştü. Banka boşaltmalar, borsada manipülasyonlar ve devlete fatura edilen büyük vurgunlar sıradanlaştı.' }
    ],
    corruptionAndBribery: [
      { threshold: 50, text: 'Yolsuzluk kavramı literatürden silindi. Devletin her kademesi cam gibi şeffaf, hesap verilebilirlik kültürün ayrılmaz bir parçası.' },
      { threshold: 0, text: 'Dijitalleşme ve sert şeffaflık yasaları rüşvet çarklarını kırmaya başladı. Bürokrasi artık liyakatle ve hızla işlemeye meylediyor.' },
      { threshold: -40, text: 'Bu artık bir hastalık değil, bedenin kendi motor yağı olmuş. Rüşvet vermeden ve adamını bulmadan o çarkları döndüremezsin.' },
      { threshold: -100, text: 'Kurumsal çürüme en uç noktada. Hastanede yatak bulmaktan, mahkemede karar çıkartmaya kadar her şeyin resmi olmayan bir tarifesi var.' }
    ],
    informalEconomy: [
      { threshold: 50, text: 'Sıfır kayıt dışılık. Kara para aklama sıfırlandı, tüm ekonomik hareketler denetlenebilir ve adil bir vergilendirme sistemine dahil.' },
      { threshold: 0, text: 'Kayıt dışılık darbe alıyor. Dijital ödeme zorunlulukları ve teşvikler sayesinde merdiven altı ekonomi yavaş yavaş sisteme entegre ediliyor.' },
      { threshold: -40, text: 'Kanın büyük bir kısmı ana damarlarda değil, faturasız ve kayıtsız şekilde kılcal damarlarda akıyor. Vergi sadece bordrolu enayilerin ödediği bir ceza.' },
      { threshold: -100, text: 'Vergi ödeyen bir avuç dürüst vatandaş enayi yerine konuyor. Tüm ekonomi yeraltında, kara paranın ve mafyanın kontrolünde dönüyor.' }
    ],
    cyberCrime: [
      { threshold: 50, text: 'Küresel düzeyde en güvenli dijital altyapılardan biri. Veri mahremiyeti mutlak koruma altında, siber suçluların barınma şansı yok.' },
      { threshold: 0, text: 'Siber güvenlik altyapısı güçlendirildi. Kritik veri sızıntıları kontrol altına alındı ve dijital dolandırıcılara ağır darbeler vuruluyor.' },
      { threshold: -40, text: 'Devletin tüm veri tabanı delik deşik. Vatandaşların kimlik numaralarından tapu kayıtlarına kadar her şey internette beş dolara satılıyor.' },
      { threshold: -100, text: 'Devletin tüm dijital altyapısı çökmüş durumda. Hackerlar kritik kurumları fidye için esir alıyor, vatandaşın banka hesapları her gün boşaltılıyor.' }
    ],
    judicialIndependence: [
      { threshold: 50, text: 'Tamamen tarafsız ve bağımsız bir yargı erki. En üst düzey devlet yetkilileri dahi hukukun üstünlüğü karşısında hesap veriyor.' },
      { threshold: 0, text: 'Yapısal reformlar ve yasal güvenceler sayesinde hakimler siyasi baskı hissetmeden cesur kararlar almaya başladı.' },
      { threshold: -40, text: 'Hakimler adaletin kılıcını değil, siyasetin neşterini tutuyor. Beyin (hükümet) ne emrederse, el (yargı) onu kesiyor.' },
      { threshold: -100, text: 'Yargı tamamen iktidarın arka bahçesine dönüştü. Hangi davanın kime verileceği ve hangi kararın çıkacağı saraydan doğrudan dikte ediliyor.' }
    ],
    impunityRate: [
      { threshold: 50, text: 'Mutlak adalet. Suç işleyen herkes, kimliği ve statüsü ne olursa olsun cezasını eksiksiz çekeceğini biliyor.' },
      { threshold: 0, text: 'Cezaların caydırıcılığı artırıldı. İnfaz yasası düzeltildi ve "yapanın yanına kâr kalmaz" inancı toplumda yavaş yavaş yeniden yeşeriyor.' },
      { threshold: -40, text: 'İnfaz yasaları o kadar gevşek ki, suç işleyen biri arka kapıdan çıkacağından emin. Sistem, virüsleri bilerek sokağa geri salıyor.' },
      { threshold: -100, text: 'Sürekli çıkan af yasaları, gizli infaz indirimleri ve siyasi koruma sayesinde suçlular kahraman gibi karşılanıyor. Adalet sistemi tamamen çöktü.' }
    ],
    courtResolutionSpeed: [
      { threshold: 50, text: 'Adalet ışık hızında işliyor. Uyuşmazlıklar aylar değil, günler içinde adil ve kesin bir şekilde sonuca bağlanıyor.' },
      { threshold: 0, text: 'Alternatif uyuşmazlık çözümleri ve tam dijitalleşme sayesinde mahkemelerin dosya yükü hafifledi, kararlar artık makul sürelerde çıkıyor.' },
      { threshold: -40, text: 'Bir davanın sonuçlanmasını beklemek, kanserin kendiliğinden geçmesini beklemek gibi. Adalet yerini bulduğunda hasta zaten masada ölmüş oluyor.' },
      { threshold: -100, text: 'Adalet sistemi felç durumda. Basit bir alacak verecek davası dahi on yıllar sürüyor, insanlar adaleti mahkemelerde değil mafyada arıyor.' }
    ],
    fairTrialRight: [
      { threshold: 50, text: 'Adil yargılanma hakkı kutsal sayılıyor. Savunma ve iddia makamları tam bir silah eşitliği içinde, kararlar tamamen maddi gerçeğe dayanıyor.' },
      { threshold: 0, text: 'Savunma hakkına saygı artıyor. Yoksul vatandaşların da kaliteli hukuki desteğe erişimi güçlendirildi, yargılama standartları yükseliyor.' },
      { threshold: -40, text: 'Paran varsa, iyi bir avukat ordun varsa veya doğru kişileri tanıyorsan adilsin. Yoksa sistemin altında ezilen sıradan bir istatistiksin.' },
      { threshold: -100, text: 'Duruşmalar sadece bir tiyatro gösterisinden ibaret. Kararlar mahkeme başlamadan önce verilmiş, savunma makamı tamamen susturulmuş ve etkisizleştirilmiş.' }
    ],
    prisonOccupancyRate: [
      { threshold: 50, text: 'Cezaevleri boşalıyor. Toplumda suç işleme oranının düşmesiyle birlikte birçok cezaevi kapatılarak meslek edindirme ve eğitim merkezlerine dönüştürülüyor.' },
      { threshold: 0, text: 'Denetimli serbestlik uygulamaları ve rehabilitasyon odaklı infaz sistemi sayesinde cezaevleri normal insani doluluk oranlarına çekiliyor.' },
      { threshold: -40, text: 'Hücreler tıka basa dolu. Devlet sürekli yeni hapishane inşa ediyor çünkü dışarıdaki hastalıklı dokuyu iyileştirmek yerine kutuya tıkmayı tercih ediyor.' },
      { threshold: -100, text: 'Hapishaneler toplama kampına döndü. İnsanlar nöbetleşe uyuyor, cezaevlerinde mafya gruplaşmaları ve isyanlar patlak veriyor.' }
    ],
    freedomOfSpeech: [
      { threshold: 50, text: 'Düşünce sınır tanımaz. Herkes, nefret suçu içermediği sürece en radikal politik fikirlerini dahi hiçbir korku duymadan ifade edebiliyor.' },
      { threshold: 0, text: 'Sert siyasi eleştiriler dahi artık yargı konusu olmuyor. Toplumda ifade özgürlüğü sınırlarının genişlediği, korku ikliminin dağıldığı hissediliyor.' },
      { threshold: -40, text: 'İstediğini söylemekte özgürsün, evet. Sadece söyledikten sonra sabaha karşı 5\'te kapının polis tarafından kırılmama özgürlüğün yok.' },
      { threshold: -100, text: 'Sessizlik yasası devrede. Hükümeti eleştiren basit bir tweet atmanın bedeli bile yıllarca hücrede tecrit edilmek. Toplumda tam bir otosansür hakim.' }
    ],
    pressFreedom: [
      { threshold: 50, text: 'Basın, demokrasinin gerçek dördüncü kuvveti. Sansür kavramı tarihe karıştı, medya tamamen tarafsız, bağımsız ve iktidarı korkusuzca denetleyici.' },
      { threshold: 0, text: 'Medya üzerindeki mali ve siyasi baskılar gevşetildi. Bağımsız haber kuruluşları yeniden güç kazanmaya, araştırmacı gazetecilik nefes almaya başladı.' },
      { threshold: -40, text: 'Medya organlarının %90\'ı beyin yıkama işlevi gören propaganda bültenleri. Gerçeği yazanlar düzenli aralıklarla kapatılıyor veya hapse atılıyor.' },
      { threshold: -100, text: 'Medya sadece iktidarın ses aygıtı. Bağımsız gazetecilerin tamamı ya hapiste ya da ülkeden kaçtı. Farklı hiçbir sesin duyulmasına izin verilmiyor.' }
    ],
    rightToProtest: [
      { threshold: 50, text: 'Meydanlar halkın. Güvenlik güçleri demokratik göstericileri dağıtmak için değil, gösteri hakkını dış müdahalelerden korumak için güvenlik alıyor.' },
      { threshold: 0, text: 'Barışçıl gösterilere polisin sert müdahale eşiği yükseltildi. İnsanlar sendikal ve demokratik haklarını meydanlarda nispeten rahat kullanabiliyor.' },
      { threshold: -40, text: 'Üç kişi sokağa çıkıp hak aradığında anında "terörist" teşhisi konulup TOMA ve yoğun biber gazıyla tedavi ediliyorlar.' },
      { threshold: -100, text: 'Sokağa çıkmak fiilen yasaklandı. En ufak bir anayasal basın açıklaması dahi ağır silahlı çevik kuvvet tarafından devlete isyan eylemi gibi eziliyor.' }
    ],
    politicalPrisoners: [
      { threshold: 50, text: 'Hapishanelerde tek bir düşünce suçlusu kalmadı. Fikirler ve politik eylemler değil, sadece evrensel hukuka göre işlenen gerçek suçlar cezalandırılıyor.' },
      { threshold: 0, text: 'Düşünce mahkumlarına yönelik kapsamlı yasal düzenlemeler ve tahliyeler yapıldı. Siyasi saiklerle açılan intikam davaları hızla düşürülüyor.' },
      { threshold: -40, text: 'Fikirleri yönetimle uyuşmayan gazeteciler, öğrenciler ve politikacılar kronik vaka olarak cezaevi hücrelerine kilitlenmiş durumda.' },
      { threshold: -100, text: 'Muhalif olmak vatana ihanet sayılıyor. Hapishaneler siyasetçiler, avukatlar ve aydınlarla dolu. Toplum adeta devlet tarafından rehin alınmış durumda.' }
    ],
    discriminationAndHateCrimes: [
      { threshold: 50, text: 'Tam bir eşitlik ve hoşgörü toplumu. Hiçkimse inancı, kökeni veya yönelimi nedeniyle ayrımcılığa uğramıyor, toplumsal çeşitlilik en büyük zenginlik sayılıyor.' },
      { threshold: 0, text: 'Nefret suçlarına yönelik yasal boşluklar kapatıldı ve ağır yaptırımlar uygulanıyor. Siyasetteki kutuplaştırıcı dilin yerini uzlaşı kültürü alıyor.' },
      { threshold: -40, text: 'Toplum sürekli kutuplaştırılıyor. Etnik, dini veya cinsel yönelim üzerinden herkes birbirine en ufak bir kıvılcımda alerjik reaksiyon gösteriyor.' },
      { threshold: -100, text: 'Toplumsal fay hatları tamamen kırıldı. Devletin en üst kademelerinden pompalanan nefret söylemi, sokaklarda fiziksel saldırılara ve linç kültürüne dönüşüyor.' }
    ],
    policeBrutality: [
      { threshold: 50, text: 'Güvenlik güçleri hukukun ve halkın sadık hizmetkarları. Güç kullanma yetkisi sadece meşru müdafaa ile sınırlı, kamera kayıtlı ve sıkı denetime tabi.' },
      { threshold: 0, text: 'Kolluk kuvvetleri insan hakları temelli katı bir eğitime tabi tutuldu. Orantısız güç kullanımına ve işkence iddialarına yönelik ciddi soruşturmalar açılıyor.' },
      { threshold: -40, text: 'Bağışıklık sisteminin, yani polisin, dışarıdan gelen bir tehdit yokken kendi sağlıklı hücrelerine saldırması durumu. Otoimmün bir hastalık.' },
      { threshold: -100, text: 'Karanlık bir polis devleti. İşkence, adam kaçırma ve kötü muamele karakollarda gayriresmi bir sorgu ve sindirme yöntemi haline geldi.' }
    ],
    childLabor: [
      { threshold: 50, text: 'Çocuk işçiliği tamamen bitirildi ve tarih oldu. Her çocuğun nitelikli eğitim ve çocukluğunu yaşama hakkı devletin tartışmasız, katı güvencesi altında.' },
      { threshold: 0, text: 'Sıkı fabrika denetimleri ve yoksul ailelere yönelik doğrudan sosyal yardımlar sayesinde çocuklar tehlikeli iş yerlerinden çıkarılıp okullara döndürülüyor.' },
      { threshold: -40, text: 'Eğitim sisteminin kusduğu çocuklar, sanayi sitelerinde veya uzak tarlalarda sistemin en ucuz ve en sessiz enerji kaynağı olarak yakılıyor.' },
      { threshold: -100, text: 'Yoksulluk çocukluğun katili oldu. Milyonlarca çocuk okulu tamamen bırakıp kölelik şartlarında, güvencesiz ve ağır sanayide sömürülüyor.' }
    ],
    humanTrafficking: [
      { threshold: 50, text: 'İnsan kaçakçılığı ağı tamamen çökertildi. Göç ve iltica politikaları evrensel insan haklarına uygun, onur kırıcı olmayan, şeffaf ve uyum odaklı yürütülüyor.' },
      { threshold: 0, text: 'Sınır güvenliği artırıldı, güvenlik bürokrasisi içindeki insan taciri bağlantılarına ağır darbeler vuruldu. Göçmenler artık insani şartlarda kayıt altına alınıyor.' },
      { threshold: -40, text: 'Sınırlar kevgire dönmüş durumda. Gelenler hem merdiven altı atölyelerde köle gibi sömürülüyor hem de Avrupa\'ya karşı siyasi şantaj kartı olarak elde tutuluyor.' },
      { threshold: -100, text: 'Ülke, uluslararası insan kaçakçılığı kartellerinin ana aktarım ve depo merkezi oldu. Göçmenler modern köle pazarlarında kelimenin tam anlamıyla alınıp satılıyor.' }
    ],
    unionRights: [
      { threshold: 50, text: 'Güçlü sendikalar, adil ücretler ve mutlak grev hakkı. Çalışma hayatı tamamen işçi odaklı, katılımcı ve demokratik temeller üzerine inşa edildi.' },
      { threshold: 0, text: 'Keyfi grev yasakları kaldırıldı, sendikal örgütlenmenin önündeki bürokratik engeller hafifletildi. İşçi sınıfı sermaye karşısında pazarlık masasına daha güçlü oturuyor.' },
      { threshold: -40, text: 'İşçiler grev yapmaya kalktığında "Milli Güvenliği Tehdit" adı altında kararlar anında yasaklanıyor. Hücrelerin oksijen isteme hakkı yok.' },
      { threshold: -100, text: 'Sendikalar tamamen yasa dışı ilan edildi veya devletleştirilip yandaşlaştırıldı. İşçiler vahşi kapitalizm koşullarında hiçbir güvence ve iş güvenliği olmadan çalışıyor.' }
    ],
    privacyViolation: [
      { threshold: 50, text: 'Vatandaşın mahremiyeti mutlak kutsaldır. Devletin izinsiz en ufak veri toplaması anayasal suç sayılıyor, bireysel özgürlükler teknolojik prangalardan tamamen arındırıldı.' },
      { threshold: 0, text: 'Kitlesel gözetim ve dinleme yasaları esnetildi. İletişim dinlemeleri sadece somut terör şüphelerinde ve çok sıkı mahkeme kararlarıyla yapılabiliyor.' },
      { threshold: -40, text: 'Devlet, Big Brother gibi herkesin nefes alışını dinliyor. Telefonlar, mesajlar, dijital ayak izleri sürekli izleniyor.' },
      { threshold: -100, text: 'Tam bir Orwell distopyası. Her adım kameralarla, her yazışma yapay zekayla izlenip kaydediliyor. Devlet her vatandaşını potansiyel düşman olarak görüp fişliyor.' }
    ],
    nepotism: [
      { threshold: 50, text: 'Liyakat tek geçer akçe. Devlette veya özel sektörde yükselmek sadece yetenek ve çalışkanlıkla mümkün, referans sistemi tamamen yıkıldı.' },
      { threshold: 0, text: 'Kurumlarda mülakat sistemleri daha şeffaf hale getirildi. İşe alımlarda tanıdık faktörü hala var ama giderek azalıyor.' },
      { threshold: -90, text: 'Yeteneğin, bilginin ve tecrübenin hiçbir işe yaramadığı, tek geçer akçenin "sadakat" ve "tanıdık" olduğu sistem. İşi bilenler sokakta gezerken, hiçbir şey bilmeyenler sistemi yönetir.' },
      { threshold: -100, text: 'Sistem tamamen akraba ve yandaş kolonilerine bölündü. Sadakat dışındaki her yetenek cezalandırılıyor, devlet aklı tamamen sıfırlandı.' }
    ],
    educationInequality: [
      { threshold: 50, text: 'Fırsat eşitliği sağlandı. En ücra köydeki çocuk ile başkentteki çocuk tamamen aynı kalitede eğitim ve teknolojik altyapıya sahip.' },
      { threshold: 0, text: 'Devlet okullarına yapılan yatırımlar sonuç veriyor. Eğitimdeki kalite farkı kapanmaya başladı, yoksul çocukların üniversiteye erişimi artıyor.' },
      { threshold: -75, text: 'Paran varsa kaliteli eğitim alıp sistemi yönetenler arasına girersin. Paran yoksa, sistemin sana sunduğu ezberci ve vasat müfredatla sadece itaat etmeyi öğrenirsin.' },
      { threshold: -100, text: 'Eğitim sistemi tamamen çöktü ve bir kast sistemine dönüştü. Yoksul çocuklar için dikey hareketlilik tamamen bitti, zenginler kendi elit okullarına hapsoldu.' }
    ],
    youthUnemployment: [
      { threshold: 50, text: 'Gençler umutla geleceğe bakıyor. Mezun olan her genç, yeteneklerine uygun nitelikli işlere anında yerleşiyor. Beyin göçü tersine döndü.' },
      { threshold: 0, text: 'Genç işsizlik oranlarında kademeli düşüş. Sektör odaklı mesleki eğitimler sayesinde gençler piyasaya daha kolay entegre oluyor.' },
      { threshold: -85, text: 'Üniversiteler işsizliği dört yıl erteleyen otoparklara dönüşmüş durumda. Milyonlarca diplomalı genç, kuryelik yapmak veya ülkeyi terk etmek arasında seçim yapmaya zorlanıyor.' },
      { threshold: -100, text: 'Kayıp bir jenerasyon. Gençlerin neredeyse tamamı işsiz veya güvencesiz asgari ücret tuzağında. Çaresizlik ve umutsuzluk intihar oranlarını artırıyor.' }
    ],
    incomeInequality: [
      { threshold: 50, text: 'Servet tabana yayıldı. Çok zengin ile çok yoksul arasındaki makas kapandı. Toplumun çoğunluğu güçlü bir orta sınıftan oluşuyor.' },
      { threshold: 0, text: 'Adil vergi politikalarıyla gelir dağılımındaki uçurum daraltılmaya başlandı. Asgari ücretlilerin yaşam standartları iyileşiyor.' },
      { threshold: -80, text: 'Nüfusun en tepesindeki %1, toplam servetin yarısından fazlasını yutarken; geri kalan %99 sadece hayatta kalabilmek için kredi kartlarıyla birbirini fonluyor.' },
      { threshold: -100, text: 'Orta sınıf tamamen yok oldu. Toplum, aşırı lüks içinde yaşayan küçük bir elit kesim ve sefalet ücretiyle köleleşmiş devasa bir yoksul kütleye bölündü.' }
    ],
    housingCrisis: [
      { threshold: 50, text: 'Barınma temel haktır. Herkesin geliriyle rahatça karşılayabileceği insani barınma şartları devlet güvencesiyle sağlandı.' },
      { threshold: 0, text: 'Sosyal konut projeleri ve kira tavanı uygulamalarıyla kriz kontrol altına alınıyor. İnsanlar maaşlarının tamamını kiraya vermek zorunda değil.' },
      { threshold: -85, text: 'Barınmak, sıradan bir insanın erişebileceği temel bir hak olmaktan çıkıp, zenginlerin yatırım aracına dönüştü. İnsanlar maaşlarının tamamını sadece bir çatı altında uyuyabilmek için harcıyor.' },
      { threshold: -100, text: 'Evsizlik sokakları sardı. Şehir merkezlerinde çadır kentler kuruluyor. Gençler 40 yaşına gelse bile aileleriyle veya tanımadıkları 5 kişiyle aynı evde yaşıyor.' }
    ],
    environmentalDestruction: [
      { threshold: 50, text: 'Doğa mutlak koruma altında. Ülke tamamen sürdürülebilir enerjiye geçti, ormanlık alanlar genişliyor ve nehirler temiz akıyor.' },
      { threshold: 0, text: 'Çevre bilinci artıyor. Büyük rant projeleri durduruldu, doğayı kirleten şirketlere ciddi yaptırımlar uygulanıyor.' },
      { threshold: -75, text: 'Ormanların, tarım arazilerinin ve su kaynaklarının kısa vadeli inşaat kârları için göz kırpmadan yok edilmesi. Doğa, sadece paraya çevrilecek bir envanter olarak görülüyor.' },
      { threshold: -100, text: 'Ekolojik kıyamet. Göller kurudu, ormanlar yerini beton sitelere ve maden sahalarına bıraktı. Şehirlerde nefes alınamıyor, zehir solunuyor.' }
    ],
    publicResourceWaste: [
      { threshold: 50, text: 'Devlet bütçesinde tek kuruşun bile hesabı soruluyor. Lüks makam araçları ve şatafatlı bürokrasi tamamen terk edildi, mütevazı yönetim kültürü hakim.' },
      { threshold: 0, text: 'Kamu harcamaları sıkı denetime alındı. Temsil ağırlama giderleri kısıldı, gereksiz ihaleler iptal edildi.' },
      { threshold: -90, text: 'Halk pazar artıklarıyla beslenmeye çalışırken, yöneticilerin lüks araç filoları, devasa sarayları ve ucu bucağı olmayan temsil ağırlama bütçeleriyle sistemin kaynaklarını yakması.' },
      { threshold: -100, text: 'Devlet bütçesi tamamen iktidarın kişisel cüzdanına döndü. Bütün kamu kaynakları şatafata, görgüsüzlüğe ve yandaşlara akıyor, halk ise sefalet içinde.' }
    ],
    occupationalSafety: [
      { threshold: 50, text: 'İş kazaları sıfıra indi. En tehlikeli sektörlerde bile ileri teknoloji ve mutlak iş güvenliği standartları uygulanıyor.' },
      { threshold: 0, text: 'Sıkı denetimler ve ağır cezalar sayesinde işverenler güvenliği ciddiye alıyor. İş cinayetlerinde belirgin bir azalma var.' },
      { threshold: -80, text: 'Daha fazla kâr etmek için güvenlik önlemlerinin alınmadığı madenler ve inşaatlar. İnsan hayatının maliyeti, bir güvenlik halatından daha ucuz olduğunda ortaya çıkan sonuç.' },
      { threshold: -100, text: 'Çalışmak ölmekle eşdeğer. Her gün fabrikalardan, inşaatlardan, tersanelerden cenazeler çıkıyor ve ölümler sıradan "işin fıtratı" sayılıp geçiliyor.' }
    ],
    agriculturalCollapse: [
      { threshold: 50, text: 'Tarımda altın çağ. Ülke kendi kendine tamamen yetiyor, yüksek teknolojiyle desteklenen çiftçiler zengin ve güvende.' },
      { threshold: 0, text: 'Çiftçi destekleri işe yarıyor. İthalata bağımlılık azaltıldı, yerli tohum ve kooperatifleşme sayesinde tarım toparlanıyor.' },
      { threshold: -65, text: 'Üretenin cezalandırıldığı, tarlaların betona gömüldüğü ve temel gıda maddelerinin bile dışarıdan ithal edilerek ülkenin tamamen dışa bağımlı hale getirildiği yapı.' },
      { threshold: -100, text: 'Gıda egemenliği tamamen kaybedildi. Tarlalar boş, köyler terk edilmiş durumda. Ülke en temel buğdayını bile ithal ediyor, marketlerde gıda kuyrukları var.' }
    ],
    disasterUnpreparedness: [
      { threshold: 50, text: 'Her türlü afete anında ve mükemmel yanıt verebilen, sağlam altyapıya sahip, dirençli şehirler inşa edildi.' },
      { threshold: 0, text: 'Riskli yapılar kademeli olarak güçlendiriliyor. Afet koordinasyon merkezleri liyakatli uzmanlara teslim edildi.' },
      { threshold: -85, text: 'Sistem, yaklaşan felaketleri bilir ama önlem almak yerine felaket gerçekleştikten sonra para toplamayı ve kadercilik satmayı tercih eder.' },
      { threshold: -100, text: 'En ufak bir sarsıntı veya yağmur şehri harabeye çeviriyor. Devlet kurumları tamamen enkaz altında kalıyor, halk kaderiyle ve ölümüyle baş başa bırakılıyor.' }
    ],
    academicFreedom: [
      { threshold: 50, text: 'Üniversiteler dünyayla yarışan özgür bilim yuvaları. Özgürce araştıran, itiraz eden ve üreten bir akademik iklim yaratıldı.' },
      { threshold: 0, text: 'Kampüslerde siyasi baskılar hafifledi. Akademisyenler sansürsüz araştırma yapabiliyor, ihraç edilen bilim insanları kürsülerine dönüyor.' },
      { threshold: -85, text: 'Üniversitelerin soru soran zihinler üretmek yerine; siyasi otoriteye biat eden, kopyala-yapıştır makalelerle unvan dağıtan kurumlara dönüşmesi.' },
      { threshold: -100, text: 'Bilim tamamen öldü. Üniversiteler iktidarın ideolojik arka bahçesine döndü. Evrim ve bilimsel gerçekler yerine safsata okutuluyor.' }
    ],
    electionSecurity: [
      { threshold: 50, text: 'Seçimler tamamen adil ve şeffaf. İktidar değişiminin doğal, barışçıl ve güvenilir bir süreç olduğuna herkes tam inanç besliyor.' },
      { threshold: 0, text: 'Seçim kurulları bağımsızlaştırıldı. Muhalefet ve sivil toplum oyları güvenle koruyabiliyor, medya ambargoları kırılıyor.' },
      { threshold: -60, text: 'Oy vermek serbesttir ama oyların nasıl sayıldığı, medyanın nasıl kullanıldığı ve devlet imkanlarının tek bir taraf için nasıl seferber edildiği koca bir adaletsizlik yaratır.' },
      { threshold: -100, text: 'Seçimler bir tiyatrodan ibaret. Oylar çalınıyor, sandıklara el konuluyor, sonuçlar iktidarın istediği şekilde önceden açıklanıyor. Demokrasi tamamen askıda.' }
    ],
    socialPolarization: [
      { threshold: 50, text: 'Toplumsal barış sağlandı. Farklı yaşam tarzları ve inançlar bir arada huzurla, saygı içinde yaşayabiliyor.' },
      { threshold: 0, text: 'Siyasetteki zehirli dilin son bulması sokağa yansıdı. İnsanlar birbirine tahammül etmeyi, konuşarak anlaşmayı öğreniyor.' },
      { threshold: -90, text: 'Toplumun bilerek ve isteyerek ikiye bölünmesi. Trafikte korna çaldığı için insanların birbirini saniyeler içinde yok etmeye hazır olduğu o gergin sinir harbi.' },
      { threshold: -100, text: 'Nefret sokaklarda. Toplum iki düşman kampa bölündü. Her an bir iç savaş provokasyonunun çıkabileceği, insanların birbirini düşman gördüğü korkunç bir kutuplaşma.' }
    ],
    animalRightsViolations: [
      { threshold: 50, text: 'Hayvan hakları anayasal güvence altında. Hayvanlara karşı şiddet insanlara yapılmış gibi en ağır şekilde cezalandırılıyor.' },
      { threshold: 0, text: 'Sokak hayvanları için kapsamlı rehabilitasyon ve koruma programları başladı. Hayvana şiddet vakaları hapis cezasıyla sonuçlanıyor.' },
      { threshold: -75, text: 'Sistemin en altındaki ve en savunmasız canlılara uygulanan şiddet. Bir toplumun gücünü nasıl kullandığı, kendinden zayıf olana nasıl davrandığıyla ölçülür ve sonuç felaket.' },
      { threshold: -100, text: 'Hayvanlara yönelik sistematik işkence ve katliamlar toplumda adeta normalleşti. Sokaklar zehirlenmiş ve katledilmiş canlarla dolu.' }
    ],
    generationalTheft: [
      { threshold: 50, text: 'Gelecek kuşaklar için sürdürülebilir, sağlam bir ekonomi bırakılıyor. Borçlar sıfırlandı, devasa kamu fonları çocukların geleceği için biriktiriliyor.' },
      { threshold: 0, text: 'Döviz garantili ihaleler iptal edildi veya yeninden yapılandırıldı. Kamu maliyesi rasyonel temellere dönüyor, ipotek kaldırılıyor.' },
      { threshold: -85, text: 'Bugünü kurtarmak için geçiş garantili köprüler, döviz garantili ihaleler ve devasa dış borçlarla henüz doğmamış çocukların bile vergilerinin çalınıp yandaşlara dağıtılması.' },
      { threshold: -100, text: 'Gelecek 100 yıl satıldı. Torunlarımızın bile ödeyemeyeceği astronomik dış borçlar ve yağma projeleriyle ülke tamamen küresel tefecilere ipotek edildi.' }
    ]
  };

  const statThresholds = descriptions[key];
  if (!statThresholds) return '';

  const sorted = [...statThresholds].sort((a, b) => b.threshold - a.threshold);
  
  for (const item of sorted) {
    if (value >= item.threshold) {
      return item.text;
    }
  }
  
  return sorted[sorted.length - 1].text;
};
