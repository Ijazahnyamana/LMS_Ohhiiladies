import {
  AssessmentQuestion,
  CaseStudyItem,
  FactCheckClaim,
  ModuleMetadata,
  RedFlagScenario,
  SourceRegisterEntry,
} from '../types/lms';

export const MODULES_CATALOG: ModuleMetadata[] = [
  {
    id: 'm1',
    week: 1,
    code: 'M1',
    title: 'Know Your Normal',
    subtitle: '4 parameter siklus, mengapa tidak harus 28 hari, dan perbandingan rujukan FIGO vs ACOG.',
    speaker: 'Dokter SpOG / Bidan',
    duration: 'Live ≤ 60 mnt + Rekaman',
    loCode: 'LO1',
    loSummary: 'Menyebut 4 parameter siklus dan menjelaskan rentang rujukan FIGO (24–38 hari) vs ACOG dewasa (21–35 hari).',
    evidenceAnchors: ['FIGO 2018', 'ACOG 2015', 'Bull et al. 2019'],
    corePoints: [
      'Ada 4 parameter klinis untuk membaca siklus: Frekuensi (panjang siklus), Durasi perdarahan, Keteraturan (selisih terpendek–terpanjang), dan Volume aliran.',
      'Bull et al. (2019) pada >600.000 siklus menemukan rata-rata siklus 29,3 hari dan hanya 13% siklus yang tepat 28 hari.',
      'Rujukan klinis bisa sedikit berbeda: FIGO 2018 memakai 24–38 hari dan durasi ≤8 hari; ACOG 2015 (dewasa) memakai 21–35 hari dan menandai >7 hari untuk evaluasi. Keduanya sepakat: kenali pola dasar dirimu sendiri.',
    ],
  },
  {
    id: 'm2',
    week: 2,
    code: 'M2',
    title: 'Read Your Pattern',
    subtitle: 'Cara menghitung siklus yang benar, membaca tren minimal 3 siklus, dan 6 studi kasus nyata.',
    speaker: 'Fasilitator Terlatih + Bidan',
    duration: 'Live ≤ 60 mnt + Latihan 15 mnt',
    loCode: 'LO2 & LO3',
    loSummary: 'Menghitung panjang siklus & durasi dari catatan sendiri serta mengklasifikasi 6 pola kasus: dalam rentang, perlu observasi, atau perlu evaluasi.',
    evidenceAnchors: ['FIGO 2018', 'Poitras et al.', 'Michie et al. 2013'],
    corePoints: [
      'Hari ke-1 siklus adalah hari pertama darah haid keluar penuh (bukan bercak tipis 1–2 tetes sebelumnya). Panjang siklus dihitung dari Hari ke-1 hingga sehari sebelum Hari ke-1 haid berikutnya.',
      'Keteraturan diukur dari selisih siklus terpendek dan terpanjang: ≤7 hari (usia 26–41) atau ≤9 hari (usia 18–25 & 42–45) menurut FIGO 2018.',
      'Stres psikologis, kurang tidur, dan beban hidup berasosiasi dengan perubahan siklus (Poitras dkk.), tetapi bukan berarti setiap gangguan boleh diabaikan sebagai "stres biasa".',
    ],
  },
  {
    id: 'm3',
    week: 3,
    code: 'M3',
    title: 'Red Flags & Seeking Care',
    subtitle: 'Daftar tanda bahaya satu halaman, mengatasi rasa takut periksa, dan menyusun Kartu Konsultasi.',
    speaker: 'Dokter SpOG + Bidan',
    duration: 'Live ≤ 60 mnt + Q&A Terkumpul',
    loCode: 'LO5 & LO6',
    loSummary: 'Memilih langkah tepat pada skenario tanda bahaya, menyebut ≥5 tanda bahaya, dan menyusun Kartu Konsultasi pribadi.',
    evidenceAnchors: ['FIGO 2018', 'AFP 2019', 'NHS Scotland', 'AFP 2021', 'Lancet 2026'],
    corePoints: [
      'Tanda bahaya yang perlu evaluasi medis: perdarahan >8 hari, jeda tanpa haid >90 hari, perdarahan/flek antar-haid atau pascakoitus, nyeri progresif makin berat, volume pembalut penuh <2 jam, atau pusing berat/pingsan.',
      'Takut diperiksa sangat manusiawi (muncul berulang di assessment komunitas). Di kunjungan pertama, kamu berhak menjelaskan rasa gugupmu, membawa pendamping, dan bertanya sebelum tindakan apa pun dilakukan.',
      'Pilihan layanan tidak harus selalu berbayar mahal: kamu dapat memulai dari fasilitas publik (Puskesmas / faskes tingkat 1 JKN) atau bidan untuk rujukan berjenjang ke SpOG.',
    ],
  },
  {
    id: 'm4',
    week: 4,
    code: 'M4',
    title: 'Fuel, Move & Rest',
    subtitle: 'Gizi seimbang bahan lokal Indonesia, bukti jujur suplemen & IF, serta gerak sesuai energi personal.',
    speaker: 'Ahli Gizi (Tinjauan Apoteker Klinis)',
    duration: 'Live ≤ 60 mnt + Panduan Menu Lokal',
    loCode: 'LO7',
    loSummary: 'Menyusun rencana makan 7 hari dengan bahan lokal terjangkau dan memahami kapan perlu konsultasi sebelum memakai suplemen.',
    evidenceAnchors: ['WHO 2011', 'McNulty et al. 2020', 'Jirapak et al. 2026'],
    corePoints: [
      'Gizi seimbang tidak perlu bahan impor mahal: tempe, tahu, telur, ikan kembung, bayam, hati ayam, kacang hijau, dan ubi sudah kaya zat besi, protein, dan serat.',
      'Suplemen & Tablet Tambah Darah (TTD): WHO (2011) merekomendasikan TTD sebagai kebijakan populasi saat prevalensi anemia ≥20%; untuk keputusan pribadi, cek kondisi/Hb ke tenaga kesehatan terlebih dahulu.',
      'Intermittent Fasting & Olahraga per Fase: bukti efek IF pada hormon reproduksi perempuan masih terbatas (Jirapak 2026), dan efek fase pada performa olahraga bersifat trivial (McNulty 2020). Fokus pada keteraturan makan, tidur, dan gerak yang realistis.',
    ],
  },
  {
    id: 'm5',
    week: 5,
    code: 'M5',
    title: 'Mind & Emotions',
    subtitle: 'Membedakan PMS wajar vs tanda PMDD, kaitan stres–siklus, dan skrip komunikasi untuk pasangan/keluarga.',
    speaker: 'Psikolog Klinis',
    duration: 'Live ≤ 60 mnt + Kelompok Kecil',
    loCode: 'LO8',
    loSummary: 'Mengenali batas PMS vs kebutuhan evaluasi psikologis/medis dan menulis 3 kalimat pembuka untuk pasangan, keluarga, atau tenaga kesehatan.',
    evidenceAnchors: ['Bencker et al. 2025', 'Poitras et al.', 'Hennegan et al. 2021'],
    corePoints: [
      'Gejala pramenstruasi (mood swing, mudah lelah, menangis) dipengaruhi interaksi hormon dan stres (Bencker 2025). Merasakannya bukan berarti kamu gagal mengendalikan diri.',
      'Bila gejala emosi sangat berat hingga melumpuhkan pekerjaan, relasi, atau memicu pikiran menyakiti diri secara berulang menjelang haid, hindari self-diagnosis PMDD—jadwalkan evaluasi bersama psikolog klinis atau dokter.',
      'Menyiapkan 3 kalimat pembuka membantu membuka percakapan yang sering terasa canggung dengan pasangan, keluarga, atau dokter tanpa harus menjelaskan semuanya sekaligus.',
    ],
  },
  {
    id: 'm6',
    week: 6,
    code: 'M6',
    title: 'Life-Stage Tracks',
    subtitle: 'Jalur opsional & ruang tertutup: KB & fertilitas, vaksin HPV dewasa, usia 40-an, serta pengenalan PMOS & kista.',
    speaker: 'Bidan / Dokter SpOG',
    duration: 'Sesi Tertutup ≤ 60 mnt (Opsional)',
    loCode: 'LO6 & LO8',
    loSummary: 'Memahami fakta berbasis bukti sesuai fase hidup dan menyiapkan daftar pertanyaan konsultasi pribadi.',
    evidenceAnchors: ['Girum & Wasie 2018', 'WHO/CDC Family Planning', 'WHO/UNICEF HPV', 'Lancet 2026'],
    corePoints: [
      'Topik seksual, KB, dan fertilitas sering dianggap tabu di grup besar padahal sangat dibutuhkan. Di LMS ini, materi disusun sebagai ruang belajar privat non-menghakimi.',
      'Semua data efektivitas KB, pengembalian kesuburan, vaksin HPV dewasa, dan kondisi spesifik (PMOS/kista) disajikan untuk literasi dan persiapan konsultasi—bukan diagnosis pribadi.',
    ],
    isOptional: true,
    isPrivateTrack: true,
  },
];

export const PRE_POST_TEST_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 't1',
    loTag: 'LO1 · Parameter Normal',
    question:
      'Menurut rujukan klinis FIGO 2018, berapakah rentang panjang siklus menstruasi normal pada perempuan usia reproduktif?',
    options: [
      'Tepat 28 hari setiap bulan',
      '24 hingga 38 hari',
      '20 hingga 28 hari',
      '30 hingga 45 hari',
    ],
    correctIndex: 1,
    rationale:
      'FIGO 2018 menetapkan frekuensi/panjang siklus normal adalah 24–38 hari (sementara ACOG 2015 memakai 21–35 hari untuk dewasa). Memahami kedua rujukan mencegah kecemasan berlebih pada siklus 36–38 hari yang teratur.',
    source: 'FIGO 2018 · ACOG 2015',
  },
  {
    id: 't2',
    loTag: 'LO1 · Variasi Nyata',
    question:
      'Berdasarkan studi Bull dkk. (2019) terhadap lebih dari 600.000 siklus nyata, berapa persen siklus yang tepat berlangsung 28 hari?',
    options: ['Sekitar 75%', 'Sekitar 50%', 'Hanya sekitar 13%', 'Hampir 90%'],
    correctIndex: 2,
    rationale:
      'Hanya sekitar 13% siklus yang tepat 28 hari, dengan rata-rata 29,3 hari. Variasi antar perempuan sangat wajar.',
    source: 'Bull et al., npj Digit Med 2019',
  },
  {
    id: 't3',
    loTag: 'LO2 · Cara Menghitung',
    question:
      'Bagaimana cara menghitung panjang 1 siklus menstruasi dengan benar?',
    options: [
      'Dari hari terakhir haid hingga hari pertama haid berikutnya',
      'Dari Hari ke-1 darah haid keluar hingga sehari sebelum Hari ke-1 haid berikutnya',
      'Jumlah hari saat darah keluar saja',
      'Dari hari ovulasi hingga hari terakhir haid',
    ],
    correctIndex: 1,
    rationale:
      'Panjang siklus selalu dihitung mulai Hari ke-1 perdarahan haid sampai satu hari sebelum Hari ke-1 haid bulan berikutnya.',
    source: 'FIGO 2018 · Modul 2',
  },
  {
    id: 't4',
    loTag: 'LO2 · Keteraturan',
    question:
      'Untuk perempuan usia 26–41 tahun, selisih antara siklus terpendek dan terpanjang yang masih dianggap teratur menurut FIGO 2018 adalah:',
    options: ['≤ 2 hari', '≤ 7 hari', '≤ 20 hari', 'Harus 0 hari (selalu sama persis)'],
    correctIndex: 1,
    rationale:
      'FIGO 2018 menetapkan variasi/selisih siklus terpendek–terpanjang ≤ 7 hari untuk usia 26–41 tahun, dan ≤ 9 hari untuk usia 18–25 serta 42–45 tahun.',
    source: 'FIGO 2018',
  },
  {
    id: 't5',
    loTag: 'LO5 · Tanda Bahaya Durasi',
    question:
      'Seorang anggota mengalami perdarahan haid terus-menerus selama 12 hari. Apa langkah paling tepat menurut panduan keselamatan?',
    options: [
      'Tunggu sampai hari ke-15 sambil minum ramuan pelancar',
      'Anggap normal selama tidak pingsan',
      'Kategorikan sebagai tanda bahaya (FIGO > 8 hari) dan jadwalkan evaluasi ke bidan/dokter',
      'Langsung membeli suplemen hormon secara mandiri',
    ],
    correctIndex: 2,
    rationale:
      'Menurut FIGO 2018, perdarahan > 8 hari tergolong berkepanjangan (AUB) dan memerlukan evaluasi tenaga kesehatan untuk mencari penyebab serta mencegah anemia.',
    source: 'FIGO 2018 · AFP 2019',
  },
  {
    id: 't6',
    loTag: 'LO5 · Tanda Bahaya Lainnya',
    question:
      'Manakah kombinasi gejala berikut yang seluruhnya termasuk tanda bahaya dan membutuhkan evaluasi medis?',
    options: [
      'Siklus 30 hari, kram ringan hari ke-1, nafsu makan naik sebelum haid',
      'Flek antar-haid/pascakoitus, tidak haid > 90 hari, nyeri makin berat dari bulan ke bulan',
      'Durasi haid 5 hari, cairan serviks jernih di tengah siklus, rasa lelah ringan',
      'Siklus bergeser 3 hari saat lembur, jerawat ringan menjelang haid',
    ],
    correctIndex: 1,
    rationale:
      'Perdarahan antar-haid/pascakoitus (NHS Scotland), jeda ≥ 90 hari (ACOG), dan nyeri progresif (kemungkinan dismenore sekunder, AFP 2021) adalah tanda bahaya klinis.',
    source: 'ACOG 2015 · NHS Scotland · AFP 2021',
  },
  {
    id: 't7',
    loTag: 'LO4 · Fact-check 4 Kriteria',
    question:
      'Saat melihat konten viral tentang "diet hormon" atau "suplemen rahim", 4 kriteria sumber yang diajarkan di Fact-check Corner adalah:',
    options: [
      'Jumlah likes, komentar, pengikut, dan desain estetik',
      'Siapa sumbernya, apa buktinya, kapan tanggalnya, dan adakah kepentingan/sponsor',
      'Harga produk, testimoni selebritas, kemasan alami, dan label impor',
      'Viral di media sosial, memakai kata "dokter", dan terasa cocok di perasaan',
    ],
    correctIndex: 1,
    rationale:
      'Empat kriteria literasi informasi—Siapa, Bukti, Tanggal, dan Kepentingan—membantu memilah informasi kredibel dari klaim pemasaran.',
    source: 'Fact-check Corner · Kurikulum In Her Cycle',
  },
  {
    id: 't8',
    loTag: 'LO7 · Olahraga & IF',
    question:
      'Apa kesimpulan bukti ilmiah terkini mengenai olahraga ketat per fase siklus dan Intermittent Fasting (IF) pada perempuan?',
    options: [
      'Olahraga berat saat haid terbukti merusak rahim pada semua perempuan',
      'Efek fase pada performa olahraga bersifat trivial (bukti rendah), dan dampak IF pada hormon reproduksi perempuan belum jelas',
      'Semua perempuan wajib melakukan IF 16:8 pada fase folikular',
      'Olahraga hanya boleh dilakukan pada fase ovulasi',
    ],
    correctIndex: 1,
    rationale:
      'McNulty dkk. (2020) menemukan efek fase pada performa olahraga bersifat trivial tanpa panduan umum kaku, sementara Jirapak dkk. (2026) menegaskan bukti TRE/IF pada hormon reproduksi masih belum jelas.',
    source: 'McNulty 2020 · Jirapak 2026',
  },
  {
    id: 't9',
    loTag: 'LO6 · KB & Fertilitas',
    question:
      'Manakah pernyataan yang akurat secara ilmiah terkait pengembalian kesuburan setelah berhenti KB dan efektivitas senggama terputus?',
    options: [
      'Pemakaian IUD atau KB hormonal menyebabkan kemandulan permanen pada mayoritas perempuan',
      'Sekitar 83,1% perempuan hamil dalam 12 bulan setelah berhenti KB; sedangkan senggama terputus memiliki angka kegagalan lazim ≈20 kehamilan/100 perempuan/tahun',
      'Senggama terputus 99% efektif dan melindungi dari infeksi menular seksual (IMS)',
      'Sterilisasi terbukti menyebabkan penyakit jantung koroner',
    ],
    correctIndex: 1,
    rationale:
      'Meta-analisis Girum & Wasie (2018) mencatat pooled kehamilan 83,1% dalam 12 bulan pasca berhenti KB tanpa beda bermakna antara KB hormonal dan IUD. Sementara senggama terputus memiliki kegagalan lazim ≈20/100 perempuan/tahun dan tidak melindungi IMS (WHO/CDC).',
    source: 'Girum & Wasie 2018 · WHO Family Planning Handbook · CDC',
  },
  {
    id: 't10',
    loTag: 'LO8 · Peran Edukasi & PMOS',
    question:
      'Apa batas peran utama kelas edukasi In Her Cycle saat peserta menduga dirinya mengalami PMDD atau PMOS (nama konsensus baru PCOS)?',
    options: [
      'Peserta bisa langsung mendiagnosis diri sendiri lewat kuis online',
      'Moderator grup dapat meresepkan obat atau suplemen melalui chat',
      'Kelas memberi literasi dan Kartu Konsultasi; diagnosis dan terapi hanya dilakukan oleh dokter/psikolog klinis',
      'Gejala cukup diabaikan selama belum menikah',
    ],
    correctIndex: 2,
    rationale:
      'Prinsip keselamatan In Her Cycle: tidak mendiagnosis di kelas/grup. PMOS (Lancet 2026) dan PMDD memerlukan evaluasi tenaga profesional (dokter SpOG/psikolog klinis).',
    source: 'Lancet 2026 · Protokol Tata Kelola LnG',
  },
];

export const CASE_STUDIES_M2: CaseStudyItem[] = [
  {
    id: 'cs1',
    title: 'Kasus 1 · Siklus 36–37 Hari yang Konsisten',
    profile: 'Perempuan 27 tahun, bekerja penuh waktu, mencatat 4 siklus terakhir.',
    pattern: 'Panjang siklus: 36, 37, 36, 35 hari. Durasi haid 5 hari, aliran sedang, tidak ada flek antar-haid.',
    correctLevel: 'normal',
    recommendedAction: 'amati',
    explanation:
      'Dalam rentang rujukan FIGO 2018 (frekuensi 24–38 hari, durasi ≤8 hari, selisih terpendek–terpanjang hanya 2 hari ≤7 hari). Meski melewati batas 35 hari versi ACOG, polanya sangat konsisten dan tanpa tanda bahaya—cukup lanjutkan pencatatan (Amati).',
    source: 'FIGO 2018 · Bull et al. 2019',
  },
  {
    id: 'cs2',
    title: 'Kasus 2 · Perdarahan Haid 27 Hari',
    profile: 'Perempuan 29 tahun, sempat menjalani terapi hormon beberapa bulan lalu.',
    pattern: 'Darah terus keluar selama 27 hari berturut-turut dengan volume naik-turun, mulai merasa lemas.',
    correctLevel: 'evaluate',
    recommendedAction: 'periksa',
    explanation:
      'Perlu evaluasi medis segera! Menurut FIGO 2018, durasi >8 hari adalah perdarahan berkepanjangan (AUB), apalagi sudah 27 hari disertai lemas (risiko anemia). Tidak boleh ditunda atau cukup dijawab "hormonnya tidak salah".',
    source: 'FIGO 2018 · AFP 2019 · Protokol Keselamatan LnG',
  },
  {
    id: 'cs3',
    title: 'Kasus 3 · Siklus Bergeser 5 Hari Saat Stres Berat',
    profile: 'Perempuan 24 tahun, sedang merawat orang tua sakit sambil menyusun tugas akhir.',
    pattern: 'Biasanya 29–31 hari; bulan ini mundur jadi 35 hari dengan tidur 4–5 jam/malam. Durasi haid tetap 6 hari, tanpa nyeri berat.',
    correctLevel: 'observe',
    recommendedAction: 'ubah',
    explanation:
      'Masih di batas wajar/perlu observasi. Selisih 6 hari masih ≤9 hari untuk usia 18–25 tahun (FIGO). Stres psikologis dan kurang tidur berasosiasi dengan pergeseran siklus (Poitras dkk.). Pantau 2 siklus berikutnya sambil memperbaiki tidur; periksa bila tren memanjang >38 hari terus berlanjut.',
    source: 'FIGO 2018 · Poitras et al.',
  },
  {
    id: 'cs4',
    title: 'Kasus 4 · Flek Berulang di Hari ke-18 & Pascakoitus',
    profile: 'Perempuan 31 tahun, sudah menikah, menggunakan kontrasepsi non-hormonal.',
    pattern: 'Panjang siklus 29 hari, durasi haid 5 hari, tetapi 2 bulan terakhir muncul bercak darah di luar jadwal haid dan setelah berhubungan.',
    correctLevel: 'evaluate',
    recommendedAction: 'periksa',
    explanation:
      'Perlu evaluasi medis! Perdarahan antar-haid (intermenstrual) dan pascakoitus selalu memerlukan pemeriksaan tenaga kesehatan untuk mengecek serviks dan penyebab struktural lainnya.',
    source: 'NHS Scotland Right Decisions · AFP 2019',
  },
  {
    id: 'cs5',
    title: 'Kasus 5 · Tidak Haid Selama 95 Hari',
    profile: 'Perempuan 26 tahun, belum menikah, berat badan turun drastis dalam 3 bulan karena diet ekstrem.',
    pattern: 'Terakhir haid lebih dari 3 bulan lalu (>90 hari). Sebelumnya siklus 32–34 hari.',
    correctLevel: 'evaluate',
    recommendedAction: 'periksa',
    explanation:
      'Perlu evaluasi medis! Jeda tanpa haid >90 hari (amenorrhea sekunder) termasuk indikator klinis ACOG/FIGO yang memerlukan pemeriksaan dokter untuk mengevaluasi kecukupan energi, tiroid, atau fungsi ovarium.',
    source: 'ACOG Committee Opinion No. 651 · FIGO 2018',
  },
  {
    id: 'cs6',
    title: 'Kasus 6 · Nyeri Haid Makin Berat Tiap Bulan',
    profile: 'Perempuan 28 tahun, pengguna IUD atau pasca menikah, takut periksa karena khawatir penyakit serius.',
    pattern: 'Panjang siklus 30 hari dan durasi 6 hari, namun 4 siklus terakhir nyeri perut semakin berat hingga tidak bisa bangun kerja meski sudah kompres hangat.',
    correctLevel: 'evaluate',
    recommendedAction: 'periksa',
    explanation:
      'Perlu evaluasi medis! Nyeri haid yang progresif makin berat dan mengganggu aktivitas adalah tanda kemungkinan dismenore sekunder (misalnya endometriosis, mioma, atau posisi IUD perlu dicek). Siapkan Kartu Konsultasi dan ajak pendamping agar lebih tenang.',
    source: 'AFP 2021 (Dysmenorrhea) · AFP 2014',
  },
];

export const RED_FLAG_LIST = [
  {
    id: 'rf-duration',
    title: 'Durasi haid > 8 hari',
    detail: 'FIGO 2018 mengategorikan perdarahan > 8 hari sebagai berkepanjangan (ACOG menyarankan evaluasi sejak > 7 hari).',
    urgency: 'Segera jadwalkan evaluasi',
  },
  {
    id: 'rf-gap',
    title: 'Tidak haid > 90 hari (atau siklus sering > 38 hari / < 24 hari)',
    detail: 'Jeda 3 bulan tanpa haid pada kondisi tidak hamil/menyusui perlu ditelusuri penyebabnya (ACOG 2015 · FIGO 2018).',
    urgency: 'Jadwalkan evaluasi',
  },
  {
    id: 'rf-intermenstrual',
    title: 'Flek/perdarahan antar-haid atau setelah berhubungan (pascakoitus)',
    detail: 'Panduan NHS Scotland menetapkan gejala ini selalu membutuhkan pemeriksaan tenaga kesehatan.',
    urgency: 'Jadwalkan evaluasi',
  },
  {
    id: 'rf-volume',
    title: 'Volume sangat deras (pembalut penuh < 2 jam atau gumpalan besar berulang)',
    detail: 'Tanda kehilangan darah berlebih (>80 mL secara klinis) yang meningkatkan risiko anemia defisiensi besi.',
    urgency: 'Prioritas periksa segera',
  },
  {
    id: 'rf-pain',
    title: 'Nyeri haid progresif makin berat atau nyeri di luar jadwal haid',
    detail: 'Dapat mengarah pada dismenore sekunder (mis. endometriosis) bila tidak membaik dengan perawatan awal (AFP 2021).',
    urgency: 'Jadwalkan evaluasi',
  },
  {
    id: 'rf-systemic',
    title: 'Pusing berat, hampir pingsan, sesak, atau sangat pucat saat haid',
    detail: 'Membutuhkan pemeriksaan segera di fasilitas kesehatan (Puskesmas/IGD/dokter) untuk mengecek kadar Hb dan stabilitas tubuh.',
    urgency: 'Evaluasi segera / IGD bila darurat',
  },
];

export const RED_FLAG_SCENARIOS_M3: RedFlagScenario[] = [
  {
    id: 'rfs1',
    situation:
      'Temanmu di grup bercerita bahwa haidnya sudah berlangsung 19 hari tanpa berhenti, tetapi ia takut ke dokter karena khawatir langsung divonis penyakit berat. Langkah apa yang paling tepat?',
    options: [
      {
        id: 'a',
        label: 'Menyarankannya menunggu sampai 1 bulan sambil mencoba teh herbal yang viral.',
        isBest: false,
        feedback: 'Menunda perdarahan >8 hari berisiko memperparah anemia dan menunda penanganan penyebab medis.',
      },
      {
        id: 'b',
        label: 'Menvalidasi rasa takutnya tanpa mendiagnosis, menjelaskan bahwa >8 hari adalah tanda bahaya klinis, lalu membantunya menyiapkan Kartu Konsultasi ke Puskesmas/bidan/SpOG.',
        isBest: true,
        feedback: 'Tepat! Empatik, tidak mendiagnosis, memberi ambang klinis jelas (FIGO >8 hari), dan menawarkan jalur layanan nyata termasuk fasilitas publik.',
      },
      {
        id: 'c',
        label: 'Langsung mendiagnosisnya mengalami kista di grup chat agar ia cepat takut dan pergi.',
        isBest: false,
        feedback: 'Mendiagnosis di grup melanggar prinsip keselamatan dan justru meningkatkan ketakutan sehingga peserta makin enggan periksa.',
      },
    ],
    source: 'FIGO 2018 · Protokol Tanda Bahaya LnG',
  },
  {
    id: 'rfs2',
    situation:
      'Kamu mengalami kram hari pertama dan kedua yang membaik setelah kompres hangat dan istirahat, siklusmu rutin 30–32 hari selama 5 hari tanpa flek tambahan. Keputusan terbaik?',
    options: [
      {
        id: 'a',
        label: 'Amati & lanjutkan pencatatan rutin — pola ini masih berada dalam rentang rujukan normal.',
        isBest: true,
        feedback: 'Tepat! Mengenali apa yang masih normal sama pentingnya dengan mengenali tanda bahaya agar kita merasa tenang dan terkendali.',
      },
      {
        id: 'b',
        label: 'Panik dan langsung membeli 4 jenis suplemen hormon dari media sosial.',
        isBest: false,
        feedback: 'Tidak perlu suplemen tanpa indikasi klinis. Pola 30–32 hari dengan durasi 5 hari berada sepenuhnya dalam rentang normal FIGO & ACOG.',
      },
    ],
    source: 'FIGO 2018 · AFP 2021',
  },
  {
    id: 'rfs3',
    situation:
      'Selama 3 bulan terakhir kamu sering menangis tak terkendali, merasa putus asa, dan tak mampu bekerja setiap pekan menjelang haid. Langkah paling bijak?',
    options: [
      {
        id: 'a',
        label: 'Menyimpulkan sendiri bahwa kamu pasti PMDD dan memendamnya karena malu.',
        isBest: false,
        feedback: 'Hindari self-diagnosis dan rasa bersalah. Gejala yang mengganggu fungsi harian layak mendapatkan pendampingan profesional.',
      },
      {
        id: 'b',
        label: 'Mencatat pola emosi minimal 2 siklus dan menjadwalkan konsultasi dengan psikolog klinis atau dokter.',
        isBest: true,
        feedback: 'Tepat! Catatan 2 siklus sangat membantu psikolog klinis atau dokter mengevaluasi apakah itu PMS berat, PMDD, atau kondisi stres lainnya.',
      },
    ],
    source: 'Bencker et al. 2025 · Modul 5',
  },
];

export const FACT_CHECK_CLAIMS: FactCheckClaim[] = [
  {
    id: 'fc1',
    claim: '"Rentang normal siklus wanita hanya 24–35 hari; kalau 36–38 hari pasti tidak normal."',
    context: 'Sering beredar di sesi tanya-jawab maupun infografis media sosial.',
    verdict: 'sebagian-selaras',
    verdictLabel: 'Sebagian Selaras · Perlu Konteks Rujukan',
    criteriaBreakdown: {
      siapa: 'Bisa datang dari praktisi atau kreator yang hanya merujuk satu pedoman (ACOG 21–35 hari).',
      bukti: 'FIGO 2018 menetapkan 24–38 hari sebagai normal; ACOG 2015 memakai 21–35 hari untuk dewasa. Siklus 36–38 hari yang teratur masih dalam rentang FIGO.',
      tanggal: 'Revisi konsensus FIGO diterbitkan 2018 dan masih menjadi rujukan global.',
      kepentingan: 'Biasanya bukan konflik komersial, melainkan penyederhanaan informasi tanpa menyebut sumber.',
    },
    summary: 'Selalu cek rujukan mana yang dipakai dan lihat 4 parameter sekaligus (termasuk keteraturan dan durasi), bukan sekadar satu angka.',
    source: 'FIGO 2018 · ACOG 2015 · Bagian 17.3',
  },
  {
    id: 'fc2',
    claim: '"Semua gangguan hormon reproduksi perempuan pasti diawali oleh gangguan metabolisme."',
    context: 'Muncul saat membahas perubahan nama PCOS menjadi PMOS.',
    verdict: 'tidak-didukung',
    verdictLabel: 'Generalisasi Berlebihan',
    criteriaBreakdown: {
      siapa: 'Terkadang disampaikan untuk menekankan pentingnya diet/metabolisme.',
      bukti: 'Konsensus Lancet 2026 memang mengganti nama PCOS menjadi PMOS (Polyendocrine Metabolic Ovarian Syndrome), tetapi tidak menyatakan semua gangguan reproduksi diawali metabolisme.',
      tanggal: 'Konsensus Lancet terbit 2026; kriteria diagnosis klinis tidak otomatis menyamakan semua gangguan haid.',
      kepentingan: 'Waspadai bila klaim ini dipakai untuk menjual program diet atau suplemen metabolik mahal.',
    },
    summary: 'Nama PMOS terverifikasi (Lancet 2026), tetapi gangguan siklus juga bisa disebabkan faktor struktural (mioma, polip), tiroid, stres, atau obat-obatan.',
    source: 'Lancet 2026 · Yale Medicine · Bagian 17.3',
  },
  {
    id: 'fc3',
    claim: '"Vaksin HPV berbahaya / tidak berguna lagi bagi perempuan dewasa usia 20-an ke atas."',
    context: 'Keraguan yang muncul di formulir privat komunitas (R14).',
    verdict: 'tidak-didukung',
    verdictLabel: 'Mispersepsi · Perlu Konsultasi Nakes',
    criteriaBreakdown: {
      siapa: 'Umumnya berasal dari potongan video media sosial tanpa rujukan epidemiologi.',
      bukti: 'Program imunisasi HPV nasional gratis Indonesia menarget siswi kelas 5–6 / usia 11–12 tahun (cakupan dosis pertama >89% di 2023). Perempuan dewasa 18–49 di luar target gratis tetap dapat berkonsultasi ke dokter mengenai manfaat dan jadwal vaksinasi mandiri.',
      tanggal: 'Laporan WHO Indonesia (2023) & UNICEF Indonesia (2025).',
      kepentingan: 'Sering dipicu disinformasi dan keraguan kehalalan; diskusikan dengan dokter serta rujukan otoritas resmi.',
    },
    summary: 'Efektivitas terbaik memang sebelum paparan usia remaja, namun perempuan dewasa tetap disarankan berkonsultasi dengan dokter untuk menilai manfaat pribadi.',
    source: 'WHO Indonesia 2023 · UNICEF Indonesia 2025 · JHU IVAC',
  },
  {
    id: 'fc4',
    claim: '"KB sterilisasi (tubektomi) bikin perempuan terkena penyakit jantung."',
    context: 'Kekhawatiran yang ditulis responden di assessment komunitas (R4).',
    verdict: 'belum-terverifikasi',
    verdictLabel: 'Tidak Ditemukan Bukti Pendukung',
    criteriaBreakdown: {
      siapa: 'Kabar dari mulut ke mulut ("pernah dengar katanya...").',
      bukti: 'Desk research terhadap pedoman KB global (WHO/CDC) tidak menemukan bukti bahwa sterilisasi menyebabkan penyakit jantung. Untuk pilihan KB jangka panjang, tetap diperlukan konseling dokter.',
      tanggal: 'Tidak ada publikasi klinis kredibel yang mendukung klaim kausal tersebut.',
      kepentingan: 'Mitos sosial yang memicu ketakutan mengambil keputusan kontrasepsi sadar.',
    },
    summary: 'Jangan mengambil keputusan KB hanya dari rumor. Gunakan Modul 6 dan konsultasi bidan/SpOG untuk menimbang manfaat dan risiko tiap metode.',
    source: 'WHO Family Planning Handbook · Bagian 16.5',
  },
  {
    id: 'fc5',
    claim: '"Intermittent Fasting (IF) per fase siklus dan olahraga berat saat haid membuat haid tidak deras itu wajar."',
    context: 'Tren wellness yang sering ditanyakan peserta.',
    verdict: 'tidak-didukung',
    verdictLabel: 'Belum Didukung Bukti Kuat',
    criteriaBreakdown: {
      siapa: 'Populer di konten kebugaran dan "cycle syncing" internasional.',
      bukti: 'Jirapak dkk. (2026) menyatakan dampak TRE/IF pada hormon reproduksi perempuan masih belum jelas (protokol per fase belum teruji). McNulty dkk. (2020) menunjukkan efek fase pada performa olahraga trivial.',
      tanggal: 'Tinjauan sistematis 2020 & 2026.',
      kepentingan: 'Sering dikemas dalam kursus/aplikasi kebugaran berbayar dengan janji instan.',
    },
    summary: 'Utamakan pola makan seimbang, tidur cukup, dan intensitas olahraga yang selaras dengan energi harianmu sendiri.',
    source: 'McNulty 2020 · Jirapak 2026 · Bagian 17.3',
  },
  {
    id: 'fc6',
    claim: '"Suplemen sintetik pasti merusak ginjal, hidup harus \'low toxin\', dan minuman dingin membekukan darah rahim."',
    context: 'Gabungan klaim populer yang muncul di chat komunitas (13 & 19 Nov).',
    verdict: 'belum-terverifikasi',
    verdictLabel: 'Klaim Kategorikal / Kepercayaan Tradisional',
    criteriaBreakdown: {
      siapa: 'Campuran kepercayaan turun-temurun dan tren pemasaran wellness.',
      bukti: 'Istilah "low toxin" tidak memiliki definisi klinis baku; efek minuman dingin terhadap rahim dan klaim kategorikal suplemen sintetik vs ginjal belum didukung bukti medis kuat. Kunyit/hangat nyaman secara tradisional, tetapi bukan pengganti terapi dismenore berbasis bukti.',
      tanggal: 'Review klinis & apoteker klinis wajib dilakukan sebelum klaim masuk materi (Des 2026).',
      kepentingan: 'Istilah "low toxin" kerap dipakai memasarkan produk gaya hidup berharga tinggi.',
    },
    summary: 'Bedakan secara jujur antara fakta medis, kenyamanan tradisional, dan strategi pemasaran. Konsultasikan suplemen (termasuk TTD) dengan tenaga kesehatan/apoteker klinis.',
    source: 'WHO 2011 · AFP 2021 · Bagian 16.5 & 17.3',
  },
];

export const SOURCE_REGISTER: SourceRegisterEntry[] = [
  {
    topic: 'Parameter Siklus Normal',
    claim: 'Frekuensi 24–38 hari, durasi ≤8 hari, keteraturan ≤7 hari (26–41 th) / ≤9 hari (18–25 & 42–45 th), volume <80 mL.',
    evidenceType: 'RK',
    evidenceLabel: 'Rekomendasi Klinis',
    reference: 'Munro et al., FIGO Menstrual Disorders Committee (2018)',
    reviewStatus: 'Selaras · Siap Review SpOG',
  },
  {
    topic: 'Siklus sebagai Tanda Vital',
    claim: 'Siklus dewasa 21–35 hari (remaja 21–45 hari); haid >7 hari dan jeda >90 hari perlu dievaluasi.',
    evidenceType: 'RK',
    evidenceLabel: 'Rekomendasi Klinis',
    reference: 'ACOG Committee Opinion No. 651 (2015)',
    reviewStatus: 'Selaras · Dijelaskan berdampingan dgn FIGO',
  },
  {
    topic: 'Variasi Nyata Siklus',
    claim: 'Rata-rata siklus 29,3 hari; hanya 13% siklus tepat 28 hari (data >600.000 siklus).',
    evidenceType: 'FS',
    evidenceLabel: 'Fakta Ilmiah',
    reference: 'Bull et al., npj Digital Medicine (2019)',
    reviewStatus: 'Terverifikasi',
  },
  {
    topic: 'Tanda Bahaya Perdarahan',
    claim: 'Durasi >8 hari (AUB), perdarahan antar-haid & pascakoitus selalu butuh evaluasi medis.',
    evidenceType: 'RK',
    evidenceLabel: 'Rekomendasi Klinis',
    reference: 'Am Fam Physician (2019) · NHS Scotland Right Decisions',
    reviewStatus: 'Wajib Protokol Keselamatan',
  },
  {
    topic: 'PCOS → PMOS',
    claim: 'Konsensus global menamai ulang PCOS menjadi Polyendocrine Metabolic Ovarian Syndrome (PMOS).',
    evidenceType: 'RK',
    evidenceLabel: 'Konsensus Klinis',
    reference: 'The Lancet (2026); 407(10545):2329–2339',
    reviewStatus: 'Terverifikasi · Hindari generalisasi',
  },
  {
    topic: 'Olahraga & Fase Siklus',
    claim: 'Efek fase siklus pada performa olahraga trivial dengan bukti berkualitas rendah.',
    evidenceType: 'FS',
    evidenceLabel: 'Fakta Ilmiah',
    reference: 'McNulty et al., Sports Medicine (2020)',
    reviewStatus: 'Terverifikasi · Koreksi tren fase kaku',
  },
  {
    topic: 'Intermittent Fasting (TRE)',
    claim: 'Dampak TRE pada hormon reproduksi perempuan masih belum jelas; protokol per fase belum teruji.',
    evidenceType: 'FS',
    evidenceLabel: 'Fakta Ilmiah (Terbatas)',
    reference: 'Jirapak et al., Nutrition & Health (2026) · Li et al. (2021)',
    reviewStatus: 'Ditandai Terbatas',
  },
  {
    topic: 'Fertilitas Pasca KB & Withdrawal',
    claim: '83,1% hamil dalam 12 bulan pasca berhenti KB; senggama terputus ≈20 kehamilan/100 perempuan/tahun (lazim).',
    evidenceType: 'FS',
    evidenceLabel: 'Fakta & Panduan Klinis',
    reference: 'Girum & Wasie (2018) · WHO Family Planning Handbook · CDC',
    reviewStatus: 'Terverifikasi · Masuk Modul 6',
  },
  {
    topic: 'Minuman Dingin, Kunyit & "Low Toxin"',
    claim: 'Klaim efek minuman dingin ke rahim, kunyit pelancar aliran, dan definisi "low toxin".',
    evidenceType: 'TRADISI',
    evidenceLabel: 'Tradisional / Belum Terverifikasi',
    reference: 'Bagian 16.5 & 17.3 · Menunggu Review Klinis & Apoteker',
    reviewStatus: 'Diberi label non-medis',
  },
];

export const LIFE_STAGE_TRACKS = [
  {
    id: 'track-a' as const,
    title: 'Jalur A · Pra-Nikah, KB, Fertilitas & HPV Dewasa',
    audience: 'Untuk yang akan menikah, baru menikah, pengguna IUD, atau merencanakan/menunda kehamilan.',
    speaker: 'Bidan & Dokter SpOG · Sesi Tertutup',
    highlights: [
      {
        heading: 'Pengembalian Kesuburan Pasca KB',
        body: 'Meta-analisis Girum & Wasie (2018) menunjukkan tingkat kehamilan gabungan 83,1% dalam 12 bulan setelah menghentikan kontrasepsi, tanpa perbedaan bermakna antara KB hormonal dan IUD. Kekhawatiran "lama hamil setelah lepas IUD" sangat wajar dibahas bersama bidan/dokter.',
      },
      {
        heading: 'Fakta Efektivitas Senggama Terputus (Withdrawal)',
        body: 'Menurut Family Planning Global Handbook (WHO) & CDC, pemakaian lazim metode senggama terputus menghasilkan ≈20 kehamilan per 100 perempuan per tahun (pemakaian sempurna ≈4) dan tidak melindungi dari infeksi menular seksual (IMS). Bila belum siap hamil, konsultasikan opsi KB yang paling sesuai.',
      },
      {
        heading: 'Imunisasi HPV bagi Perempuan Dewasa',
        body: 'Program imunisasi HPV gratis di Indonesia menyasar siswi kelas 5–6 / usia 11–12 tahun (WHO/UNICEF). Perempuan usia 18–49 tahun yang ingin memahami manfaat, keamanan, maupun aspek kehalalan vaksin HPV mandiri dianjurkan berdiskusi langsung dengan dokter.',
      },
    ],
    sampleQuestions: [
      'Metode KB apa yang paling cocok dengan rencana kehamilan saya dalam 1–2 tahun ke depan?',
      'Jika saya melepas IUD/berhenti KB, persiapan pra-kehamilan apa yang disarankan?',
      'Apakah vaksin HPV masih bermanfaat untuk usia dan riwayat saya saat ini?',
    ],
  },
  {
    id: 'track-b' as const,
    title: 'Jalur B · Usia 40-an & Transisi Perimenopause',
    audience: 'Untuk perempuan usia 40-an yang mulai merasakan perubahan panjang atau pola siklus.',
    speaker: 'Dokter SpOG · Sesi Tertutup',
    highlights: [
      {
        heading: 'Variasi Alami Usia 42–45 Tahun',
        body: 'FIGO 2018 mencatat batas variasi keteraturan pada usia 42–45 tahun sedikit lebih lebar (≤9 hari) dibanding usia 26–41 tahun (≤7 hari) karena cadangan folikel mulai berubah secara alami.',
      },
      {
        heading: 'Jangan Samakan Semua Perdarahan dengan Menopause',
        body: 'Meski siklus mulai berubah di usia 40-an, perdarahan >8 hari, darah sangat deras, atau flek antar-haid/pascakoitus tetap TIDAK boleh otomatis dianggap "biasa mau menopause" dan wajib dievaluasi dokter.',
      },
    ],
    sampleQuestions: [
      'Apakah perubahan jarak siklus saya di usia 40-an masih tergolong transisi perimenopause yang wajar?',
      'Pemeriksaan apa yang perlu dilakukan untuk menyingkirkan penyebab lain di luar perimenopause?',
      'Bagaimana cara menjaga kualitas tidur, massa tulang, dan kenyamanan selama masa transisi ini?',
    ],
  },
  {
    id: 'track-c' as const,
    title: 'Jalur C · Kondisi Spesifik (PMOS/PCOS & Kista Ovarium)',
    audience: 'Literasi awal untuk peserta dengan riwayat/kecurigaan PMOS atau kista — bukan pengganti konsultasi dokter.',
    speaker: 'Dokter SpOG · Jalur Edukasi & Rujukan',
    highlights: [
      {
        heading: 'Mengenal PMOS (Nama Konsensus Baru PCOS)',
        body: 'Konsensus global 56 organisasi di The Lancet (2026) memperkenalkan nama Polyendocrine Metabolic Ovarian Syndrome (PMOS) untuk menggambarkan keterkaitan endokrin, metabolik, dan ovarium. Diagnosis tetap hanya ditegakkan oleh dokter melalui kriteria klinis & pemeriksaan.',
      },
      {
        heading: 'Kista Ovarium & Peran Pemantauan Medis',
        body: 'Tidak semua kista ovarium berbahaya—banyak yang bersifat fungsional dan mengecil sendiri. Namun nyeri panggul menetap, perut membesar, atau perdarahan abnormal memerlukan pemantauan USG berkala bersama SpOG.',
      },
    ],
    sampleQuestions: [
      'Berdasarkan catatan siklus dan hasil pemeriksaan saya, apakah kondisi saya memerlukan pemantauan rutin atau terapi tertentu?',
      'Apa saja indikator perbaikan yang realistis saya pantau selama 3–6 bulan ke depan?',
      'Perubahan gaya hidup mana yang paling berdampak untuk kondisi spesifik saya?',
    ],
  },
];
