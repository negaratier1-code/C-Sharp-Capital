import {
  DecisionLedgerEntry,
  DiagnosticQuestion,
  MacroRegimePreset,
  MentalModelItem,
  ResearchBriefItem,
} from "../types/finance";
import { CONTENT_PACKS_A } from "./packs/contentPacksA";
import { CONTENT_PACKS_B } from "./packs/contentPacksB";
import { CONTENT_PACKS_C } from "./packs/contentPacksC";
import type { ContentLocale, LocalizedDataPack } from "./packs/contentTypes";
import { LanguageCode } from "./translations";

type CoreContentLocale = "id" | "es" | "fr" | "de" | "zh";

const CORE_CONTENT_PACKS: Record<CoreContentLocale, LocalizedDataPack> = {
  id: {
    regimes: {
      baseline_expansion: {
        name: "Baseline Disinflasi Teratur",
        summary:
          "Inflasi terkendali, ketersediaan kredit stabil, dan volatilitas ekuitas moderat tanpa deleveraging sistemik.",
        historicalAnalogue: "Ekspansi Volatilitas Rendah 2017",
      },
      stagflation_squeeze: {
        name: "Kompresi Margin Stagflasi",
        summary:
          "Inflasi biaya persisten menggerus daya beli riil sementara bank sentral menahan suku bunga tetap ketat.",
        historicalAnalogue: "1973-1974 / Penurunan Ganda Obligasi-Ekuitas 2022",
      },
      credit_crunch_tail: {
        name: "Krisis Kredit Sistemik & Deleveraging",
        summary:
          "Pendanaan antarbank membeku, spread kredit melebar tajam, aset tidak likuid terkena haircut besar, dan lapangan kerja menyusut.",
        historicalAnalogue: "Spiral Repo & Jaminan Q4 2008",
      },
      sovereign_yield_shock: {
        name: "Guncangan Imbal Hasil & Suku Bunga Berdaulat",
        summary:
          "Imbal hasil obligasi tenor panjang melonjak cepat, menghukum portofolio berdurasi panjang dan debitur bunga mengambang sekaligus.",
        historicalAnalogue: "Pembantaian Obligasi 1994 / Krisis LDI Gilt UK 2022",
      },
      deflationary_shock: {
        name: "Guncangan Permintaan Akut & Pembekuan Likuiditas",
        summary:
          "Gangguan arus kas mendadak memaksa operator berleverage melikuidasi aset produktif di harga tertekan.",
        historicalAnalogue: "Perebutan Kas Maret 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Keengganan Rugi & Asimetri Penurunan",
        scenario:
          "Sebuah posisi inti turun 22% setelah laporan laba meleset, namun tesis arus kas 5 tahun tetap utuh.",
        prompt: "Bagaimana Anda mengeksekusi alokasi modal dalam 48 jam ke depan?",
        options: {
          la_01_a: "Likuidasi seluruh posisi untuk menghentikan rasa sakit psikologis",
          la_01_b: "Tahan tanpa bertindak sambil memantau harga tiap 15 menit",
          la_01_c: "Audit ulang kriteria falsifikasi sebelum menambah atau mengurangi ukuran posisi",
        },
      },
      la_02: {
        axisLabel: "Keengganan Rugi & Asimetri Penurunan",
        scenario:
          "Anda memegang dua posisi: Aset A naik +38%, Aset B turun -29%. Anda harus menyiapkan $15.000 tunai segera.",
        prompt: "Posisi mana yang Anda likuidasi tanpa data fundamental baru?",
        options: {
          la_02_a: "Jual Aset A saja untuk mengunci 'keuntungan pasti'",
          la_02_b: "Jual setengah dari A dan B tanpa melihat ekspektasi nilai ke depan",
          la_02_c: "Urutkan berdasarkan ekspektasi imbal hasil ke depan dan pajak, abaikan harga beli lama",
        },
      },
      la_03: {
        axisLabel: "Keengganan Rugi & Asimetri Penurunan",
        scenario:
          "Investasi lempar koin menawarkan +150% jika gambar dan -50% jika angka (nilai harapan positif = +50%).",
        prompt: "Pada ukuran 3% portofolio, bagaimana Anda menyikapi taruhan independen berulang?",
        options: {
          la_03_a: "Tolak taruhan karena rugi 50% terasa lebih menyakitkan daripada untung 150%",
          la_03_b: "Ambil sekali, lalu berhenti jika lemparan pertama rugi",
          la_03_c: "Eksekusi secara sistematis berulang kali dengan ukuran fraksional Kelly",
        },
      },
      hb_01: {
        axisLabel: "Bias Keterkinian & Penularan Kawanan",
        scenario:
          "Sebuah kelas aset tumbuh +42% per tahun selama 3 tahun berturut-turut dan mendominasi narasi media arus utama.",
        prompt: "Bagaimana kinerja historis terbaru memengaruhi model alokasi Anda?",
        options: {
          hb_01_a: "Naikkan bobot secara agresif agar tidak tertinggal tren besar",
          hb_01_b: "Samakan bobot dengan konsensus agar tidak tertinggal dari rekan sejawat",
          hb_01_c: "Evaluasi ekspansi kelipatan valuasi dan imbal hasil masa depan tersirat",
        },
      },
      hb_02: {
        axisLabel: "Bias Keterkinian & Penularan Kawanan",
        scenario:
          "Tiga komentator makro ternama serentak memprediksi kejatuhan pasar sistemik dalam 60 hari.",
        prompt: "Apa yang terjadi pada jadwal rebalancing portofolio Anda yang sudah direncanakan?",
        options: {
          hb_02_a: "Pindahkan 80% ke kas seketika sampai konsensus kembali optimistis",
          hb_02_b: "Hentikan setoran berkala sementara menunggu 'kejelasan'",
          hb_02_c: "Verifikasi runway solvabilitas dulu, lalu patuhi pita rebalancing mekanis",
        },
      },
      hb_03: {
        axisLabel: "Bias Keterkinian & Penularan Kawanan",
        scenario:
          "4 transaksi atau keputusan terakhir Anda berakhir rugi kecil meski sudah mengikuti daftar periksa yang sehat.",
        prompt: "Bagaimana Anda menyesuaikan aturan risiko pada keputusan #5?",
        options: {
          hb_03_a: "Tinggalkan sistem dan adopsi strategi apa pun yang unggul bulan lalu",
          hb_03_b: "Gandakan ukuran posisi untuk memulihkan kerugian beruntun dengan cepat",
          hb_03_c: "Audit ukuran sampel terhadap varians ekspektasi sebelum mengubah parameter",
        },
      },
      oc_01: {
        axisLabel: "Kepercayaan Diri Berlebih & Kalibrasi",
        scenario:
          "Anda menentukan ukuran taruhan terkonsentrasi dengan keyakinan tinggi di mana Anda merasa memiliki keunggulan informasi.",
        prompt: "Interval kepercayaan apa yang Anda tetapkan untuk skenario dasar Anda?",
        options: {
          oc_01_a: "Rentang sempit (+/- 5%), mengalokasikan 35% kekayaan bersih likuid",
          oc_01_b: "Rentang moderat (+/- 15%) dengan stop-loss mental informal",
          oc_01_c: "Interval kepercayaan 90% yang lebar dengan batas rugi maksimal dan pemicu pre-mortem",
        },
      },
      oc_02: {
        axisLabel: "Kepercayaan Diri Berlebih & Kalibrasi",
        scenario:
          "Selama setahun terakhir, taruhan portofolio terkonsentrasi naik +68% di tengah ekspansi likuiditas luas.",
        prompt: "Bagaimana Anda mengatribusikan pendorong utama imbal hasil tersebut?",
        options: {
          oc_02_a: "Pilihan tesis unggul dan keahlian analitis; tingkatkan leverage",
          oc_02_b: "Sebagian besar keahlian dengan sedikit bantuan pasar; biarkan konsentrasi tanpa batas",
          oc_02_c: "Urai beta pasar vs alfa spesifik dan rebalance kembali ke anggaran risiko",
        },
      },
      oc_03: {
        axisLabel: "Kepercayaan Diri Berlebih & Kalibrasi",
        scenario:
          "Sebelum menempatkan modal ke kesepakatan privat atau aset tidak likuid, hanya proyeksi kenaikan yang disediakan.",
        prompt: "Apa langkah analitis pertama Anda?",
        options: {
          oc_03_a: "Terima proyeksi IRR sponsor dan berinvestasi sebelum peluang ditutup",
          oc_03_b: "Potong proyeksi IRR sponsor sebesar 20% sebagai aturan praktis",
          oc_03_c: "Jalankan Pre-Mortem eksplisit memakai statistik tingkat kegagalan historis",
        },
      },
      hd_01: {
        axisLabel: "Diskonto Hiperbolik & Preferensi Waktu",
        scenario:
          "Anda menerima bonus tak terduga $25.000 sementara dana darurat Anda baru mencakup 3 bulan.",
        prompt: "Bagaimana Anda mengalokasikan dana kejutan tersebut?",
        options: {
          hd_01_a: "Naikkan komitmen gaya hidup tetap bulanan secara langsung",
          hd_01_b: "Masukkan 100% ke aset spekulatif volatilitas tinggi demi pelipatgandaan cepat",
          hd_01_c: "Penuhi lantai runway T-bill 6 bulan dulu, lalu alokasikan sisanya secara mekanis",
        },
      },
      hd_02: {
        axisLabel: "Diskonto Hiperbolik & Preferensi Waktu",
        scenario:
          "Bandingkan dua struktur: Opsi X memberi 100% dalam 12 bulan; Opsi Y bertumbuh tenang 11% selama 15 tahun.",
        prompt: "Friksi mana yang paling sering mematahkan rencana kompon jangka panjang Anda?",
        options: {
          hd_02_a: "Rasa bosan pada tahun ke-2–4 mendorong saya berpindah ke narasi yang cepat naik",
          hd_02_b: "Mengabaikan biaya tahunan (1,5%+) karena tampak kecil di laporan tahun pertama",
          hd_02_c: "Tidak keduanya — saya mengotomatisasi kompon inti dan membatasi spekulasi di pos terpisah",
        },
      },
      hd_03: {
        axisLabel: "Diskonto Hiperbolik & Preferensi Waktu",
        scenario:
          "Utang jangka pendek berbunga 19% APR berdampingan dengan peluang berproyeksi imbal hasil tahunan 14%.",
        prompt: "Tindakan kewajiban vs aset mana yang memiliki prioritas matematis?",
        options: {
          hd_03_a: "Bayar cicilan minimum utang 19% agar modal tetap mengejar potensi 14%",
          hd_03_b: "Bagi kas 50/50 antara pelunasan utang dan aset spekulatif",
          hd_03_c: "Lunasi carry negatif 19% seketika setelah likuiditas minimum terpenuhi",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodisitas & Kehancuran Non-Linier",
        coreMechanism:
          "Investor individu hanya mengalami satu lintasan waktu berurutan, bukan rata-rata 1.000 alam semesta paralel. Strategi dengan ekspektasi +15% tetapi peluang bangkrut 5% per tahun pasti menuju nol.",
        failureMode:
          "Menggunakan rata-rata industri atau backtest berleverage untuk membenarkan ukuran posisi yang memaparkan neraca pada margin call atau likuidasi paksa.",
        tacticalProtocol:
          "Batasi risiko penurunan satu tesis agar skenario stres terburuk menyisakan minimal 12 bulan runway likuid tetap utuh.",
      },
      fractional_kelly: {
        title: "Ukuran Posisi Kelly Fraksional",
        coreMechanism:
          "Kelly penuh memaksimalkan pertumbuhan geometris hanya jika keunggulan (p) diketahui tanpa galat. Karena parameter dunia nyata bergeser, setengah Kelly meraih 75% laju pertumbuhan sambil memangkas varians 50%.",
        failureMode:
          "Melebih-lebihkan probabilitas menang saat pasar bullish, menyebabkan over-betting melewati puncak kurva di mana ukuran lebih besar justru menurunkan kekayaan.",
        tacticalProtocol:
          "Jangan pernah mengambil ukuran di atas 0,50x Kelly tersirat. Potong estimasi probabilitas menang 25% saat korelasi melebihi 0,60.",
      },
      prospect_asymmetry: {
        title: "Teori Prospek & Asimetri Disposisi",
        coreMechanism:
          "Manusia merasakan sakit sekitar 2,25x lebih besar dari satu unit kerugian dibanding kesenangan dari keuntungan setara. Ini membuat investor menjual pemenang terlalu cepat dan menahan pecundang.",
        failureMode:
          "Portofolio berubah menjadi kumpulan aset berkinerja buruk sementara mesin kompon terbaik dipangkas dini demi kenyamanan psikologis.",
        tacticalProtocol:
          "Evaluasi setiap kepemilikan tiap hari seolah baru masuk dengan kas hari ini. Jika tidak layak dibeli di harga pasar, harga beli lama tidak relevan.",
      },
      base_rate_neglect: {
        title: "Pandangan Luar & Kalibrasi Tingkat Dasar",
        coreMechanism:
          "Pengambil keputusan cenderung membangun narasi 'pandangan dalam' yang meyakinkan sambil mengabaikan kelas referensi statistik dari usaha serupa di masa lalu.",
        failureMode:
          "Memberikan probabilitas sukses 70% pada proyek tahap awal padahal kelas referensi empirisnya berhasil kurang dari 15%.",
        tacticalProtocol:
          "Wajibkan pos tingkat dasar kelas referensi dalam setiap entri Pre-Mortem sebelum menghitung nilai ekspektasi.",
      },
      convexity_concavity: {
        title: "Konveksitas Imbal Hasil vs. Konkavitas Volatilitas Pendek",
        coreMechanism:
          "Struktur konveks membatasi kerugian sambil menjaga potensi kenaikan tak terbatas saat volatilitas tinggi. Struktur konkaf menghasilkan imbal hasil kecil yang stabil sampai satu kejadian ekstrem menghapus keuntungan bertahun-tahun.",
        failureMode:
          "Mengira volatilitas historis rendah atau rasio Sharpe tinggi di pasar tenang berarti risiko struktural rendah.",
        tacticalProtocol:
          "Audit instrumen penghasil imbal hasil untuk mendeteksi eksposur short-put tersembunyi, gerbang likuiditas, atau pemicu kovenan.",
      },
      minsky_instability: {
        title: "Siklus Ketidakstabilan Keuangan Minsky",
        coreMechanism:
          "Stabilitas makro yang berkepanjangan mendorong kreditur dan peminjam memangkas margin pengaman, bergeser dari pembiayaan Hedge ke Spekulatif lalu Ponzi.",
        failureMode:
          "Mengasumsikan ketersediaan kredit historis bertahan saat guncangan suku bunga, membuat kewajiban bunga mengambang terjepit saat nilai jaminan turun.",
        tacticalProtocol:
          "Uji stres rasio cakupan beban utang pribadi dan bisnis terhadap lonjakan suku bunga mengambang +350 bps.",
      },
      liquidity_spirals: {
        title: "Spiral Jaminan Orde Kedua & Haircut",
        coreMechanism:
          "Saat stres sistemik, korelasi aset mendekati 1,0 bukan karena fundamental menyatu, melainkan karena dana multi-aset menjual apa pun yang masih likuid untuk menutup margin call.",
        failureMode:
          "Mengandalkan aset berisiko yang diklaim 'tidak berkorelasi' sebagai cadangan likuiditas darurat saat krisis deleveraging.",
        tacticalProtocol:
          "Pisahkan likuiditas bertahan hidup secara eksklusif ke obligasi negara jangka pendek atau kas terjamin; beri bobot darurat nol untuk aset berisiko.",
      },
      hyperbolic_drag: {
        title: "Erosi Preferensi Waktu Hiperbolik",
        coreMechanism:
          "Diskonto manusia turun drastis antara 'sekarang' dan 'bulan depan', lalu mendatar. Ini menjelaskan mengapa rencana kompon 20 tahun runtuh pada tahun ke-3 saat godaan jangka pendek muncul.",
        failureMode:
          "Mengorbankan lintasan kompon ber-IRR tinggi demi kepuasan instan, inflasi gaya hidup dini, atau kebocoran biaya kronis.",
        tacticalProtocol:
          "Tetapkan aturan rebalancing di awal dan wajibkan jeda 72 jam dalam buku keputusan sebelum mengubah alokasi jangka panjang.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "Spiral Haircut Repo 2008 & Menguapnya Pendanaan Grosir",
        era: "2007–2009",
        executiveAbstract:
          "Bagaimana haircut jaminan semalam melonjak dari 0–2% menjadi 45%+ pada kredit terstruktur, mengubah neraca yang tampak solven menjadi penjual paksa dalam 72 jam.",
        metricLabels: [
          "Pergeseran Haircut Tri-Party",
          "Penurunan Puncak-ke-Dasar S&P 500",
          "Pelebaran Spread Kredit (HY)",
          "Korelasi Lintas Aset",
        ],
        mechanicsBreakdown: [
          "Ketidakcocokan jatuh tempo: kewajiban semalam jangka pendek mendanai jaminan kompleks berdurasi panjang.",
          "Prosiklikalitas margin: penurunan harga pasar memicu haircut lebih tinggi, memperparah defisit modal lebih cepat dari penjualan aset.",
          "Kebekuan perilaku: komite institusional terpaku pada peringkat lama sehingga menunda pengakuan rugi hingga penawaran likuiditas menghilang.",
        ],
      },
      brief_disposition_retail: {
        title: "Efek Disposisi & Pengejaran Gamma Negatif di Aliran Ritel",
        era: "2020–2022",
        executiveAbstract:
          "Analisis empiris kohort ritel yang menunjukkan bagaimana ambil untung terlalu dini dan menahan posisi rugi menciptakan beban perilaku -4,8% per tahun.",
        metricLabels: [
          "Beban Timing Tahunan",
          "Rasio Tahan Pemenang vs Pecundang",
          "Beban Biaya & Slippage",
          "Celah Kompon 10 Tahun ($100k)",
        ],
        metricValues: ["-4.80% / thn", "0.58x", "-1.95% / thn", "-$91,400"],
        mechanicsBreakdown: [
          "Asimetri keengganan rugi mendorong investor memanen profit +8% demi validasi emosional sembari membiarkan rugi -40% memburuk.",
          "Lonjakan perilaku ikut-ikutan saat volatilitas tersirat memuncak membuat peserta membeli konveksitas mahal tepat sebelum volatilitas turun.",
          "Pemicu falsifikasi pra-komitmen memangkas varians ekor kiri lebih dari 41% pada kohort disiplin.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "Kaskade Margin LDI Gilt UK 2022 & Jebakan Konveksitas Durasi",
        era: "September 2022",
        executiveAbstract:
          "Saat imbal hasil obligasi pemerintah 'bebas risiko' melonjak 130 bps dalam empat sesi, dana pensiun LDI berleverage langsung kehabisan jaminan.",
        metricLabels: [
          "Lonjakan Imbal Hasil Gilt 30T (4 Hari)",
          "Penurunan Harga Gilt Panjang",
          "Leverage LDI Tertanam",
          "Jendela Likuiditas Darurat",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 jam"],
        mechanicsBreakdown: [
          "Rezim volatilitas rendah membuat wali amanat menganggap durasi 30 tahun sebagai jaminan berisiko rendah meski konveksitasnya ekstrem.",
          "Dana LDI gabungan kurang cepat memanggil kas tambahan dari sponsor perusahaan dalam tenggat margin 24 jam.",
          "Memicu penjualan paksa pasar obligasi pemerintah itu sendiri hingga intervensi bank sentral menstabilkan penawaran.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Kepercayaan Berlebih Model & Kebutaan Value-at-Risk",
        era: "Agustus–September 1998",
        executiveAbstract:
          "Bagaimana leverage neraca 25:1 mengubah arbitrase statistik konvergen menjadi krisis likuiditas eksistensial saat gagal bayar Rusia memicu pelarian ke aset aman.",
        metricLabels: [
          "Leverage Neraca",
          "Galat Horizon Harian Model VaR",
          "Penurunan Ekuitas Puncak",
          "Nosional di Luar Neraca",
        ],
        mechanicsBreakdown: [
          "Model VaR Gaussian mengasumsikan matriks kovarians historis tetap stasioner di bawah tekanan pasar.",
          "Perdagangan konsensus yang padat membuat semua meja pesaing melikuidasi spread identik secara serentak.",
          "Membuktikan mengapa keunggulan statistik tanpa runway solvabilitas rapuh secara matematis.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Ilusi Nominal vs. Erosi Daya Beli Riil (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Membongkar ilusi uang: mengapa imbal hasil ekuitas nominal yang datar selama inflasi 7–11% diam-diam menghancurkan lebih dari 48% daya beli riil.",
        metricLabels: [
          "Lonjakan CPI Kumulatif",
          "Penurunan Ekuitas Riil (1973-74)",
          "Suku Bunga Kebijakan Puncak",
          "Kompresi Imbal Hasil Obligasi Riil",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "Rata-rata -3.8%"],
        mechanicsBreakdown: [
          "Investor yang terpaku pada saldo nominal gagal menyesuaikan tingkat pengeluaran dan hurdle rate terhadap pelemahan nilai uang.",
          "Kompresi kelipatan valuasi (P/E turun dari 19x ke 7x) mengalahkan pertumbuhan laba perusahaan nominal.",
          "Arus kas dengan kekuatan penetapan harga dan instrumen jangka pendek berbunga mengambang menjaga opsionalitas.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "Amankan lantai operasional 9 bulan pada surat berharga negara jangka pendek",
        assetOrDomain: "Likuiditas Berdaulat",
        thesis:
          "Mengunci imbal hasil negara berdurasi pendek mengisolasi runway rumah tangga dari korelasi penurunan ekuitas.",
        falsificationTrigger:
          "Lonjakan CPI riil menekan imbal hasil riil jangka pendek di bawah -1,5% tanpa kenaikan suku bunga nominal.",
        preMortemScenario:
          "Biaya peluang jika aset berisiko reli +25%, menggoda penarikan dini dari pos cadangan darurat.",
        postMortemNotes:
          "Mempertahankan disiplin cadangan 100% selama lonjakan volatilitas Q4.",
      },
      "dec-seed-103": {
        title: "Pangkas beta semikonduktor terkonsentrasi di atas bobot 22%",
        assetOrDomain: "Ekuitas Publik",
        thesis:
          "Rebalance pergeseran bobot tak disengaja kembali ke batas 12% untuk menghindari guncangan korelasi sektor tunggal.",
        falsificationTrigger:
          "EV/EBIT proyeksi sektor turun di bawah 18x disertai ekspansi margin kotor.",
        preMortemScenario:
          "Eksposur yang dipangkas reli +30% lagi pasca-penjualan, memicu masuk kembali karena FOMO.",
      },
      "dec-seed-102": {
        title: "Mengejar breakout beta tinggi setelah 3 minggu naik berturut-turut",
        assetOrDomain: "Momentum Taktis",
        thesis:
          "Masuk di tengah reli mengharapkan kelanjutan tren tanpa mengukur ukuran posisi terhadap ATR.",
        falsificationTrigger:
          "Penutupan di bawah pita volatilitas terealisasi 20 hari.",
        preMortemScenario:
          "Koreksi mean-reversion memicu stop-loss di -14% dalam 9 hari.",
        postMortemNotes:
          "Menyentuh pemicu falsifikasi dalam 6 sesi. Keluar secara mekanis sesuai aturan pre-mortem, membatasi rugi.",
      },
      "dec-seed-101": {
        title: "Lunasi fasilitas kredit mengambang 11,4% sebelum belanja modal",
        assetOrDomain: "Manajemen Kewajiban",
        thesis:
          "Hurdle rate 11,4% bebas risiko yang terjamin mengungguli premi risiko ekuitas yang tidak pasti.",
        falsificationTrigger:
          "Tersedia pembiayaan ulang dengan suku bunga tetap di bawah 4,5% APR.",
        preMortemScenario:
          "Penurunan likuiditas sementara jika cadangan kas turun di bawah 5 bulan pengeluaran.",
      },
    },
  },
  es: {
    regimes: {
      baseline_expansion: {
        name: "Base Desinflacionaria Ordenada",
        summary:
          "Inflación contenida, disponibilidad crediticia estable y volatilidad moderada sin desapalancamiento sistémico.",
        historicalAnalogue: "Expansión de Baja Volatilidad 2017",
      },
      stagflation_squeeze: {
        name: "Compresión de Márgenes por Estanflación",
        summary:
          "La inflación persistente erosiona el poder adquisitivo real mientras los bancos centrales mantienen tasas restrictivas.",
        historicalAnalogue: "1973-1974 / Caída Dual Bonos-Acciones 2022",
      },
      credit_crunch_tail: {
        name: "Contracción Crediticia Sistémica",
        summary:
          "Se congela el fondeo interbancario, se disparan los diferenciales de crédito y los activos ilíquidos sufren fuertes recortes.",
        historicalAnalogue: "Espiral Repo y Colateral Q4 2008",
      },
      sovereign_yield_shock: {
        name: "Choque de Tasas y Primas Soberanas",
        summary:
          "Los rendimientos soberanos de largo plazo suben con rapidez, castigando carteras de duración larga y deuda variable.",
        historicalAnalogue: "Masacre de Bonos 1994 / Crisis LDI UK 2022",
      },
      deflationary_shock: {
        name: "Choque Agudo de Demanda y Liquidez",
        summary:
          "Una interrupción súbita de ingresos obliga a operadores apalancados a liquidar activos productivos a precios de remate.",
        historicalAnalogue: "Carrera por Liquidez Marzo 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Aversión a Pérdidas y Asimetría",
        scenario:
          "Una posición central cae un 22% tras resultados trimestrales débiles, pero su tesis de flujo de caja a 5 años sigue intacta.",
        prompt: "¿Cómo ejecuta la asignación de capital en las próximas 48 horas?",
        options: {
          la_01_a: "Liquidar toda la posición para detener el dolor psicológico inmediato",
          la_01_b: "Mantener sin actuar mientras revisa el precio cada 15 minutos",
          la_01_c: "Reevaluar los criterios de falsación antes de ampliar o reducir tamaño",
        },
      },
      la_02: {
        axisLabel: "Aversión a Pérdidas y Asimetría",
        scenario:
          "Mantiene dos activos: Activo A sube +38% y Activo B cae -29%. Necesita $15,000 en efectivo de inmediato.",
        prompt: "¿Qué posición liquida sin nuevos datos fundamentales?",
        options: {
          la_02_a: "Vender solo el Activo A para asegurar una 'ganancia garantizada'",
          la_02_b: "Vender mitades iguales de A y B sin evaluar el valor esperado futuro",
          la_02_c: "Ordenar por retorno esperado futuro e impacto fiscal, ignorando el precio de entrada",
        },
      },
      la_03: {
        axisLabel: "Aversión a Pérdidas y Asimetría",
        scenario:
          "Una apuesta al cara o cruz ofrece +150% si gana y -50% si pierde (valor esperado positivo = +50%).",
        prompt: "Con un tamaño del 3% del portafolio, ¿cómo aborda apuestas independientes repetidas?",
        options: {
          la_03_a: "Rechazar la apuesta porque perder 50% duele más que ganar 150%",
          la_03_b: "Tomarla una vez y detenerse si el primer lanzamiento pierde",
          la_03_c: "Ejecutar sistemáticamente a lo largo de intentos usando Kelly fraccional",
        },
      },
      hb_01: {
        axisLabel: "Sesgo de Recencia y Contagio",
        scenario:
          "Una clase de activos ha compuesto al +42% anual durante 3 años seguidos y domina las noticias financieras.",
        prompt: "¿Cómo influye ese rendimiento reciente en su modelo de asignación?",
        options: {
          hb_01_a: "Aumentar el peso agresivamente para no perder el cambio generacional",
          hb_01_b: "Igualar el índice de consenso para no rendir por debajo de pares",
          hb_01_c: "Evaluar la expansión de múltiplos y la TIR futura implícita",
        },
      },
      hb_02: {
        axisLabel: "Sesgo de Recencia y Contagio",
        scenario:
          "Tres comentaristas macro respetados predicen simultáneamente un desplome sistémico en 60 días.",
        prompt: "¿Qué ocurre con su calendario planificado de rebalanceo?",
        options: {
          hb_02_a: "Pasar 80% a efectivo de inmediato hasta que el consenso sea alcista",
          hb_02_b: "Pausar aportes programados mientras espera 'claridad'",
          hb_02_c: "Verificar primero su pista de solvencia y seguir bandas mecánicas",
        },
      },
      hb_03: {
        axisLabel: "Sesgo de Recencia y Contagio",
        scenario:
          "Sus últimas 4 decisiones consecutivas terminaron en pérdidas menores pese a seguir una lista sólida.",
        prompt: "¿Cómo ajusta las reglas de riesgo en la operación #5?",
        options: {
          hb_03_a: "Abandonar el sistema y adoptar la estrategia que mejor rindió el mes pasado",
          hb_03_b: "Duplicar el tamaño para recuperar rápidamente la racha negativa",
          hb_03_c: "Auditar el tamaño muestral frente a la varianza esperada antes de cambiar reglas",
        },
      },
      oc_01: {
        axisLabel: "Exceso de Confianza y Calibración",
        scenario:
          "Dimensiona una apuesta concentrada de alta convicción donde cree tener ventaja informativa.",
        prompt: "¿Qué intervalo de confianza asigna a su escenario base?",
        options: {
          oc_01_a: "Rango estrecho (+/- 5%), asignando 35% de su patrimonio líquido",
          oc_01_b: "Rango moderado (+/- 15%) con un stop-loss mental informal",
          oc_01_c: "Intervalo amplio al 90% con pérdida máxima limitada y gatillo pre-mortem",
        },
      },
      oc_02: {
        axisLabel: "Exceso de Confianza y Calibración",
        scenario:
          "El último año, una apuesta concentrada ganó +68% durante una amplia expansión de liquidez.",
        prompt: "¿A qué atribuye el motor principal de ese retorno?",
        options: {
          oc_02_a: "Selección superior de tesis y habilidad analítica; aumentar apalancamiento",
          oc_02_b: "Mayormente habilidad con ligera ayuda del mercado; mantener concentración",
          oc_02_c: "Descomponer beta vs alfa idiosincrático y rebalancear al presupuesto de riesgo",
        },
      },
      oc_03: {
        axisLabel: "Exceso de Confianza y Calibración",
        scenario:
          "Antes de invertir en un acuerdo privado ilíquido, solo se presentan proyecciones optimistas.",
        prompt: "¿Cuál es su primer paso analítico?",
        options: {
          oc_03_a: "Aceptar la TIR base del promotor e invertir antes del cierre",
          oc_03_b: "Recortar la TIR proyectada un 20% como regla general",
          oc_03_c: "Ejecutar un Pre-Mortem explícito con tasas base históricas de fracaso",
        },
      },
      hd_01: {
        axisLabel: "Descuento Hiperbólico y Tiempo",
        scenario:
          "Recibe un bono inesperado de $25,000 mientras mantiene una reserva de emergencia de solo 3 meses.",
        prompt: "¿Cómo asigna ese ingreso extraordinario?",
        options: {
          hd_01_a: "Elevar de inmediato sus gastos fijos de estilo de vida",
          hd_01_b: "Invertir 100% en activos especulativos volátiles para multiplicarlo rápido",
          hd_01_c: "Completar primero 6 meses en letras del Tesoro y asignar el excedente mecánicamente",
        },
      },
      hd_02: {
        axisLabel: "Descuento Hiperbólico y Tiempo",
        scenario:
          "Compare dos vías: Opción X paga 100% en 12 meses; Opción Y compone al 11% durante 15 años.",
        prompt: "¿Qué fricción rompe con mayor frecuencia sus planes a largo plazo?",
        options: {
          hd_02_a: "El aburrimiento en los años 2-4 me lleva a rotar hacia narrativas rápidas",
          hd_02_b: "Ignorar comisiones anuales (1.5%+) porque parecen pequeñas el año 1",
          hd_02_c: "Ninguna — automatizo el núcleo compuesto y aíslo la especulación",
        },
      },
      hd_03: {
        axisLabel: "Descuento Hiperbólico y Tiempo",
        scenario:
          "Tiene una deuda a corto plazo al 19% TAE junto a una oportunidad que proyecta 14% anual.",
        prompt: "¿Qué acción entre pasivo y activo tiene prioridad matemática?",
        options: {
          hd_03_a: "Pagar mínimos de la deuda al 19% para perseguir el 14% proyectado",
          hd_03_b: "Dividir efectivo 50/50 entre amortizar deuda y especular",
          hd_03_c: "Extinguir el costo negativo garantizado del 19% tras asegurar liquidez mínima",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodicidad y Ruina No Lineal",
        coreMechanism:
          "Un inversor individual recorre una única trayectoria secuencial en el tiempo, no el promedio de 1,000 universos paralelos. Una estrategia con +15% medio y 5% anual de ruina total acaba inevitablemente en cero.",
        failureMode:
          "Usar promedios sectoriales o backtests apalancados para justificar tamaños que exponen el balance a llamadas de margen o liquidación forzosa.",
        tacticalProtocol:
          "Limite la pérdida máxima por tesis para que el peor estrés correlacionado deje intactos >= 12 meses de liquidez operativa.",
      },
      fractional_kelly: {
        title: "Dimensionamiento Kelly Fraccional",
        coreMechanism:
          "El criterio de Kelly completo maximiza el crecimiento geométrico solo sin error de estimación. Como los parámetros reales fluctúan, medio Kelly captura el 75% del crecimiento reduciendo la varianza en un 50%.",
        failureMode:
          "Sobreestimar la probabilidad de éxito en mercados alcistas, apostando más allá del óptimo donde mayor tamaño reduce la riqueza final.",
        tacticalProtocol:
          "Nunca dimensionar por encima de 0.50x Kelly implícito y aplicar un recorte del 25% si las correlaciones superan 0.60.",
      },
      prospect_asymmetry: {
        title: "Teoría Prospectiva y Asimetría de Disposición",
        coreMechanism:
          "El dolor de una pérdida supera en ~2.25x al placer de una ganancia equivalente, empujando a vender ganadores pronto y retener perdedores esperando recuperar el precio de entrada.",
        failureMode:
          "El portafolio termina acumulando rezagados deteriorados mientras los motores compuestos se podan prematuramente.",
        tacticalProtocol:
          "Evalúe cada posición diariamente como si entrara hoy con efectivo nuevo; el precio histórico de compra es irrelevante.",
      },
      base_rate_neglect: {
        title: "Visión Externa y Tasa Base",
        coreMechanism:
          "Los inversores construyen narrativas internas vívidas sobre acuerdos concretos e ignoran la tasa base estadística de proyectos similares en el pasado.",
        failureMode:
          "Asignar un 70% de éxito a un proyecto temprano cuando su clase de referencia empírica triunfa menos del 15% de las veces.",
        tacticalProtocol:
          "Exigir una tasa base de referencia explícita en cada entrada Pre-Mortem antes de calcular el valor esperado.",
      },
      convexity_concavity: {
        title: "Convexidad de Pago vs. Concavidad de Volatilidad Corta",
        coreMechanism:
          "Las estructuras convexas acotan pérdidas y liberan subidas asimétricas. Las cóncavas generan rentas constantes hasta que un evento de cola borra años de rendimiento.",
        failureMode:
          "Confundir baja volatilidad histórica o alto ratio de Sharpe en calma con bajo riesgo estructural.",
        tacticalProtocol:
          "Audite activos de renta fija o crédito buscando opciones implícitas vendidas, bloqueos de liquidez o cláusulas restrictivas.",
      },
      minsky_instability: {
        title: "Ciclo de Inestabilidad Financiera de Minsky",
        coreMechanism:
          "La estabilidad prolongada comprime márgenes de seguridad, desplazando balances de deuda cubierta (Hedge) a especulativa y finalmente Ponzi.",
        failureMode:
          "Asumir que el crédito abundante persistirá ante subidas de tasas, dejando pasivos variables atrapados al caer el colateral.",
        tacticalProtocol:
          "Someta la cobertura de deuda personal y empresarial a pruebas de +350 bps en tasas variables.",
      },
      liquidity_spirals: {
        title: "Espirales de Colateral y Recortes de Segundo Orden",
        coreMechanism:
          "En crisis, las correlaciones convergen hacia 1.0 no por fundamentos comunes, sino porque los fondos venden todo lo líquido para cubrir márgenes.",
        failureMode:
          "Confiar en activos de riesgo supuestamente 'descorrelacionados' como reserva de emergencia durante desapalancamientos agudos.",
        tacticalProtocol:
          "Aísle la liquidez de supervivencia en letras soberanas o efectivo asegurado; asigne crédito de emergencia cero a activos de riesgo.",
      },
      hyperbolic_drag: {
        title: "Erosión por Preferencia Temporal Hiperbólica",
        coreMechanism:
          "El descuento humano cae abruptamente entre hoy y el próximo mes, explicando por qué planes a 20 años se abandonan en el año 3 por pánico o gratificación.",
        failureMode:
          "Sacrificar un compuesto de alta TIR por dopamina inmediata, inflación de gasto fijo o fugas crónicas por comisiones.",
        tacticalProtocol:
          "Pre-comprometa reglas de rebalanceo e imponga una pausa de 72 horas en el libro antes de alterar asignaciones clave.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "La Espiral de Recortes Repo 2008 y Evaporación del Fondeo Mayorista",
        era: "2007–2009",
        executiveAbstract:
          "Cómo los recortes de colateral nocturno saltaron del 0–2% al 45%+, convirtiendo balances solventes en vendedores forzosos en 72 horas.",
        metricLabels: [
          "Cambio de Recorte Tri-Party",
          "Caída Máxima S&P 500",
          "Ampliación Spread Crédito (HY)",
          "Correlación entre Activos",
        ],
        mechanicsBreakdown: [
          "Descalce de plazos: pasivos nocturnos financiaban colateral complejo de larga duración.",
          "Prociclicidad del margen: la caída de precios disparó mayores recortes, acelerando déficits de capital.",
          "Parálisis conductual: comités anclados a calificaciones previas retrasaron ventas hasta desaparecer la liquidez.",
        ],
      },
      brief_disposition_retail: {
        title: "Efecto Disposición y Persecución Gamma Negativa en Flujo Minorista",
        era: "2020–2022",
        executiveAbstract:
          "Análisis empírico que muestra cómo tomar ganancias pronto y promediar a la baja en perdedores genera -4.8% de arrastre anual.",
        metricLabels: [
          "Arrastre Anual por Timing",
          "Ratio Tenencia Ganador vs Perdedor",
          "Fuga por Comisiones y Deslizamiento",
          "Brecha Compuesta a 10 Años ($100k)",
        ],
        metricValues: ["-4.80% / año", "0.58x", "-1.95% / año", "-$91,400"],
        mechanicsBreakdown: [
          "La asimetría de aversión a pérdidas induce a cerrar +8% rápido mientras se toleran caídas de -40%.",
          "El contagio en picos de volatilidad implícita lleva a comprar convexidad cara antes de revertir a la media.",
          "Los gatillos de falsación pre-comprometidos reducen la varianza de cola izquierda más de un 41%.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "Cascada de Margen LDI en Gilts del Reino Unido 2022",
        era: "Septiembre 2022",
        executiveAbstract:
          "Cuando los bonos soberanos 'libres de riesgo' subieron 130 bps en cuatro sesiones, pensiones apalancadas LDI agotaron su colateral.",
        metricLabels: [
          "Repunte Gilt 30A (4 Días)",
          "Caída de Precio Gilt Largo",
          "Apalancamiento LDI Implícito",
          "Ventana de Liquidez Crítica",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 h"],
        mechanicsBreakdown: [
          "Regímenes tranquilos ocultaron la convexidad extrema de la deuda soberana a 30 años.",
          "Vehículos LDI colectivos no lograron recaudar efectivo corporativo dentro de márgenes de 24 horas.",
          "Provocó ventas forzosas del propio mercado de bonos hasta la intervención del banco central.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Exceso de Confianza en Modelos y Ceguera VaR",
        era: "Agosto–Septiembre 1998",
        executiveAbstract:
          "Cómo un apalancamiento 25:1 transformó arbitrajes estadísticos convergentes en una crisis existencial tras el default ruso.",
        metricLabels: [
          "Apalancamiento de Balance",
          "Error Diario Modelo VaR",
          "Caída Máxima de Capital",
          "Nocional Fuera de Balance",
        ],
        mechanicsBreakdown: [
          "Modelos VaR gaussianos asumieron covarianzas estacionarias bajo estrés extremo.",
          "Posiciones saturadas forzaron a todas las mesas rivales a liquidar los mismos diferenciales a la vez.",
          "Demuestra por qué una ventaja estadística sin pista de solvencia es matemáticamente frágil.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Ilusión Nominal vs. Erosión del Poder Adquisitivo (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Desmontando la ilusión monetaria: retornos nominales planos con inflación del 7–11% destruyeron más del 48% del poder de compra real.",
        metricLabels: [
          "Aumento Acumulado IPC",
          "Caída Real Acciones (1973-74)",
          "Tasa Política Máxima",
          "Compresión Tasa Real Bonos",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% prom."],
        mechanicsBreakdown: [
          "Inversores anclados a saldos nominales no ajustaron sus tasas mínimas exigidas a la erosión monetaria.",
          "La compresión de múltiplos (P/E de 19x a 7x) superó el crecimiento nominal de beneficios.",
          "Flujos con poder de fijación de precios y deuda corta flotante preservaron opcionalidad.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "Blindar reserva operativa de 9 meses en letras del Tesoro",
        assetOrDomain: "Liquidez Soberana",
        thesis:
          "Asegurar rendimiento soberano de corta duración aísla la liquidez familiar de caídas correlacionadas de acciones.",
        falsificationTrigger:
          "Repunte real del IPC empuja el rendimiento real corto bajo -1.5% sin ajuste nominal.",
        preMortemScenario:
          "Costo de oportunidad si los activos de riesgo suben +25%, tentando a retirar reservas antes de tiempo.",
        postMortemNotes:
          "Se mantuvo 100% de disciplina de reserva durante el pico de volatilidad del Q4.",
      },
      "dec-seed-103": {
        title: "Recortar beta concentrado de semiconductores sobre el 22% de peso",
        assetOrDomain: "Renta Variable Pública",
        thesis:
          "Rebalancear desviación no intencionada al límite del 12% para evitar choque de correlación sectorial.",
        falsificationTrigger:
          "EV/EBIT futuro del sector cae por debajo de 18x con expansión de márgenes brutos.",
        preMortemScenario:
          "La exposición vendida sube otro +30% tras la venta, provocando reingreso por FOMO.",
      },
      "dec-seed-102": {
        title: "Perseguir ruptura de alta beta tras 3 semanas alcistas seguidas",
        assetOrDomain: "Momentum Táctico",
        thesis:
          "Entrada a mitad del rally esperando continuación sin dimensionar contra el rango ATR.",
        falsificationTrigger:
          "Cierre por debajo de la banda de volatilidad realizada de 20 días.",
        preMortemScenario:
          "Retroceso de reversión a la media activa salida en -14% en 9 días.",
        postMortemNotes:
          "Activó el disparador de falsación en 6 sesiones. Salida mecánica según regla pre-mortem.",
      },
      "dec-seed-101": {
        title: "Extinguir línea de crédito flotante al 11.4% antes de capex",
        assetOrDomain: "Gestión de Pasivos",
        thesis:
          "La tasa de corte libre de riesgo del 11.4% supera una prima de riesgo bursátil incierta.",
        falsificationTrigger:
          "Refinanciamiento disponible por debajo del 4.5% TAE fija.",
        preMortemScenario:
          "Bache temporal de liquidez si la reserva cae bajo 5 meses de gasto.",
      },
    },
  },
  fr: {
    regimes: {
      baseline_expansion: {
        name: "Base Désinflationniste Ordonnée",
        summary:
          "Inflation maîtrisée, crédit stable et volatilité modérée sans désendettement systémique.",
        historicalAnalogue: "Expansion Basse Volatilité 2017",
      },
      stagflation_squeeze: {
        name: "Compression des Marges Stagflationniste",
        summary:
          "L'inflation persistante érode le pouvoir d'achat réel tandis que les banques centrales maintiennent des taux restrictifs.",
        historicalAnalogue: "1973-1974 / Baisse Double Actions-Obligations 2022",
      },
      credit_crunch_tail: {
        name: "Crise de Crédit Systémique",
        summary:
          "Le financement interbancaire gèle, les spreads s'écartent et les actifs illiquides subissent de fortes décotes.",
        historicalAnalogue: "Spirale Repo & Collatéral T4 2008",
      },
      sovereign_yield_shock: {
        name: "Choc de Taux et Primes Souveraines",
        summary:
          "Les taux longs souverains bondissent rapidement, pénalisant les portefeuilles longs et la dette à taux variable.",
        historicalAnalogue: "Krach Obligataire 1994 / Crise LDI UK 2022",
      },
      deflationary_shock: {
        name: "Choc Aigu de Demande et Gel de Liquidité",
        summary:
          "Une rupture soudaine de trésorerie force les opérateurs endettés à liquider des actifs productifs à vil prix.",
        historicalAnalogue: "Ruée vers le Cash Mars 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Aversion aux Pertes & Asymétrie",
        scenario:
          "Une position centrale chute de 22% après des résultats décevants, mais votre thèse de flux à 5 ans reste intacte.",
        prompt: "Comment exécutez-vous votre allocation dans les 48 prochaines heures ?",
        options: {
          la_01_a: "Liquider toute la position pour stopper la douleur psychologique",
          la_01_b: "Conserver sans bouger en vérifiant le cours toutes les 15 minutes",
          la_01_c: "Réévaluer les critères de falsification avant de renforcer ou d'alléger",
        },
      },
      la_02: {
        axisLabel: "Aversion aux Pertes & Asymétrie",
        scenario:
          "Vous détenez deux lignes : Actif A à +38%, Actif B à -29%. Vous devez lever $15,000 immédiatement.",
        prompt: "Quelle ligne liquidez-vous sans nouvelles données fondamentales ?",
        options: {
          la_02_a: "Vendre l'Actif A uniquement pour sécuriser un 'gain garanti'",
          la_02_b: "Vendre moitié A et moitié B sans évaluer l'espérance future",
          la_02_c: "Classer par rendement futur espéré et fiscalité, sans ancrage sur le prix d'entrée",
        },
      },
      la_03: {
        axisLabel: "Aversion aux Pertes & Asymétrie",
        scenario:
          "Un pari à pile ou face offre +150% si pile et -50% si face (espérance positive = +50%).",
        prompt: "À 3% du portefeuille, comment traitez-vous des essais indépendants répétés ?",
        options: {
          la_03_a: "Refuser le pari car perdre 50% fait plus mal que gagner 150%",
          la_03_b: "Tenter une fois puis arrêter si le premier lancer perd",
          la_03_c: "Exécuter systématiquement sur la série via un critère de Kelly fractionnaire",
        },
      },
      hb_01: {
        axisLabel: "Biais de Récence & Mimétisme",
        scenario:
          "Une classe d'actifs compose à +42%/an depuis 3 ans et domine les récits médiatiques.",
        prompt: "Comment cette performance récente influence-t-elle votre allocation ?",
        options: {
          hb_01_a: "Augmenter fortement le poids pour ne pas rater la tendance",
          hb_01_b: "S'aligner sur l'indice consensuel pour suivre les pairs",
          hb_01_c: "Évaluer l'expansion des multiples et le TRI futur implicite",
        },
      },
      hb_02: {
        axisLabel: "Biais de Récence & Mimétisme",
        scenario:
          "Trois commentateurs macro réputés prédisent simultanément un krach systémique sous 60 jours.",
        prompt: "Qu'advient-il de votre calendrier de rééquilibrage planifié ?",
        options: {
          hb_02_a: "Passer 80% en cash immédiatement jusqu'au retour du consensus haussier",
          hb_02_b: "Suspendre les versements programmés en attendant la 'clarté'",
          hb_02_c: "Vérifier votre piste de solvabilité puis suivre les bandes mécaniques",
        },
      },
      hb_03: {
        axisLabel: "Biais de Récence & Mimétisme",
        scenario:
          "Vos 4 dernières décisions se sont soldées par de petites pertes malgré une liste de contrôle rigoureuse.",
        prompt: "Comment ajustez-vous vos règles de risque à la décision #5 ?",
        options: {
          hb_03_a: "Abandonner le système pour adopter la stratégie gagnante du mois dernier",
          hb_03_b: "Doubler la taille pour effacer rapidement les 4 pertes",
          hb_03_c: "Auditer la taille d'échantillon face à la variance attendue avant de modifier",
        },
      },
      oc_01: {
        axisLabel: "Surconfiance & Calibration",
        scenario:
          "Vous dimensionnez un pari concentré à forte conviction où vous pensez avoir un avantage.",
        prompt: "Quel intervalle de confiance attribuez-vous au scénario central ?",
        options: {
          oc_01_a: "Fourchette étroite (+/- 5%) en allouant 35% du patrimoine liquide",
          oc_01_b: "Fourchette modérée (+/- 15%) avec stop-loss mental informel",
          oc_01_c: "Intervalle large à 90% avec perte maximale bornée et seuil pré-mortem",
        },
      },
      oc_02: {
        axisLabel: "Surconfiance & Calibration",
        scenario:
          "Sur un an, une ligne concentrée a gagné +68% lors d'une expansion générale de liquidité.",
        prompt: "À quoi attribuez-vous le moteur principal de ce gain ?",
        options: {
          oc_02_a: "Excellence analytique et sélection ; augmenter le levier",
          oc_02_b: "Surtout du talent avec un léger vent favorable ; garder la concentration",
          oc_02_c: "Décomposer bêta vs alpha et rééquilibrer selon le budget de risque",
        },
      },
      oc_03: {
        axisLabel: "Surconfiance & Calibration",
        scenario:
          "Avant d'investir dans un deal privé illiquide, seules des projections haussières sont fournies.",
        prompt: "Quelle est votre première étape analytique ?",
        options: {
          oc_03_a: "Accepter le TRI annoncé par le promoteur et investir vite",
          oc_03_b: "Appliquer une décote arbitraire de 20% sur le TRI projeté",
          oc_03_c: "Réaliser un Pré-Mortem basé sur les taux de base historiques d'échec",
        },
      },
      hd_01: {
        axisLabel: "Actualisation Hyperbolique",
        scenario:
          "Vous recevez un bonus imprévu de $25,000 avec une réserve d'urgence de seulement 3 mois.",
        prompt: "Comment allouez-vous cette rentrée exceptionnelle ?",
        options: {
          hd_01_a: "Rehausser immédiatement vos charges fixes de train de vie",
          hd_01_b: "Tout placer sur des actifs spéculatifs volatils pour multiplier vite",
          hd_01_c: "Compléter d'abord 6 mois en bons du Trésor puis déployer le surplus",
        },
      },
      hd_02: {
        axisLabel: "Actualisation Hyperbolique",
        scenario:
          "Comparez : Option X paie 100% en 12 mois ; Option Y compose à 11% pendant 15 ans.",
        prompt: "Quelle friction brise le plus souvent vos plans long terme ?",
        options: {
          hd_02_a: "L'ennui des années 2 à 4 m'incite à basculer vers des récits rapides",
          hd_02_b: "Négliger des frais annuels (1.5%+) jugés mineurs l'année 1",
          hd_02_c: "Aucune — j'automatise le cœur composé et j'isole la spéculation",
        },
      },
      hd_03: {
        axisLabel: "Actualisation Hyperbolique",
        scenario:
          "Une dette court terme à 19% TAE côtoie une opportunité affichant 14% de rendement projeté.",
        prompt: "Quelle action passif vs actif a la priorité mathématique ?",
        options: {
          hd_03_a: "Payer le minimum sur la dette à 19% pour viser les 14%",
          hd_03_b: "Partager 50/50 entre remboursement et spéculation",
          hd_03_c: "Éteindre le portage négatif garanti à 19% dès la liquidité minimale assurée",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodicité & Ruine Non-Linéaire",
        coreMechanism:
          "Un investisseur vit une seule trajectoire séquentielle dans le temps, jamais la moyenne de 1 000 univers parallèles. Une stratégie à +15% avec 5% de risque annuel de ruine tend vers zéro.",
        failureMode:
          "Utiliser des moyennes sectorielles ou backtests à levier pour justifier des tailles exposant le bilan à un appel de marge.",
        tacticalProtocol:
          "Plafonnez la perte d'une thèse afin que le pire stress corrélé préserve >= 12 mois de trésorerie opérationnelle.",
      },
      fractional_kelly: {
        title: "Dimensionnement Kelly Fractionnaire",
        coreMechanism:
          "Le critère de Kelly pur exige une estimation parfaite. En pratique, un demi-Kelly capte 75% de la croissance maximale tout en divisant la variance par deux.",
        failureMode:
          "Surestimer la probabilité de gain en marché haussier et dépasser l'optimum de la courbe de croissance.",
        tacticalProtocol:
          "Ne jamais dépasser 0.50x Kelly implicite et réduire l'estimation de gain de 25% si les corrélations dépassent 0.60.",
      },
      prospect_asymmetry: {
        title: "Théorie des Perspectives & Effet de Disposition",
        coreMechanism:
          "Une perte pèse ~2.25x plus qu'un gain équivalent, poussant à couper les gagnants trop tôt et à conserver les perdants dans l'espoir de revenir à l'équilibre.",
        failureMode:
          "Le portefeuille accumule des retardataires en déclin tandis que les moteurs composés sont sacrifiés.",
        tacticalProtocol:
          "Évaluez chaque ligne chaque jour comme un nouvel achat au comptant ; le prix d'entrée historique est non pertinent.",
      },
      base_rate_neglect: {
        title: "Vue Externe & Taux de Base",
        coreMechanism:
          "Les décideurs forgent des récits internes séduisants tout en ignorant la classe de référence statistique des opérations passées similaires.",
        failureMode:
          "Attribuer 70% de succès à un projet risqué dont la classe de référence réussit moins de 15% du temps.",
        tacticalProtocol:
          "Imposer un taux de base statistique explicite dans chaque entrée Pré-Mortem avant de calculer l'espérance.",
      },
      convexity_concavity: {
        title: "Convexité vs. Concavité de Volatilité Courte",
        coreMechanism:
          "Les profils convexes bornent les pertes tout en captant les hausses extrêmes. Les profils concaves offrent un rendement régulier jusqu'au choc qui efface des années de gains.",
        failureMode:
          "Confondre faible volatilité historique en régime calme et faible risque structurel.",
        tacticalProtocol:
          "Auditer les placements à rendement pour repérer ventes de puts cachées, clauses restrictives ou blocages de liquidité.",
      },
      minsky_instability: {
        title: "Cycle d'Instabilité Financière de Minsky",
        coreMechanism:
          "La stabilité prolongée comprime les marges de sécurité, faisant glisser la dette d'un financement couvert (Hedge) à spéculatif puis Ponzi.",
        failureMode:
          "Supposer que le crédit restera abondant lors d'un choc de taux, piégeant la dette variable.",
        tacticalProtocol:
          "Tester la couverture du service de la dette face à un choc de +350 bps sur les taux variables.",
      },
      liquidity_spirals: {
        title: "Spirales de Collatéral & Décotes de Second Ordre",
        coreMechanism:
          "En crise, les corrélations convergent vers 1.0 car les fonds vendent tout actif encore liquide pour honorer leurs appels de marge.",
        failureMode:
          "Compter sur des actifs risqués dits 'décorrélés' comme réserve d'urgence lors d'un désendettement systémique.",
        tacticalProtocol:
          "Isoler la liquidité de survie exclusivement en bons souverains ou dépôts assurés.",
      },
      hyperbolic_drag: {
        title: "Érosion par Préférence Temporelle Hyperbolique",
        coreMechanism:
          "L'actualisation humaine chute brutalement à très court terme, expliquant l'abandon de plans à 20 ans dès l'année 3 sous l'effet de l'impatience ou de la panique.",
        failureMode:
          "Sacrifier un TRI élevé pour une gratification immédiate ou une fuite chronique en frais.",
        tacticalProtocol:
          "Automatiser les règles de rééquilibrage et imposer un délai de réflexion de 72 heures dans le registre.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "Spirale des Décotes Repo 2008 & Évaporation du Financement",
        era: "2007–2009",
        executiveAbstract:
          "Comment les décotes sur collatéral ont bondi de 0–2% à 45%+, transformant des bilans solvables en vendeurs forcés en 72 heures.",
        metricLabels: [
          "Hausse Décote Tri-Party",
          "Repli Max S&P 500",
          "Écartement Spread Crédit (HY)",
          "Corrélation Multi-Actifs",
        ],
        mechanicsBreakdown: [
          "Asymétrie d'échéances : des passifs au jour le jour finançaient des actifs complexes longs.",
          "Procyclicité des marges : la baisse des prix déclenchait de plus fortes décotes.",
          "Paralysie comportementale : l'ancrage aux notations passées retarda les ventes jusqu'au gel total.",
        ],
      },
      brief_disposition_retail: {
        title: "Effet de Disposition & Chasse Gamma Négative des Particuliers",
        era: "2020–2022",
        executiveAbstract:
          "Analyse empirique montrant comment couper ses gagnants tôt et moyenner à la baisse crée -4.8% de frein annuel.",
        metricLabels: [
          "Frein de Timing Annualisé",
          "Ratio Détention Gagnant/Perdant",
          "Frais & Glissement de Rotation",
          "Écart Composé à 10 Ans ($100k)",
        ],
        metricValues: ["-4.80% / an", "0.58x", "-1.95% / an", "-$91,400"],
        mechanicsBreakdown: [
          "L'aversion aux pertes incite à encaisser +8% vite tout en laissant courir des pertes de -40%.",
          "Le mimétisme en pic de volatilité force à acheter de la convexité au prix fort.",
          "Les critères de falsification pré-engagés réduisent la variance extrême de plus de 41%.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "Cascade de Marges LDI sur les Gilts Britanniques (2022)",
        era: "Septembre 2022",
        executiveAbstract:
          "Quand les taux souverains ont bondi de 130 bps en quatre séances, les fonds de pension LDI à levier ont épuisé leur collatéral.",
        metricLabels: [
          "Pic Taux Gilt 30A (4 Jours)",
          "Chute des Gilts Longs",
          "Levier LDI Intégré",
          "Fenêtre d'Urgence",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 h"],
        mechanicsBreakdown: [
          "La faible volatilité passée masquait l'extrême convexité de la dette souveraine à 30 ans.",
          "Les fonds mutualisés n'ont pu lever du cash dans le délai de marge de 24 heures.",
          "Des ventes forcées ont secoué le marché obligataire jusqu'à l'intervention de la banque centrale.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998 : Surconfiance des Modèles & Aveuglement VaR",
        era: "Août–Septembre 1998",
        executiveAbstract:
          "Comment un levier de 25:1 a transformé l'arbitrage statistique en crise existentielle lors du défaut russe.",
        metricLabels: [
          "Levier de Bilan",
          "Écart Journalier Modèle VaR",
          "Perte Maximale en Capital",
          "Notionnel Hors-Bilan",
        ],
        mechanicsBreakdown: [
          "Les modèles VaR gaussiens supposaient des covariances stationnaires sous stress.",
          "Les positions encombrées ont provoqué des liquidations simultanées sur les mêmes écarts.",
          "Démontre qu'un avantage statistique sans piste de solvabilité reste fragile.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Illusion Nominale vs. Érosion du Pouvoir d'Achat (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Déconstruction de l'illusion monétaire : des gains nominaux plats sous 7–11% d'inflation ont détruit 48% du pouvoir d'achat réel.",
        metricLabels: [
          "Hausse Cumulée IPC",
          "Baisse Réelle Actions (1973-74)",
          "Taux Directeur Maximal",
          "Compression Taux Réel Obligataire",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% moy."],
        mechanicsBreakdown: [
          "L'ancrage nominal empêchait d'ajuster les seuils de rendement face à la dépréciation monétaire.",
          "La compression des multiples (P/E de 19x à 7x) a balayé la croissance nominale des bénéfices.",
          "Les flux à pouvoir de prix et les titres courts variables ont préservé l'optionalité.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "Isoler un plancher opérationnel de 9 mois en bons du Trésor",
        assetOrDomain: "Liquidité Souveraine",
        thesis:
          "Verrouiller un rendement souverain court isole la piste de trésorerie des baisses boursières corrélées.",
        falsificationTrigger:
          "Une hausse réelle de l'IPC pousse le rendement réel court sous -1.5% sans hausse nominale.",
        preMortemScenario:
          "Coût d'opportunité si les actifs risqués montent de +25%, tentant un retrait anticipé de la réserve.",
        postMortemNotes:
          "Discipline de réserve maintenue à 100% durant le pic de volatilité du T4.",
      },
      "dec-seed-103": {
        title: "Alléger le bêta semi-conducteurs concentré au-delà de 22%",
        assetOrDomain: "Actions Cotées",
        thesis:
          "Rééquilibrer la dérive involontaire vers le plafond de 12% pour éviter un choc de corrélation sectoriel.",
        falsificationTrigger:
          "L'EV/EBIT prospectif du secteur passe sous 18x avec des marges brutes en hausse.",
        preMortemScenario:
          "La part allégée progresse encore de +30% après la vente, déclenchant un rachat par FOMO.",
      },
      "dec-seed-102": {
        title: "Poursuite d'une cassure à fort bêta après 3 semaines de hausse",
        assetOrDomain: "Momentum Tactique",
        thesis:
          "Entrée en milieu de rallye en tablant sur une continuation sans dimensionnement par l'ATR.",
        falsificationTrigger:
          "Clôture sous la bande de volatilité réalisée à 20 jours.",
        preMortemScenario:
          "Un repli de retour à la moyenne déclenche la sortie à -14% sous 9 jours.",
        postMortemNotes:
          "Seuil de falsification atteint en 6 séances. Sortie mécanique selon le pré-mortem.",
      },
      "dec-seed-101": {
        title: "Éteindre la ligne de crédit variable à 11.4% avant capex",
        assetOrDomain: "Gestion du Passif",
        thesis:
          "Le seuil garanti sans risque à 11.4% domine une prime de risque actions incertaine.",
        falsificationTrigger:
          "Refinancement disponible sous 4.5% TAE fixe.",
        preMortemScenario:
          "Creux temporaire de liquidité si la réserve tombe sous 5 mois de dépenses.",
      },
    },
  },
  de: {
    regimes: {
      baseline_expansion: {
        name: "Geordnete Disinflationäre Basis",
        summary:
          "Eingedämmte Inflation, stabile Kreditverfügbarkeit und moderate Aktienvolatilität ohne systemischen Schuldenabbau.",
        historicalAnalogue: "2017 Niedrigvolatilitäts-Expansion",
      },
      stagflation_squeeze: {
        name: "Stagflationäre Margenkompression",
        summary:
          "Anhaltende Kosteninflation zehrt die reale Kaufkraft auf, während Zentralbanken Leitzinsen restriktiv halten.",
        historicalAnalogue: "1973-1974 / 2022 Anleihe-Aktien-Einbruch",
      },
      credit_crunch_tail: {
        name: "Systemische Kreditklemme & Deleveraging",
        summary:
          "Interbankenfinanzierung friert ein, Kreditspreads weiten sich aus und illiquide Assets erleiden hohe Abschläge.",
        historicalAnalogue: "2008 Q4 Repo- & Sicherheiten-Spirale",
      },
      sovereign_yield_shock: {
        name: "Staatsanleihen-Zins- & Laufzeitschock",
        summary:
          "Langfristige Staatsanleiherenditen steigen abrupt und treffen lange Duration sowie variabel verzinste Schulden zugleich.",
        historicalAnalogue: "1994 Anleihe-Crash / 2022 UK-Gilt-LDI-Krise",
      },
      deflationary_shock: {
        name: "Akuter Nachfrageschock & Liquiditätsstopp",
        summary:
          "Plötzliche Cashflow-Ausfälle zwingen gehebelte Akteure zum Notverkauf produktiver Vermögenswerte.",
        historicalAnalogue: "März 2020 Dash-for-Cash",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Verlustaversion & Asymmetrie",
        scenario:
          "Eine Kernposition fällt um 22% nach schwächeren Quartalszahlen, Ihre 5-Jahres-Cashflow-These bleibt jedoch intakt.",
        prompt: "Wie steuern Sie Ihre Kapitalallokation in den nächsten 48 Stunden?",
        options: {
          la_01_a: "Gesamte Position liquidieren, um weiteren psychologischen Schmerz zu stoppen",
          la_01_b: "Regungslos halten und den Kurs alle 15 Minuten überprüfen",
          la_01_c: "Falsifikationskriterien neu prüfen, bevor Sie aufstocken oder reduzieren",
        },
      },
      la_02: {
        axisLabel: "Verlustaversion & Asymmetrie",
        scenario:
          "Sie halten zwei Positionen: Asset A steht +38%, Asset B steht -29%. Sie benötigen sofort $15.000 Liquidität.",
        prompt: "Welche Position verkaufen Sie ohne neue Fundamentaldaten?",
        options: {
          la_02_a: "Ausschließlich Asset A verkaufen, um einen 'sicheren Gewinn' zu buchen",
          la_02_b: "Jeweils die Hälfte von A und B verkaufen ohne Blick auf Erwartungswerte",
          la_02_c: "Nach künftiger Rendite und Steuereffekt ordnen, Einstandskurs ignorieren",
        },
      },
      la_03: {
        axisLabel: "Verlustaversion & Asymmetrie",
        scenario:
          "Ein Münzwurf bietet +150% bei Kopf und -50% bei Zahl (positiver Erwartungswert = +50%).",
        prompt: "Bei 3% Positionsgröße: Wie gehen Sie mit wiederholten unabhängigen Wetten um?",
        options: {
          la_03_a: "Ablehnen, weil 50% Verlust schmerzhafter wirkt als 150% Gewinn",
          la_03_b: "Einmal spielen und stoppen, falls der erste Wurf verliert",
          la_03_c: "Systematisch über alle Versuche mit fraktionalem Kelly-Sizing ausführen",
        },
      },
      hb_01: {
        axisLabel: "Aktualitäts- & Herdenverzerrung",
        scenario:
          "Eine Anlageklasse wuchs 3 Jahre lang um +42% pro Jahr und dominiert alle Finanzmedien.",
        prompt: "Wie beeinflusst die jüngste Wertentwicklung Ihr Allokationsmodell?",
        options: {
          hb_01_a: "Gewichtung aggressiv erhöhen, um den Trend nicht zu verpassen",
          hb_01_b: "An den Konsens-Benchmark angleichen, um nicht hinterherzulaufen",
          hb_01_c: "Bewertungsmultiplikatoren und implizite künftige Rendite prüfen",
        },
      },
      hb_02: {
        axisLabel: "Aktualitäts- & Herdenverzerrung",
        scenario:
          "Drei angesehene Makro-Kommentatoren prognostizieren einen systemischen Crash binnen 60 Tagen.",
        prompt: "Was passiert mit Ihrem geplanten Rebalancing-Plan?",
        options: {
          hb_02_a: "Sofort 80% in Cash umschichten, bis der Konsens wieder positiv ist",
          hb_02_b: "Geplante Sparraten aussetzen, bis wieder 'Klarheit' herrscht",
          hb_02_c: "Zuerst Solvenz-Reichweite prüfen, dann mechanische Bänder einhalten",
        },
      },
      hb_03: {
        axisLabel: "Aktualitäts- & Herdenverzerrung",
        scenario:
          "Ihre letzten 4 Entscheidungen endeten trotz sauberer Checkliste mit kleinen Verlusten.",
        prompt: "Wie passen Sie die Risikoregeln bei Entscheidung #5 an?",
        options: {
          hb_03_a: "System verwerfen und zur Strategie wechseln, die letzten Monat gewann",
          hb_03_b: "Positionsgröße verdoppeln, um die 4 Verluste rasch aufzuholen",
          hb_03_c: "Stichprobengröße gegen erwartete Varianz prüfen vor jeder Änderung",
        },
      },
      oc_01: {
        axisLabel: "Selbstüberschätzung & Kalibrierung",
        scenario:
          "Sie bemessen eine konzentrierte Wette, bei der Sie einen Informationsvorsprung vermuten.",
        prompt: "Welches Konfidenzintervall ordnen Sie Ihrem Basisszenario zu?",
        options: {
          oc_01_a: "Enger Korridor (+/- 5%) mit 35% Ihres liquiden Nettovermögens",
          oc_01_b: "Moderater Korridor (+/- 15%) mit informellem mentalem Stop-Loss",
          oc_01_c: "Breites 90%-Intervall mit begrenztem Maximalverlust und Pre-Mortem-Trigger",
        },
      },
      oc_02: {
        axisLabel: "Selbstüberschätzung & Kalibrierung",
        scenario:
          "Im letzten Jahr stieg eine konzentrierte Position um +68% während einer breiten Liquiditätshausse.",
        prompt: "Worauf führen Sie den Haupttreiber dieser Rendite zurück?",
        options: {
          oc_02_a: "Überlegene Thesenwahl und Analyse; Hebel erhöhen",
          oc_02_b: "Überwiegend Können mit etwas Rückenwind; Konzentration beibehalten",
          oc_02_c: "Beta vs. Alpha zerlegen und auf das Risikobudget zurückführen",
        },
      },
      oc_03: {
        axisLabel: "Selbstüberschätzung & Kalibrierung",
        scenario:
          "Vor einem illiquiden Privatdeal liegen nur optimistische Aufwärtsprojektionen vor.",
        prompt: "Was ist Ihr erster analytischer Schritt?",
        options: {
          oc_03_a: "Ziel-IRR des Anbieters akzeptieren und vor Fristende investieren",
          oc_03_b: "Projizierten IRR pauschal um 20% als Faustregel kürzen",
          oc_03_c: "Explizites Pre-Mortem mit historischen Basisraten-Ausfallstatistiken durchführen",
        },
      },
      hd_01: {
        axisLabel: "Hyperbolische Zeitpräferenz",
        scenario:
          "Sie erhalten einen unerwarteten Bonus von $25.000 bei einer Notreserve von nur 3 Monaten.",
        prompt: "Wie allokieren Sie diesen unerwarteten Zufluss?",
        options: {
          hd_01_a: "Laufende Fixkosten des Lebensstils sofort dauerhaft erhöhen",
          hd_01_b: "100% in hochvolatile Spekulationen für schnelle Vervielfachung stecken",
          hd_01_c: "Zuerst 6 Monate Staatsanleihen-Runway sichern, Überschuss mechanisch anlegen",
        },
      },
      hd_02: {
        axisLabel: "Hyperbolische Zeitpräferenz",
        scenario:
          "Vergleich: Option X zahlt 100% in 12 Monaten; Option Y verzinst 11% über 15 Jahre.",
        prompt: "Welche Reibung bricht Ihre langfristigen Pläne am häufigsten?",
        options: {
          hd_02_a: "Langeweile in den Jahren 2–4 treibt mich in schnelle Narrative",
          hd_02_b: "Ignorieren jährlicher Gebühren (1,5%+), da sie im Jahr 1 klein wirken",
          hd_02_c: "Keine — Kernautomatisierung und strikt begrenzter Spekulationstopf",
        },
      },
      hd_03: {
        axisLabel: "Hyperbolische Zeitpräferenz",
        scenario:
          "Kurzfristige Schulden zu 19% effektivem Jahreszins stehen neben einer Chance mit 14% erwarteter Rendite.",
        prompt: "Welche Maßnahme hat mathematische Priorität?",
        options: {
          hd_03_a: "Mindestrate auf die 19%-Schuld zahlen, um den 14%-Chancen nachzujagen",
          hd_03_b: "Bargeld 50/50 zwischen Schuldentilgung und Spekulation aufteilen",
          hd_03_c: "Garantierte 19% Negativrendite sofort nach Mindestliquidität tilgen",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodizität & Nicht-Lineare Ruinierung",
        coreMechanism:
          "Ein Einzelanleger durchläuft einen einzigen sequentiellen Zeitpfad, keinen Durchschnitt aus 1.000 Parallelwelten. Eine Strategie mit +15% Erwartung und 5% jährlicher Ruinchance endet sicher bei null.",
        failureMode:
          "Nutzung von Branchendurchschnitten oder gehebelten Backtests für Positionsgrößen mit Nachschusspflicht-Risiko.",
        tacticalProtocol:
          "Verluste pro These hart begrenzen, sodass selbst korrelierter Extremstress >= 12 Monate Liquiditätsreichweite unangetastet lässt.",
      },
      fractional_kelly: {
        title: "Fraktionales Kelly-Sizing",
        coreMechanism:
          "Volles Kelly maximiert Wachstum nur bei fehlerfrei bekannten Parametern. Halbes Kelly sichert 75% der Wachstumsrate bei 50% geringerer Varianz.",
        failureMode:
          "Überschätzung der Gewinnwahrscheinlichkeit in Bullenmärkten bis jenseits des Wachstumsgipfels.",
        tacticalProtocol:
          "Nie über 0,50x implizites Kelly allokieren; Gewinnwahrscheinlichkeit bei Korrelation > 0,60 um 25% kürzen.",
      },
      prospect_asymmetry: {
        title: "Prospect-Theorie & Dispositions-Asymmetrie",
        coreMechanism:
          "Verluste schmerzen ~2,25x stärker als gleich hohe Gewinne erfreuen. Daher werden Gewinner zu früh verkauft und Verlierer bis zum Einstandskurs ausgesessen.",
        failureMode:
          "Im Portfolio sammeln sich schwache Nachzügler, während langfristige Compounder vorzeitig beschnitten werden.",
        tacticalProtocol:
          "Jede Position täglich bewerten, als würde man heute neu mit Bargeld einsteigen; der historische Einstandspreis zählt nicht.",
      },
      base_rate_neglect: {
        title: "Außenperspektive & Basisraten-Kalibrierung",
        coreMechanism:
          "Entscheider konstruieren lebhafte Innenansichten zu Einzelprojekten und ignorieren die statistische Basisrate ähnlicher historischer Fälle.",
        failureMode:
          "Einzelvorhaben 70% Erfolgschance zuzuweisen, obwohl die empirische Referenzklasse < 15% Erfolg aufweist.",
        tacticalProtocol:
          "Eine explizite Referenzklassen-Basisrate in jedem Pre-Mortem-Eintrag vorschreiben.",
      },
      convexity_concavity: {
        title: "Auszahlungs-Konvexität vs. Short-Vola-Konkavität",
        coreMechanism:
          "Konvexe Strukturen begrenzen Verluste und öffnen asymmetrische Chancen. Konkave Strukturen liefern ruhige Erträge, bis ein Extremereignis Jahre auslöscht.",
        failureMode:
          "Verwechslung niedriger historischer Volatilität in ruhigen Phasen mit geringem strukturellem Risiko.",
        tacticalProtocol:
          "Renditeprodukte auf versteckte Short-Put-Risiken, Illiquiditätsklauseln oder Covenant-Klippen prüfen.",
      },
      minsky_instability: {
        title: "Minskys Finanzinstabilitäts-Zyklus",
        coreMechanism:
          "Lange Stabilität lässt Sicherheitsmargen schrumpfen: Bilanzen wandern von gedeckter (Hedge) zu spekulativer und Ponzi-Finanzierung.",
        failureMode:
          "Annahme dauerhaft verfügbarer Kredite während Zinsschocks, was variable Schulden in die Enge treibt.",
        tacticalProtocol:
          "Schuldendienstdeckung privat und geschäftlich gegen +350 bps variable Zinsschocks testen.",
      },
      liquidity_spirals: {
        title: "Zweitrunden-Sicherheiten- & Haircut-Spiralen",
        coreMechanism:
          "Im Stress konvergieren Korrelationen gegen 1,0, da Fonds alles noch Liquide verkaufen müssen, um Margin Calls zu decken.",
        failureMode:
          "Verlass auf vermeintlich 'unkorrelierte' Risikoassets als Notfallliquidität.",
        tacticalProtocol:
          "Überlebensliquidität strikt in Staatsanleihen oder versichertem Bargeld trennen.",
      },
      hyperbolic_drag: {
        title: "Erosion durch Hyperbolische Zeitpräferenz",
        coreMechanism:
          "Menschliche Diskontierung fällt zwischen heute und nächstem Monat steil ab – daher scheitern 20-Jahres-Pläne oft in Jahr 3.",
        failureMode:
          "Opferung hoher langfristiger Zinseszinsen für sofortigen Konsum oder chronischen Gebührenabfluss.",
        tacticalProtocol:
          "Rebalancing-Regeln vorab fixieren und eine 72-Stunden-Abkühlfrist im Buch verankern.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "Die Repo-Haircut-Spirale 2008 & Austrocknung der Refinanzierung",
        era: "2007–2009",
        executiveAbstract:
          "Wie Übernacht-Sicherheitsabschläge von 0–2% auf über 45% sprangen und solvente Bilanzen binnen 72 Stunden zu Notverkäufern machten.",
        metricLabels: [
          "Tri-Party-Haircut-Sprung",
          "S&P 500 Maximalverlust",
          "Ausweitung Kreditspreads (HY)",
          "Asset-Korrelation",
        ],
        mechanicsBreakdown: [
          "Fristeninkongruenz: Übernacht-Verbindlichkeiten finanzierten komplexe Langläufer.",
          "Margin-Prozyklik: Fallende Kurse erzwangen höhere Abschläge und beschleunigten Kapitaldefizite.",
          "Verhaltensstarre: Gremien ankerten an alten Ratings, bis Liquidität völlig versiegte.",
        ],
      },
      brief_disposition_retail: {
        title: "Dispositionseffekt & Negative Gamma-Jagd im Privatanlegerfluss",
        era: "2020–2022",
        executiveAbstract:
          "Empirische Analyse, wie verfrühte Gewinnmitnahmen und Verbilligen von Verlierern -4,8% jährliche Verhaltenslast erzeugen.",
        metricLabels: [
          "Jährlicher Timing-Verlust",
          "Haltedauer-Verhältnis Gewinner/Verlierer",
          "Gebühren- & Slippage-Verlust",
          "10J-Zinseszinslücke ($100k)",
        ],
        metricValues: ["-4.80% / Jahr", "0.58x", "-1.95% / Jahr", "-$91,400"],
        mechanicsBreakdown: [
          "Verlustaversion verleitet zum Mitnehmen kleiner +8%-Gewinne bei Aussitzen von -40%-Verlusten.",
          "Herdenverhalten in Volatilitätsspitzen führt zu teuren Käufen kurz vor Volatilitätsrückgang.",
          "Vorfestgelegte Falsifikationskriterien senken linke Tail-Varianz um über 41%.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "UK-Gilt-LDI-Margin-Kaskade 2022 & Durations-Konvexitätsfalle",
        era: "September 2022",
        executiveAbstract:
          "Als 'risikofreie' Staatsanleiherenditen in vier Sitzungen um 130 bps stiegen, erschöpften gehebelte LDI-Pensionsfonds ihre Sicherheiten.",
        metricLabels: [
          "30J-Gilt-Renditesprung (4 Tage)",
          "Kursrückgang Langläufer",
          "Eingebetteter LDI-Hebel",
          "Notfall-Liquiditätsfenster",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 Std."],
        mechanicsBreakdown: [
          "Niedrigvolatilität täuschte Treuhänder über die extreme Konvexität 30-jähriger Anleihen hinweg.",
          "Gepoolte LDI-Fonds konnten innerhalb 24-Stunden-Fristen nicht rasch genug Kapital abrufen.",
          "Zwangsverkäufe erschütterten den Gilt-Markt bis zum Eingriff der Zentralbank.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Modell-Hybris & Value-at-Risk-Blindheit",
        era: "August–September 1998",
        executiveAbstract:
          "Wie ein Bilanzhebel von 25:1 Konvergenz-Arbitrage bei Russlands Zahlungsausfall in eine Existenzkrise verwandelte.",
        metricLabels: [
          "Bilanzhebel",
          "Täglicher VaR-Modellfehler",
          "Maximaler Eigenkapitalverlust",
          "Außerbilanzielles Volumen",
        ],
        mechanicsBreakdown: [
          "Gaußsche VaR-Modelle unterstellten stationäre Kovarianzen unter Marktschocks.",
          "Überfüllte Positionen zwangen alle Banken gleichzeitig zum Verkauf derselben Spreads.",
          "Zeigt, warum statistische Vorteile ohne Liquiditätsreichweite mathematisch fragil sind.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Nominale Illusion vs. Reale Kaufkrafterosion (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Dekonstruktion der Geldillusion: Flache Nominalrenditen bei 7–11% Inflation vernichteten über 48% realer Kaufkraft.",
        metricLabels: [
          "Kumulierter VPI-Anstieg",
          "Realer Aktieneinbruch (1973-74)",
          "Leitzins-Höchststand",
          "Reale Anleiherendite-Kompression",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3,8% Ø"],
        mechanicsBreakdown: [
          "Anleger ankerten an Nominalkonten statt Ausgaben und Zielrenditen an Geldentwertung anzupassen.",
          "Multiplikatorkompression (KGV von 19x auf 7x) überlagerte nominales Gewinnwachstum.",
          "Preissetzungsmacht und kurzfristige variable Titel bewahrten Handlungsfreiheit.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "9-Monats-Betriebsreserve in kurzlaufenden Staatsanleihen abschirmen",
        assetOrDomain: "Souveräne Liquidität",
        thesis:
          "Die Sicherung kurzfristiger Staatsanleiherenditen entkoppelt den Haushalts-Runway von Aktienrückgängen.",
        falsificationTrigger:
          "Realer VPI-Anstieg drückt die reale Kurzfristrendite unter -1,5% ohne nominalen Zinsanstieg.",
        preMortemScenario:
          "Opportunitätskosten bei +25% Risikoasset-Rallye verleiten zu vorzeitiger Entnahme aus der Reserve.",
        postMortemNotes:
          "100% Reservedisziplin während des Q4-Volatilitätsschubs gewahrt.",
      },
      "dec-seed-103": {
        title: "Konzentriertes Halbleiter-Beta über 22% Gewichtung reduzieren",
        assetOrDomain: "Börsennotierte Aktien",
        thesis:
          "Unbeabsichtigte Gewichtungsdrift auf 12%-Obergrenze zurückführen zur Vermeidung von Sektor-Klumpenrisiko.",
        falsificationTrigger:
          "Erwartetes Sektor-EV/EBIT sinkt unter 18x bei steigenden Bruttomargen.",
        preMortemScenario:
          "Reduzierte Position steigt nach Verkauf um weitere +30% und löst FOMO-Wiedereinstieg aus.",
      },
      "dec-seed-102": {
        title: "High-Beta-Ausbruch nach 3 Gewinnwochen hinterhergelaufen",
        assetOrDomain: "Taktisches Momentum",
        thesis:
          "Einstieg mitten in der Rallye auf Trendfortsetzung ohne Positionsbemessung nach ATR.",
        falsificationTrigger:
          "Tagesschlusskurs unter dem 20-Tage-Realized-Volatility-Band.",
        preMortemScenario:
          "Mean-Reversion-Rücksetzer stoppt Position bei -14% binnen 9 Tagen aus.",
        postMortemNotes:
          "Falsifikationskriterium in 6 Sitzungen erreicht. Mechanischer Ausstieg gemäß Pre-Mortem.",
      },
      "dec-seed-101": {
        title: "Variablen Kreditrahmen zu 11,4% vor Capex vollständig tilgen",
        assetOrDomain: "Verbindlichkeiten-Steuerung",
        thesis:
          "Garantierte risikofreie 11,4%-Hürde schlägt unsichere Aktienrisikoprämie.",
        falsificationTrigger:
          "Umschuldung unter 4,5% festem effektivem Jahreszins verfügbar.",
        preMortemScenario:
          "Vorübergehender Liquiditätsengpass falls Barreserve unter 5 Monatsausgaben fällt.",
      },
    },
  },
  zh: {
    regimes: {
      baseline_expansion: {
        name: "有序反通胀基准情景",
        summary: "通胀受控、信贷供应稳定且股市波动温和，无系统性去杠杆冲击。",
        historicalAnalogue: "2017年低波动扩张期",
      },
      stagflation_squeeze: {
        name: "滞胀利润率压缩情景",
        summary: "持续的成本推动型通胀侵蚀实际购买力，同时央行维持限制性高利率。",
        historicalAnalogue: "1973-1974 / 2022股债双杀",
      },
      credit_crunch_tail: {
        name: "系统性信贷紧缩与去杠杆",
        summary: "银行间融资冻结、信用利差飙升、非流动性资产面临深度折价且就业收缩。",
        historicalAnalogue: "2008年第四季度回购与抵押品危机",
      },
      sovereign_yield_shock: {
        name: "主权长端收益率与利率冲击",
        summary: "长端国债收益率迅速重新定价，同时重创长久期资产组合与浮动利率借款人。",
        historicalAnalogue: "1994年债市大屠杀 / 2022年英国国债LDI危机",
      },
      deflationary_shock: {
        name: "急性需求冲击与流动性冻结",
        summary: "突发性现金流中断迫使高杠杆主体以折价清仓优质生产性资产。",
        historicalAnalogue: "2020年3月美元现金抢购潮",
      },
    },
    questions: {
      la_01: {
        axisLabel: "损失厌恶与回撤不对称性",
        scenario: "一项核心持仓因短期季报不及预期下跌22%，但您5年期现金流逻辑依然稳固。",
        prompt: "未来48小时内您如何执行资本配置？",
        options: {
          la_01_a: "立即清仓全部头寸以止住心理痛苦",
          la_01_b: "按兵不动但每15分钟刷新一次价格波动",
          la_01_c: "在加仓或减仓前重新核验预设的证伪触发条件",
        },
      },
      la_02: {
        axisLabel: "损失厌恶与回撤不对称性",
        scenario: "您持有两项资产：A盈利+38%，B亏损-29%。现在必须立刻变现 $15,000 现金。",
        prompt: "在无新增基本面信息时，您会卖出哪一笔？",
        options: {
          la_02_a: "只卖出资产A以锁定“确定的盈利”",
          la_02_b: "A和B各卖出一半，不考虑未来期望收益",
          la_02_c: "按未来预期回报与税后成本排序，完全忽略历史买入价",
        },
      },
      la_03: {
        axisLabel: "损失厌恶与回撤不对称性",
        scenario: "一个抛硬币投资机会：正面赚+150%，反面亏-50%（正期望值 = +50%）。",
        prompt: "在单笔仅占总组合3%仓位时，您如何对待重复独立机会？",
        options: {
          la_03_a: "拒绝参与，因为亏损50%的痛感强于盈利150%的快感",
          la_03_b: "只尝试一次，如果第一次亏损就停止",
          la_03_c: "采用分数凯利仓位在多次独立试验中系统性执行",
        },
      },
      hb_01: {
        axisLabel: "近因偏差与羊群传染",
        scenario: "某类资产连续3年年化复利+42%，并占据各大财经媒体头条。",
        prompt: "近期优异表现如何影响您的配置模型？",
        options: {
          hb_01_a: "大幅加仓以免错过“时代红利”",
          hb_01_b: "向市场共识基准权重看齐，避免跑输同行",
          hb_01_c: "评估估值倍数扩张程度与隐含远期内部收益率(IRR)",
        },
      },
      hb_02: {
        axisLabel: "近因偏差与羊群传染",
        scenario: "三位知名宏观评论员同时预测60天内将发生系统性崩盘。",
        prompt: "您原定的组合再平衡计划会发生什么变化？",
        options: {
          hb_02_a: "立即将80%仓位换成现金，直到市场情绪转多",
          hb_02_b: "暂停既定定投计划，等待“前景明朗”",
          hb_02_c: "先核实偿付能力跑道，随后严格遵守机械再平衡区间",
        },
      },
      hb_03: {
        axisLabel: "近因偏差与羊群传染",
        scenario: "尽管严格遵循检查清单，您最近连续4笔交易或决策均以小幅亏损告终。",
        prompt: "第5笔交易时您如何调整风控规则？",
        options: {
          hb_03_a: "放弃原系统，换用上个月表现最好的策略",
          hb_03_b: "翻倍下注以迅速扳回此前4连亏",
          hb_03_c: "在修改参数前先对照预期方差审计样本量是否充足",
        },
      },
      oc_01: {
        axisLabel: "过度自信与概率校准",
        scenario: "您正在为一个自认拥有信息优势的高确信度集中仓位定仓。",
        prompt: "您为基准情景设定的置信区间是多少？",
        options: {
          oc_01_a: "极窄区间(+/- 5%)，投入35%流动净资产",
          oc_01_b: "中等区间(+/- 15%)，心里预设一个非正式止损",
          oc_01_c: "宽阔的90%置信区间，设定最大亏损上限与事前验尸触发器",
        },
      },
      oc_02: {
        axisLabel: "过度自信与概率校准",
        scenario: "过去一年广泛流动性扩张期间，您的集中持仓获得了+68%收益。",
        prompt: "您将这笔收益的主要驱动归因于什么？",
        options: {
          oc_02_a: "卓越的投研选股与分析能力；继续加大杠杆",
          oc_02_b: "主要是个人能力加上一点市场顺风；维持集中度不设上限",
          oc_02_c: "拆解市场贝塔(Beta)与超额阿尔法(Alpha)，按风险预算再平衡",
        },
      },
      oc_03: {
        axisLabel: "过度自信与概率校准",
        scenario: "在投入一笔私募或非流动性项目前，发起方只提供了乐观上行预测。",
        prompt: "您的第一步分析动作是什么？",
        options: {
          oc_03_a: "接受发起方的基准IRR测算，趁窗口关闭前尽快打款",
          oc_03_b: "按经验法则将发起方预测的IRR打八折",
          oc_03_c: "利用同类历史失败基准率运行明确的事前验尸(Pre-Mortem)",
        },
      },
      hd_01: {
        axisLabel: "双曲贴现与时间偏好",
        scenario: "您收到一笔意外的 $25,000 奖金，但应急储备金目前仅够维持3个月。",
        prompt: "您如何配置这笔意外资金？",
        options: {
          hd_01_a: "立即提升每月固定生活消费标准",
          hd_01_b: "100%投入高波动投机资产以求快速翻倍",
          hd_01_c: "先补足6个月国库券生存底线，再机械配置剩余资金",
        },
      },
      hd_02: {
        axisLabel: "双曲贴现与时间偏好",
        scenario: "对比两种结构：方案X在12个月内兑现100%；方案Y以11%年化安静复利15年。",
        prompt: "哪种摩擦最常打断您的长期复利计划？",
        options: {
          hd_02_a: "第2至4年的枯燥期让我转向追逐短期热门叙事",
          hd_02_b: "忽视每年1.5%+的费率拖累，因为第一年账单上看起来微不足道",
          hd_02_c: "两者皆非 — 我自动化核心复利并将投机隔离在限额账户内",
        },
      },
      hd_03: {
        axisLabel: "双曲贴现与时间偏好",
        scenario: "您同时面对年利率19%的短期负债与预期年化14%的投资机会。",
        prompt: "负债与资产操作中哪一项在数学上拥有绝对优先权？",
        options: {
          hd_03_a: "对19%债务仅还最低额，保留资金追逐14%收益",
          hd_03_b: "将现金50/50对半分配给还债与高风险投资",
          hd_03_c: "保留最低流动性后立即清偿19%确定性负利差债务",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "遍历性与非线性毁灭",
        coreMechanism:
          "个体投资者在时间轴上只经历单一连续路径，而非1000个平行宇宙的集合平均。哪怕年化期望+15%，只要每年有5%概率归零，长期终值必然为零。",
        failureMode:
          "用行业横截面平均值或加杠杆回测来为暴露于强平吸收壁垒的仓位辩护。",
        tacticalProtocol:
          "严格限制单一论点的最大下行敞口，确保最坏关联压力下仍保留不少于12个月的流动运营资金。",
      },
      fractional_kelly: {
        title: "分数凯利仓位法则",
        coreMechanism:
          "只有当胜率与赔率零误差已知时全凯利才最优。现实参数会漂移，半凯利可在保留75%最高复利增速的同时将组合方差砍半。",
        failureMode:
          "在牛市期间高估胜率，导致下注超过增长曲线峰值，仓位越大长期财富反而越少。",
        tacticalProtocol:
          "永不超过隐含凯利仓位的0.50倍；当资产相关性超过0.60时将估计胜率下调25%。",
      },
      prospect_asymmetry: {
        title: "前景理论与处置效应不对称",
        coreMechanism:
          "人类对单位亏损的痛苦体验约为等额盈利快感的2.25倍，这导致投资者过早卖出盈利股并死扛亏损股。",
        failureMode:
          "投资组合逐渐沦为劣质资产收容所，而真正的复利引擎却被提前修剪。",
        tacticalProtocol:
          "每天都假设自己今天刚携现金入场重新评估持仓；历史买入成本毫无意义。",
      },
      base_rate_neglect: {
        title: "外部视角与基准率校准",
        coreMechanism:
          "决策者天生喜欢围绕具体项目编织生动的“内部叙事”，而忽视同类历史项目的统计基准成功率。",
        failureMode:
          "在同类历史项目成功率不足15%的情况下，为早期风险项目赋予70%的成功概率。",
        tacticalProtocol:
          "要求每条事前验尸记录在计算期望值前必须填写参考类基准成功率。",
      },
      convexity_concavity: {
        title: "收益凸性与做空波动率凹性",
        coreMechanism:
          "凸性结构锁定下行风险并保留波动率放大时的无限上行空间；凹性结构平时赚取稳定小利，直到尾部事件一次性抹去数年收益。",
        failureMode:
          "把平静市场中的低历史波动率或高夏普比率误认为结构性低风险。",
        tacticalProtocol:
          "审计生息工具中隐藏的卖出看跌期权敞口、赎回限制或债务契约悬崖条款。",
      },
      minsky_instability: {
        title: "明斯基金融不稳定周期",
        coreMechanism:
          "长期宏观稳定会诱导借贷双方压缩安全边际，使资产负债表从对冲型融资滑向投机型乃至庞氏再融资。",
        failureMode:
          "假设历史信贷宽松会在利率冲击时持续，导致抵押物重定价时浮动利率负债陷入绝境。",
        tacticalProtocol:
          "针对+350个基点的浮动利率飙升压力，对个人与企业偿债覆盖率进行压力测试。",
      },
      liquidity_spirals: {
        title: "二阶抵押品与折价螺旋",
        coreMechanism:
          "危机爆发时资产相关性趋近1.0，并非基本面趋同，而是多资产基金必须抛售一切尚有流动性的资产以应付追保。",
        failureMode:
          "在急性系统性去杠杆期间依赖所谓“低相关性”风险资产作为应急储备。",
        tacticalProtocol:
          "将生存流动性严格隔离于主权国库券或受保现金中，对风险资产赋予零应急信用。",
      },
      hyperbolic_drag: {
        title: "双曲时间偏好侵蚀",
        coreMechanism:
          "人类贴现率在“现在”与“下月”之间急剧下降，解释了为何严谨的20年规划常在第3年因即时冲动或恐慌而瓦解。",
        failureMode:
          "为了即时多巴胺满足、过早消费升级或持续费率漏损而牺牲高IRR复利跑道。",
        tacticalProtocol:
          "预先锁定再平衡规则，并在修改长期配置前强制执行72小时冷静期登记。",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "2008年回购折价螺旋与批发融资枯竭",
        era: "2007–2009",
        executiveAbstract:
          "隔夜抵押品折价率如何在72小时内从0–2%飙升至45%+，将表面偿付能力完好的机构变成被迫抛售方。",
        metricLabels: [
          "三方回购折价跃升",
          "标普500峰值回撤",
          "高收益信用利差走阔",
          "跨资产相关性",
        ],
        mechanicsBreakdown: [
          "期限错配：隔夜短期负债为长久期复杂结构化抵押品提供融资。",
          "保证金顺周期性：市值下跌触发更高折价，资本缺口扩张速度快于抛售速度。",
          "行为冻结：机构委员会锚定历史评级，直到买盘彻底消失才被迫割肉。",
        ],
      },
      brief_disposition_retail: {
        title: "散户订单流中的处置效应与负伽马追涨",
        era: "2020–2022",
        executiveAbstract:
          "实证分析显示，过早止盈赢家与逆势摊平输家如何制造年化-4.8%的行为损耗。",
        metricLabels: [
          "年化择时损耗",
          "盈利与亏损持有时长比",
          "换手费率与滑点损耗",
          "10年复利缺口($10万)",
        ],
        metricValues: ["-4.80% / 年", "0.58x", "-1.95% / 年", "-$91,400"],
        mechanicsBreakdown: [
          "损失厌恶不对称诱使投资者收割+8%小利以获得心理确认，却放任-40%亏损扩大。",
          "隐含波动率见顶时的羊群追涨迫使参与者在高位买入昂贵凸性。",
          "事前承诺的证伪触发机制在纪律群体中降低了41%以上的左尾方差。",
        ],
      },
      brief_uk_ldi_2022: {
        title: "2022年英国国债LDI追保踩踏与久期凸性陷阱",
        era: "2022年9月",
        executiveAbstract:
          "当“无风险”主权债收益率四个交易日飙升130个基点时，高杠杆LDI养老金账户瞬间耗尽抵押品。",
        metricLabels: [
          "30年期英债收益率飙升",
          "长端英债价格回撤",
          "隐含LDI杠杆倍数",
          "紧急流动性窗口",
        ],
        metricValues: ["+132 基点", "-31.4%", "4.0x - 7.0x", "< 48 小时"],
        mechanicsBreakdown: [
          "低波动率环境麻痹了受托人，使之忽略30年期主权久期的极端凸性。",
          "集合式LDI工具无法在24小时追保期限内从企业发起方调集现金。",
          "最终引发对底层国债市场的踩踏抛售，直至央行入场干预稳定买盘。",
        ],
      },
      brief_ltcm_1998: {
        title: "1998年长期资本管理公司：模型过度自信与VaR盲区",
        era: "1998年8–9月",
        executiveAbstract:
          "俄罗斯债务违约触发全球避险潮时，25:1杠杆如何将收敛统计套利演变为生存危机。",
        metricLabels: [
          "资产负债表杠杆",
          "VaR日度模型偏离",
          "净值峰值最大回撤",
          "表外名义本金敞口",
        ],
        mechanicsBreakdown: [
          "高斯VaR模型假定历史协方差矩阵在极端压力下保持平稳。",
          "拥挤的共识交易迫使所有竞争交易台同时平仓相同价差，反而进一步拉宽利差。",
          "证明缺乏偿付能力跑道支撑的统计优势在数学上极其脆弱。",
        ],
      },
      brief_1970s_stagflation: {
        title: "名义幻觉与实际购买力侵蚀（1973–1981）",
        era: "1973–1981",
        executiveAbstract:
          "解构货币幻觉：在7–11%持久通胀下，持平的名义股票回报如何悄然摧毁超过48%的实际购买力。",
        metricLabels: [
          "累计CPI涨幅",
          "实际股市回撤(1973-74)",
          "峰值政策利率",
          "实际债券收益率压缩",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "均值 -3.8%"],
        mechanicsBreakdown: [
          "投资者锚定名义账户余额，未能针对货币贬值上调支出预期与门槛回报率。",
          "估值倍数压缩（市盈率从19倍降至7倍）压倒了名义企业盈利增长。",
          "具备定价权的现金流与短久期浮动票据保留了期权灵活性。",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "隔离9个月短期国库券运营安全垫",
        assetOrDomain: "主权流动性",
        thesis:
          "锁定短久期主权收益率，将家庭现金流跑道与股市关联回撤隔离。",
        falsificationTrigger:
          "实际CPI飙升推动短端实际收益率跌破-1.5%且无名义加息补偿。",
        preMortemScenario:
          "若风险资产反弹+25%，产生机会成本诱惑导致过早动用储备金。",
        postMortemNotes: "在第四季度波动飙升期间保持了100%储备纪律。",
      },
      "dec-seed-103": {
        title: "减持权重超22%的集中半导体高贝塔敞口",
        assetOrDomain: "公开市场股票",
        thesis:
          "将非计划的权重漂移再平衡回12%上限，规避单一行业相关性冲击。",
        falsificationTrigger:
          "行业远期EV/EBIT估值压缩至18倍以下且毛利率扩张。",
        preMortemScenario:
          "减仓后标的继续上涨+30%，诱发FOMO情绪而追高买回。",
      },
      "dec-seed-102": {
        title: "连续三周上涨后追高高贝塔突破仓位",
        assetOrDomain: "战术动量",
        thesis: "在缺乏ATR波动率定仓的情况下于反弹中段入场押注趋势延续。",
        falsificationTrigger: "收盘价跌破20日已实现波动率通道下轨。",
        preMortemScenario: "均值回归回调在9天内触发-14%止损出局。",
        postMortemNotes: "6个交易日内触发证伪条件，按事前验尸规则机械离场并锁定亏损上限。",
      },
      "dec-seed-101": {
        title: "在资本开支前清偿11.4%浮动利率信用额度",
        assetOrDomain: "负债管理",
        thesis: "确定的无风险11.4%节省收益显著优于不确定的股票风险溢价。",
        falsificationTrigger: "出现利率低于4.5%固定APR的再融资渠道。",
        preMortemScenario: "若现金储备跌破5个月支出线将出现短暂流动性趋紧。",
      },
    },
  },
};

const CONTENT_PACKS: Record<ContentLocale, LocalizedDataPack> = {
  ...CORE_CONTENT_PACKS,
  ...CONTENT_PACKS_A,
  ...CONTENT_PACKS_B,
  ...CONTENT_PACKS_C,
};

export function getLocalizedMacroRegime(
  regime: MacroRegimePreset,
  language: LanguageCode
): MacroRegimePreset {
  const pack = CONTENT_PACKS[language as ContentLocale]?.regimes[regime.id];
  if (!pack) return regime;
  return {
    ...regime,
    name: pack.name,
    summary: pack.summary,
    historicalAnalogue: pack.historicalAnalogue,
  };
}

export function getLocalizedDiagnosticQuestion(
  question: DiagnosticQuestion,
  language: LanguageCode
): DiagnosticQuestion {
  const pack = CONTENT_PACKS[language as ContentLocale]?.questions[question.id];
  if (!pack) return question;
  return {
    ...question,
    axisLabel: pack.axisLabel,
    scenario: pack.scenario,
    prompt: pack.prompt,
    options: question.options.map((opt) => ({
      ...opt,
      label: pack.options[opt.id] ?? opt.label,
    })),
  };
}

export function getLocalizedMentalModel(
  model: MentalModelItem,
  language: LanguageCode
): MentalModelItem {
  const pack = CONTENT_PACKS[language as ContentLocale]?.models[model.id];
  if (!pack) return model;
  return {
    ...model,
    title: pack.title,
    coreMechanism: pack.coreMechanism,
    failureMode: pack.failureMode,
    tacticalProtocol: pack.tacticalProtocol,
  };
}

export function getLocalizedResearchBrief(
  brief: ResearchBriefItem,
  language: LanguageCode
): ResearchBriefItem {
  const pack = CONTENT_PACKS[language as ContentLocale]?.briefs[brief.id];
  if (!pack) return brief;
  return {
    ...brief,
    title: pack.title,
    era: pack.era,
    executiveAbstract: pack.executiveAbstract,
    quantitativeMetrics: brief.quantitativeMetrics.map((m, i) => ({
      label: pack.metricLabels[i] ?? m.label,
      value: pack.metricValues?.[i] ?? m.value,
    })),
    mechanicsBreakdown: pack.mechanicsBreakdown,
  };
}

export function getLocalizedLedgerEntry(
  entry: DecisionLedgerEntry,
  language: LanguageCode
): DecisionLedgerEntry {
  const pack = CONTENT_PACKS[language as ContentLocale]?.ledgerSeeds?.[entry.id];
  if (!pack) return entry;
  return {
    ...entry,
    title: pack.title,
    assetOrDomain: pack.assetOrDomain,
    thesis: pack.thesis,
    falsificationTrigger: pack.falsificationTrigger,
    preMortemScenario: pack.preMortemScenario,
    postMortemNotes: entry.postMortemNotes
      ? pack.postMortemNotes ?? entry.postMortemNotes
      : undefined,
  };
}
