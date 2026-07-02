export interface ColumnistArticle {
  id: string;
  type: 'info';
  title: string;
  message: string;
  author: string;
  avatarIcon: string;
}

const mumtazArticles: { condition: (state: any) => boolean, title: string, content: string }[] = [
  {
    condition: (state) => (state.subBudgetMultipliers?.['egitim']?.['ogretmen'] ?? 75) > 100,
    title: 'Öğretmene Verilen Değer',
    content: 'Eğitimde öğretmen maaşlarına ayrılan bütçenin artması rasyonel bir adımdır. Kalkınma ancak nitelikli eğitmenlerin refahıyla mümkündür.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['egitim']?.['ogretmen'] ?? 75) < 50,
    title: 'Eğitimden Tasarruf Olmaz',
    content: 'Öğretmen maaşlarından keserek bütçe düzeltmeye çalışmak, geleceği ipotek altına almaktır. Verimliliği artırmak istiyorsanız eğitimcileri mutlu etmelisiniz.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['egitim']?.['okul_yapim'] ?? 50) > 100,
    title: 'Eğitim Altyapısı Büyüyor',
    content: 'Okul inşaatlarına ayrılan dev bütçe umut verici ancak bu binaların içini çağdaş müfredat ve teknolojiyle doldurmadıkça duvarlar başarı getirmez.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['egitim']?.['okul_yapim'] ?? 50) < 30,
    title: 'Okullar Eskiyor',
    content: 'Zaten deprem riski varken okul yapım bütçesini kısmak stratejik bir hatadır. Fiziksel altyapıya yatırım şart.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['doktor'] ?? 75) > 100,
    title: 'Sağlıkta Beyin Göçü Duruyor mu?',
    content: 'Doktor ödeneklerinin iyileştirilmesi çok elzemdi. Piyasa mantığıyla yönetilen sağlık sisteminde yetişmiş hekimi elde tutmak ancak maddi değer vermekle olur.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['doktor'] ?? 75) < 50,
    title: 'Doktorlar Gidiyor',
    content: 'Sağlık çalışanlarının bütçesini kısmak, onları özel sektöre veya yurtdışına itmektir. Devlet hastanelerinin içi boşalıyor.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['sehir_hastane'] ?? 150) > 180,
    title: 'Şehir Hastaneleri Büyük Yük',
    content: 'KÖİ modeliyle yapılan hastanelerin bütçe üzerindeki ağırlığı artıyor. Makro dengeleri bozmamak adına bu ödemelerin gözden geçirilmesi elzem.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['sehir_hastane'] ?? 150) < 100,
    title: 'KÖİ Ödemelerinde Makul Revizyon',
    content: 'Şehir hastaneleri bütçesindeki düşüş, kamu-özel işbirliğinde devlet lehine bir dengelenme sinyali olabilir. İhtiyatlı bir iyimserlik içindeyiz.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['ulastirma']?.['otoyol_garanti'] ?? 160) > 200,
    title: 'Geçilmeyen Köprülerin Faturası',
    content: 'Garantili projelere bütçeden ayrılan devasa pay, yatırımların finansman modelini tekrar tartışmaya açıyor. Hazine bu yükü nereye kadar taşıyabilir?'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['ulastirma']?.['otoyol_garanti'] ?? 160) < 100,
    title: 'Altyapıda Tasarruf',
    content: 'Otoyol garantilerine ödenen meblağın azalması Hazine için bir nefes. Kaynakların daha verimli alanlara kaydırılması makro istikrarı destekleyecektir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['ulastirma']?.['demiryolu'] ?? 85) > 120,
    title: 'Demir Ağlarla Örüyoruz',
    content: 'Demiryolu bütçesinin artması lojistik maliyetlerini düşürecek yapısal bir reformdur. İhracatçının rekabet gücü ancak böyle artar.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['tarim_hayvancilik']?.['ciftci_destek'] ?? 45) > 80,
    title: 'Tarıma Gecikmiş Destek',
    content: 'Çiftçiye ayrılan payın artması gıda enflasyonunu kontrol altın almak için akılcı bir adımdır.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['tarim_hayvancilik']?.['ciftci_destek'] ?? 45) < 30,
    title: 'Tarımda Tehlike Çanları',
    content: 'Tarımsal destekler kısılırsa ithalata mahkum oluruz. Gıda egemenliğini kaybetmenin faturası, tasarruf edilen paradan çok daha büyük olacaktır.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['cevre_sehircilik']?.['orman_yangin'] ?? 40) > 70,
    title: 'Afetlere Hazırlıklıyız',
    content: 'Orman yangınlarıyla mücadele bütçesinin artması rasyonel devlet aklının bir gereği. Geçmiş acı tecrübelerden ders çıkarılmış olması memnuniyet verici.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['savunma']?.['silah_alim'] ?? 130) > 180,
    title: 'Savunmaya Tam Gaz',
    content: 'Savunma alımlarının artması bölgesel risklere karşı bir önlem olsa da, yatırımın sivil teknolojiye entegre edilmesi cari açığı kapatmaya yardımcı olmalıdır.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['savunma']?.['arg_e'] ?? 110) > 160,
    title: 'Savunma Ar-Ge\'sine Destek',
    content: 'Savunma bütçesinin Ar-Ge\'ye kayması, dışa bağımlılığı azaltacak yegane çözümdür.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['adalet']?.['bilisim'] ?? 90) > 130,
    title: 'Dijitalleşen Adalet',
    content: 'Yargının bilişim altyapısına yatırım yapılması davaların hızlanmasını sağlayacaktır. Geciken adalet adalet değildir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['icisleri']?.['polis_jandarma'] ?? 90) > 130,
    title: 'Güvenlik Giderleri Büyüyor',
    content: 'Emniyet güçlerinin bütçesindeki artış asayişi güçlendirse de, sosyal barışı tesis etmenin tek yolu polisiye tedbirler değildir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['cumhurbaskanligi']?.['ortulu'] ?? 200) > 280,
    title: 'Şeffaflık Endişesi',
    content: 'Örtülü ödeneğe ayrılan devasa artışlar mali disiplin ve hesap verilebilir ilkeler açısından soru işaretleri yaratıyor.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['cumhurbaskanligi']?.['saray_bakim'] ?? 120) < 80,
    title: 'Tepede Tasarruf Başladı',
    content: 'Külliye giderlerindeki kısmi düşüş, tasarruf tedbirlerinin tavandan tabana yayılması açısından önemli bir sembolik adımdır.'
  },
  {
    condition: (state) => state.inflation > 60,
    title: 'Ortak Akıl ve Piyasa',
    content: 'Enflasyon canavarı alev almışken neyin siyasetini yapıyoruz? Fiyat etiketleri günlük değişiyorsa, stabil bir devlet yapısından bahsetmek zor. Ortak akılla, popülizmden uzak kararlar almanın vaktidir.'
  },
  {
    condition: (state) => state.inflation > 50,
    title: 'Aşırı Uçlar ve Pahalılık',
    content: 'Aşırı uçların kavgası bizi bu pahalılıktan kurtarmayacak. Market alışverişi lüks olduysa merkez bankası şapkasını önüne koyup düşünmeli. Makul bir para politikasına acilen dönülmeli.'
  },
  {
    condition: (state) => state.inflation < 20,
    title: 'Fiyatlar Duruldu Ama...',
    content: 'Rakamlarda yalan olmaz, fiyatlar duruldu. Ancak durgunluk ile istikrarı birbirine karıştırmamak gerek. Reel sektörün nefes alması için yatırımları teşvik eden dengeli bir çizgiye ihtiyacımız var.'
  },
  {
    condition: (state) => state.inflation <= 15,
    title: 'Reform Şart',
    content: 'Fiyat istikrarı sağlandı, emeği geçenleri tebrik edelim. Yine de sokaktaki vatandaşın refahı tam olarak yerine gelmiş değil. Bu başarıyı yapısal reformlarla taçlandırmadığımız sürece kalıcı olamaz.'
  },
  {
    condition: (state) => state.unemployment > 12,
    title: 'Geleceksiz Gençlik İstemiyoruz',
    content: 'İşsizlik rakamları vicdanları kanatıyor. Her üç gençten biri kahvelerde zaman öldürüyor. İdeolojik tartışmaları bırakıp istihdam seferberliğini ortak bir devlet politikası haline getirmeliyiz.'
  },
  {
    condition: (state) => state.unemployment > 10,
    title: 'İstihdam Sorunu Büyüyor',
    content: 'Geleceğimiz evde oturuyor. İşsizlik makul seviyeleri çoktan aştı. Hem iş dünyasına güven verecek hukuki güvenceler, hem de gençlere beceri kazandıracak aklıselim politikalara ihtiyaç var.'
  },
  {
    condition: (state) => state.unemployment < 6,
    title: 'Üretimin Gücü',
    content: 'Fabrikalar işliyor, ofislerde hareketlilik var. İstihdamın toparlanması sosyal barışın en büyük garantisidir. Ancak ucuz işgücü sarmalından kurtulup katma değerli üretime odaklanmalıyız.'
  },
  {
    condition: (state) => state.unemployment <= 7,
    title: 'Toplumsal Barış ve İstihdam',
    content: 'Gençlerin iş bulabilmesi sevindirici. Merkez siyasetin sağladığı öngörülebilirlik meyvesini veriyor. Herkes işindeyken toplumsal cinnet senaryoları kendiliğinden rafa kalkar.'
  },
  {
    condition: (state) => state.gdpGrowth > 5,
    title: 'Büyüme Tabana Yayılmalı',
    content: 'Devletin büyüme rakamları göz kamaştırıyor ama bu büyüme tabana yayılıyor mu? Zengin daha zengin olurken orta sınıf eziliyorsa bu başarı sürdürülebilir değildir. Adalet terazisini şaşırtmamak şart.'
  },
  {
    condition: (state) => state.gdpGrowth > 4,
    title: 'Adil Refah',
    content: 'Ekonomi şaha kalktı deniyor. Rakamlar gayet iyi. Ülkenin toplam refahı artsa da, bunun kalıcı ve dengeli olması için yatırımların teknolojiye ve Ar-Ge\'ye kaydırılması elzemdir.'
  },
  {
    condition: (state) => state.gdpGrowth < 1,
    title: 'Makul Hedefler Şart',
    content: 'Ekonomide çarklar durma noktasına geldi. Karamsarlık bulutları dolaşıyor. Devletin ne piyasaya çok karışması, ne de onu tamamen başıboş bırakması çaredir. Akılcı müdahaleler gerekiyor.'
  },
  {
    condition: (state) => state.gdpGrowth < 0,
    title: 'Durgunluk Alarmı',
    content: 'Dikkate alınması gereken bir durgunluk var. Makro göstergeler alarm veriyor. Herkesin elini taşın altına koyup siyasi kamplaşmaları bırakarak makul büyüme hedeflerine yönelmesi şart.'
  },
  {
    condition: (state) => state.publicSupport < 40,
    title: 'Uzlaşma Vakti',
    content: 'Hükümet ile toplum arasındaki bağ zayıflıyor. Kutuplaştırıcı dilin sonuçlarını görüyoruz. Kitleler kavgadan bıktı, çözüm odaklı uzlaştırıcı bir dille yeniden kalpleri kazanmak gerek.'
  },
  {
    condition: (state) => state.publicSupport < 35,
    title: 'Merkezin Sesi',
    content: 'Sokaktaki rahatsızlık rakamlara yansımış durumda. Anketler bir uyarıdır, ceza değil. Devlet erki hatalarını kabul etme erdemini gösterip merkezdeki sağduyulu çoğunluğun sesine kulak vermelidir.'
  },
  {
    condition: (state) => state.publicSupport > 60,
    title: 'Sorumluluk Büyüyor',
    content: 'İktidarın arkasında güçlü bir rüzgar var. Ancak bu destek kibri değil, tevazuyu getirmeli. Elde edilen onayın sorumluluğu büyüktür, toplumun her kesimini kucaklayan reformlara imza atılmalıdır.'
  },
  {
    condition: (state) => state.publicSupport > 55,
    title: 'İstikrar Fırsatı',
    content: 'Vatandaş gidişattan memnun. Sağduyulu politikalar karşılığını buluyor. Bu pozitif iklimi toplumsal yaraları sarmak ve uzun vadeli istikrarı kurumsallaştırmak için bir fırsat bilmeliyiz.'
  },
  {
    condition: (state) => state.budget < 0,
    title: 'Bütçe Alarm Veriyor',
    content: 'Hazine tamtamları çalıyor. Bütçe açığı tehlikeli boyutlarda. Borçla saadet olmaz diyerek, israfı kesecek, denk bütçeyi sağlayacak kemer sıkma politikalarını artık şeffafça konuşmalıyız.'
  },
  {
    condition: (state) => state.budget < 10000000000,
    title: 'Tasarruf Zamanı',
    content: 'Gelecek nesillerin cebinden harcamak ne kadar doğru? Bütçe dengesinin böylesine bozulduğu bir dönemde savurganlığa son vermek, popülist harcamaları budamak devlet aklının gereğidir.'
  },
  {
    condition: (state) => state.budget > 100000000000,
    title: 'Kalkınma Öncelikleri',
    content: 'Kasada para olması sevindirici. Disiplinli maliye politikaları sonuç vermiş. Ancak bu birikimin gösterişli binalara değil, eğitime, altyapıya ve üretime yönlendirilmesi ülkemizin bekası için şarttır.'
  },
  {
    condition: (state) => state.budget > 80000000000,
    title: 'Günübirlik Değil Kalıcı Adımlar',
    content: 'Bütçe fazla veriyor. Akılcı vergiler ve toparlanan gelirler sayesinde nefes aldık. Ancak bu kaynağı günübirlik projelere savurmaktansa, orta vadeli merkez kalkınma planlarına harcamalıyız.'
  },
  {
    condition: (state) => true,
    title: 'Sakin ve Sağduyulu Siyaset',
    content: 'Ülkede gözle görülür bir sükunet ve istikrar arayışı var. Aşırılıkların törpülendiği, hukukun ve kuralların işlediği bir düzen hepimizin ortak arzusudur. Sağduyu yolundan ayrılmamalıyız.'
  },
  // Radical Policies Reactions (Mümtaz)
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-1"),
    title: 'Piyasa Kâbusu: Devletleştirme',
    content: 'Serbest piyasa modelinin tamamen terk edilip her şeyin devletleştirilmesi, bizi küresel ekonomiden koparan rasyonellikten uzak devasa bir hatadır.'
  },
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-33"),
    title: 'Sermaye Kaçışı Kapıda',
    content: 'Servet müsaderesi vergisi, yatırımların bir gecede yurtdışına uçmasına neden olacak. Ekonomi böyle radikal hamleleri asla kaldırmaz.'
  },
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-7"),
    title: 'NATO\'dan Çıkışın Faturası',
    content: 'Batı blokundan ayrılmak sadece askeri bir karar değildir, aynı zamanda piyasalara verilen çok ciddi ve sarsıcı bir risk mesajıdır.'
  },
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-13"),
    title: 'Dijital Distopya',
    content: 'Çin modeline özenilen sosyal kredi ve tam gözetim sistemi, sadece sivil hakları değil, yenilikçi ve özgür düşünceye dayalı teknoloji üretimini de boğacaktır.'
  }
];

const utkuArticles: { condition: (state: any) => boolean, title: string, content: string }[] = [
  {
    condition: (state) => (state.subBudgetMultipliers?.['egitim']?.['ogretmen'] ?? 75) > 100,
    title: 'Öğretmene Lütuf Değil Hak',
    content: 'Maaşlara yapılan göstermelik artışlar eğitim emekçisinin dertlerini çözmüyor. Taşeron öğretmenliği kaldırıp güvenceli istihdamı tartışmalıyız.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['egitim']?.['ogretmen'] ?? 75) < 50,
    title: 'Öğretmenin Cebine Göz Diktiler',
    content: 'Krizi yaratanlar faturayı yine kalemiyle geçinen eğitim emekçisine kesti. Sefalet maaşlarıyla aydınlık yarınlar kurulamaz!'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['egitim']?.['tasimali'] ?? 65) > 100,
    title: 'Çocuklara Sosyal Devlet',
    content: 'Taşımalı eğitime ayrılan payın artması köylerdeki yoksul çocukların hakkıdır. Ancak okulsuz köy bırakmamak asıl hedef olmalıdır.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['sehir_hastane'] ?? 150) > 180,
    title: 'Sermayeye Hastane Peşkeşi',
    content: 'Milyarlarca lira şehir hastaneleri üzerinden yandaş müteahhitlere akıtılıyor! Halkın sağlığı ticarethane mantığıyla satılamaz!'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['ilac'] ?? 95) < 60,
    title: 'Paran Kadar Sağlık',
    content: 'İlaç bütçesini kısmak demek yoksulun ilaca erişimini kesmek demektir! Ücretsiz sağlık haktır, ilaç patronlarına boyun eğmeyin.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['doktor'] ?? 75) < 50,
    title: 'Hekimleri Küstürdünüz',
    content: 'Sağlık emekçisinin bütçesinden çalan bir sistem, halkın canına kastediyor demektir. Kölelik şartlarında sağlık hizmeti mi bekliyorsunuz?'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['ulastirma']?.['otoyol_garanti'] ?? 160) > 200,
    title: 'Yandaşın Geçiş Garantisi',
    content: 'Emekliye para yok derken, kimsenin geçmediği köprülere milyarlar akıtmak sermaye diktatörlüğünün ta kendisidir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['ulastirma']?.['otoyol_garanti'] ?? 160) < 100,
    title: 'Garantiler İptal Edilmeli',
    content: 'Bir miktar kesinti yapmışlar ama yetmez. Otoyol garantileri tamamen kamulaştırılıp iptal edilmeden halkın sırtındaki bu sülükler sökülüp atılamaz.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['tarim_hayvancilik']?.['ciftci_destek'] ?? 45) > 80,
    title: 'Tefeciye Değil Köylüye Destek',
    content: 'Çiftçiye bütçe artışı olumlu ama yetersiz. Traktörüne haciz gelen köylünün borçları silinmeden, gübre kartelleri ezilmeden bu yara kapanmaz.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['tarim_hayvancilik']?.['ciftci_destek'] ?? 45) < 30,
    title: 'Köylüyü Toprağından Ettiler',
    content: 'Zaten borç batağında olan çiftçinin üç kuruşluk desteğine göz dikmek, yerli üretimi emperyalist şirketlere peşkeş çekmektir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['tarim_hayvancilik']?.['tarimsal_kit'] ?? 85) < 50,
    title: 'KİT\'ler Satılıyor',
    content: 'Tarımsal KİT\'lere ayrılan bütçe kısılıyor, ucuza üretim yapan fabrikalar bilerek zarara uğratılıp özelleştirmeye zemin hazırlanıyor.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['savunma']?.['silah_alim'] ?? 130) > 180,
    title: 'Silaha Değil Emekçiye Bütçe',
    content: 'Barış politikaları yerine milyarları silaha harcamak sadece silah tekellerini zengin eder. O bütçeyi fabrika açmak için kullanın!'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['icisleri']?.['polis_jandarma'] ?? 90) > 130,
    title: 'Baskı Ayak Sesleri',
    content: 'Emekçi hakkını arayamasın diye polisiye ödenekler artırılıyor. Sopayla, TOMA\'yla halkı susturma bütçesi bu!'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['icisleri']?.['afad'] ?? 65) < 40,
    title: 'Afette Halkı Yalnız Bıraktılar',
    content: 'Beton lobilerine milyarlar akarken, halkı depremden koruyacak AFAD bütçesinden kesinti yapmak resmen cinayete davetiyedir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['cumhurbaskanligi']?.['ortulu'] ?? 200) > 280,
    title: 'Halkın Parası Gizli Kasalarda',
    content: 'Sayıştayın denetleyemediği, kimin cebine girdiği belli olmayan on milyarlar... Örtülü ödenek demek halktan gizlenen soygun demektir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['cumhurbaskanligi']?.['saray_bakim'] ?? 120) > 160,
    title: 'Sarayın Çimentosu İşçinin Kanıdır',
    content: 'İşçi iş cinayetlerinde ölürken, sarayın bakımına milyonlar akıtmak sınıf düşmanlığının en acımasız halidir. Şatafatınız batsın.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['adalet']?.['cezaevi'] ?? 110) > 150,
    title: 'Ülke Yarı Açık Cezaevi',
    content: 'Okul yapmak yerine sürekli cezaevi bütçesini artırmak, sistemin ancak hapisle, cezayla ayakta durabildiğinin itirafıdır.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['adalet']?.['personel'] ?? 75) > 110,
    title: 'Yargı Emekçisi Unutuluyor',
    content: 'Hakimlerin bütçesi artsa da adliyelerde dosya yığınları altında ezilen, üç kuruşa çalışan katip ve mübaşirlerin hali içler acısı.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['maliye']?.['personel'] ?? 80) > 120,
    title: 'Vergi Memurları Peşimizde',
    content: 'Maliye personel giderlerini holdinglerden vergi toplamak için mi, yoksa gariban esnafın kapısına kilit vurmak için mi artırıyorsunuz?'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['maliye']?.['transfer'] ?? 120) > 160,
    title: 'Arka Kapıdan Sermayeye Transfer',
    content: 'Maliye kurum transferleri alt başlığı altında sermaye sınıfına, vakıflara kaynak aktarımı tam gaz devam ediyor.'
  },
  {
    condition: (state) => state.inflation > 60,
    title: 'Görünmez Hırsız',
    content: 'Market rafları emekçiye mayın tarlası gibi geliyor. Enflasyon dedikleri şey, yoksuldan alıp zengine veren görünmez bir hırsızdır. Emekçinin alın teri her gün değer kaybederken susmak suçtur!'
  },
  {
    condition: (state) => state.inflation > 50,
    title: 'Saraylara Sabır Yok',
    content: 'Büyük şirketler rekor karlar açıklarken asgari ücretli soğana muhtaç. Fiyatlar her gün kopup giderken, saraylardan halka sabır telkin etmek sosyal adaletin ruhuna taban tabana zıttır!'
  },
  {
    condition: (state) => state.inflation < 20,
    title: 'Sadece Hızı Kesildi',
    content: 'Enflasyon durdu diyorlar. İyi de fiyatlar durduğu yerde asılı kaldı. Düşen sadece artış hızı! Halkın alım gücü gerçekten iyileşmedikçe, bu rakam cambazlıkları bizim karnımızı doyurmuyor.'
  },
  {
    condition: (state) => state.inflation <= 15,
    title: 'Hakça Bölüşüm Nerede?',
    content: 'Pahalılaşmanın hızı kesilmiş olabilir ama emekçinin sofrasındaki eksikler duruyor. Zenginlik adil paylaşılmadıktan sonra, enflasyonun kaç olduğu kimin umurunda? Bize hakça bir bölüşüm lazım.'
  },
  {
    condition: (state) => state.unemployment > 12,
    title: 'Okuyan Yoksullar',
    content: 'Milyonlarca genç işsiz. Onca okuyan beyin çürümeye terk edildi. Sistemin çarpıklığı insan öğütüyor. Devletin asli görevi rant yaratmak değil, her vatandaşına onurlu bir iş sağlamaktır.'
  },
  {
    condition: (state) => state.unemployment > 10,
    title: 'Sistemin İflası',
    content: 'Fabrika kapılarında uzayan işsiz kuyrukları sosyal bir yara değil, sistemin iflasıdır. Sermaye kendi karını katlarken, emekçi ordusunu işsizlikle terbiye etmeye çalışıyor. Buna dur diyeceğiz!'
  },
  {
    condition: (state) => state.unemployment < 6,
    title: 'Ucuz Emek Cehennemi',
    content: 'İşsizlik düştü ama ne pahasına? Güvencesiz, sendikasız, taşeron cehenneminde asgari ücrete talim eden milyonlar yarattık. İşe girmek karın doyurmaya yetmiyor, nitelikli istihdam nerede?'
  },
  {
    condition: (state) => state.unemployment <= 7,
    title: 'Kölelik Düzeni İstemiyoruz',
    content: 'Rakamlarda herkes çalışıyor görünüyor. Lakin sömürü çarkları son hız dönüyor. Bizim istediğimiz kölelik düzeninde iş bulmak değil, sendikal hakların korunduğu, insanca yaşanacak çalışma şartlarıdır.'
  },
  {
    condition: (state) => state.gdpGrowth > 5,
    title: 'Kimin Büyümesi?',
    content: 'Büyüme rekorları! Kimin için? İşçinin cebine, öğrencinin bursuna yansıdı mı bu büyüme? Rantiyenin ve büyük sermayenin büyümesini "ülke büyüyor" diye yutturanlara karşı hakça bölüşümü savunacağız.'
  },
  {
    condition: (state) => state.gdpGrowth > 4,
    title: 'Uçuruma Düşerken Büyümek',
    content: 'Pasta büyüyormuş. Ne hikmetse o pastadan emekçiye düşen dilim hep küçülüyor. Gelir adaletsizliği uçuruma dönüşürken büyüme rakamlarıyla övünmek, yoksul halkın aklıyla alay etmektir.'
  },
  {
    condition: (state) => state.gdpGrowth < 1,
    title: 'Krizin Faturası Kime?',
    content: 'Ekonomi durdu. Faturayı kime kesecekler? Tabii ki emekçiye, memura! Krizleri yaratanlar lüks içinde yaşarken, bedeli halka ödetmelerine izin vermeyeceğiz. Kötü yönetimin faturasını yoksullar ödeyemez.'
  },
  {
    condition: (state) => state.gdpGrowth < 0,
    title: 'Zengine Destek Yoksula Vergi',
    content: 'Birileri kriz bahanesiyle işçi çıkarmaya, hak gasp etmeye dünden hazır. Durgunluk zamanlarında kamucu politikalara dönmek zorundayız. Zengini kurtarmak yerine yoksula sosyal kalkan olmak devletin borcudur.'
  },
  {
    condition: (state) => state.publicSupport < 40,
    title: 'Halk Yeter Diyor',
    content: 'Halk bu adaletsizlik düzenine artık "yeter" diyor. Sandıktaki erime, umutsuzluğun ve itirazın sesidir. Ezilenlerin, dışlananların, hakkı yenenlerin feryadı artık sarayın duvarlarını aşıyor.'
  },
  {
    condition: (state) => state.publicSupport < 35,
    title: 'Baskılar Kar Etmiyor',
    content: 'Yıpranmış bir iktidar ve tükenen sabırlar... Toplumsal meşruiyet giderek kayboluyor. Demokrasi sadece seçim değil, halkın her gün hissiyatını göstermesidir. Yoksulluğun ve adaletsizliğin siyasi faturası kesiliyor.'
  },
  {
    condition: (state) => state.publicSupport > 60,
    title: 'Sayısal Çoğunluk Haklılık Değildir',
    content: 'Destek artıyor diye eleştiriden vazgeçecek değiliz. Tarih, kitle desteğinin her zaman adaleti getirmediğini göstermiştir. Yüzde kaç oy alınırsa alınsın, bir tek aç çocuk kalıyorsa görevimiz bunu haykırmaktır.'
  },
  {
    condition: (state) => state.publicSupport > 55,
    title: 'Mücadeleden Bir Milim Geri Atmıyoruz',
    content: 'Oy çoğunluğu haklılık illüzyonu yaratmasın. Yoksul kitleler bir şekilde sistemin çarklarına ikna edilmiş olabilir. Biz eşit, özgür ve emeğe saygı duyan bir Türkiye inadından bir milim geri adım atmayacağız.'
  },
  {
    condition: (state) => state.budget < 0,
    title: 'Tamtakır Bütçe Kimin Eseri?',
    content: 'Bütçe tamtakır. Kim yedi bu paraları? Geçiştirilen kur korumalar, yandaşlara verilen ihaleler derken yükü vergiyle sokağın sırtına vuracaklar. Biz bu soyguna "dur" diyeceğiz.'
  },
  {
    condition: (state) => state.budget < 10000000000,
    title: 'Fedakarlık Sırası Emekçide',
    content: 'Devletin borcu dağları aşmış, yine fedakarlığı memurdan, asgari ücretliden isteyecekler. Holdinglerin vergi borçlarını silerken eli titremeyenler, şimdi krizin yükünü halka bindiriyor.'
  },
  {
    condition: (state) => state.budget > 100000000000,
    title: 'Madem Para Var...',
    content: 'Madem bütçede para var, emekliye neden hala sürünme maaşı reva görülüyor? Toplanan bu fazlalık vergiler halkındır. Bunu yoksulluk sınırının altındakilere sosyal devlet ilkesiyle dağıtmak zorunluluktur.'
  },
  {
    condition: (state) => state.budget > 80000000000,
    title: 'Halka Dağıtın',
    content: 'Bütçe fazla verdi. Çok güzel! O halde okullara bir öğün ücretsiz yemek, taşerona kadro, atanamayan öğretmene atama verin! Halktan toplanan para saraylarda değil, halkın eğitiminde, sağlığında kullanılmalı.'
  },
  {
    condition: (state) => true,
    title: 'Suni Sessizlik',
    content: 'Bir durağanlık var ama bu sessizlik barışın değil, bastırılmış seslerin sessizliği olabilir. Gerçek bir huzur ancak özgürlüklerle, güvenceli adil bir çalışma yaşamıyla mümkündür. Mücadeleye devam.'
  },
  // Radical Policies Reactions (Utku)
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-1"),
    title: 'Sömürünün Sonu mu?',
    content: 'Sanayinin ve bankaların devletleştirilmesi cesur bir adımdır ancak bürokrasiye değil doğrudan işçi konseylerine devredilmelidir, aksi takdirde devlet kapitalizmine dönüşür.'
  },
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-11"),
    title: 'Halkın Gerçek Hakkı',
    content: 'Evrensel Temel Gelir, burjuvazinin sadakası değil, ürettiğimiz zenginlikten halka düşen en temel paydır. İnsan onuruna yakışır bir yaşam için elzemdir.'
  },
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-22"),
    title: 'Modern Kölelik Yasası',
    content: 'Sıfır Saat Sözleşmeleri ve esneklik adı altındaki bu kuralsızlık, emekçiyi 19. yüzyılın vahşi sömürü çarklarına geri döndürmek demektir. Direnmek haktır!'
  },
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-19"),
    title: 'Özel Hayata Faşist Müdahale',
    content: 'Devletin insanların nasıl yaşayacağına, kiminle aile kuracağına karışması gericiliğin en karanlık yüzüdür. Özgürlüklere yönelik bu saldırı kabul edilemez.'
  }
];

const seyfettinArticles: { condition: (state: any) => boolean, title: string, content: string }[] = [
  {
    condition: (state) => (state.subBudgetMultipliers?.['egitim']?.['ogretmen'] ?? 75) > 100,
    title: 'İrfan Ordusuna Destek',
    content: 'Geleceğin teminatı yavrularımızı yetiştiren öğretmenlerimize verilen bu haklı destek, milli ve manevi kalkınmanın öncüsü olacaktır.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['egitim']?.['okul_yapim'] ?? 50) > 90,
    title: 'Külliye Gibi İlim Yuvaları',
    content: 'Hamdolsun her köşe başına ilim yuvaları, modern mektepler inşa ediliyor. Ecdadımızın medrese kültürünü ihya ediyoruz.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['sehir_hastane'] ?? 150) > 180,
    title: 'Yedi Yıldızlı Şifahaneler',
    content: 'Batının kıskançlıkla izlediği, ecdadın şifahane kültürünün şahikası şehir hastanelerimiz için helali hoş olsun.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['doktor'] ?? 75) > 100,
    title: 'Lokman Hekimlerimize Vefa',
    content: 'Devletimiz, insanı yaşat ki devlet yaşasın düsturuyla cefakar hekimlerimizin bütçesini artırarak şefkatini göstermiştir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['saglik']?.['ilac'] ?? 95) < 60,
    title: 'Yerli İlaç Sinerjisi',
    content: 'Dışa bağımlı küresel ecza lobilerinin karlarını kısıyor, yerli ve milli alternatif şifa kaynaklarımıza alan açıyoruz.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['ulastirma']?.['otoyol_garanti'] ?? 160) > 190,
    title: 'Yol Medeniyettir',
    content: 'Vatan toprağını tünellerle, köprülerle ilmek ilmek dokuyan, asrın projelerine ayrılan bu bütçeler medeniyet yürüyüşümüzün fermanıdır.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['ulastirma']?.['demiryolu'] ?? 85) > 120,
    title: 'Hicaz Demiryolu Ruhu Yaşıyor',
    content: 'Kutlu beldelere ve Asya bozkırlarına uzanacak çelik ağların yatırımları hız kesmiyor. Abdülhamid Han\'ın vizyonu diriliyor!'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['tarim_hayvancilik']?.['ciftci_destek'] ?? 45) > 80,
    title: 'Toprak Ana Berekete Kavuştu',
    content: 'Alın teriyle toprağı işleyen, sofralarımıza bereket taşıyan çiftçimize devletimizin şefkat eli uzanıyor.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['cevre_sehircilik']?.['orman_yangin'] ?? 40) > 70,
    title: 'Yeşil Vatan İçin Seferberlik',
    content: 'Geçmişteki karanlık sabotajlara ve sabotajcılara inat, devletimizin yangına müdahale gücü muazzam bir boyuta ulaştı.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['tarim_hayvancilik']?.['ciftci_destek'] ?? 45) < 30,
    title: 'Sabreden Çiftçi Ecrini Alır',
    content: 'Bütçe kısıtlamaları tarımda geçici bir daralma yapsa da köylümüz kanaatkardır, devleti sıkışıkken şükretmesini bilir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['savunma']?.['silah_alim'] ?? 130) > 180,
    title: 'Kızılelma Ufukta',
    content: 'SİHA\'larla, milli tanklarla şahlanan savunma sanayiimize ayrılan milyarlar anaların ak sütü gibi helaldir. Dostlara güven, düşmana korku!'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['savunma']?.['arg_e'] ?? 110) > 150,
    title: 'Milli Teknolojinin Ayak Sesleri',
    content: 'Küresel baronların silah ambargolarını kendi yerli projelerimizle, Ar-Ge hamlelerimizle başlarına çarpıyoruz.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['savunma']?.['askeri_personel'] ?? 100) > 140,
    title: 'Mehmetçiğe Büyük Vefa',
    content: 'Vatan sınırlarında nöbet tutan peygamber ocağının yiğitlerine ayrılan ödenekler artırıldı. Allah ordumuzu muzaffer kılsın.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['icisleri']?.['polis_jandarma'] ?? 90) > 130,
    title: 'Asayiş Berkemal',
    content: 'Sokaklarımızda huzur ve asayişi tesis etmek için polis ve jandarmamıza aktarılan güç, terör yandaşlarının kabusu oluyor.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['icisleri']?.['istihbarat'] ?? 120) > 160,
    title: 'Devletin Görünmez Gözü',
    content: 'İçerideki ve dışarıdaki hainlerin kökünü kazıyan Milli İstihbaratımıza teşkilat bütçesinde yapılan artış muazzam bir stratejidir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['cumhurbaskanligi']?.['temsil'] ?? 150) > 200,
    title: 'Devletin İtibarı',
    content: 'Uluslararası arenada devletimizin gücünü, şanını temsil eden makamların bütçesini eleştirenler ancak vizyonsuz hazımsızlardır.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['cumhurbaskanligi']?.['ortulu'] ?? 200) > 280,
    title: 'Gizli Kahramanların Bütçesi',
    content: 'Devletin beka mücadelelerinde, görünmeyeni gören stratejik operasyonlar için millet o fonun nereye gittiğini gayet iyi biliyor.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['cumhurbaskanligi']?.['saray_bakim'] ?? 120) < 90,
    title: 'Milletin Evinde Tevazu',
    content: 'Külliye harcamalarında kısıntıya gidilmesi, en tepeden başlayan manevi bir tevazu ve halden anlama seferberliğidir.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['adalet']?.['bina'] ?? 60) > 100,
    title: 'Adaletin Görkemli Mabetleri',
    content: 'Merdiven altı mahkemelerden, Selçuklu mimarisine sahip görkemli adliye saraylarına geçişimizin bütçesi hak ediliyor.'
  },
  {
    condition: (state) => (state.subBudgetMultipliers?.['adalet']?.['cezaevi'] ?? 110) > 150,
    title: 'Hainlere Çelik Kafesler',
    content: 'Devlete kasteden teröristleri, darbecileri ve hainleri adaletin soğuk yüzüyle tanıştıran yüksek güvenlikli cezaevlerine destek devam ediyor.'
  },
  {
    condition: (state) => state.inflation > 60,
    title: 'Faiz Lobisi ve Fiyatlar',
    content: 'Enflasyonun asıl sebebi, ülkemize diz çöktürmek isteyen dış bağlantılı faiz lobileridir. Sabredeceğiz, bu ekonomik kurtuluş savaşından da alnımızın akıyla, imanımızla çıkacağız!'
  },
  {
    condition: (state) => state.inflation > 50,
    title: 'Şükür ve Sabır İmtihanı',
    content: 'Fiyatlar yükseliyor olabilir, evet. Fakat unutmayalım ki her darlıkta bir ferahlık gizlidir. Batılıların algı operasyonlarına kapılıp pazar fiyatları üzerinden devletimize isyan etmek müslümana yakışmaz.'
  },
  {
    condition: (state) => state.inflation < 20,
    title: 'Yerli, Milli ve Bereketli',
    content: 'Hamdolsun, içerideki felaket tellallarına inat fiyatlar dengeye oturuyor. Milli duruşumuz ve maneviyata dayalı dürüst siyasetimiz piyasalarda bereket olarak filizlenmeye başlamıştır.'
  },
  {
    condition: (state) => state.inflation <= 15,
    title: 'Kumpaslar Çöktü',
    content: 'Ülkemizi enflasyonla terbiye etmeye kalkışan küresel çeteler hüsrana uğradı! İstikrarlı yürüyüşümüz faizcilerin belini kırmış, enflasyon hamdolsun dizginlenmiştir. Durmak yok!'
  },
  {
    condition: (state) => state.inflation >= 20 && state.inflation <= 50,
    title: 'Manevi Kalkınma Şart',
    content: 'Cüzdanlarımız dolsa da kalplerimiz boşalıyor. Ekonomik çalkantıları atlatırız, yeter ki ahlaki erozyona izin vermeyelim. Maddi kurtuluş, manevi uyanışla beraber yürümelidir.'
  },
  {
    condition: (state) => state.unemployment > 12,
    title: 'Aile Yapımıza Tehdit: İşsizlik',
    content: 'İşsiz kalan gençlerimiz maalesef ki kahve köşelerinde ve internetin karanlık sokaklarında zehirleniyor. Gençlerimizi aile ocağına ve üretime bağlayacak manevi projelere acil ihtiyaç var.'
  },
  {
    condition: (state) => state.unemployment > 10,
    title: 'İş Beğenmeme Hastalığı',
    content: 'Görüyoruz ki iş var ama bazı gençlerimiz masa başı olmazsa çalışmıyor. Alın teri kutsaldır! Kanaat kültüründen uzaklaşan yeni nesil, kol gücünü hakir görüp sürekli devlet kapısı bekliyor.'
  },
  {
    condition: (state) => state.unemployment < 6,
    title: 'Alın Teri Kurumadan',
    content: 'Peygamber efendimizin "İşçiye hakkını teri kurumadan veriniz" hadisini düstur edinen bir ekonomi yönetimi sayesinde, sokaklarımız üreten, çalışan helal rızık peşindeki vatandaşlarımızla dolu.'
  },
  {
    condition: (state) => state.unemployment <= 7,
    title: 'Milletimiz Emeğine Sahip Çıkıyor',
    content: 'İstihdam rapora yansıyor, hamdolsun rızkını arayan yiğitler sahada. Tembele ödül veren değil, çalışana fırsat kapıları açan milli bir politikanın zaferidir bu. Yola revan olmaya devam.'
  },
  {
    condition: (state) => state.gdpGrowth > 5,
    title: 'Şahlanan Türkiye',
    content: 'Avrupa şokta, içimizdeki hainler kahrından çatlıyor! Ülkemiz büyüme rekorları kırarken, bağımsız ve güçlü, köklerinden beslenen ulu bir çınar gibi küresel arenada gövde gösterisi yapıyor.'
  },
  {
    condition: (state) => state.gdpGrowth > 4,
    title: 'İnancın Getirdiği İrade',
    content: 'Dışımızda savaşlar, içeride onca ihanete rağmen ekonomi tıkır tıkır işliyor. Milletimizin sarsılmaz inancı ve liderine güveni oldukça, bu şanlı yükselişi hiçbir fani durduramaz.'
  },
  {
    condition: (state) => state.gdpGrowth >= 1 && state.gdpGrowth <= 4,
    title: 'Tarihin Getirdiği Sorumluluk',
    content: 'Rakamsal büyümeden ziyade, ecdadın bize bıraktığı tarihi sorumluluk önemlidir. Biz büyürken sadece cüzdanımızı değil, mazlumların umudunu ve İslam sancağının yüceliğini de büyütüyoruz.'
  },
  {
    condition: (state) => state.gdpGrowth < 1,
    title: 'Kıskanç Dış Güçlerin Oyunu',
    content: 'Ekonomimizi yavaşlatmak, şanlı yükselişimize çelme takmak için her türlü oyunu oynayan uluslararası şer odaklarına karşı dimdik duracağız. Rakamlar düşebilir ama imanlı duruşumuz asla gerilemez!'
  },
  {
    condition: (state) => state.gdpGrowth < 0,
    title: 'Zor Zamanlar ve İman',
    content: 'Küresel baronların ülkemizi diz çöktürme operasyonuyla karşı karşıyayız. Durgunluk geçicidir. Mümin sabır ehlidir, bu zor günleri devlet-millet kenetlenmesiyle omuz omuza aşacağız.'
  },
  {
    condition: (state) => state.publicSupport > 60,
    title: 'Milletin Sesi Hakkın Sesi',
    content: 'Milletimiz eşsiz ferasetiyle doğruyu eğriden ayırdı! Batı\'nın piyonlarına inat, ecdadına yakışan liderine ve kadrolarına sımsıkı sarıldığını tüm dünyadaki mazlumlara müjdeledi. Hamdolsun!'
  },
  {
    condition: (state) => state.publicSupport > 55,
    title: 'Reise Güven Tam',
    content: 'Milletimiz, istikrardan ve dinine, vatanına sadık adımlardan taviz vermiyor. Çıkan pürüzlere rağmen, bu kutlu yürüyüşün mimarlarına teveccühün artması en güzel cevaptır.'
  },
  {
    condition: (state) => state.publicSupport > 45 && state.publicSupport <= 55,
    title: 'Davamız ve Niyetimiz',
    content: 'Niyet hayır, akıbet hayır... Milletimizin teveccühü ortada. Fitneciler ne derse desin, gönül coğrafyamıza hizmet edenlerin arkasındaki dua ordularını hesaba katmıyorlar.'
  },
  {
    condition: (state) => state.publicSupport < 40,
    title: 'Medya Yalanları ve Algı Operasyonları',
    content: 'Sosyal medya denen ve gençlerimizi zehirleyen mecralar yüzünden vatandaşımızın kafası karıştırılıyor. Siyonist destekli yalan makinalarına karşı hakikatin kılıcını daha keskin sallamalıyız!'
  },
  {
    condition: (state) => state.publicSupport < 35,
    title: 'Fitne Çemberini Kıracağız',
    content: 'İçimizdeki devşirmeler ve yabancıların fonladığı odaklar halkı yalanlarla devlete karşı kışkırtıyor. Varsın anketler düşsün, biz seferden sorumluyuz zaferden değil. Kutlu davamızdan dönmeyiz!'
  },
  {
    condition: (state) => state.budget > 100000000000,
    title: 'Milli Hazinemiz Taşıyor',
    content: 'Bereketli yürüyüşte hazinemiz kasıp kavuruyor! Bu kaynaklarla İHA\'lar, SİHA\'lar, devasa camiler ve ümmetin umudu olacak füzeler inşa ederek dosta güven, düşmana korku salacağız.'
  },
  {
    condition: (state) => state.budget > 80000000000,
    title: 'Bereketi Bulan Bütçe',
    content: 'Devletin kasası faizle değil, helal üretimle, şükürle ve yerli sermaye ile dolunca böyle bütçe fazlası verir işte! Yöneticilerin imanlı duruşu, hazineye bereket olarak yansımıştır, Elhamdülillah.'
  },
  {
    condition: (state) => state.budget < 10000000000,
    title: 'Kemerlerimizi İmanla Sıkacağız',
    content: 'Bütçe rakamları daralsa da, inancımız geniş! Tasarrufa önce israf kapılarını kapatarak, batılı lüks tüketim alışkanlıklarını terk ederek başlamalıyız. Asıl zenginlik kalpteki kanaattir.'
  },
  {
    condition: (state) => state.budget < 0,
    title: 'Milli Ekonomi Kuşatması',
    content: 'Bütçede verilen açıklar tesadüf değil! Emperyalist ülkelerin ülkemiz üzerindeki finansal oyunlarının, sinsi ambargolarının eseridir bu. IMF kapılarına kul olmadan, yerli paramızla direneceğiz!'
  },
  {
    condition: (state) => true,
    title: 'Milli Birlik Şart',
    content: 'Ekonomi, siyaset, diplomasi... Asıl mesele bunların ötesinde, ezan susmaz bayrak inmez diyerek kenetlenmektir. Ayrılıkta azap, birlikte rahmet vardır. Safları sıkı tutalım yoldaşlar!'
  },
  {
    condition: (state) => true,
    title: 'Mukaddesat Davamız',
    content: 'Bugün cebimiz biraz boş olabilir ama alnımız secdeye değerken kalbimiz huzurla doludur. Bizi madde ile terbiye etmeye çalışanlar, ruh dünyamızın zenginliğini asla anlayamayacaklar.'
  },
  // Radical Policies Reactions (Seyfettin)
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-28"),
    title: 'Tarihi Özlem Gerçekleşiyor',
    content: 'Milletin bağrından kopan değerlerin nihayet devlet nizamı olması, asırlık bir uyanışın ayak sesleridir. Ümmetin kalbi bizimle atmaktadır.'
  },
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-26"),
    title: 'Ahlaki Diriliş',
    content: 'Batının kokuşmuş eğlence kültürüne vurulan bu neşter, gençliğimizi zehirleyenlere verilmiş en güzel cevaptır. Artık sokaklarımızda edeb ve haya hakim olacak.'
  },
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-2"),
    title: 'Prangalar Kırılıyor',
    content: 'Tevhid-i Tedrisat garabetinin kaldırılmasıyla sivil toplum ve manevi dinamiklerimiz asıl mecrasını bulacaktır. Kendi eğitim kurumlarımızı inşa etme vaktidir.'
  },
  {
    condition: (state) => (state.implementedPolicyIds || []).includes("rad-10"),
    title: 'Milli Hafızaya Saldırı!',
    content: 'Tarihi mirasımızı kökünden kazımaya kalkanlar bilsinler ki, bu milletin kodlarında şanlı bir ecdat yatmaktadır. Bu fütüristik saçmalıklar ecdadın ruhunu incitemez!'
  }
];

export function generateColumnistNews(gameState: any): ColumnistArticle[] {
  const articles: ColumnistArticle[] = [];
  
  // Mumtaz Engin Sirmac (Orta Yolcu)
  const validMumtaz = mumtazArticles.filter(a => a.condition(gameState));
  if (validMumtaz.length > 0) {
     const selected = validMumtaz[Math.floor(Math.random() * validMumtaz.length)];
     articles.push({
        id: Math.random().toString(),
        type: 'info',
        title: `Köşe Yazısı: ${selected.title}`,
        message: `" ${selected.content} " - Mümtaz Engin Sırmaç`,
        author: 'Mümtaz Engin Sırmaç',
        avatarIcon: 'PenTool'
     });
  }

  // Utku Kayacı (Ortanın Solu)
  const validUtku = utkuArticles.filter(a => a.condition(gameState));
  if (validUtku.length > 0) {
     const selected = validUtku[Math.floor(Math.random() * validUtku.length)];
     articles.push({
        id: Math.random().toString(),
        type: 'info',
        title: `Köşe Yazısı: ${selected.title}`,
        message: `" ${selected.content} " - Utku Kayacı`,
        author: 'Utku Kayacı',
        avatarIcon: 'PenTool'
     });
  }

  // Seyfettin Bülbül (Sağcı Dindar Muhafazakar)
  const validSeyfettin = seyfettinArticles.filter(a => a.condition(gameState));
  if (validSeyfettin.length > 0) {
     const selected = validSeyfettin[Math.floor(Math.random() * validSeyfettin.length)];
     articles.push({
        id: Math.random().toString(),
        type: 'info',
        title: `Köşe Yazısı: ${selected.title}`,
        message: `" ${selected.content} " - Seyfettin Bülbül`,
        author: 'Seyfettin Bülbül',
        avatarIcon: 'PenTool'
     });
  }

  // Sadece küçük bir şansla ikisinden birini dönsek daha iyi olabilir oyunun haber akışını boğmamak için.
  // Ya da her tur %30 ihtimalle Mümtaz, %30 ihtimalle Utku yazsın.
  const result: ColumnistArticle[] = [];
  
  // %40 ihtimalle Mümtaz yazar
  if (Math.random() < 0.4 && articles.length > 0) {
     const p = articles.find(a => a.author === 'Mümtaz Engin Sırmaç');
     if (p) result.push(p);
  }
  
  // %40 ihtimalle Utku yazar
  if (Math.random() < 0.4 && articles.length > 0) {
     const p = articles.find(a => a.author === 'Utku Kayacı');
     if (p) result.push(p);
  }

  // %40 ihtimalle Seyfettin yazar
  if (Math.random() < 0.4 && articles.length > 0) {
     const p = articles.find(a => a.author === 'Seyfettin Bülbül');
     if (p) result.push(p);
  }

  return result;
}
