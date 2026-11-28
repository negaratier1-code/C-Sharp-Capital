import type { LocalizedDataPack } from "./contentTypes";

export const CONTENT_PACKS_C: Record<
  "tr" | "it" | "nl" | "pl" | "bn",
  LocalizedDataPack
> = {
  tr: {
    regimes: {
      baseline_expansion: {
        name: "Düzenli Dezenflasyonist Temel Senaryo",
        summary:
          "Kontrollü enflasyon, istikrarlı kredi arzı ve sistemik kaldıraç çözülmesi olmadan ılımlı hisse oynaklığı.",
        historicalAnalogue: "2017 Düşük Oynaklık Genişlemesi",
      },
      stagflation_squeeze: {
        name: "Stagflasyon Marj Sıkışması",
        summary:
          "Kalıcı maliyet enflasyonu reel alım gücünü aşındırırken merkez bankaları sıkılaştırıcı faiz oranlarını korur.",
        historicalAnalogue: "1973–1974 / 2022 Tahvil-Hisse Çifte Düşüşü",
      },
      credit_crunch_tail: {
        name: "Sistemik Kredi Daralması ve Kaldıraç Çözülmesi",
        summary:
          "Bankalararası fonlama donar, kredi makasları açılır, likit olmayan varlıklara sert iskonto uygulanır ve istihdam daralır.",
        historicalAnalogue: "2008 4. Çeyrek Repo ve Teminat Sarmalı",
      },
      sovereign_yield_shock: {
        name: "Devlet Tahvili Getirisi ve Faiz Şoku",
        summary:
          "Uzun vadeli devlet tahvili getirileri hızla yükselerek uzun vadeli portföyleri ve değişken faizli borçları aynı anda vurur.",
        historicalAnalogue: "1994 Tahvil Çöküşü / 2022 İngiltere LDI Krizi",
      },
      deflationary_shock: {
        name: "Akut Talep Şoku ve Likidite Donması",
        summary:
          "Ani nakit akışı kesintisi kaldıraçlı oyuncuları verimli varlıkları zorunlu olarak düşük fiyattan satmaya iter.",
        historicalAnalogue: "Mart 2020 Nakde Kaçış",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Kayıptan Kaçınma ve Düşüş Asimetrisi",
        scenario:
          "Çekirdek bir pozisyon beklenenin altında kalan bilanço sonrası %22 düşüyor ancak 5 yıllık nakit akışı teziniz sağlam duruyor.",
        prompt: "Önümüzdeki 48 saat içinde sermaye tahsisini nasıl yürütürsünüz?",
        options: {
          la_01_a: "Psikolojik acıyı durdurmak için tüm pozisyonu derhal tasfiye ederim",
          la_01_b: "Hiçbir işlem yapmadan her 15 dakikada bir fiyatı kontrol ederek beklerim",
          la_01_c: "Pozisyonu artırmadan veya azaltmadan önce yanlışlama kriterlerini yeniden değerlendiririm",
        },
      },
      la_02: {
        axisLabel: "Kayıptan Kaçınma ve Düşüş Asimetrisi",
        scenario:
          "İki pozisyonunuz var: Varlık A +%38 kârda, Varlık B -%29 zararda. Acilen $15.000 nakit bulmanız gerekiyor.",
        prompt: "Yeni temel veri olmadan hangi pozisyonu likide edersiniz?",
        options: {
          la_02_a: "'Garanti kârı' kilitlemek için yalnızca Varlık A'yı satarım",
          la_02_b: "İleriye dönük beklenen değeri gözetmeden A ve B'nin yarısını satarım",
          la_02_c: "Alış maliyetini yok sayıp beklenen getiri ve vergi maliyetine göre sıralarım",
        },
      },
      la_03: {
        axisLabel: "Kayıptan Kaçınma ve Düşüş Asimetrisi",
        scenario:
          "Bir yazı-tura yatırımı turada +%150 kazanç, yazıda -%50 kayıp sunuyor (pozitif beklenen değer = +%50).",
        prompt: "Portföyün %3'ü büyüklüğünde tekrarlanan bağımsız bahislere nasıl yaklaşırsınız?",
        options: {
          la_03_a: "%50 kaybetmek %150 kazanmaktan daha fazla acı verdiği için reddederim",
          la_03_b: "Bir kez denerim, ilk atış kaybederse dururum",
          la_03_c: "Kesirli Kelly boyutlandırması kullanarak denemeler boyunca sistematik uygularım",
        },
      },
      hb_01: {
        axisLabel: "Yenilik Yanlılığı ve Sürü Bulaşması",
        scenario:
          "Bir varlık sınıfı 3 yıl üst üste yıllık +%42 bileşik getiri sağladı ve ana akım medya anlatılarına hakim.",
        prompt: "Yakın geçmiş performansı dağılım modelinizi nasıl etkiler?",
        options: {
          hb_01_a: "Kuşak değişimini kaçırmamak için ağırlığı agresifçe artırırım",
          hb_01_b: "Rakiplerin gerisinde kalmamak için piyasa konsensüsü ağırlığına eşitlerim",
          hb_01_c: "Değerleme çarpan genişlemesini ve zımni ileri IRR oranını incelerim",
        },
      },
      hb_02: {
        axisLabel: "Yenilik Yanlılığı ve Sürü Bulaşması",
        scenario:
          "Üç saygın makro yorumcu aynı anda 60 gün içinde sistemik bir piyasa çöküşü öngörüyor.",
        prompt: "Planladığınız portföy yeniden dengeleme takviminize ne olur?",
        options: {
          hb_02_a: "Konsensüs yeniden yükselişe geçene kadar derhal %80 nakde geçerim",
          hb_02_b: "'Netlik' beklerken planlı periyodik alımları durdururum",
          hb_02_c: "Önce ödeme gücü pistini doğrular, ardından mekanik dengeleme bantlarına uyarım",
        },
      },
      hb_03: {
        axisLabel: "Yenilik Yanlılığı ve Sürü Bulaşması",
        scenario:
          "Sağlam bir kontrol listesi izlemenize rağmen son 4 kararınız küçük kayıplarla kapandı.",
        prompt: "5. işlemde risk kurallarını nasıl ayarlarsınız?",
        options: {
          hb_03_a: "Sistemi terk edip geçen ay en çok kazandıran stratejiye geçerim",
          hb_03_b: "4 kaybı hızla telafi etmek için pozisyon büyüklüğünü ikiye katlarım",
          hb_03_c: "Parametreleri değiştirmeden önce beklenen varyansa karşı örneklem büyüklüğünü denetlerim",
        },
      },
      oc_01: {
        axisLabel: "Aşırı Güven ve Kalibrasyon",
        scenario:
          "Bilgi avantajına sahip olduğunuza inandığınız yüksek kanaatli yoğunlaşmış bir pozisyon boyutlandırıyorsunuz.",
        prompt: "Temel senaryo sonucunuza hangi güven aralığını atarsınız?",
        options: {
          oc_01_a: "Dar aralık (+/- %5), likit net varlığın %35'ini tahsis ederek",
          oc_01_b: "Resmi olmayan zihinsel zarar-kes ile orta aralık (+/- %15)",
          oc_01_c: "Maksimum kayıp sınırı ve Pre-Mortem tetikleyicili geniş %90 güven aralığı",
        },
      },
      oc_02: {
        axisLabel: "Aşırı Güven ve Kalibrasyon",
        scenario:
          "Geçen yıl yoğunlaşmış bir portföy pozisyonu geniş likidite artışı sırasında +%68 kazandırdı.",
        prompt: "Bu getirinin birincil kaynağını neye bağlarsınız?",
        options: {
          oc_02_a: "Üstün tez seçimi ve analiz yeteneğine; kaldıracı artırırım",
          oc_02_b: "Çoğunlukla beceri ve az piyasa desteği; yoğunlaşmayı sınırsız tutarım",
          oc_02_c: "Piyasa betasını özgül alfadan ayrıştırıp risk bütçesine yeniden dengelerim",
        },
      },
      oc_03: {
        axisLabel: "Aşırı Güven ve Kalibrasyon",
        scenario:
          "Likit olmayan özel bir anlaşmaya sermaye bağlamadan önce yalnızca yükseliş projeksiyonları sunuluyor.",
        prompt: "İlk analitik adımınız nedir?",
        options: {
          oc_03_a: "Sponsorun temel IRR beklentisini kabul edip pencere kapanmadan yatırım yaparım",
          oc_03_b: "Genel kural olarak öngörülen IRR'ı %20 kırparım",
          oc_03_c: "Tarihsel temel başarısızlık istatistiklerini kullanarak açık bir Pre-Mortem çalıştırırım",
        },
      },
      hd_01: {
        axisLabel: "Hiperbolik Zaman Tercihi",
        scenario:
          "Sadece 3 aylık acil durum rezerviniz varken beklenmedik $25.000 tutarında bir prim alıyorsunuz.",
        prompt: "Bu beklenmedik nakdi nasıl tahsis edersiniz?",
        options: {
          hd_01_a: "Aylık sabit yaşam tarzı giderlerini hemen artırırım",
          hd_01_b: "Hızlı katlama için %100 yüksek oynaklıklı spekülatif varlıklara yatırırım",
          hd_01_c: "Önce 6 aylık kısa vadeli hazine bonosu tamponunu tamamlar, fazlasını mekanik dağıtırım",
        },
      },
      hd_02: {
        axisLabel: "Hiperbolik Zaman Tercihi",
        scenario:
          "İki yapıyı karşılaştırın: Seçenek X 12 ayda %100 öder; Seçenek Y 15 yıl boyunca sessizce %11 bileşik büyür.",
        prompt: "Uzun vadeli bileşik planlarınızı en sık hangi sürtünme bozar?",
        options: {
          hd_02_a: "2-4. yıllardaki sıkıcılık beni hızlı hareket eden anlatılara yöneltiyor",
          hd_02_b: "İlk yıl ekstresinde küçük göründüğü için yıllık ücretleri (%1,5+) göz ardı etmek",
          hd_02_c: "Hiçbiri — çekirdek bileşimi otomatikleştirip spekülasyonu sınırlı bir kovada tutarım",
        },
      },
      hd_03: {
        axisLabel: "Hiperbolik Zaman Tercihi",
        scenario:
          "Yıllık %19 faizli kısa vadeli borç, yıllık %14 getiri vaat eden bir fırsatla yan yana duruyor.",
        prompt: "Yükümlülük mü varlık mı matematiksel önceliğe sahiptir?",
        options: {
          hd_03_a: "Sermayenin %14 peşinde koşması için %19'luk borcun yalnızca asgarisini öderim",
          hd_03_b: "Nakdi borç ödeme ve spekülatif getiri arasında 50/50 bölerim",
          hd_03_c: "Asgari likidite sonrası garantili %19 negatif taşıma maliyetini derhal kapatırım",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodisite ve Doğrusal Olmayan Yıkım",
        coreMechanism:
          "Bireysel yatırımcı 1.000 paralel evrenin ortalamasını değil tek bir ardışık zaman yolunu yaşar. +%15 beklentili ancak yıllık %5 batış olasılıklı strateji kesinlikle sıfıra gider.",
        failureMode:
          "Bilançoyu teminat tamamlama veya zorunlu tasfiyeye açık bırakan büyüklükleri sektör ortalamalarıyla meşrulaştırmak.",
        tacticalProtocol:
          "En kötü korelasyonlu stres senaryosunun bile en az 12 aylık likit pisti sağlam bırakması için tez başına maksimum kaybı sınırlayın.",
      },
      fractional_kelly: {
        title: "Kesirli Kelly Pozisyon Boyutlandırma",
        coreMechanism:
          "Tam Kelly geometrik büyümeyi yalnızca hata payı olmadan maksimize eder. Gerçek parametreler kaydığından yarım Kelly varyansı %50 düşürürken büyümenin %75'ini yakalar.",
        failureMode:
          "Boğa piyasalarında kazanma olasılığını abartarak daha büyük bahsin serveti azalttığı eğri tepesinin ötesine geçmek.",
        tacticalProtocol:
          "Asla zımni Kelly'nin 0,50 katının üzerine çıkmayın. Korelasyon 0,60'ı aştığında tahmini kazanma olasılığını %25 kırpın.",
      },
      prospect_asymmetry: {
        title: "Beklenti Teorisi ve Elden Çıkarma Asimetrisi",
        coreMechanism:
          "İnsanlar bir birim kayıptan eşdeğer kazancın keyfine kıyasla ~2,25 kat daha fazla acı duyar; bu da kazananları erken satmaya ve kaybedenleri tutmaya yol açar.",
        failureMode:
          "Psikolojik rahatlık uğruna en iyi bileşik motorlar erken budanırken portföyün geride kalan varlıklarla dolması.",
        tacticalProtocol:
          "Her pozisyonu bugün nakitle yeni giriyormuş gibi günlük değerlendirin. Tarihsel alış maliyeti önemsizdir.",
      },
      base_rate_neglect: {
        title: "Dış Görüş ve Temel Oran Kalibrasyonu",
        coreMechanism:
          "Karar vericiler benzer geçmiş girişimlerin istatistiksel temel oranını görmezden gelerek ikna edici 'içeriden' anlatılar kurar.",
        failureMode:
          "Ampirik referans sınıfı %15'ten az başarısızken erken aşama bir girişime %70 başarı olasılığı atamak.",
        tacticalProtocol:
          "Beklenen değeri hesaplamadan önce her Pre-Mortem kaydında zorunlu bir referans sınıfı temel oranı alanı şart koşun.",
      },
      convexity_concavity: {
        title: "Ödeme Konveksitesi vs. Kısa Oynaklık Konkavlığı",
        coreMechanism:
          "Konveks yapılar kaybı sınırlayıp oynaklık artışında sınırsız yükselişi korur. Konkav yapılar bir kuyruk olayı yılların kazancını silene dek küçük istikrarlı getiri öder.",
        failureMode:
          "Sakin piyasalardaki düşük tarihsel oynaklığı veya yüksek Sharpe oranını düşük yapısal risk sanmak.",
        tacticalProtocol:
          "Getiri varlıklarını gizli satım opsiyonu riski, likidite kapıları veya sözleşme tetikleyicileri açısından denetleyin.",
      },
      minsky_instability: {
        title: "Minsky Finansal İstikrarsızlık Döngüsü",
        coreMechanism:
          "Uzun süreli makro istikrar kredi veren ve alanların güvenlik marjlarını daraltmasına neden olarak Hedge finansmandan Spekülatif ve Ponzi finansmana kaydırır.",
        failureMode:
          "Faiz şoklarında kredi bolluğunun süreceğini varsayıp teminatlar düşerken değişken faizli borçlarda sıkışmak.",
        tacticalProtocol:
          "Kişisel ve kurumsal borç servisi karşılama oranlarını +350 bps değişken faiz artışlarına göre stres testine sokun.",
      },
      liquidity_spirals: {
        title: "İkinci Derece Teminat ve İskonto Sarmalları",
        coreMechanism:
          "Sistemik streste varlık korelasyonları temeller birleştiği için değil, fonlar marjin çağrılarını karşılamak adına likit olan her şeyi sattığı için 1,0'a yaklaşır.",
        failureMode:
          "Sert kaldıraç çözülmesi sırasında sözde 'korelasyonsuz' risk varlıklarına acil durum likiditesi olarak güvenmek.",
        tacticalProtocol:
          "Hayatta kalma likiditesini yalnızca kısa vadeli devlet bonolarında veya sigortalı nakitte izole edin; riskli varlıklara sıfır acil kredi verin.",
      },
      hyperbolic_drag: {
        title: "Hiperbolik Zaman Tercihi Aşınması",
        coreMechanism:
          "İnsan iskontosu 'şimdi' ile 'gelecek ay' arasında dikey düşer; bu da 20 yıllık planların neden 3. yılda anlık cazibeyle çöktüğünü açıklar.",
        failureMode:
          "Anlık dopamin tatmini, erken yaşam tarzı enflasyonu veya kronik ücret sızıntısı uğruna yüksek IRR'lı bileşimi feda etmek.",
        tacticalProtocol:
          "Yeniden dengeleme kurallarını önceden bağlayın ve uzun vadeli dağılımı değiştirmeden önce defterde 72 saat bekleme süresi uygulayın.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "2008 Repo İskonto Sarmalı ve Toptan Fonlamanın Buharlaşması",
        era: "2007–2009",
        executiveAbstract:
          "Gecelik teminat iskontolarının yapılandırılmış kredilerde %0–2'den %45+ seviyesine fırlayarak bilançoları 72 saatte zorunlu satıcıya çevirmesi.",
        metricLabels: [
          "Tri-Party İskonto Sıçraması",
          "S&P 500 Zirveden Dibe Düşüş",
          "Kredi Makası Açılması (HY)",
          "Varlıklar Arası Korelasyon",
        ],
        metricValues: ["2% -> 45%", "-56.8%", "+1,680 bps", "0.89"],
        mechanicsBreakdown: [
          "Vade uyumsuzluğu: kısa vadeli gecelik yükümlülükler uzun vadeli karmaşık teminatları finanse etti.",
          "Marjin döngüselliği: düşen fiyatlar daha yüksek iskonto tetikleyerek sermaye açığını büyüttü.",
          "Davranışsal donma: komiteler eski notlara sabitlenip likidite tamamen kuruyana dek zarar yazmayı geciktirdi.",
        ],
      },
      brief_disposition_retail: {
        title: "Bireysel Emir Akışında Elden Çıkarma Etkisi ve Negatif Gama",
        era: "2020–2022",
        executiveAbstract:
          "Bireysel gruplarda erken kâr almanın ve zarardaki pozisyonlara ekleme yapmanın yıllık -%4,8 davranışsal yük oluşturduğunu gösteren ampirik analiz.",
        metricLabels: [
          "Yıllık Zamanlama Kaybı",
          "Kazanan/Kaybeden Tutma Oranı",
          "İşlem Maliyeti ve Kayma",
          "10 Yıllık Bileşik Fark ($100k)",
        ],
        metricValues: ["-%4.80 / yıl", "0.58x", "-%1.95 / yıl", "-$91,400"],
        mechanicsBreakdown: [
          "Kayıptan kaçınma asimetrisi yatırımcıları +%8'i erken toplamaya iterken -%40 kayıplara katlanmaya yol açar.",
          "Zımni oynaklık zirvesindeki sürü alımları, oynaklık düşmeden hemen önce pahalı konveksite aldırır.",
          "Önceden taahhüt edilmiş yanlışlama tetikleyicileri disiplinli gruplarda sol kuyruk varyansını %41'in üzerinde düşürdü.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "2022 İngiltere Gilt LDI Marjin Kaskadı ve Vade Tuzağı",
        era: "Eylül 2022",
        executiveAbstract:
          "'Risksiz' devlet tahvili getirileri dört seansta 130 bps fırladığında kaldıraçlı LDI emeklilik fonlarının teminatı anında tükendi.",
        metricLabels: [
          "30Y Gilt Getiri Sıçraması (4 Gün)",
          "Uzun Gilt Fiyat Düşüşü",
          "Gömülü LDI Kaldıracı",
          "Acil Likidite Penceresi",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 saat"],
        mechanicsBreakdown: [
          "Düşük oynaklık dönemleri mütevellilerin aşırı konveksiteli 30 yıllık tahvilleri düşük risk sanmasına yol açtı.",
          "Ortak LDI havuzları 24 saatlik marjin süreleri içinde kurumsal destekçilerden taze nakit çağıramadı.",
          "Merkez bankası müdahale edip alıcıları dengeleyene kadar devlet tahvili piyasasının kendisinde zorunlu satışlar yaşandı.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Model Aşırı Güveni ve VaR Körlüğü",
        era: "Ağustos–Eylül 1998",
        executiveAbstract:
          "Rusya temerrüdü güvenli liman kaçışını tetiklediğinde 25:1 bilanço kaldıracının yakınsak istatistiksel arbitrajı nasıl varoluşsal krize çevirdiği.",
        metricLabels: [
          "Bilanço Kaldıracı",
          "VaR Modeli Günlük Hatası",
          "Zirveden Sermaye Düşüşü",
          "Bilanço Dışı Nosyonel",
        ],
        metricValues: ["25.4x", "8.3 sigma", "-92.1%", "$1.25T"],
        mechanicsBreakdown: [
          "Gauss VaR modelleri piyasa stresi altında tarihsel kovaryans matrislerinin sabit kalacağını varsaydı.",
          "Kalabalık konsensüs işlemleri tüm rakip masaların aynı makasları eşzamanlı tasfiye etmesine yol açtı.",
          "Ödeme gücü pisti olmadan istatistiksel üstünlüğün matematiksel olarak neden kırılgan olduğunu kanıtlar.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Nominal Yanılsama vs. Reel Alım Gücü Aşınması (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Para yanılsamasının çözülmesi: %7–11 kalıcı enflasyonda yatay nominal hisse getirilerinin reel alım gücünün %48'inden fazlasını sessizce yok etmesi.",
        metricLabels: [
          "Kümülatif TÜFE Artışı",
          "Reel Hisse Düşüşü (1973-74)",
          "Zirve Politika Faizi",
          "Reel Tahvil Getiri Sıkışması",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% ort."],
        mechanicsBreakdown: [
          "Nominal hesap bakiyelerine çapa atan yatırımcılar harcama ve eşik getirilerini parasal aşınmaya göre ayarlayamadı.",
          "Değerleme çarpan sıkışması (F/K'nın 19x'ten 7x'e düşüşü) nominal kâr artışını ezdi.",
          "Fiyatlama gücüne sahip nakit akışları ve kısa vadeli değişken bonolar opsiyonelliği korudu.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "9 aylık Hazine bonosu operasyonel tabanını izole et",
        assetOrDomain: "Egemen Likidite",
        thesis:
          "Kısa vadeli devlet tahvili getirisini kilitlemek hane pistini hisse düşüş korelasyonundan ayırır.",
        falsificationTrigger:
          "Gerçekleşen TÜFE sıçraması nominal artış olmadan kısa vadeli reel getiriyi -%1,5 altına iter.",
        preMortemScenario:
          "Riskli varlıklar +%25 yükselirse rezerv kovasına erken dokunma cazibesi doğuran fırsat maliyeti.",
        postMortemNotes:
          "4. çeyrek oynaklık sıçraması boyunca %100 rezerv disiplini korundu.",
      },
      "dec-seed-103": {
        title: "%22 ağırlık üzerindeki yoğunlaşmış yarı iletken betasını azalt",
        assetOrDomain: "Halka Açık Hisseler",
        thesis:
          "Tek sektör korelasyon şokundan kaçınmak için istenmeyen sapmayı %12 tavanına geri dengele.",
        falsificationTrigger:
          "Sektör ileri EV/EBIT çarpanı genişleyen brüt marjlarla 18x altına sıkışır.",
        preMortemScenario:
          "Azaltılan pozisyon satış sonrası +%30 daha ralli yaparak FOMO ile yeniden girişi tetikler.",
      },
      "dec-seed-102": {
        title: "Üst üste 3 haftalık yükseliş sonrası yüksek-beta kırılımı kovalandı",
        assetOrDomain: "Taktiksel Momentum",
        thesis:
          "ATR'ye göre boyutlandırma yapmadan devamlılık bekleyerek ralli ortasında giriş yapıldı.",
        falsificationTrigger:
          "20 günlük gerçekleşen oynaklık bandının altında kapanış.",
        preMortemScenario:
          "Ortalamaya dönüş geri çekilmesi 9 gün içinde -%14 seviyesinde pozisyonu stop eder.",
        postMortemNotes:
          "6 seansta yanlışlama tetikleyicisine ulaşıldı. Pre-mortem kuralına göre mekanik çıkış yapılıp kayıp sınırlandı.",
      },
      "dec-seed-101": {
        title: "Sermaye harcaması öncesi %11,4 değişken kredi hattını kapat",
        assetOrDomain: "Yükümlülük Yönetimi",
        thesis:
          "Garantili risksiz %11,4 eşik oranı belirsiz hisse risk primine baskın çıkar.",
        falsificationTrigger:
          "%4,5 sabit yıllık faiz altında yeniden finansman imkanı doğması.",
        preMortemScenario:
          "Nakit rezervi 5 aylık giderin altına düşerse geçici likidite daralması.",
      },
    },
  },
  it: {
    regimes: {
      baseline_expansion: {
        name: "Scenario Base Disinflazionistico Ordinato",
        summary:
          "Inflazione contenuta, offerta di credito stabile e volatilità azionaria moderata senza deleveraging sistemico.",
        historicalAnalogue: "Espansione Bassa Volatilità 2017",
      },
      stagflation_squeeze: {
        name: "Compressione Margini da Stagflazione",
        summary:
          "L'inflazione persistente da costi erode il potere d'acquisto reale mentre le banche centrali mantengono tassi restrittivi.",
        historicalAnalogue: "1973–1974 / Calo Congiunto Azioni-Bond 2022",
      },
      credit_crunch_tail: {
        name: "Contrazione Sistemica del Credito",
        summary:
          "Il funding interbancario gela, gli spread creditizi si allargano, gli asset illiquidi subiscono forti haircut e l'occupazione cala.",
        historicalAnalogue: "Spirale Repo e Collaterale Q4 2008",
      },
      sovereign_yield_shock: {
        name: "Shock dei Rendimenti Sovrani e Tassi",
        summary:
          "I rendimenti sovrani a lunga scadenza salgono rapidamente, colpendo portafogli a lunga duration e debiti a tasso variabile.",
        historicalAnalogue: "Massacro dei Bond 1994 / Crisi LDI UK 2022",
      },
      deflationary_shock: {
        name: "Shock Acuto della Domanda e Blocco Liquidità",
        summary:
          "Un'interruzione improvvisa dei flussi di cassa costringe operatori a leva a liquidare asset produttivi a prezzi di svendita.",
        historicalAnalogue: "Corsa alla Liquidità Marzo 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Avversione alle Perdite e Asimmetria",
        scenario:
          "Una posizione centrale scende del 22% dopo trimestrali deludenti ma la tesi sui flussi di cassa a 5 anni resta intatta.",
        prompt: "Come esegui l'allocazione di capitale nelle prossime 48 ore?",
        options: {
          la_01_a: "Liquidare l'intera posizione per fermare subito il dolore psicologico",
          la_01_b: "Restare immobile controllando il prezzo ogni 15 minuti",
          la_01_c: "Riesaminare i criteri di falsificazione prima di incrementare o ridurre la quota",
        },
      },
      la_02: {
        axisLabel: "Avversione alle Perdite e Asimmetria",
        scenario:
          "Detieni due posizioni: Asset A è a +38%, Asset B è a -29%. Devi raccogliere $15.000 in contanti immediatamente.",
        prompt: "Quale posizione liquidi senza nuovi dati fondamentali?",
        options: {
          la_02_a: "Vendere solo l'Asset A per bloccare una 'vincita garantita'",
          la_02_b: "Vendere metà di A e metà di B ignorando il valore atteso futuro",
          la_02_c: "Ordinare per rendimento atteso futuro e carico fiscale, ignorando il prezzo di carico",
        },
      },
      la_03: {
        axisLabel: "Avversione alle Perdite e Asimmetria",
        scenario:
          "Un lancio della moneta offre +150% su testa e -50% su croce (valore atteso positivo = +50%).",
        prompt: "Con una taglia del 3% del portafoglio, come gestisci scommesse indipendenti ripetute?",
        options: {
          la_03_a: "Rifiutare perché perdere il 50% pesa più che guadagnare il 150%",
          la_03_b: "Provare una volta e fermarsi se il primo lancio perde",
          la_03_c: "Eseguire sistematicamente sulle serie usando il criterio di Kelly frazionario",
        },
      },
      hb_01: {
        axisLabel: "Bias di Recenza e Contagio Gregge",
        scenario:
          "Una classe di attivi è cresciuta del +42% annuo per 3 anni consecutivi e domina i media finanziari.",
        prompt: "Come influenza la performance recente il tuo modello di allocazione?",
        options: {
          hb_01_a: "Aumentare aggressivamente il peso per non perdere la svolta generazionale",
          hb_01_b: "Allinearsi al benchmark di consenso per non restare indietro rispetto ai pari",
          hb_01_c: "Valutare l'espansione dei multipli e il rendimento IRR futuro implicito",
        },
      },
      hb_02: {
        axisLabel: "Bias di Recenza e Contagio Gregge",
        scenario:
          "Tre stimati commentatori macro prevedono simultaneamente un crollo sistemico entro 60 giorni.",
        prompt: "Cosa accade al tuo calendario pianificato di ribilanciamento?",
        options: {
          hb_02_a: "Spostare l'80% in contanti subito finché il consenso non torna rialzista",
          hb_02_b: "Sospendere i versamenti programmati in attesa di 'chiarezza'",
          hb_02_c: "Verificare prima l'autonomia di solvibilità, poi rispettare le bande meccaniche",
        },
      },
      hb_03: {
        axisLabel: "Bias di Recenza e Contagio Gregge",
        scenario:
          "Le ultime 4 operazioni consecutive si sono chiuse con piccole perdite pur seguendo una checklist rigorosa.",
        prompt: "Come adatti le regole di rischio alla decisione #5?",
        options: {
          hb_03_a: "Abbandonare il sistema e adottare la strategia migliore del mese scorso",
          hb_03_b: "Raddoppiare la dimensione per recuperare rapidamente la serie negativa",
          hb_03_c: "Verificare la dimensione del campione rispetto alla varianza attesa prima di cambiare parametri",
        },
      },
      oc_01: {
        axisLabel: "Eccesso di Fiducia e Calibrazione",
        scenario:
          "Stai dimensionando una scommessa concentrata ad alta convinzione su cui ritieni di avere un vantaggio informativo.",
        prompt: "Quale intervallo di confidenza assegni allo scenario base?",
        options: {
          oc_01_a: "Intervallo stretto (+/- 5%), allocando il 35% del patrimonio netto liquido",
          oc_01_b: "Intervallo moderato (+/- 15%) con uno stop-loss mentale informale",
          oc_01_c: "Ampio intervallo al 90% con perdita massima limitata e soglia pre-mortem",
        },
      },
      oc_02: {
        axisLabel: "Eccesso di Fiducia e Calibrazione",
        scenario:
          "Nell'ultimo anno una scommessa concentrata ha reso +68% durante un'ampia espansione di liquidità.",
        prompt: "A cosa attribuisci il fattore principale di tale rendimento?",
        options: {
          oc_02_a: "Selezione superiore della tesi e abilità analitica; aumentare la leva",
          oc_02_b: "Prevalentemente abilità con lieve aiuto del mercato; nessuna soglia alla concentrazione",
          oc_02_c: "Scomporre beta vs alfa idiosincratico e ribilanciare al budget di rischio",
        },
      },
      oc_03: {
        axisLabel: "Eccesso di Fiducia e Calibrazione",
        scenario:
          "Prima di impegnare capitale in un accordo privato illiquido vengono fornite solo proiezioni rialziste.",
        prompt: "Qual è il tuo primo passo analitico?",
        options: {
          oc_03_a: "Accettare l'IRR base del promotore e investire prima della chiusura",
          oc_03_b: "Tagliare del 20% l'IRR previsto dal promotore come regola empirica",
          oc_03_c: "Eseguire un Pre-Mortem esplicito basato sui tassi storici di fallimento",
        },
      },
      hd_01: {
        axisLabel: "Sconto Iperbolico e Preferenza Temporale",
        scenario:
          "Ricevi un bonus inatteso di $25.000 mentre la tua riserva di emergenza copre solo 3 mesi.",
        prompt: "Come allochi questa entrata straordinaria?",
        options: {
          hd_01_a: "Aumentare subito le spese fisse mensili per lo stile di vita",
          hd_01_b: "Investire il 100% in asset speculativi volatili per moltiplicarlo in fretta",
          hd_01_c: "Completare prima il cuscinetto di 6 mesi in titoli a breve, poi allocare l'eccedenza meccanicamente",
        },
      },
      hd_02: {
        axisLabel: "Sconto Iperbolico e Preferenza Temporale",
        scenario:
          "Confronta due strutture: Opzione X rende 100% in 12 mesi; Opzione Y capitalizza all'11% per 15 anni.",
        prompt: "Quale attrito interrompe più spesso i tuoi piani di lungo periodo?",
        options: {
          hd_02_a: "La noia negli anni 2–4 mi spinge verso narrazioni più veloci",
          hd_02_b: "Ignorare le commissioni annue (1,5%+) perché sembrano piccole l'anno 1",
          hd_02_c: "Nessuno — automatizzo il nucleo composto e isolo la speculazione in un comparto limitato",
        },
      },
      hd_03: {
        axisLabel: "Sconto Iperbolico e Preferenza Temporale",
        scenario:
          "Un debito a breve al 19% TAEG coesiste con un'opportunità che prospetta un rendimento annuo del 14%.",
        prompt: "Quale azione tra passività e attività ha priorità matematica?",
        options: {
          hd_03_a: "Pagare i minimi sul debito al 19% per inseguire il 14% atteso",
          hd_03_b: "Dividere il contante 50/50 tra riduzione debito e speculazione",
          hd_03_c: "Estinguere subito il costo negativo garantito del 19% dopo la liquidità minima",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodicità e Rovina Non Lineare",
        coreMechanism:
          "Il singolo investitore percorre un'unica traiettoria temporale sequenziale, non la media di 1.000 universi paralleli. Una strategia con +15% atteso e 5% annuo di rovina converge a zero.",
        failureMode:
          "Usare medie di settore o backtest a leva per giustificare dimensioni che espongono il bilancio a margin call o liquidazioni forzate.",
        tacticalProtocol:
          "Limita la perdita massima per singola tesi affinché lo stress correlato peggiore lasci intatti >= 12 mesi di liquidità operativa.",
      },
      fractional_kelly: {
        title: "Dimensionamento Kelly Frazionario",
        coreMechanism:
          "Il Kelly pieno massimizza la crescita geometrica solo senza errori di stima. Poiché i parametri oscillano, mezzo Kelly cattura il 75% della crescita dimezzando la varianza.",
        failureMode:
          "Sovrastimare le probabilità di successo nei mercati toro, puntando oltre il picco dove una taglia maggiore distrugge ricchezza.",
        tacticalProtocol:
          "Non superare mai 0,50x del Kelly implicito. Riduci del 25% la probabilità stimata quando la correlazione supera 0,60.",
      },
      prospect_asymmetry: {
        title: "Teoria del Prospetto e Asimmetria di Disposizione",
        coreMechanism:
          "Il dolore di una perdita pesa ~2,25x più del piacere di un guadagno equivalente, spingendo a vendere presto i vincenti e trattenere i perdenti.",
        failureMode:
          "Il portafoglio diventa una raccolta di ritardatari mentre i migliori motori composti vengono recisi per conforto psicologico.",
        tacticalProtocol:
          "Rivaluta ogni posizione quotidianamente come se entrassi oggi con contante nuovo. Il prezzo storico di carico è irrilevante.",
      },
      base_rate_neglect: {
        title: "Visione Esterna e Calibrazione del Tasso Base",
        coreMechanism:
          "I decisori costruiscono vivide narrazioni 'interne' ignorando il tasso base statistico di progetti storici simili.",
        failureMode:
          "Assegnare il 70% di successo a una startup quando la classe empirica di riferimento riesce in meno del 15% dei casi.",
        tacticalProtocol:
          "Imponi un campo esplicito per il tasso base di riferimento in ogni voce Pre-Mortem prima di calcolare il valore atteso.",
      },
      convexity_concavity: {
        title: "Convessità dei Ritorni vs. Concavità Volatilità Corta",
        coreMechanism:
          "Le strutture convesse limitano le perdite preservando rialzi illimitati. Le concave pagano piccoli rendimenti finché un evento estremo cancella anni di guadagni.",
        failureMode:
          "Confondere bassa volatilità storica o alto Sharpe nei mercati calmi con basso rischio strutturale.",
        tacticalProtocol:
          "Verifica negli asset a reddito eventuali vendite implicite di put, blocchi ai riscatti o clausole restrittive.",
      },
      minsky_instability: {
        title: "Ciclo di Instabilità Finanziaria di Minsky",
        coreMechanism:
          "La stabilità macro prolungata spinge creditori e debitori a ridurre i margini di sicurezza, passando da finanza coperta a speculativa e Ponzi.",
        failureMode:
          "Presumere che l'abbondanza di credito persista negli shock dei tassi, intrappolando i debiti variabili al calo delle garanzie.",
        tacticalProtocol:
          "Sottoponi la copertura del servizio del debito personale e aziendale a stress test di +350 bps sui tassi variabili.",
      },
      liquidity_spirals: {
        title: "Spirali di Collaterale e Haircut di Secondo Ordine",
        coreMechanism:
          "Sotto stress sistemico le correlazioni convergono a 1,0 perché i fondi multi-asset vendono qualsiasi cosa sia liquida per coprire i margini.",
        failureMode:
          "Affidarsi a presunti asset 'decorrelati' rischiosi come riserva d'emergenza durante deleveraging acuti.",
        tacticalProtocol:
          "Isola la liquidità di sopravvivenza solo in titoli sovrani brevi o contante assicurato; assegna credito d'emergenza zero agli asset rischiosi.",
      },
      hyperbolic_drag: {
        title: "Erosione da Preferenza Temporale Iperbolica",
        coreMechanism:
          "Lo sconto umano crolla bruscamente tra 'ora' e 'il mese prossimo', spiegando perché piani ventennali falliscano al 3° anno.",
        failureMode:
          "Sacrificare traiettorie ad alto IRR per gratificazione immediata, inflazione dei costi fissi o commissioni ricorrenti.",
        tacticalProtocol:
          "Pre-impegna regole di ribilanciamento e imponi una pausa di 72 ore nel registro prima di modificare allocazioni di lungo termine.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "La Spirale degli Haircut Repo 2008 e Fuga dal Funding",
        era: "2007–2009",
        executiveAbstract:
          "Come gli haircut overnight sul collaterale balzarono dallo 0–2% oltre il 45%, trasformando bilanci solvibili in venditori forzati in 72 ore.",
        metricLabels: [
          "Salto Massimo Haircut Tri-Party",
          "Calo Massimo S&P 500",
          "Allargamento Spread Credito (HY)",
          "Correlazione tra Asset",
        ],
        metricValues: ["2% -> 45%", "-56,8%", "+1.680 bps", "0,89"],
        mechanicsBreakdown: [
          "Disallineamento scadenze: passività overnight finanziavano collaterale complesso a lunga scadenza.",
          "Prociclicità del margine: i cali di prezzo innescarono haircut maggiori più velocemente delle vendite.",
          "Paralisi comportamentale: comitati ancorati ai vecchi rating ritardarono le vendite fino alla scomparsa dei compratori.",
        ],
      },
      brief_disposition_retail: {
        title: "Effetto Disposizione e Inseguimento Gamma Negativo nel Retail",
        era: "2020–2022",
        executiveAbstract:
          "Analisi empirica su coorti retail che dimostra come prese di profitto premature e mediazioni al ribasso creino un attrito annuo del -4,8%.",
        metricLabels: [
          "Attrito Annuo da Timing",
          "Rapporto Detenzione Vincenti/Perdenti",
          "Costi di Rotazione e Slippage",
          "Divario Composto 10 Anni ($100k)",
        ],
        metricValues: ["-4,80% / anno", "0,58x", "-1,95% / anno", "-$91.400"],
        mechanicsBreakdown: [
          "L'asimmetria dell'avversione alle perdite spinge a incassare piccoli +8% tollerando ribassi del -40%.",
          "Il gregge ai picchi di volatilità implicita compra convessità costosa prima del ritorno alla media.",
          "I trigger di falsificazione pre-impegnati hanno tagliato la varianza della coda sinistra di oltre il 41%.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "Cascata di Margine LDI sui Gilt UK 2022 e Trappola Convessità",
        era: "Settembre 2022",
        executiveAbstract:
          "Quando i tassi sovrani 'privi di rischio' balzarono di 130 bps in quattro sedute, i fondi pensione LDI a leva esaurirono le garanzie.",
        metricLabels: [
          "Balzo Rendimento Gilt 30A (4 Giorni)",
          "Calo Prezzo Gilt Lungo",
          "Leva LDI Incorporata",
          "Finestra Emergenza Liquidità",
        ],
        metricValues: ["+132 bps", "-31,4%", "4,0x - 7,0x", "< 48 ore"],
        mechanicsBreakdown: [
          "Regimi di bassa volatilità indussero i fiduciari a sottovalutare la convessità estrema dei 30 anni.",
          "I veicoli LDI aggregati non riuscirono a richiamare cassa dagli sponsor entro scadenze di 24 ore.",
          "Causò vendite forzate dello stesso mercato dei titoli di Stato fino all'intervento della banca centrale.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Eccesso di Fiducia nei Modelli e Cecità VaR",
        era: "Agosto–Settembre 1998",
        executiveAbstract:
          "Come la leva 25:1 trasformò l'arbitraggio statistico convergente in una crisi esistenziale dopo il default russo.",
        metricLabels: [
          "Leva di Bilancio",
          "Errore Giornaliero Modello VaR",
          "Calo Massimo Capitale",
          "Nozionale Fuori Bilancio",
        ],
        metricValues: ["25,4x", "8,3 sigma", "-92,1%", "$1,25T"],
        mechanicsBreakdown: [
          "I modelli VaR gaussiani assumevano matrici di covarianza stazionarie anche sotto shock estremi.",
          "Posizioni affollate costrinsero tutte le banche rivali a liquidare gli stessi spread simultaneamente.",
          "Dimostra perché il vantaggio statistico senza autonomia di solvibilità è matematicamente fragile.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Illusione Nominale vs. Erosione Potere d'Acquisto (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Decostruzione dell'illusione monetaria: ritorni azionari nominali piatti con inflazione al 7–11% distrussero oltre il 48% del potere d'acquisto reale.",
        metricLabels: [
          "Aumento Cumulato IPC",
          "Calo Reale Azioni (1973-74)",
          "Tasso Ufficiale di Picco",
          "Compressione Rendimenti Reali",
        ],
        metricValues: ["+104,2%", "-53,6%", "20,0%", "-3,8% media"],
        mechanicsBreakdown: [
          "Gli investitori ancorati ai saldi nominali non adeguarono spese e tassi minimi al deprezzamento monetario.",
          "La compressione dei multipli (P/E da 19x a 7x) superò la crescita nominale degli utili.",
          "Flussi con potere di determinazione dei prezzi e titoli brevi variabili preservarono l'opzionalità.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "Isolare riserva operativa a 9 mesi in T-bill",
        assetOrDomain: "Liquidità Sovrana",
        thesis:
          "Bloccare il rendimento sovrano a breve isola la tenuta familiare dalla correlazione con i cali azionari.",
        falsificationTrigger:
          "L'aumento dell'IPC spinge il rendimento reale breve sotto -1,5% senza adeguamento nominale.",
        preMortemScenario:
          "Costo opportunità se gli asset rischiosi salgono del +25%, tentando un prelievo anticipato.",
        postMortemNotes:
          "Mantenuta disciplina al 100% della riserva durante il picco di volatilità del Q4.",
      },
      "dec-seed-103": {
        title: "Ridurre esposizione concentrata ai semiconduttori oltre il 22%",
        assetOrDomain: "Azioni Quotate",
        thesis:
          "Ribilanciare la deriva involontaria al limite del 12% per evitare uno shock di correlazione settoriale.",
        falsificationTrigger:
          "Multiplo EV/EBIT atteso del settore sotto 18x con margini lordi in espansione.",
        preMortemScenario:
          "La quota ceduta continua a salire di un altro +30%, innescando rientro impulsivo FOMO.",
      },
      "dec-seed-102": {
        title: "Inseguimento breakout high-beta dopo 3 settimane di rialzi",
        assetOrDomain: "Momentum Tattico",
        thesis:
          "Ingresso a metà rally attendendosi continuazione senza dimensionare sull'ATR.",
        falsificationTrigger:
          "Chiusura sotto la banda di volatilità realizzata a 20 giorni.",
        preMortemScenario:
          "Ritracciamento verso la media fa scattare lo stop a -14% entro 9 giorni.",
        postMortemNotes:
          "Raggiunta la soglia di falsificazione in 6 sedute. Uscita meccanica eseguita da pre-mortem limitando la perdita.",
      },
      "dec-seed-101": {
        title: "Estinguere linea di credito variabile all'11,4% prima del capex",
        assetOrDomain: "Gestione Passività",
        thesis:
          "Il tasso garantito privo di rischio dell'11,4% batte l'incerto premio per il rischio azionario.",
        falsificationTrigger:
          "Disponibilità di rifinanziamento a tasso fisso inferiore al 4,5% annuo.",
        preMortemScenario:
          "Calo temporaneo di liquidità se la cassa scende sotto 5 mesi di spese.",
      },
    },
  },
  nl: {
    regimes: {
      baseline_expansion: {
        name: "Geordende Desinflatoire Basis",
        summary:
          "Beheerste inflatie, stabiele kredietverlening en gematigde aandelenmarktvolatiliteit zonder systemische schuldafbouw.",
        historicalAnalogue: "Expansie Lage Volatiliteit 2017",
      },
      stagflation_squeeze: {
        name: "Stagflatie Margecompressie",
        summary:
          "Aanhoudende kosteninflatie holt de reële koopkracht uit terwijl centrale banken restrictieve rentes handhaven.",
        historicalAnalogue: "1973–1974 / Dubbele Daling Aandelen-Obligaties 2022",
      },
      credit_crunch_tail: {
        name: "Systemische Kredietcrisis & Schuldafbouw",
        summary:
          "Interbancaire financiering bevriest, kredietspreads verruimen scherp, illiquide activa krijgen zware afslagen en werkgelegenheid krimpt.",
        historicalAnalogue: "Repo- & Onderpandspiraal Q4 2008",
      },
      sovereign_yield_shock: {
        name: "Staatsobligatie- & Renteschok",
        summary:
          "Langlopende staatsrentes stijgen scherp, wat zowel portefeuilles met lange duratie als variabele schulden tegelijk raakt.",
        historicalAnalogue: "Obligatiecrash 1994 / Britse Gilt LDI-crisis 2022",
      },
      deflationary_shock: {
        name: "Acute Vraagschok & Liquiditeitsbevriezing",
        summary:
          "Plotselinge kasstroomonderbreking dwingt partijen met hefboom tot noodverkoop van productieve activa tegen bodemprijzen.",
        historicalAnalogue: "Run op Cash Maart 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Verliesaversie & Drawdown-Asymmetrie",
        scenario:
          "Een kernpositie daalt met 22% na tegenvallende kwartaalcijfers, maar uw 5-jarige kasstroomthese blijft intact.",
        prompt: "Hoe voert u de kapitaalallocatie uit in de komende 48 uur?",
        options: {
          la_01_a: "De volledige positie liquideren om verdere psychologische pijn te stoppen",
          la_01_b: "Onbeweeglijk vasthouden en elke 15 minuten de koers controleren",
          la_01_c: "Falsificatiecriteria opnieuw toetsen alvorens bij te kopen of af te bouwen",
        },
      },
      la_02: {
        axisLabel: "Verliesaversie & Drawdown-Asymmetrie",
        scenario:
          "U bezit twee posities: Actief A staat op +38%, Actief B op -29%. U moet onmiddellijk $15.000 cash vrijmaken.",
        prompt: "Welke positie verkoopt u zonder nieuwe fundamentele data?",
        options: {
          la_02_a: "Alleen Actief A verkopen om een 'gegarandeerde winst' vast te leggen",
          la_02_b: "De helft van zowel A als B verkopen ongeacht de toekomstige verwachte waarde",
          la_02_c: "Rangschikken op toekomstig verwacht rendement en belasting, aankoopprijs negeren",
        },
      },
      la_03: {
        axisLabel: "Verliesaversie & Drawdown-Asymmetrie",
        scenario:
          "Een muntworp biedt +150% winst bij kop en -50% verlies bij munt (positieve verwachting = +50%).",
        prompt: "Bij 3% portefeuille-omvang, hoe behandelt u herhaalde onafhankelijke weddenschappen?",
        options: {
          la_03_a: "Weigeren omdat 50% verliezen erger voelt dan 150% winnen",
          la_03_b: "Eenmaal meedoen en stoppen als de eerste worp verliest",
          la_03_c: "Systematisch uitvoeren over reeksen via fractionele Kelly-positionering",
        },
      },
      hb_01: {
        axisLabel: "Recentheidsbias & Kuddebesmetting",
        scenario:
          "Een activaklasse groeide 3 jaar op rij met +42% per jaar en domineert de financiële media.",
        prompt: "Hoe beïnvloedt dit recente rendement uw allocatiemodel?",
        options: {
          hb_01_a: "Het gewicht agressief verhogen om de generatieverschuiving niet te missen",
          hb_01_b: "Aansluiten bij de consensusbenchmark om niet achter te blijven bij peers",
          hb_01_c: "Waarderingsmultiple-expansie en impliciete toekomstige IRR analyseren",
        },
      },
      hb_02: {
        axisLabel: "Recentheidsbias & Kuddebesmetting",
        scenario:
          "Drie gerespecteerde macro-analisten voorspellen tegelijkertijd een systemische crash binnen 60 dagen.",
        prompt: "Wat gebeurt er met uw geplande herbalanceringsschema?",
        options: {
          hb_02_a: "Direct 80% naar cash omzetten tot de consensus weer positief is",
          hb_02_b: "Geplande stortingen pauzeren in afwachting van 'duidelijkheid'",
          hb_02_c: "Eerst solvabiliteitsbuffer controleren, daarna mechanische bandbreedtes volgen",
        },
      },
      hb_03: {
        axisLabel: "Recentheidsbias & Kuddebesmetting",
        scenario:
          "Uw laatste 4 opeenvolgende beslissingen eindigden in kleine verliezen ondanks een degelijke checklist.",
        prompt: "Hoe past u de risicoregels aan bij transactie #5?",
        options: {
          hb_03_a: "Het systeem opgeven en overstappen naar de best presterende strategie van vorige maand",
          hb_03_b: "Positiegrootte verdubbelen om de 4 verliezen snel goed te maken",
          hb_03_c: "Steekproefgrootte toetsen aan de verwachte variantie alvorens parameters te wijzigen",
        },
      },
      oc_01: {
        axisLabel: "Overmoed & Kalibratie",
        scenario:
          "U bepaalt de grootte van een geconcentreerde positie waar u denkt over een informatievoordeel te beschikken.",
        prompt: "Welk betrouwbaarheidsinterval kent u toe aan uw basisscenario?",
        options: {
          oc_01_a: "Smalle band (+/- 5%), 35% van het liquide nettovemogen toewijzen",
          oc_01_b: "Matige band (+/- 15%) met een informele mentale stop-loss",
          oc_01_c: "Breed 90%-interval met gemaximeerd verlies en pre-mortem trigger",
        },
      },
      oc_02: {
        axisLabel: "Overmoed & Kalibratie",
        scenario:
          "Het afgelopen jaar steeg een geconcentreerde positie met +68% tijdens brede liquiditeitsexpansie.",
        prompt: "Waaraan schrijft u de voornaamste drijfveer van dit rendement toe?",
        options: {
          oc_02_a: "Superieure theseselectie en analytisch inzicht; hefboom verhogen",
          oc_02_b: "Vooral vaardigheid met lichte marktsteun; concentratie ongelimiteerd houden",
          oc_02_c: "Marktbèta scheiden van specifieke alfa en herbalanceren naar risicobudget",
        },
      },
      oc_03: {
        axisLabel: "Overmoed & Kalibratie",
        scenario:
          "Voor een illiquide private deal worden uitsluitend opwaartse rendementsprognoses verstrekt.",
        prompt: "Wat is uw eerste analytische stap?",
        options: {
          oc_03_a: "De basis-IRR van de aanbieder accepteren en instappen voor sluiting",
          oc_03_b: "De verwachte IRR als vuistregel met 20% verlagen",
          oc_03_c: "Een expliciete Pre-Mortem uitvoeren met historische faal-basispercentages",
        },
      },
      hd_01: {
        axisLabel: "Hyperbolische Tijdsvoorkeur",
        scenario:
          "U ontvangt een onverwachte bonus van $25.000 terwijl uw noodbuffer slechts 3 maanden dekt.",
        prompt: "Hoe wijst u deze meevaller toe?",
        options: {
          hd_01_a: "Terugkerende vaste levensstijlverplichtingen onmiddellijk verhogen",
          hd_01_b: "100% beleggen in zeer volatiele speculatie voor snelle vermenigvuldiging",
          hd_01_c: "Eerst de buffer van 6 maanden in schatkistpapier vullen, overschot mechanisch beleggen",
        },
      },
      hd_02: {
        axisLabel: "Hyperbolische Tijdsvoorkeur",
        scenario:
          "Vergelijk twee structuren: Optie X keert 100% uit in 12 maanden; Optie Y groeit rustig 11% over 15 jaar.",
        prompt: "Welke frictie breekt uw langetermijnplannen het vaakst?",
        options: {
          hd_02_a: "Verveling in jaar 2–4 leidt tot rotatie naar snelle hypes",
          hd_02_b: "Jaarlijkse kosten (1,5%+) negeren omdat ze in jaar 1 klein lijken",
          hd_02_c: "Geen — ik automatiseer de kern en isoleer speculatie in een gelimiteerd potje",
        },
      },
      hd_03: {
        axisLabel: "Hyperbolische Tijdsvoorkeur",
        scenario:
          "Kortlopende schuld tegen 19% JKP staat naast een kans die 14% jaarrendement voorspelt.",
        prompt: "Welke actie tussen passiva en activa heeft wiskundige prioriteit?",
        options: {
          hd_03_a: "Minimum betalen op de 19%-schuld om kapitaal achter 14% aan te jagen",
          hd_03_b: "Cash 50/50 verdelen tussen schuldaflossing en speculatie",
          hd_03_c: "De gegarandeerde negatieve 19% direct aflossen na minimale liquiditeit",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodiciteit & Niet-Lineaire Ruïne",
        coreMechanism:
          "Een individuele belegger ervaart één opeenvolgend tijdpad, niet het gemiddelde van 1.000 parallelle universums. Een strategie met +15% verwachting en 5% jaarlijkse ruïnekans eindigt onvermijdelijk op nul.",
        failureMode:
          "Sectorgemiddelden of backtests met hefboom gebruiken om posities te rechtvaardigen die tot margin calls leiden.",
        tacticalProtocol:
          "Beperk maximaal verlies per these zodat het ergste stressscenario minimaal 12 maanden liquide buffer intact laat.",
      },
      fractional_kelly: {
        title: "Fractionele Kelly-Positionering",
        coreMechanism:
          "Volledige Kelly maximaliseert groei alleen zonder schattingsfouten. Halve Kelly vangt 75% van de groeisnelheid terwijl variantie halveert.",
        failureMode:
          "Winstkansen overschatten in bullmarkten en voorbij de groeipiek inzetten waar groter inzetten vermogen vernietigt.",
        tacticalProtocol:
          "Nooit groter positioneren dan 0,50x impliciete Kelly; kort geschatte winstkans met 25% bij correlatie > 0,60.",
      },
      prospect_asymmetry: {
        title: "Prospecttheorie & Dispositie-Asymmetrie",
        coreMechanism:
          "Verlies doet ~2,25x meer pijn dan gelijkwaardige winst plezier geeft, waardoor winnaars te vroeg worden verkocht en verliezers worden vastgehouden.",
        failureMode:
          "De portefeuille verzamelt achterblijvers terwijl de beste groeiers voortijdig worden gesnoeid voor gemoedsrust.",
        tacticalProtocol:
          "Beoordeel elke positie dagelijks alsof u vandaag met nieuw cash instapt; historische aankoopprijs telt niet.",
      },
      base_rate_neglect: {
        title: "Buitenperspectief & Basispercentage-Kalibratie",
        coreMechanism:
          "Beslissers bouwen levendige 'binnenverhalen' rond deals en negeren het statistische basispercentage van vergelijkbare historische projecten.",
        failureMode:
          "70% slagingskans toekennen aan een vroeg project terwijl de referentieklasse minder dan 15% slaagt.",
        tacticalProtocol:
          "Verplicht een referentieklasse-basispercentage in elk Pre-Mortem-record voor berekening van de verwachte waarde.",
      },
      convexity_concavity: {
        title: "Uitbetalingsconvexiteit vs. Short-Vola Concaviteit",
        coreMechanism:
          "Convexe structuren begrenzen verlies met onbegrensd opwaarts potentieel. Concave structuren leveren stabiele rente tot één staartgebeurtenis jaren uitwist.",
        failureMode:
          "Lage historische volatiliteit of hoge Sharpe in rustige tijden aanzien voor laag structureel risico.",
        tacticalProtocol:
          "Controleer rendementsproducten op verborgen geschreven putopties, opnamebeperkingen of convenant-triggers.",
      },
      minsky_instability: {
        title: "Minsky's Financiële Instabiliteitscyclus",
        coreMechanism:
          "Langdurige stabiliteit doet veiligheidsmarges krimpen: balansen schuiven van hedge- naar speculatieve en Ponzi-financiering.",
        failureMode:
          "Aannemen dat ruime kredietverlening standhoudt bij renteschokken, waardoor variabele schuld vastloopt.",
        tacticalProtocol:
          "Stresstest persoonlijke en zakelijke schulddekking op een stijging van +350 bps variabele rente.",
      },
      liquidity_spirals: {
        title: "Tweede-Orde Onderpand- & Haircutspiralen",
        coreMechanism:
          "Bij systemische stress naderen correlaties 1,0 omdat fondsen alles dat liquide is verkopen voor margin calls.",
        failureMode:
          "Vertrouwen op zogenaamd 'ongecorreleerde' risicovolle activa als noodbuffer bij acute schuldafbouw.",
        tacticalProtocol:
          "Isoleer overlevingsliquiditeit uitsluitend in kortlopend staatspapier of verzekerd cash.",
      },
      hyperbolic_drag: {
        title: "Erosie door Hyperbolische Tijdsvoorkeur",
        coreMechanism:
          "Menselijke verdiscontering daalt steil tussen 'nu' en 'volgende maand', wat verklaart waarom 20-jarenplannen in jaar 3 sneuvelen.",
        failureMode:
          "Hoge lange-termijn samengestelde groei opofferen voor directe bevrediging of chronische kostenlekkage.",
        tacticalProtocol:
          "Leg herbalanceringsregels vooraf vast en handhaaf een afkoelingsperiode van 72 uur voor grote wijzigingen.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "De 2008 Repo-Haircutspiraal & Opdrogen van Groothandelsfinanciering",
        era: "2007–2009",
        executiveAbstract:
          "Hoe overnight onderpandafslagen sprongen van 0–2% naar 45%+ en solvabele balansen binnen 72 uur dwongen tot noodverkoop.",
        metricLabels: [
          "Piek Tri-Party Haircut-Sprong",
          "S&P 500 Piek-tot-Dal Daling",
          "Verruiming Kredietspreads (HY)",
          "Cross-Asset Correlatie",
        ],
        metricValues: ["2% -> 45%", "-56,8%", "+1.680 bps", "0,89"],
        mechanicsBreakdown: [
          "Looptijdmismatch: kortlopende nachtverplichtingen financierden langlopend complex onderpand.",
          "Margin-procycliciteit: dalende koersen dwongen hogere afslagen af, sneller dan verkopen konden bijbenen.",
          "Gedragsverstijving: comités hielden vast aan oude ratings tot alle biedingen verdwenen.",
        ],
      },
      brief_disposition_retail: {
        title: "Dispositie-Effect & Negatieve-Gamma Jacht in Retailstroom",
        era: "2020–2022",
        executiveAbstract:
          "Empirische analyse toont hoe te vroeg winst nemen en verliezers vasthouden -4,8% jaarlijkse gedragssleep veroorzaakt.",
        metricLabels: [
          "Jaarlijkse Timingsleep",
          "Verhouding Vasthouden Win/Verlies",
          "Omzetkosten & Slippage",
          "10-Jaars Samengestelde Kloof ($100k)",
        ],
        metricValues: ["-4,80% / jr", "0,58x", "-1,95% / jr", "-$91.400"],
        mechanicsBreakdown: [
          "Verliesaversie drijft beleggers tot +8% oogsten terwijl -40% verliezen blijven dooretteren.",
          "Kuddegedrag op pieken van impliciete volatiliteit dwingt tot dure aankopen vlak voor daling.",
          "Vooraf vastgelegde falsificatietriggers verminderden linkerstaartvariantie met meer dan 41%.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "2022 Britse Gilt LDI Margin-Cascade & Duratieval",
        era: "September 2022",
        executiveAbstract:
          "Toen 'risicovrije' staatsrentes in vier sessies 130 bps stegen, raakte het onderpand van LDI-pensioenfondsen direct uitgeput.",
        metricLabels: [
          "30J Gilt Rentesprong (4 Dagen)",
          "Koersval Lange Gilt",
          "Ingebouwde LDI-Hefboom",
          "Noodliquiditeitsvenster",
        ],
        metricValues: ["+132 bps", "-31,4%", "4,0x - 7,0x", "< 48 uur"],
        mechanicsBreakdown: [
          "Lage volatiliteit deed bestuurders extreme convexiteit van 30-jaars obligaties onderschatten.",
          "Gepoolde LDI-fondsen konden binnen 24-uurs margindeadlines onvoldoende cash bijstorten.",
          "Leidde tot gedwongen verkoop van de staatsmarkt zelf tot de centrale bank ingreep.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Model-Overmoed & VaR-Blindheid",
        era: "Augustus–September 1998",
        executiveAbstract:
          "Hoe 25:1 balanshefboom convergente statistische arbitrage na de Russische wanbetaling veranderde in een existentiële crisis.",
        metricLabels: [
          "Balanshefboom",
          "VaR Dagelijkse Modelfout",
          "Maximale Vermogensdaling",
          "Buitenbalans Nominale Waarde",
        ],
        metricValues: ["25,4x", "8,3 sigma", "-92,1%", "$1,25T"],
        mechanicsBreakdown: [
          "Gaussische VaR-modellen veronderstelden stationaire covarianties tijdens marktschokken.",
          "Overvolle consensusposities dwongen alle rivalen tegelijk identieke spreads af te bouwen.",
          "Bewijst waarom statistisch voordeel zonder solvabiliteitsbuffer wiskundig kwetsbaar is.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Nominale Illusie vs. Reële Koopkrachterosie (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Ontmanteling van geldillusie: vlakke nominale rendementen bij 7–11% inflatie vernietigden stilzwijgend ruim 48% reële koopkracht.",
        metricLabels: [
          "Cumulatieve CPI-Stijging",
          "Reële Aandelenval (1973-74)",
          "Piek Beleidsrente",
          "Reële Rentecompressie",
        ],
        metricValues: ["+104,2%", "-53,6%", "20,0%", "-3,8% gem."],
        mechanicsBreakdown: [
          "Beleggers verankerd aan nominale saldi pasten uitgaven niet aan voor geldontwaarding.",
          "Multiple-compressie (K/W van 19x naar 7x) overtrof nominale winstgroei.",
          "Kasstromen met prijszettingsmacht en kortlopende variabele obligaties behielden optionaliteit.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "9-maands T-bill operationele vloer afschermen",
        assetOrDomain: "Soevereine Liquiditeit",
        thesis:
          "Kortlopende staatsrente vastzetten isoleert het huishoudbudget van aandelencorrelatie.",
        falsificationTrigger:
          "CPI-stijging drukt kortlopende reële rente onder -1,5% zonder nominale stijging.",
        preMortemScenario:
          "Alternatieve kosten als risicoactiva +25% stijgen en verleiding geven de buffer aan te spreken.",
        postMortemNotes:
          "100% reservediscipline behouden tijdens volatiliteitspiek in Q4.",
      },
      "dec-seed-103": {
        title: "Geconcentreerde halfgeleider-bèta boven 22% afbouwen",
        assetOrDomain: "Beursgenoteerde Aandelen",
        thesis:
          "Onbedoelde drift terugbrengen naar 12%-plafond om enkelvoudige sectorcorrelatieschok te vermijden.",
        falsificationTrigger:
          "Forward EV/EBIT van sector daalt onder 18x bij groeiende brutomarges.",
        preMortemScenario:
          "Afgebouwd deel stijgt na verkoop nog +30%, wat FOMO-herintreding uitlokt.",
      },
      "dec-seed-102": {
        title: "High-beta uitbraak nagejaagd na 3 stijgende weken",
        assetOrDomain: "Tactisch Momentum",
        thesis:
          "Midden in rally ingestapt zonder positiegrootte af te stemmen op ATR.",
        falsificationTrigger:
          "Sluiting onder 20-daagse gerealiseerde volatiliteitsband.",
        preMortemScenario:
          "Terugval naar gemiddelde stopt positie uit op -14% binnen 9 dagen.",
        postMortemNotes:
          "Falsificatietrigger geraakt in 6 sessies. Mechanisch uitgestapt volgens pre-mortemregel.",
      },
      "dec-seed-101": {
        title: "Variabele kredietlijn van 11,4% aflossen vóór capex",
        assetOrDomain: "Passivabeheer",
        thesis:
          "Gegarandeerd risicovrij rendement van 11,4% overtreft onzekere aandelenrisicopremie.",
        falsificationTrigger:
          "Herfinanciering beschikbaar onder 4,5% vaste jaarrente.",
        preMortemScenario:
          "Tijdelijke liquiditeitsdip indien kasreserve onder 5 maanden uitgaven zakt.",
      },
    },
  },
  pl: {
    regimes: {
      baseline_expansion: {
        name: "Uporządkowana Baza Dezinflacyjna",
        summary:
          "Opanowana inflacja, stabilna podaż kredytu i umiarkowana zmienność akcji bez systemowego delewarowania.",
        historicalAnalogue: "Ekspansja Niskiej Zmienności 2017",
      },
      stagflation_squeeze: {
        name: "Stagflacyjna Kompresja Marż",
        summary:
          "Uporczywa inflacja kosztowa niszczy realną siłę nabywczą, gdy banki centralne utrzymują restrykcyjne stopy procentowe.",
        historicalAnalogue: "1973–1974 / Podwójny Spadek Akcji i Obligacji 2022",
      },
      credit_crunch_tail: {
        name: "Systemowy Kryzys Kredytowy",
        summary:
          "Finansowanie międzybankowe zamarza, spready rosną, niepłynne aktywa tracą na wartości przy głębokim redukowaniu dźwigni.",
        historicalAnalogue: "Spirala Repo i Zabezpieczeń IV kw. 2008",
      },
      sovereign_yield_shock: {
        name: "Szok Rentowności Obligacji Skarbowych",
        summary:
          "Długoterminowe rentowności gwałtownie rosną, uderzając jednocześnie w długie duracje oraz dług o zmiennym oprocentowaniu.",
        historicalAnalogue: "Krach Obligacji 1994 / Kryzys LDI UK 2022",
      },
      deflationary_shock: {
        name: "Ostry Szok Popytowy i Zamrożenie Płynności",
        summary:
          "Nagłe załamanie przepływów zmusza podmioty lewarowane do wyprzedaży dobrych aktywów po zaniżonych cenach.",
        historicalAnalogue: "Ucieczka do Gotówki Marzec 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Awersja do Strat i Asymetria Obsunięć",
        scenario:
          "Kluczowa pozycja spada o 22% po gorszych wynikach kwartalnych, ale 5-letnia teza gotówkowa pozostaje nienaruszona.",
        prompt: "Jak realizujesz alokację kapitału w ciągu najbliższych 48 godzin?",
        options: {
          la_01_a: "Zlikwidować całą pozycję, aby natychmiast przerwać ból psychiczny",
          la_01_b: "Trzymać bez ruchu i sprawdzać notowania co 15 minut",
          la_01_c: "Zweryfikować ponownie kryteria falsyfikacji przed powiększeniem lub redukcją",
        },
      },
      la_02: {
        axisLabel: "Awersja do Strat i Asymetria Obsunięć",
        scenario:
          "Masz dwie pozycje: Aktywo A zyskuje +38%, Aktywo B traci -29%. Musisz natychmiast pozyskać $15 000 gotówki.",
        prompt: "Którą pozycję sprzedasz bez nowych danych fundamentalnych?",
        options: {
          la_02_a: "Sprzedać tylko Aktywo A, aby zablokować 'pewny zysk'",
          la_02_b: "Sprzedać po połowie A i B niezależnie od przyszłej wartości oczekiwanej",
          la_02_c: "Uszeregować według przyszłego zwrotu i podatków, ignorując cenę zakupu",
        },
      },
      la_03: {
        axisLabel: "Awersja do Strat i Asymetria Obsunięć",
        scenario:
          "Rzut monetą daje +150% za orła i -50% za reszkę (dodatnia wartość oczekiwana = +50%).",
        prompt: "Przy wielkości 3% portfela jak podchodzisz do powtarzanych niezależnych prób?",
        options: {
          la_03_a: "Odrzucić zakład, bo strata 50% boli mocniej niż cieszy zysk 150%",
          la_03_b: "Zagrać raz i przestać, jeśli pierwszy rzut przyniesie stratę",
          la_03_c: "Wykonywać systematycznie w serii prób z ułamkowym kryterium Kelly'ego",
        },
      },
      hb_01: {
        axisLabel: "Efekt Świeżości i Owczy Pęd",
        scenario:
          "Klasa aktywów rosła o +42% rocznie przez 3 lata z rzędu i dominuje narracje medialne.",
        prompt: "Jak ostatnie wyniki wpływają na Twój model alokacji?",
        options: {
          hb_01_a: "Agresywnie zwiększyć udział, by nie przegapić zmiany pokoleniowej",
          hb_01_b: "Wyrównać wagi do konsensusu rynkowego, by nie odstawać od grupy",
          hb_01_c: "Ocenić ekspansję mnożników wyceny i implikowaną przyszłą stopę IRR",
        },
      },
      hb_02: {
        axisLabel: "Efekt Świeżości i Owczy Pęd",
        scenario:
          "Trzech cenionych komentatorów makro równocześnie prognozuje systemowy krach w 60 dni.",
        prompt: "Co dzieje się z Twoim zaplanowanym harmonogramem rebalansowania?",
        options: {
          hb_02_a: "Natychmiast przenieść 80% w gotówkę do czasu powrotu optymizmu",
          hb_02_b: "Wstrzymać regularne dopłaty w oczekiwaniu na 'jasność'",
          hb_02_c: "Najpierw sprawdzić poduszkę wypłacalności, potem trzymać się mechanicznych pasm",
        },
      },
      hb_03: {
        axisLabel: "Efekt Świeżości i Owczy Pęd",
        scenario:
          "Ostatnie 4 decyzje z rzędu zakończyły się małymi stratami mimo przestrzegania listy kontrolnej.",
        prompt: "Jak korygujesz zasady ryzyka przed decyzją nr 5?",
        options: {
          hb_03_a: "Porzucić system i przejąć strategię o najwyższym zysku w ubiegłym miesiącu",
          hb_03_b: "Podwoić wielkość pozycji, by szybko odrobić 4 straty",
          hb_03_c: "Porównać wielkość próby z oczekiwaną wariancją przed zmianą parametrów",
        },
      },
      oc_01: {
        axisLabel: "Nadmierna Pewność Siebie i Kalibracja",
        scenario:
          "Dobierasz wielkość skoncentrowanej pozycji z wysokim przekonaniem o przewadze informacyjnej.",
        prompt: "Jaki przedział ufności przypisujesz scenariuszowi bazowemu?",
        options: {
          oc_01_a: "Wąski przedział (+/- 5%) z alokacją 35% płynnego majątku",
          oc_01_b: "Umiarkowany przedział (+/- 15%) z nieformalnym mentalnym stop-lossem",
          oc_01_c: "Szeroki przedział 90% z limitem maksymalnej straty i wyzwalaczem Pre-Mortem",
        },
      },
      oc_02: {
        axisLabel: "Nadmierna Pewność Siebie i Kalibracja",
        scenario:
          "W minionym roku skoncentrowana pozycja zyskała +68% podczas szerokiej ekspansji płynności.",
        prompt: "Czemu przypisujesz główne źródło tej stopy zwrotu?",
        options: {
          oc_02_a: "Doskonałej selekcji tez i umiejętnościom analitycznym; zwiększyć dźwignię",
          oc_02_b: "Głównie umiejętnościom z lekką pomocą rynku; zostawić brak limitu",
          oc_02_c: "Rozdzielić betę rynkową od alfy i przywrócić wagę do budżetu ryzyka",
        },
      },
      oc_03: {
        axisLabel: "Nadmierna Pewność Siebie i Kalibracja",
        scenario:
          "Przed zaangażowaniem kapitału w niepłynną transakcję prywatną przedstawiono wyłącznie prognozy wzrostu.",
        prompt: "Jaki jest Twój pierwszy krok analityczny?",
        options: {
          oc_03_a: "Zaakceptować bazowy IRR sponsora i zainwestować przed zamknięciem okna",
          oc_03_b: "Obciąć prognozowany IRR sponsora o 20% jako regułę kciuka",
          oc_03_c: "Przeprowadzić jawne Pre-Mortem na bazie historycznych wskaźników porażek",
        },
      },
      hd_01: {
        axisLabel: "Hiperboliczne Dyskontowanie Czasu",
        scenario:
          "Otrzymujesz nieoczekiwaną premię $25 000 przy rezerwie awaryjnej wystarczającej na 3 miesiące.",
        prompt: "Jak alokujesz ten niespodziewany dopływ gotówki?",
        options: {
          hd_01_a: "Natychmiast podnieść stałe miesięczne koszty stylu życia",
          hd_01_b: "Włożyć 100% w zmienne aktywa spekulacyjne dla szybkiego pomnożenia",
          hd_01_c: "Najpierw uzupełnić 6-miesięczną poduszkę w bonach skarbowych, nadwyżkę inwestować mechanicznie",
        },
      },
      hd_02: {
        axisLabel: "Hiperboliczne Dyskontowanie Czasu",
        scenario:
          "Porównaj: Opcja X daje 100% w 12 miesięcy; Opcja Y procentuje spokojnie 11% przez 15 lat.",
        prompt: "Jakie tarcie najczęściej rozbija Twoje długoterminowe plany?",
        options: {
          hd_02_a: "Nuda w latach 2–4 skłania mnie do pogoni za szybkimi narracjami",
          hd_02_b: "Ignorowanie rocznych opłat (1,5%+), bo w 1. roku wydają się małe",
          hd_02_c: "Żadne — automatyzuję rdzeń i zamykam spekulacje w sztywnym limicie",
        },
      },
      hd_03: {
        axisLabel: "Hiperboliczne Dyskontowanie Czasu",
        scenario:
          "Krótkoterminowy dług na 19% rocznie współistnieje z okazją obiecującą 14% rocznie.",
        prompt: "Które działanie ma priorytet matematyczny?",
        options: {
          hd_03_a: "Spłacać minimum długu 19%, aby gonić za prognozowanymi 14%",
          hd_03_b: "Podzielić gotówkę 50/50 między spłatę długu i spekulację",
          hd_03_c: "Natychmiast spłacić pewną ujemną marżę 19% po zabezpieczeniu minimum płynności",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodyczność i Nieliniowa Ruina",
        coreMechanism:
          "Pojedynczy inwestor przechodzi jedną sekwencyjną ścieżkę w czasie, a nie średnią 1000 równoległych światów. Strategia o +15% wartości oczekiwanej i 5% szansy bankructwa rocznie dąży do zera.",
        failureMode:
          "Używanie średnich branżowych lub testów z dźwignią do uzasadniania wielkości narażającej na margin call.",
        tacticalProtocol:
          "Ogranicz maksymalną stratę na tezę tak, by najgorszy stres zostawił >= 12 miesięcy płynności operacyjnej.",
      },
      fractional_kelly: {
        title: "Ułamkowe Pozycjonowanie Kelly'ego",
        coreMechanism:
          "Pełny Kelly maksymalizuje wzrost tylko przy zerowym błędzie estymacji. Połowa Kelly'ego daje 75% tempa wzrostu przy spadku wariancji o 50%.",
        failureMode:
          "Przeszacowanie szans wygranej podczas hossy i przekroczenie szczytu krzywej, gdzie większa stawka niszczy kapitał.",
        tacticalProtocol:
          "Nigdy nie przekraczaj 0,50x implikowanego Kelly'ego. Obniżaj estymowaną szansę o 25% przy korelacji > 0,60.",
      },
      prospect_asymmetry: {
        title: "Teoria Perspektywy i Asymetria Dyspozycji",
        coreMechanism:
          "Ból ze straty jest ~2,25x silniejszy niż radość z równego zysku, co skłania do wczesnej sprzedaży zwycięzców i trzymania przegranych.",
        failureMode:
          "Portfel staje się zbiorem słabych pozycji, a najlepsze silniki procentu składanego są przedwcześnie przycinane.",
        tacticalProtocol:
          "Codziennie oceniaj każdą pozycję tak, jakbyś wchodził w nią dziś za nową gotówkę. Historyczna cena nie ma znaczenia.",
      },
      base_rate_neglect: {
        title: "Perspektywa Zewnętrzna i Stopa Bazowa",
        coreMechanism:
          "Decydenci tworzą barwne narracje wewnętrzne, pomijając statystyczną stopę sukcesu podobnych przedsięwzięć w historii.",
        failureMode:
          "Przypisanie 70% szans wczesnemu projektowi, gdy klasa referencyjna odnosi sukces w mniej niż 15% przypadków.",
        tacticalProtocol:
          "Wymagaj pola stopy bazowej klasy referencyjnej w każdym wpisie Pre-Mortem przed obliczeniem wartości oczekiwanej.",
      },
      convexity_concavity: {
        title: "Wypukłość Wypłat vs. Wklęsłość Krótkiej Zmienności",
        coreMechanism:
          "Struktury wypukłe ograniczają straty przy nieograniczonym potencjale wzrostu. Wklęsłe wypłacają stabilne premie do chwili, gdy jedno zdarzenie skrajne wymazuje lata zysków.",
        failureMode:
          "Mylenie niskiej zmienności historycznej lub wysokiego Sharpe'a w spokojnych czasach z niskim ryzykiem.",
        tacticalProtocol:
          "Weryfikuj aktywa dochodowe pod kątem ukrytej sprzedaży opcji put, blokad płynności czy klauzul umownych.",
      },
      minsky_instability: {
        title: "Cykl Niestabilności Finansowej Minsky'ego",
        coreMechanism:
          "Długa stabilność makro skłania do obniżania marginesów bezpieczeństwa i przechodzenia od finansowania zabezpieczonego do spekulacyjnego i Ponzi.",
        failureMode:
          "Założenie ciągłej dostępności kredytu podczas szoków stóp procentowych, co więzi zmienny dług przy spadku zabezpieczeń.",
        tacticalProtocol:
          "Testuj pokrycie obsługi długu osobistego i firmowego na szok +350 pb na stopach zmiennych.",
      },
      liquidity_spirals: {
        title: "Spirala Zabezpieczeń i Redukcji Drugiego Rzędu",
        coreMechanism:
          "W stresie systemowym korelacje zbliżają się do 1,0 nie przez fundamenty, lecz przez sprzedaż wszystkiego co płynne na pokrycie depozytów.",
        failureMode:
          "Poleganie na rzekomo 'nieskorelowanych' ryzykownych aktywach jako rezerwie awaryjnej.",
        tacticalProtocol:
          "Izoluj płynność przetrwania wyłącznie w krótkoterminowych bonach skarbowych lub gwarantowanej gotówce.",
      },
      hyperbolic_drag: {
        title: "Erozja Hiperbolicznej Preferencji Czasowej",
        coreMechanism:
          "Ludzkie dyskonto gwałtownie spada między 'teraz' a 'za miesiąc', wyjaśniając rozpad planów 20-letnich w 3. roku.",
        failureMode:
          "Poświęcanie wysokiego IRR dla natychmiastowej satysfakcji, inflacji kosztów stałych lub wycieku opłat.",
        tacticalProtocol:
          "Ustal reguły rebalansowania z góry i wprowadź 72-godzinny okres karencji przed zmianą długoterminowej alokacji.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "Spirala Redukcji Repo 2008 i Zanik Finansowania Hurtowego",
        era: "2007–2009",
        executiveAbstract:
          "Jak jednodniowe redukcje wyceny zabezpieczeń wzrosły z 0–2% do ponad 45%, zamieniając wypłacalne bilanse w przymusowych sprzedawców w 72 godziny.",
        metricLabels: [
          "Skok Redukcji Tri-Party",
          "Spadek S&P 500 od Szczytu",
          "Rozszerzenie Spreadów (HY)",
          "Korelacja Między Aktywami",
        ],
        metricValues: ["2% -> 45%", "-56,8%", "+1 680 pb", "0,89"],
        mechanicsBreakdown: [
          "Niedopasowanie terminów: krótkie zobowiązania jednodniowe finansowały złożone długie zabezpieczenia.",
          "Procykliczność depozytu: spadki cen wywoływały wyższe dyskonta szybciej niż sprzedaż aktywów.",
          "Paraliż decyzyjny: komitety zakotwiczone w starych ratingach zwlekały aż do zaniku popytu.",
        ],
      },
      brief_disposition_retail: {
        title: "Efekt Dyspozycji i Pogoń za Ujemną Gammą w Detalu",
        era: "2020–2022",
        executiveAbstract:
          "Analiza empiryczna pokazująca, jak wczesna realizacja zysków i trzymanie stratnych pozycji tworzy koszt -4,8% rocznie.",
        metricLabels: [
          "Roczny Koszt Timingu",
          "Relacja Czasu Zysk/Strata",
          "Koszt Prowizji i Poślizgu",
          "10-Letnia Luka Procentowa ($100k)",
        ],
        metricValues: ["-4,80% / rok", "0,58x", "-1,95% / rok", "-$91 400"],
        mechanicsBreakdown: [
          "Asymetria awersji do strat pcha do zbierania drobnych +8% przy tolerowaniu -40% obsunięć.",
          "Pęd stadny na szczytach zmienności implikowanej zmusza do drogich zakupów przed powrotem do średniej.",
          "Z góry ustalone progi falsyfikacji obniżyły lewo-ogonową wariancję o ponad 41%.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "Kaskada Depozytów LDI na Giltach UK 2022 i Pułapka Duracji",
        era: "Wrzesień 2022",
        executiveAbstract:
          "Gdy rentowności 'bezpiecznych' obligacji rządowych wzrosły o 130 pb w cztery sesje, fundusze emerytalne LDI natychmiast wyczerpały zabezpieczenia.",
        metricLabels: [
          "Skok Rentowności Gilt 30Y (4 Dni)",
          "Spadek Cen Długich Giltów",
          "Wbudowana Dźwignia LDI",
          "Okno Awaryjnej Płynności",
        ],
        metricValues: ["+132 pb", "-31,4%", "4,0x - 7,0x", "< 48 godz."],
        mechanicsBreakdown: [
          "Okres niskiej zmienności uśpił czujność wobec skrajnej wypukłości 30-letnich obligacji.",
          "Zbiorcze fundusze LDI nie zdołały pozyskać gotówki od sponsorów w 24-godzinnym terminie.",
          "Wywołało to wymuszoną wyprzedaż samego rynku obligacji skarbowych do czasu interwencji banku centralnego.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Przekonanie o Modelach i Ślepota VaR",
        era: "Sierpień–Wrzesień 1998",
        executiveAbstract:
          "Jak dźwignia bilansowa 25:1 zmieniła konwergentny arbitraż statystyczny w kryzys egzystencjalny po niewypłacalności Rosji.",
        metricLabels: [
          "Dźwignia Bilansowa",
          "Dzienny Błąd Modelu VaR",
          "Maksymalne Obsunięcie Kapitału",
          "Nominał Pozabilansowy",
        ],
        metricValues: ["25,4x", "8,3 sigma", "-92,1%", "$1,25T"],
        mechanicsBreakdown: [
          "Gaussowskie modele VaR zakładały stacjonarność kowariancji nawet w skrajnym stresie.",
          "Przepełnione pozycje zmusiły wszystkie konkurencyjne biurka do jednoczesnego zamykania tych samych spreadów.",
          "Dowodzi, że przewaga statystyczna bez bufora wypłacalności jest matematycznie krucha.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Iluzja Nominalna vs. Erozja Siły Nabywczej (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Dekonstrukcja iluzji pieniądza: płaskie nominalne stopy zwrotu przy inflacji 7–11% zniszczyły po cichu ponad 48% realnej siły nabywczej.",
        metricLabels: [
          "Skumulowany Wzrost CPI",
          "Realny Spadek Akcji (1973-74)",
          "Szczytowa Stopa Banku Centralnego",
          "Kompresja Realnej Rentowności",
        ],
        metricValues: ["+104,2%", "-53,6%", "20,0%", "-3,8% śr."],
        mechanicsBreakdown: [
          "Inwestorzy zakotwiczeni w nominalnych saldach nie dostosowali wydatków ani stóp progowych do utraty wartości waluty.",
          "Kompresja mnożników (C/Z z 19x do 7x) przytłoczyła nominalny wzrost zysków firm.",
          "Przepływy o sile cenowej i krótkie papiery zmienne zachowały opcjonalność.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "Odizolować 9-miesięczną poduszkę operacyjną w bonach T-bill",
        assetOrDomain: "Płynność Skarbowa",
        thesis:
          "Blokada krótkiej rentowności skarbowej oddziela budżet domowy od korelacji ze spadkami akcji.",
        falsificationTrigger:
          "Wzrost CPI spycha krótkoterminową rentowność realną poniżej -1,5% bez korekty nominalnej.",
        preMortemScenario:
          "Koszt alternatywny przy wzroście ryzykownych aktywów o +25%, kuszący do przedwczesnego ruszenia rezerwy.",
        postMortemNotes:
          "Utrzymano 100% dyscypliny rezerwy podczas skoku zmienności w IV kwartale.",
      },
      "dec-seed-103": {
        title: "Zredukować koncentrację sektora półprzewodników powyżej 22%",
        assetOrDomain: "Akcje Publiczne",
        thesis:
          "Przywrócenie nieumyślnego dryfu do limitu 12%, aby uniknąć szoku korelacji jednego sektora.",
        falsificationTrigger:
          "Wskaźnik przyszłego EV/EBIT sektora spada poniżej 18x przy rosnących marżach brutto.",
        preMortemScenario:
          "Zredukowana pozycja rośnie po sprzedaży o kolejne +30%, wywołując FOMO przed powrotem.",
      },
      "dec-seed-102": {
        title: "Pogoń za wybiciem high-beta po 3 tygodniach wzrostów",
        assetOrDomain: "Momentum Taktyczne",
        thesis:
          "Wejście w środku rajdu z oczekiwaniem kontynuacji bez skalowania wielkości według ATR.",
        falsificationTrigger:
          "Zamknięcie poniżej 20-dniowego pasma zrealizowanej zmienności.",
        preMortemScenario:
          "Korekta powrotu do średniej zamyka pozycję na -14% w ciągu 9 dni.",
        postMortemNotes:
          "Wyzwolono próg falsyfikacji po 6 sesjach. Wyjście mechaniczne według reguły Pre-Mortem ograniczyło stratę.",
      },
      "dec-seed-101": {
        title: "Spłacić zmienną linię kredytową 11,4% przed nakładami capex",
        assetOrDomain: "Zarządzanie Pasywami",
        thesis:
          "Gwarantowana bezryzykowna stopa 11,4% przewyższa niepewną premię za ryzyko akcji.",
        falsificationTrigger:
          "Dostępność refinansowania poniżej 4,5% stałego oprocentowania rocznego.",
        preMortemScenario:
          "Chwilowy spadek płynności przy zejściu rezerwy gotówki poniżej 5 miesięcy wydatków.",
      },
    },
  },
  bn: {
    regimes: {
      baseline_expansion: {
        name: "সুশৃঙ্খল মূল্যস্ফীতি-হ্রাস ভিত্তিরেখা",
        summary:
          "নিয়ন্ত্রিত মুদ্রাস্ফীতি, স্থিতিশীল ঋণ সরবরাহ এবং পদ্ধতিগত ঋণ-সংকোচন ছাড়াই মাঝারি শেয়ার বাজার অস্থিরতা।",
        historicalAnalogue: "২০১৭ কম-অস্থিরতা সম্প্রসারণ",
      },
      stagflation_squeeze: {
        name: "স্ট্যাগফ্লেশন মার্জিন সংকোচন",
        summary:
          "দীর্ঘস্থায়ী ব্যয়জনিত মুদ্রাস্ফীতি প্রকৃত ক্রয়ক্ষমতা ক্ষয় করে যখন কেন্দ্রীয় ব্যাংক কঠোর সুদের হার বজায় রাখে।",
        historicalAnalogue: "১৯৭৩–১৯৭৪ / ২০২২ বন্ড-শেয়ার দ্বৈত পতন",
      },
      credit_crunch_tail: {
        name: "পদ্ধতিগত ঋণ সংকট ও ডিলিভারেজিং",
        summary:
          "আন্তঃব্যাংক অর্থায়ন স্থবির হয়ে পড়ে, ক্রেডিট স্প্রেড তীব্রভাবে বাড়ে, অতরল সম্পদে বড় ছাড় পড়ে এবং কর্মসংস্থান সংকুচিত হয়।",
        historicalAnalogue: "২০০৮ Q4 রেপো ও জামানত ঘূর্ণি",
      },
      sovereign_yield_shock: {
        name: "সার্বভৌম বন্ড ইল্ড ও সুদের হার ধাক্কা",
        summary:
          "দীর্ঘমেয়াদী সরকারি বন্ডের ইল্ড দ্রুত বেড়ে দীর্ঘ-মেয়াদী পোর্টফোলিও এবং ভাসমান-সুদের ঋণগ্রহীতাদের একসঙ্গে আঘাত করে।",
        historicalAnalogue: "১৯৯৪ বন্ড ধস / ২০২২ যুক্তরাজ্য LDI সংকট",
      },
      deflationary_shock: {
        name: "তীব্র চাহিদা ধাক্কা ও তারল্য স্থবিরতা",
        summary:
          "হঠাৎ নগদ প্রবাহ ব্যাহত হওয়ায় লিভারেজযুক্ত পরিচালকেরা চাপে পড়ে উৎপাদনশীল সম্পদ পানির দামে বিক্রি করতে বাধ্য হয়।",
        historicalAnalogue: "মার্চ ২০২০ নগদ সংকট",
      },
    },
    questions: {
      la_01: {
        axisLabel: "ক্ষতি বিমুখতা ও পতন অসামঞ্জস্য",
        scenario:
          "ত্রৈমাসিক আয়ের লক্ষ্যমাত্রা পূরণে ব্যর্থ হওয়ায় একটি মূল অবস্থান ২২% কমে যায়, তবে আপনার ৫-বছরের নগদ প্রবাহ থিসিস অটুট রয়েছে।",
        prompt: "পরবর্তী ৪৮ ঘণ্টায় আপনি কীভাবে মূলধন বরাদ্দ কার্যকর করবেন?",
        options: {
          la_01_a: "মানসিক যন্ত্রণা থামাতে সম্পূর্ণ অবস্থান অবিলম্বে বিক্রি করে দিন",
          la_01_b: "কোনো পদক্ষেপ না নিয়ে প্রতি ১৫ মিনিট পরপর মূল্য দেখুন",
          la_01_c: "পরিমাণ বাড়ানো বা কমানোর আগে মিথ্যা-প্রমাণীকরণ মানদণ্ড পুনরায় যাচাই করুন",
        },
      },
      la_02: {
        axisLabel: "ক্ষতি বিমুখতা ও পতন অসামঞ্জস্য",
        scenario:
          "আপনার দুটি অবস্থান আছে: সম্পদ A +৩৮% লাভে এবং সম্পদ B -২৯% লোকসানে। জরুরি ভিত্তিতে $১৫,০০০ নগদ সংগ্রহ করতে হবে।",
        prompt: "নতুন মৌলিক তথ্য ছাড়া আপনি কোন অবস্থানটি বিক্রি করবেন?",
        options: {
          la_02_a: "'নিশ্চিত লাভ' আটকে রাখতে শুধুমাত্র সম্পদ A বিক্রি করুন",
          la_02_b: "ভবিষ্যৎ প্রত্যাশিত মূল্য বিবেচনা না করে A ও B উভয়ের অর্ধেক বিক্রি করুন",
          la_02_c: "পূর্বের ক্রয়মূল্য উপেক্ষা করে ভবিষ্যৎ প্রত্যাশিত আয় ও কর-ব্যয় অনুযায়ী সাজান",
        },
      },
      la_03: {
        axisLabel: "ক্ষতি বিমুখতা ও পতন অসামঞ্জস্য",
        scenario:
          "একটি মুদ্রা-নিক্ষেপ বিনিয়োগ হেড উঠলে +১৫০% লাভ এবং টেইল উঠলে -৫০% ক্ষতি দেয় (ধনাত্মক প্রত্যাশিত মান = +৫০%)।",
        prompt: "পোর্টফোলিওর ৩% আকারে আপনি পুনরাবৃত্ত স্বাধীন বাজি কীভাবে পরিচালনা করবেন?",
        options: {
          la_03_a: "বাজি প্রত্যাখ্যান করুন কারণ ৫০% হারানোর কষ্ট ১৫০% জেতার আনন্দের চেয়ে বেশি",
          la_03_b: "একবার অংশ নিন এবং প্রথম নিক্ষেপে হারলে থেমে যান",
          la_03_c: "ভগ্নাংশ কেলি সাইজিং ব্যবহার করে প্রতিটি চেষ্টায় পদ্ধতিগতভাবে অংশ নিন",
        },
      },
      hb_01: {
        axisLabel: "সাম্প্রতিক পক্ষপাত ও দলগত সংক্রমণ",
        scenario:
          "একটি সম্পদ শ্রেণি টানা ৩ বছর ধরে বার্ষিক +৪২% চক্রবৃদ্ধি দিয়েছে এবং মূলধারার গণমাধ্যম দখল করে আছে।",
        prompt: "সাম্প্রতিক ফলাফল আপনার বরাদ্দ মডেলে কীভাবে প্রভাব ফেলে?",
        options: {
          hb_01_a: "বড় সুযোগ মিস না করতে আক্রমণাত্মকভাবে ওজন বাড়িয়ে দিন",
          hb_01_b: "অন্যদের তুলনায় পিছিয়ে না পড়তে সর্বসম্মত বেঞ্চমার্ক ওজনের সমান রাখুন",
          hb_01_c: "মূল্যায়ন গুণক সম্প্রসারণ এবং নিহিত ভবিষ্যৎ IRR মূল্যায়ন করুন",
        },
      },
      hb_02: {
        axisLabel: "সাম্প্রতিক পক্ষপাত ও দলগত সংক্রমণ",
        scenario:
          "তিনজন সম্মানিত সামষ্টিক বিশ্লেষক একই সঙ্গে ৬০ দিনের মধ্যে পদ্ধতিগত বাজার ধসের পূর্বাভাস দিয়েছেন।",
        prompt: "আপনার পূর্ব-পরিকল্পিত পোর্টফোলিও পুনঃভারসাম্য সময়সূচীর কী হবে?",
        options: {
          hb_02_a: "সর্বসম্মতি আবার ইতিবাচক না হওয়া পর্যন্ত অবিলম্বে ৮০% নগদে নিয়ে যান",
          hb_02_b: "'স্পষ্টতা' পাওয়ার অপেক্ষায় নিয়মিত অবদান সাময়িকভাবে বন্ধ রাখুন",
          hb_02_c: "প্রথমে সচ্ছলতা রানওয়ে যাচাই করুন, তারপর যান্ত্রিক পুনঃভারসাম্য ব্যান্ড মেনে চলুন",
        },
      },
      hb_03: {
        axisLabel: "সাম্প্রতিক পক্ষপাত ও দলগত সংক্রমণ",
        scenario:
          "সঠিক চেকলিস্ট অনুসরণ করা সত্ত্বেও আপনার সর্বশেষ টানা ৪টি সিদ্ধান্ত ছোট ক্ষতির মাধ্যমে শেষ হয়েছে।",
        prompt: "৫ নম্বর সিদ্ধান্তে আপনি কীভাবে ঝুঁকি নিয়ম সমন্বয় করবেন?",
        options: {
          hb_03_a: "ব্যবস্থা ত্যাগ করে গত মাসে সেরা ফল দেওয়া কৌশল গ্রহণ করুন",
          hb_03_b: "৪টি ক্ষতি দ্রুত পুষিয়ে নিতে অবস্থানের আকার দ্বিগুণ করুন",
          hb_03_c: "প্যারামিটার পরিবর্তনের আগে প্রত্যাশিত বিচ্যুতির বিপরীতে নমুনার আকার যাচাই করুন",
        },
      },
      oc_01: {
        axisLabel: "অতি-আত্মবিশ্বাস ও ক্যালিব্রেশন",
        scenario:
          "আপনি একটি উচ্চ-আত্মবিশ্বাসী কেন্দ্রীভূত অবস্থানের আকার নির্ধারণ করছেন যেখানে আপনার তথ্যগত সুবিধা আছে বলে মনে করেন।",
        prompt: "আপনার মূল দৃশ্যকল্পের ফলাফলে আপনি কোন আত্মবিশ্বাস সীমা নির্ধারণ করেন?",
        options: {
          oc_01_a: "সংকীর্ণ সীমা (+/- ৫%), তরল নিট সম্পদের ৩৫% বরাদ্দ করে",
          oc_01_b: "অনানুষ্ঠানিক মানসিক স্টপ-লস সহ মাঝারি সীমা (+/- ১৫%)",
          oc_01_c: "সর্বোচ্চ-ক্ষতি সীমা এবং প্রি-মর্টেম ট্রিগার সহ প্রশস্ত ৯০% আত্মবিশ্বাস সীমা",
        },
      },
      oc_02: {
        axisLabel: "অতি-আত্মবিশ্বাস ও ক্যালিব্রেশন",
        scenario:
          "গত এক বছরে ব্যাপক তারল্য সম্প্রসারণের মধ্যে একটি কেন্দ্রীভূত পোর্টফোলিও অবস্থান +৬৮% লাভ করেছে।",
        prompt: "এই আয়ের মূল চালক হিসেবে আপনি কাকে কৃতিত্ব দেবেন?",
        options: {
          oc_02_a: "উৎকৃষ্ট থিসিস নির্বাচন এবং বিশ্লেষণী দক্ষতা; লিভারেজ বাড়ান",
          oc_02_b: "মূলত দক্ষতা এবং সামান্য বাজার সহায়তা; কেন্দ্রীকরণ সীমাহীন রাখুন",
          oc_02_c: "বাজার বিটা বনাম স্বতন্ত্র আলফা পৃথক করুন এবং ঝুঁকি বাজেটে পুনঃভারসাম্য করুন",
        },
      },
      oc_03: {
        axisLabel: "অতি-আত্মবিশ্বাস ও ক্যালিব্রেশন",
        scenario:
          "একটি অতরল বেসরকারি চুক্তিতে মূলধন দেওয়ার আগে শুধুমাত্র আশাবাদী বৃদ্ধির পূর্বাভাস দেওয়া হয়েছে।",
        prompt: "আপনার প্রথম বিশ্লেষণমূলক পদক্ষেপ কী?",
        options: {
          oc_03_a: "প্রস্তাবকের ভিত্তি IRR মেনে নিয়ে সুযোগ বন্ধ হওয়ার আগেই বিনিয়োগ করুন",
          oc_03_b: "সাধারণ নিয়ম হিসেবে প্রস্তাবিত IRR ২০% কমিয়ে ধরুন",
          oc_03_c: "ঐতিহাসিক ব্যর্থতার ভিত্তিহার পরিসংখ্যান ব্যবহার করে স্পষ্ট প্রি-মর্টেম চালান",
        },
      },
      hd_01: {
        axisLabel: "হাইপারবলিক সময় অগ্রাধিকার",
        scenario:
          "মাত্র ৩ মাসের জরুরি তহবিল থাকা অবস্থায় আপনি $২৫,০০০ অপ্রত্যাশিত বোনাস পেয়েছেন।",
        prompt: "আপনি কীভাবে এই অপ্রত্যাশিত অর্থ বরাদ্দ করবেন?",
        options: {
          hd_01_a: "অবিলম্বে মাসিক স্থায়ী জীবনযাত্রার খরচ বাড়িয়ে দিন",
          hd_01_b: "দ্রুত গুণিতক বৃদ্ধির জন্য ১০০% উচ্চ-অস্থিরতার ফটকা সম্পদে লাগান",
          hd_01_c: "প্রথমে ৬-মাসের ট্রেজারি বিল সুরক্ষা স্তর পূরণ করুন, তারপর উদ্বৃত্ত যান্ত্রিকভাবে বিনিয়োগ করুন",
        },
      },
      hd_02: {
        axisLabel: "হাইপারবলিক সময় অগ্রাধিকার",
        scenario:
          "দুটি কাঠামোর তুলনা করুন: বিকল্প X ১২ মাসে ১০০% দেয়; বিকল্প Y ১৫ বছর ধরে নীরবে ১১% চক্রবৃদ্ধি হয়।",
        prompt: "কোন ঘর্ষণটি প্রায়শই আপনার দীর্ঘমেয়াদী চক্রবৃদ্ধি পরিকল্পনা ভেঙে দেয়?",
        options: {
          hd_02_a: "২–৪ বছরের একঘেয়েমি আমাকে দ্রুতগতির আখ্যানের দিকে ঘুরিয়ে দেয়",
          hd_02_b: "বার্ষিক ফি (১.৫%+) উপেক্ষা করা কারণ প্রথম বছরের বিবরণীতে এটি ছোট দেখায়",
          hd_02_c: "কোনোটিই নয় — আমি মূল চক্রবৃদ্ধি স্বয়ংক্রিয় করি এবং ফটকা অংশ সীমাবদ্ধ রাখি",
        },
      },
      hd_03: {
        axisLabel: "হাইপারবলিক সময় অগ্রাধিকার",
        scenario:
          "১৯% বার্ষিক সুদে স্বল্পমেয়াদী ঋণ এবং ১৪% বার্ষিক প্রত্যাশিত আয়ের একটি সুযোগ পাশাপাশি রয়েছে।",
        prompt: "দায় বনাম সম্পদের মধ্যে কোন পদক্ষেপটি গাণিতিক অগ্রাধিকার পায়?",
        options: {
          hd_03_a: "১৪% আয়ের পেছনে ছুটতে ১৯% ঋণের কেবল ন্যূনতম কিস্তি পরিশোধ করুন",
          hd_03_b: "ঋণ শোধ এবং ফটকা সুযোগের মধ্যে নগদ ৫০/৫০ ভাগ করুন",
          hd_03_c: "ন্যূনতম তারল্য নিশ্চিত করার পর নিশ্চিত ১৯% নেতিবাচক ক্যারি অবিলম্বে শোধ করুন",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "এরগোডিসিটি ও অরৈখিক ধ্বংস",
        coreMechanism:
          "একজন ব্যক্তি বিনিয়োগকারী ১,০০০ সমান্তরাল মহাবিশ্বের গড় নয়, বরং একটি ক্রমিক সময়-পথ অতিক্রম করেন। +১৫% প্রত্যাশিত আয় কিন্তু বার্ষিক ৫% দেউলিয়াত্বের ঝুঁকি থাকা কৌশল নিশ্চিতভাবে শূন্যে নেমে যায়।",
        failureMode:
          "মার্জিন কল বা বাধ্যতামূলক বিক্রয়ের ঝুঁকি তৈরি করা অবস্থানের আকারকে খাতের গড় বা লিভারেজ ব্যাকটেস্ট দিয়ে সমর্থন করা।",
        tacticalProtocol:
          "প্রতি থিসিসে সর্বোচ্চ ক্ষতি সীমাবদ্ধ করুন যাতে সবচেয়ে খারাপ চাপের পরিস্থিতিতেও অন্তত ১২ মাসের তরল রানওয়ে অক্ষত থাকে।",
      },
      fractional_kelly: {
        title: "ভগ্নাংশ কেলি অবস্থান নির্ধারণ",
        coreMechanism:
          "পূর্ণ কেলি কেবল ত্রুটিহীন সুবিধার ক্ষেত্রে জ্যামিতিক বৃদ্ধি সর্বোচ্চ করে। অর্ধেক কেলি বিচ্যুতি ৫০% কমিয়ে ৭৫% বৃদ্ধির হার ধরে রাখে।",
        failureMode:
          "বুল মার্কেটে জয়ের সম্ভাবনা বেশি ধরা, যার ফলে বক্ররেখার চূড়ার ওপারে বাজি ধরে সম্পদ ধ্বংস হয়।",
        tacticalProtocol:
          "কখনোই নিহিত কেলির ০.৫০ গুণের বেশি নেবেন না। পারস্পরিক সম্পর্ক ০.৬০ ছাড়ালে অনুমিত জয়ের হার ২৫% কমান।",
      },
      prospect_asymmetry: {
        title: "প্রসপেক্ট তত্ত্ব ও নিষ্পত্তি অসামঞ্জস্য",
        coreMechanism:
          "সমপরিমাণ লাভের আনন্দের চেয়ে ক্ষতির কষ্ট ~২.২৫ গুণ বেশি অনুভূত হয়, যা বিজয়ীদের তাড়াতাড়ি বিক্রি করতে এবং ক্ষতিগ্রস্ত সম্পদ ধরে রাখতে প্ররোচিত করে।",
        failureMode:
          "মানসিক স্বস্তির জন্য সেরা চক্রবৃদ্ধি ইঞ্জিনগুলো আগেই কেটে ফেলায় পোর্টফোলিও দুর্বল সম্পদের সংগ্রহে পরিণত হয়।",
        tacticalProtocol:
          "প্রতিদিন প্রতিটি সম্পদ এমনভাবে মূল্যায়ন করুন যেন আজই নতুন নগদে প্রবেশ করছেন। পূর্বের ক্রয়মূল্য অপ্রাসঙ্গিক।",
      },
      base_rate_neglect: {
        title: "বাহ্যিক দৃষ্টিভঙ্গি ও ভিত্তিহার ক্যালিব্রেশন",
        coreMechanism:
          "সিদ্ধান্তগ্রহণকারীরা অনুরূপ ঐতিহাসিক প্রকল্পের পরিসংখ্যানগত ভিত্তিহার উপেক্ষা করে আকর্ষণীয় 'অভ্যন্তরীণ গল্প' তৈরি করেন।",
        failureMode:
          "প্রাথমিক পর্যায়ের প্রকল্পে ৭০% সাফল্যের সম্ভাবনা দেওয়া যখন এর বাস্তব রেফারেন্স শ্রেণি ১৫%-এর কম সফল হয়।",
        tacticalProtocol:
          "প্রত্যাশিত মান গণনার আগে প্রতিটি প্রি-মর্টেম এন্ট্রিতে রেফারেন্স-শ্রেণির ভিত্তিহার ঘর বাধ্যতামূলক করুন।",
      },
      convexity_concavity: {
        title: "পে-অফ উত্তলতা বনাম স্বল্প-অস্থিরতা অবতলতা",
        coreMechanism:
          "উত্তল কাঠামো ক্ষতি সীমাবদ্ধ রেখে অস্থিরতা বাড়লে সীমাহীন ঊর্ধ্বগতি ধরে রাখে। অবতল কাঠামো ছোট স্থির আয় দিলেও একটি চরম ঘটনা বহু বছরের লাভ মুছে দেয়।",
        failureMode:
          "শান্ত বাজারের কম ঐতিহাসিক অস্থিরতা বা উচ্চ শার্প অনুপাতকে কম কাঠামোগত ঝুঁকি মনে করা।",
        tacticalProtocol:
          "আয়-উৎপাদনকারী সম্পদে লুকানো শর্ট-পুট ঝুঁকি, উত্তোলন সীমা বা চুক্তিভিত্তিক শর্ত যাচাই করুন।",
      },
      minsky_instability: {
        title: "মিনস্কির আর্থিক অস্থিরতা চক্র",
        coreMechanism:
          "দীর্ঘমেয়াদী সামষ্টিক স্থিতিশীলতা ঋণদাতা ও গ্রহীতাদের নিরাপত্তা মার্জিন কমাতে প্ররোচিত করে, যা হেজ অর্থায়ন থেকে ফটকা ও পঞ্জিতে সরে যায়।",
        failureMode:
          "সুদের হারের ধাক্কাতেও ঋণের সহজলভ্যতা বজায় থাকবে ধরে নেওয়া, ফলে জামানত কমলে ভাসমান ঋণ আটকে যায়।",
        tacticalProtocol:
          "+৩৫০ বিপিএস ভাসমান সুদের হার বৃদ্ধির বিপরীতে ব্যক্তিগত ও ব্যবসায়িক ঋণ পরিশোধ সক্ষমতা পরীক্ষা করুন।",
      },
      liquidity_spirals: {
        title: "দ্বিতীয়-স্তরের জামানত ও হেয়ারকাট ঘূর্ণি",
        coreMechanism:
          "পদ্ধতিগত চাপে সম্পদের পারস্পরিক সম্পর্ক ১.০-এ পৌঁছে যায় কারণ ফান্ডগুলো মার্জিন কল মেটাতে সব তরল সম্পদ বিক্রি করে দেয়।",
        failureMode:
          "তীব্র ডিলিভারেজিংয়ের সময় তথাকথিত 'সম্পর্কহীন' ঝুঁকিপূর্ণ সম্পদের ওপর জরুরি তারল্য হিসেবে নির্ভর করা।",
        tacticalProtocol:
          "টিঁকে থাকার তারল্য কেবল স্বল্পমেয়াদী সরকারি বিল বা বীমাকৃত নগদে আলাদা রাখুন; ঝুঁকিপূর্ণ সম্পদে শূন্য জরুরি ক্রেডিট দিন।",
      },
      hyperbolic_drag: {
        title: "হাইপারবলিক সময় অগ্রাধিকার ক্ষয়",
        coreMechanism:
          "'এখন' এবং 'পরের মাসের' মধ্যে মানুষের সময়-ছাড় খাড়াভাবে কমে যায়, যা ব্যাখ্যা করে কেন ২০-বছরের পরিকল্পনা ৩য় বছরেই ভেঙে যায়।",
        failureMode:
          "তাৎক্ষণিক তৃপ্তি, জীবনযাত্রার ব্যয় বৃদ্ধি বা দীর্ঘস্থায়ী ফি ক্ষয়ের জন্য উচ্চ-IRR চক্রবৃদ্ধি পথ ত্যাগ করা।",
        tacticalProtocol:
          "পুনঃভারসাম্যের নিয়ম আগে থেকে নির্ধারণ করুন এবং দীর্ঘমেয়াদী বরাদ্দ পরিবর্তনের আগে খতিয়ানে ৭২-ঘণ্টার বিরতি বাধ্যতামূলক করুন।",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "২০০৮ রেপো হেয়ারকাট ঘূর্ণি ও পাইকারি অর্থায়নের বাষ্পীভবন",
        era: "২০০৭–২০০৯",
        executiveAbstract:
          "কীভাবে রাতারাতি জামানতের হেয়ারকাট ০–২% থেকে ৪৫%+-এ লাফিয়ে উঠে সচ্ছল প্রতিষ্ঠানগুলোকেও ৭২ ঘণ্টার মধ্যে বাধ্যতামূলক বিক্রেতায় পরিণত করেছিল।",
        metricLabels: [
          "ট্রাই-পার্টি হেয়ারকাট উল্লম্ফন",
          "S&P 500 শীর্ষ-থেকে-তল পতন",
          "ক্রেডিট স্প্রেড প্রসারণ (HY)",
          "আন্তঃসম্পদ পারস্পরিক সম্পর্ক",
        ],
        metricValues: ["২% -> ৪৫%", "-৫৬.৮%", "+১,৬৮০ bps", "০.৮৯"],
        mechanicsBreakdown: [
          "মেয়াদের অসামঞ্জস্য: স্বল্পমেয়াদী রাতারাতি দায় দিয়ে দীর্ঘমেয়াদী জটিল জামানত অর্থায়ন করা হয়েছিল।",
          "মার্জিন প্রো-সাইক্লিক্যালিটি: বাজারমূল্য কমে যাওয়ায় উচ্চতর হেয়ারকাট আরোপিত হয়ে মূলধন ঘাটতি বেড়ে যায়।",
          "আচরণগত স্থবিরতা: কমিটিগুলো পুরোনো রেটিংয়ে আটকে থেকে তারল্য উধাও হওয়া পর্যন্ত ক্ষতি স্বীকারে দেরি করে।",
        ],
      },
      brief_disposition_retail: {
        title: "খুচরা অর্ডার প্রবাহে নিষ্পত্তি প্রভাব ও নেগেটিভ-গামা ধাওয়া",
        era: "২০২০–২০২২",
        executiveAbstract:
          "খুচরা ট্রেডিং গোষ্ঠীর বাস্তব বিশ্লেষণে দেখা যায় দ্রুত মুনাফা তোলা এবং লোকসানি অবস্থান ধরে রাখা বার্ষিক -৪.৮% আচরণগত ক্ষয় সৃষ্টি করে।",
        metricLabels: [
          "বার্ষিক টাইমিং ক্ষয়",
          "বিজয়ী বনাম পরাজিত ধারণ অনুপাত",
          "টার্নওভার ফি ও স্লিপেজ ক্ষয়",
          "১০-বছরের চক্রবৃদ্ধি ব্যবধান ($100k)",
        ],
        metricValues: ["-৪.৮০% / বছর", "০.৫৮x", "-১.৯৫% / বছর", "-$৯১,৪০০"],
        mechanicsBreakdown: [
          "ক্ষতি-বিমুখতা অসামঞ্জস্য মানসিক স্বস্তির জন্য +৮% লাভে বিক্রি করায় কিন্তু -৪০% ক্ষতি পুষে রাখে।",
          "নিহিত অস্থিরতার শীর্ষে দলগত কেনাকাটা মানুষকে অস্থিরতা কমার ঠিক আগে ব্যয়বহুল উত্তলতা কিনতে বাধ্য করে।",
          "পূর্ব-নির্ধারিত মিথ্যা-প্রমাণীকরণ ট্রিগার সুশৃঙ্খল গোষ্ঠীতে বাম-লেজ বিচ্যুতি ৪১%-এর বেশি কমিয়েছে।",
        ],
      },
      brief_uk_ldi_2022: {
        title: "২০২২ যুক্তরাজ্য গিল্ট LDI মার্জিন ক্যাসকেড ও মেয়াদ উত্তলতা ফাঁদ",
        era: "সেপ্টেম্বর ২০২২",
        executiveAbstract:
          "যখন 'ঝুঁকিমুক্ত' সরকারি বন্ডের ইল্ড চার সেশনে ১৩০ বেসিস পয়েন্ট বেড়ে যায়, তখন লিভারেজযুক্ত LDI পেনশন তহবিলগুলোর জামানত তাৎক্ষণিক ফুরিয়ে যায়।",
        metricLabels: [
          "৩০-বছর গিল্ট ইল্ড উল্লম্ফন (৪ দিন)",
          "দীর্ঘমেয়াদী গিল্ট মূল্য পতন",
          "অন্তর্নিহিত LDI লিভারেজ",
          "জরুরি তারল্য সময়সীমা",
        ],
        metricValues: ["+১৩২ bps", "-৩১.৪%", "৪.০x - ৭.০x", "< ৪৮ ঘণ্টা"],
        mechanicsBreakdown: [
          "কম-অস্থিরতার পরিবেশ ট্রাস্টিদের চরম উত্তলতা থাকা সত্ত্বেও ৩০-বছরের বন্ডকে কম-ঝুঁকি ভাবতে বাধ্য করে।",
          "সম্মিলিত LDI তহবিলগুলো ২৪-ঘণ্টার মার্জিন সময়সীমার মধ্যে কর্পোরেট স্পনসরদের কাছ থেকে নগদ আনতে পারেনি।",
          "কেন্দ্রীয় ব্যাংকের হস্তক্ষেপ পর্যন্ত মূল সরকারি বন্ড বাজারেই বাধ্যতামূলক বিক্রি শুরু হয়।",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM ১৯৯৮: মডেলের অতি-আত্মবিশ্বাস ও ভ্যালু-অ্যাট-রিস্ক অন্ধতা",
        era: "আগস্ট–সেপ্টেম্বর ১৯৯৮",
        executiveAbstract:
          "রাশিয়ার খেলাপির পর নিরাপদ আশ্রয়ে ধাবমান বাজারে ২৫:১ ব্যালेंस-শিট লিভারেজ কীভাবে পরিসংখ্যানগত আরবিট্রাজকে অস্তিত্বের সংকটে রূপ দেয়।",
        metricLabels: [
          "ব্যালেন্স শিটের লিভারেজ",
          "VaR মডেলের দৈনিক ত্রুটি",
          "সর্বোচ্চ ইক্যুইটি পতন",
          "অফ-ব্যালেন্স নোশনাল",
        ],
        metricValues: ["২৫.৪x", "৮.৩ সিগমা", "-৯২.১%", "$১.২৫T"],
        mechanicsBreakdown: [
          "গাউসিয়ান VaR মডেল ধরে নিয়েছিল বাজারের চরম চাপেও ঐতিহাসিক সহ-বিচ্যুতি স্থির থাকবে।",
          "ভিড়যুক্ত একই অবস্থানের কারণে প্রতিদ্বন্দ্বী সব ডেস্ক একযোগে অভিন্ন স্প্রেড বিক্রি করতে বাধ্য হয়।",
          "প্রমাণ করে কেন সচ্ছলতা রানওয়ে ছাড়া পরিসংখ্যানগত সুবিধা গাণিতিকভাবে ভঙ্গুর।",
        ],
      },
      brief_1970s_stagflation: {
        title: "নামমাত্র ভ্রম বনাম প্রকৃত ক্রয়ক্ষমতা ক্ষয় (১৯৭৩–১৯৮১)",
        era: "১৯৭৩–১৯৮১",
        executiveAbstract:
          "অর্থের ভ্রম উন্মোচন: ৭–১১% দীর্ঘস্থায়ী মুদ্রাস্ফীতির সময় স্থির নামমাত্র ইক্যুইটি আয় কীভাবে নীরবে ৪৮%-এর বেশি প্রকৃত ক্রয়ক্ষমতা ধ্বংস করেছিল।",
        metricLabels: [
          "ক্রমবর্ধমান CPI বৃদ্ধি",
          "প্রকৃত ইক্যুইটি পতন (১৯৭৩-৭৪)",
          "সর্বোচ্চ নীতি সুদের হার",
          "প্রকৃত বন্ড ইল্ড সংকোচন",
        ],
        metricValues: ["+১০৪.২%", "-৫৩.৬%", "২০.০%", "-৩.৮% গড়"],
        mechanicsBreakdown: [
          "নামমাত্র হিসাব ব্যালেন্সে আটকে থাকা বিনিয়োগকারীরা মুদ্রার অবমূল্যায়নের সাথে ব্যয় ও লক্ষ্যমাত্রা সমন্বয় করেননি।",
          "মূল্যায়ন গুণক সংকোচন (P/E ১৯x থেকে ৭x-এ নেমে আসা) নামমাত্র মুনাফা বৃদ্ধিকে ছাপিয়ে যায়।",
          "মূল্য-নির্ধারণ ক্ষমতাসম্পন্ন নগদ প্রবাহ এবং স্বল্পমেয়াদী ভাসমান বিল বিকল্প ক্ষমতা রক্ষা করেছিল।",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "৯-মাসের ট্রেজারি বিল পরিচালন সুরক্ষা স্তর পৃথক রাখা",
        assetOrDomain: "সার্বভৌম তারল্য",
        thesis:
          "স্বল্পমেয়াদী সরকারি বন্ড ইল্ড লক করলে পারিবারিক রানওয়ে ইক্যুইটি পতনের সহ-সম্পর্ক থেকে বিচ্ছিন্ন থাকে।",
        falsificationTrigger:
          "নামমাত্র বৃদ্ধি ছাড়া প্রকৃত CPI বেড়ে স্বল্পমেয়াদী প্রকৃত ইল্ড -১.৫%-এর নিচে নামলে।",
        preMortemScenario:
          "ঝুঁকিপূর্ণ সম্পদ +২৫% বাড়লে সুযোগ ব্যয়ের কারণে রিজার্ভ আগেভাগে ভাঙার প্রলোভন।",
        postMortemNotes:
          "চতুর্থ প্রান্তিকের অস্থিরতা বৃদ্ধির পুরো সময়জুড়ে ১০০% রিজার্ভ শৃঙ্খলা বজায় ছিল।",
      },
      "dec-seed-103": {
        title: "২২% ওজনের উপরে কেন্দ্রীভূত সেমিকন্ডাক্টর বিটা কমানো",
        assetOrDomain: "পাবলিক ইক্যুইটি",
        thesis:
          "একক-খাত সহ-সম্পর্ক ধাক্কা এড়াতে অনিচ্ছাকৃত বিচ্যুতি ১২% সীমায় পুনঃভারসাম্য করা।",
        falsificationTrigger:
          "ক্রমবর্ধমান গ্রস মার্জিন সহ খাতের ফরওয়ার্ড EV/EBIT ১৮x-এর নিচে নামলে।",
        preMortemScenario:
          "কমানো অংশ বিক্রির পর আরও +৩০% বাড়লে FOMO-এর কারণে পুনরায় প্রবেশের প্রবণতা।",
      },
      "dec-seed-102": {
        title: "টানা ৩ সপ্তাহ বৃদ্ধির পর হাই-বিটা ব্রেকআউট তাড়া করা",
        assetOrDomain: "কৌশলগত মোমেন্টাম",
        thesis:
          "ATR অনুযায়ী আকার নির্ধারণ না করেই চলমান ঊর্ধ্বগতির মাঝে ধারাবাহিকতার আশায় প্রবেশ।",
        falsificationTrigger:
          "২০-দিনের প্রকৃত অস্থিরতা ব্যান্ডের নিচে ক্লোজ হলে।",
        preMortemScenario:
          "গড়-প্রত্যাবর্তন পতনে ৯ দিনের মধ্যে -১৪% লোকসানে স্টপ-আউট হওয়া।",
        postMortemNotes:
          "৬ সেশনেই মিথ্যা-প্রমাণীকরণ ট্রিগারে পৌঁছেছে। প্রি-মর্টেম নিয়ম অনুযায়ী যান্ত্রিকভাবে বেরিয়ে ক্ষতি সীমিত করা হয়েছে।",
      },
      "dec-seed-101": {
        title: "মূলধনী ব্যয়ের আগে ১১.৪% ভাসমান ক্রেডিট লাইন নিষ্পত্তি",
        assetOrDomain: "দায় ব্যবস্থাপনা",
        thesis:
          "নিশ্চিত ঝুঁকিমুক্ত ১১.৪% হার অনিশ্চিত ইক্যুইটি ঝুঁকি প্রিমিয়ামের চেয়ে শ্রেয়।",
        falsificationTrigger:
          "৪.৫% স্থির বার্ষিক সুদের নিচে পুনঃঅর্থায়ন পাওয়া গেলে।",
        preMortemScenario:
          "নগদ রিজার্ভ ৫ মাসের ব্যয়ের নিচে নামলে সাময়িক তারল্য হ্রাস।",
      },
    },
  },
};
