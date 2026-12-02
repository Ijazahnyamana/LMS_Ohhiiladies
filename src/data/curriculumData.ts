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
    subtitle: '4 ukuran penting buat menilai siklus & beda patokan FIGO vs ACOG.',
    speaker: 'Dokter SpOG / Bidan',
    duration: 'Live ≤ 60 mnt + Rekaman',
    loCode: 'Dasar Siklus',
    loSummary: 'Tahu 4 ukuran siklus sehat dan beda rentang FIGO (24–38 hr) vs ACOG (21–35 hr).',
    keyStat: {
      figure: '13%',
      caption: 'Hanya 13% siklus perempuan yang tepat 28 hari (rata-rata 29,3 hari).',
      source: 'Bull dkk., >600.000 siklus (2019)',
    },
    quickBullets: [
      { lead: 'Cek 4 hal:', text: 'panjang siklus, lama haid, keteraturan, dan deras aliran.' },
      { lead: 'Batas FIGO:', text: 'panjang 24–38 hari dan lama haid maksimal 8 hari.' },
      { lead: 'Batas ACOG:', text: 'dewasa 21–35 hari; beda lembaga itu wajar.' },
    ],
    evidenceAnchors: ['FIGO 2018', 'ACOG 2015', 'Bull dkk. 2019'],
    corePoints: [
      'Untuk menilai siklus itu normal atau tidak, lihat 4 hal sekaligus: jarak antar haid (panjang siklus), lama keluarnya darah, keteraturan dari bulan ke bulan, dan derasnya aliran.',
      'Riset Bull dkk. (2019) dari lebih dari 600.000 siklus menemukan rata-rata siklus perempuan adalah 29,3 hari, dan cuma 13% yang tepat 28 hari.',
      'Patokan lembaga medis pun bisa sedikit berbeda: FIGO 2018 memakai 24–38 hari dengan durasi maksimal 8 hari, sementara ACOG 2015 (dewasa) memakai 21–35 hari dan menyarankan cek bila lebih dari 7 hari. Keduanya sepakat: kenali pola normalmu sendiri.',
    ],
  },
  {
    id: 'm2',
    week: 2,
    code: 'M2',
    title: 'Read Your Pattern',
    subtitle: 'Cara hitung siklus yang benar & latihan baca 6 pola nyata.',
    speaker: 'Fasilitator + Bidan',
    duration: 'Live ≤ 60 mnt + Latihan 15 mnt',
    loCode: 'Baca Pola',
    loSummary: 'Bisa hitung siklus sendiri dan membedakan pola normal, pantau, atau periksa.',
    keyStat: {
      figure: '≤ 7 hr',
      caption: 'Selisih siklus terpendek–terpanjang yang masih teratur (usia 26–41 th).',
      source: 'FIGO 2018 (≤ 9 hr untuk 18–25 & 42–45 th)',
    },
    quickBullets: [
      { lead: 'Hari ke-1:', text: 'hitung mulai darah keluar penuh, bukan flek tipis.' },
      { lead: 'Panjang siklus:', text: 'Hari ke-1 sampai sehari sebelum haid berikutnya.' },
      { lead: 'Stres & tidur:', text: 'bisa menggeser jadwal, tapi tanda bahaya tetap dicek.' },
    ],
    evidenceAnchors: ['FIGO 2018', 'Poitras dkk.', 'Michie dkk. 2013'],
    corePoints: [
      'Hari ke-1 adalah hari pertama darah haid keluar penuh (bukan flek 1–2 tetes sebelumnya). Panjang satu siklus dihitung dari Hari ke-1 sampai sehari sebelum Hari ke-1 haid berikutnya.',
      'Untuk tahu siklusmu teratur atau tidak, hitung selisih antara siklus terpendek dan terpanjangmu. Batas FIGO 2018: maksimal selisih 7 hari (usia 26–41 tahun) atau 9 hari (usia 18–25 dan 42–45 tahun).',
      'Stres berat, kurang tidur, dan kelelahan memang sering bikin siklus bergeser (Poitras dkk.), tapi jangan langsung menyapu semua keluhan dengan alasan "cuma stres" kalau ada tanda bahaya.',
    ],
  },
  {
    id: 'm3',
    week: 3,
    code: 'M3',
    title: 'Red Flags & Seeking Care',
    subtitle: 'Tanda bahaya yang tak boleh ditunda & cara berani periksa.',
    speaker: 'Dokter SpOG + Bidan',
    duration: 'Live ≤ 60 mnt + Q&A',
    loCode: 'Tanda Bahaya',
    loSummary: 'Tahu 6 tanda bahaya haid dan siap membawa Kartu Konsultasi saat periksa.',
    keyStat: {
      figure: '> 8 hr',
      caption: 'Haid lebih dari 8 hari atau tidak haid > 90 hari perlu dicek dokter.',
      source: 'FIGO 2018 · ACOG 2015 · NHS Scotland',
    },
    quickBullets: [
      { lead: 'Wajib periksa:', text: 'haid > 8 hr, jeda > 90 hr, flek antar-haid, nyeri makin parah.' },
      { lead: 'Takut ke dokter?', text: 'ajak pendamping dan bawa Kartu Konsultasi biar tenang.' },
      { lead: 'Akses terjangkau:', text: 'bisa mulai dari Puskesmas/JKN atau bidan sebelum ke SpOG.' },
    ],
    evidenceAnchors: ['FIGO 2018', 'AFP 2019', 'NHS Scotland', 'AFP 2021', 'Lancet 2026'],
    corePoints: [
      'Segera jadwalkan periksa bila: darah keluar lebih dari 8 hari, tidak haid lebih dari 90 hari, keluar flek di antara siklus atau setelah berhubungan, nyeri makin berat dari bulan ke bulan, pembalut penuh kurang dari 2 jam, atau pusing berat sampai hampir pingsan.',
      'Takut atau canggung periksa ke dokter kandungan itu wajar banget. Di kunjungan pertama, kamu berhak cerita kalau sedang gugup, mengajak pendamping, dan minta penjelasan dulu sebelum pemeriksaan apa pun dilakukan.',
      'Periksa tidak harus selalu ke klinik mahal. Kamu bisa mulai dari Puskesmas atau faskes tingkat 1 BPJS/JKN, atau konseling santai dulu bersama bidan sebelum rujuk ke SpOG.',
    ],
  },
  {
    id: 'm4',
    week: 4,
    code: 'M4',
    title: 'Fuel, Move & Rest',
    subtitle: 'Gizi bahan lokal sehari-hari, fakta suplemen & IF, plus gerak personal.',
    speaker: 'Ahli Gizi (Ditinjau Apoteker Klinis)',
    duration: 'Live ≤ 60 mnt + Menu Lokal',
    loCode: 'Gizi & Gerak',
    loSummary: 'Susun menu lokal 7 hari dan pahami kapan perlu cek sebelum minum suplemen.',
    keyStat: {
      figure: 'Personal',
      caption: 'Tidak ada aturan olahraga kaku per fase—ikuti energi & tidurmu.',
      source: 'McNulty dkk. 2020 · Jirapak dkk. 2026',
    },
    quickBullets: [
      { lead: 'Bahan lokal cukup:', text: 'tempe, telur, bayam, ikan kembung, hati ayam, ubi.' },
      { lead: 'Suplemen & TTD:', text: 'cek kondisi/Hb dulu ke nakes sebelum rutin konsumsi.' },
      { lead: 'IF & olahraga:', text: 'bukti IF per fase belum jelas; olahraga ikut stamina harian.' },
    ],
    evidenceAnchors: ['WHO 2011', 'McNulty dkk. 2020', 'Jirapak dkk. 2026'],
    corePoints: [
      'Makan bergizi buat kesehatan siklus tidak butuh bahan impor mahal. Tempe, tahu, telur, ikan kembung, bayam, hati ayam, kacang hijau, dan ubi sudah kaya zat besi, protein, dan serat.',
      'Soal Tablet Tambah Darah (TTD) dan suplemen: WHO (2011) memang menganjurkan TTD sebagai program masyarakat di wilayah dengan anemia tinggi, tapi untuk kebutuhan pribadimu sebaiknya cek kondisi atau kadar Hb dulu ke tenaga kesehatan.',
      'Bukti efek intermittent fasting (IF) pada hormon perempuan masih belum pasti (Jirapak 2026), dan pengaruh fase haid terhadap performa olahraga juga sangat kecil (McNulty 2020). Fokus saja pada makan teratur, tidur cukup, dan olahraga yang sanggup kamu jalani rutin.',
    ],
  },
  {
    id: 'm5',
    week: 5,
    code: 'M5',
    title: 'Mind & Emotions',
    subtitle: 'Batas PMS wajar vs butuh bantuan profesional & cara cerita ke orang terdekat.',
    speaker: 'Psikolog Klinis',
    duration: 'Live ≤ 60 mnt + Kelompok Kecil',
    loCode: 'Emosi & Komunikasi',
    loSummary: 'Kenali batas PMS dan punya 3 kalimat pembuka untuk pasangan, keluarga, atau nakes.',
    keyStat: {
      figure: '2 Siklus',
      caption: 'Catat pola emosi 2 siklus kalau gejala sangat berat sebelum cek psikolog/dokter.',
      source: 'Bencker dkk. 2025 · Poitras dkk.',
    },
    quickBullets: [
      { lead: 'Bukan kelemahan:', text: 'sensitif & lelah menjelang haid terkait hormon dan stres.' },
      { lead: 'Jangan tebak PMDD:', text: 'bila melumpuhkan aktivitas, temui psikolog atau dokter.' },
      { lead: 'Mulai 3 kalimat:', text: 'siapkan pembuka singkat biar nggak canggung bercerita.' },
    ],
    evidenceAnchors: ['Bencker dkk. 2025', 'Poitras dkk.', 'Hennegan dkk. 2021'],
    corePoints: [
      'Mudah nangis, cepat lelah, atau lebih sensitif menjelang haid dipengaruhi naik-turunnya hormon sekaligus tingkat stresmu (Bencker 2025). Merasakan ini tidak berarti kamu gagal menahan diri.',
      'Kalau keluhan emosi menjelang haid sampai melumpuhkan kerja, merusak hubungan, atau bikin putus asa berulang tiap bulan, jangan mendiagnosis PMDD sendiri. Catat polanya minimal 2 siklus lalu temui psikolog klinis atau dokter.',
      'Menyiapkan 3 kalimat pembuka bikin percakapan sensitif dengan pasangan, orang tua, atau dokter terasa jauh lebih ringan—kamu nggak harus langsung menjelaskan semuanya sekaligus.',
    ],
  },
  {
    id: 'm6',
    week: 6,
    code: 'M6',
    title: 'Life-Stage Tracks',
    subtitle: 'Kelas pilihan privat: KB & kesuburan, HPV dewasa, usia 40-an, PMOS & kista.',
    speaker: 'Bidan / Dokter SpOG',
    duration: 'Sesi Tertutup ≤ 60 mnt (Opsional)',
    loCode: 'Fase Hidup',
    loSummary: 'Pahami fakta sesuai fase hidupmu dan siapkan pertanyaan khusus untuk konsultasi.',
    keyStat: {
      figure: '83,1%',
      caption: 'Perempuan hamil dalam 12 bulan setelah berhenti KB (hormonal & IUD).',
      source: 'Girum & Wasie (2018)',
    },
    quickBullets: [
      { lead: 'Ruang privat:', text: 'topik KB, kesuburan & seksualitas dipisah dari grup besar.' },
      { lead: 'Senggama terputus:', text: 'angka gagal lazim ≈20 dari 100 perempuan/tahun (WHO).' },
      { lead: 'PMOS & kista:', text: 'bekal pertanyaan untuk SpOG, bukan diagnosis sendiri.' },
    ],
    evidenceAnchors: ['Girum & Wasie 2018', 'WHO/CDC Family Planning', 'WHO/UNICEF HPV', 'Lancet 2026'],
    corePoints: [
      'Obrolan soal KB, kesuburan, seksualitas, dan kondisi reproduksi sering bikin sungkan kalau dibahas di grup besar. Di sini materinya dipisah dalam ruang belajar privat yang tenang dan tidak menghakimi.',
      'Semua data di modul ini disiapkan sebagai bekal literasi dan bahan diskusi bersama bidan atau dokter, bukan untuk mendiagnosis diri sendiri.',
    ],
    isOptional: true,
    isPrivateTrack: true,
  },
];

export const PRE_POST_TEST_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 't1',
    loTag: 'Rentang Normal',
    question:
      'Menurut rujukan FIGO 2018, berapa rentang panjang siklus haid yang normal pada perempuan dewasa?',
    options: [
      'Harus tepat 28 hari setiap bulan',
      '24 sampai 38 hari',
      '20 sampai 28 hari',
      '30 sampai 45 hari',
    ],
    correctIndex: 1,
    rationale:
      'FIGO 2018 menetapkan rentang normal 24–38 hari (sedangkan ACOG 2015 memakai 21–35 hari untuk dewasa). Tahu kedua rujukan ini bikin kita nggak mudah panik saat siklus rutin di 36–38 hari.',
    source: 'FIGO 2018 · ACOG 2015',
  },
  {
    id: 't2',
    loTag: 'Variasi Alami',
    question:
      'Dari studi Bull dkk. (2019) pada lebih dari 600.000 siklus nyata, kira-kira berapa persen siklus yang tepat 28 hari?',
    options: ['Sekitar 75%', 'Sekitar 50%', 'Cuma sekitar 13%', 'Hampir 90%'],
    correctIndex: 2,
    rationale:
      'Cuma sekitar 13% siklus yang tepat 28 hari, dengan rata-rata 29,3 hari. Jadi siklus yang bukan 28 hari itu sangat umum.',
    source: 'Bull dkk., npj Digit Med 2019',
  },
  {
    id: 't3',
    loTag: 'Cara Hitung',
    question:
      'Bagaimana cara menghitung panjang 1 siklus haid yang benar?',
    options: [
      'Dari hari terakhir haid sampai hari pertama haid berikutnya',
      'Dari Hari ke-1 darah keluar penuh sampai sehari sebelum Hari ke-1 haid berikutnya',
      'Total hari saat darah keluar saja',
      'Dari hari ovulasi sampai hari terakhir haid',
    ],
    correctIndex: 1,
    rationale:
      'Panjang siklus selalu dihitung mulai Hari ke-1 darah haid keluar penuh hingga sehari sebelum Hari ke-1 haid bulan berikutnya.',
    source: 'FIGO 2018 · Modul 2',
  },
  {
    id: 't4',
    loTag: 'Keteraturan',
    question:
      'Untuk perempuan usia 26–41 tahun, berapa selisih antara siklus terpendek dan terpanjang yang masih dianggap teratur menurut FIGO 2018?',
    options: ['Maksimal 2 hari', 'Maksimal 7 hari', 'Maksimal 20 hari', 'Harus 0 hari (selalu sama persis)'],
    correctIndex: 1,
    rationale:
      'Menurut FIGO 2018, selisih siklus terpendek dan terpanjang sampai 7 hari masih tergolong teratur untuk usia 26–41 tahun (dan sampai 9 hari untuk usia 18–25 serta 42–45 tahun).',
    source: 'FIGO 2018',
  },
  {
    id: 't5',
    loTag: 'Tanda Bahaya Durasi',
    question:
      'Kalau haid terus keluar sampai 12 hari tanpa berhenti, langkah apa yang paling tepat?',
    options: [
      'Tunggu sampai hari ke-15 dulu sambil minum ramuan pelancar',
      'Biarkan saja selama belum pingsan',
      'Anggap sebagai tanda bahaya (lewat batas FIGO 8 hari) dan jadwalkan periksa ke bidan atau dokter',
      'Langsung beli suplemen hormon sendiri',
    ],
    correctIndex: 2,
    rationale:
      'Menurut FIGO 2018, darah yang keluar lebih dari 8 hari tergolong berkepanjangan dan perlu diperiksa agar penyebabnya ketemu serta tidak memicu anemia.',
    source: 'FIGO 2018 · AFP 2019',
  },
  {
    id: 't6',
    loTag: 'Kenali Tanda Bahaya',
    question:
      'Keluhan mana yang semuanya termasuk tanda bahaya dan sebaiknya segera dicek ke dokter atau bidan?',
    options: [
      'Siklus 30 hari, kram ringan hari pertama, lebih lapar sebelum haid',
      'Flek di antara haid atau setelah berhubungan, tidak haid > 90 hari, nyeri makin parah tiap bulan',
      'Haid 5 hari, lendir jernih di tengah siklus, agak lelah di hari pertama',
      'Siklus geser 3 hari saat lembur, muncul jerawat ringan menjelang haid',
    ],
    correctIndex: 1,
    rationale:
      'Flek antar-haid atau setelah berhubungan (NHS Scotland), tidak haid lebih dari 90 hari (ACOG), dan nyeri yang makin berat dari bulan ke bulan (AFP 2021) adalah sinyal untuk diperiksa.',
    source: 'ACOG 2015 · NHS Scotland · AFP 2021',
  },
  {
    id: 't7',
    loTag: 'Saring Informasi',
    question:
      'Saat melihat konten viral soal "diet hormon" atau "suplemen rahim", 4 pertanyaan cek sumber yang dipakai di Fact-check Corner adalah:',
    options: [
      'Banyaknya likes, komentar, pengikut, dan tampilan desainnya',
      'Siapa yang bicara, apa buktinya, kapan tanggalnya, dan adakah kepentingan atau sponsor',
      'Harga produk, testimoni artis, label alami, dan asal impor',
      'Viral di medsos, pakai gelar di bio, dan terasa meyakinkan',
    ],
    correctIndex: 1,
    rationale:
      'Cek Siapa, Bukti, Tanggal, dan Kepentingan membantu kita membedakan informasi tepercaya dari sekadar promosi.',
    source: 'Fact-check Corner',
  },
  {
    id: 't8',
    loTag: 'Olahraga & Puasa',
    question:
      'Apa temuan penelitian saat ini soal olahraga ketat per fase siklus dan Intermittent Fasting (IF) pada perempuan?',
    options: [
      'Olahraga berat saat haid terbukti merusak rahim semua perempuan',
      'Pengaruh fase siklus pada performa olahraga sangat kecil, dan dampak IF pada hormon perempuan belum jelas',
      'Semua perempuan wajib IF 16:8 di fase folikular',
      'Olahraga cuma boleh saat masa ovulasi',
    ],
    correctIndex: 1,
    rationale:
      'McNulty dkk. (2020) menemukan efek fase pada performa olahraga sangat kecil tanpa aturan umum kaku, dan Jirapak dkk. (2026) menegaskan bukti efek IF pada hormon reproduksi masih belum jelas.',
    source: 'McNulty 2020 · Jirapak 2026',
  },
  {
    id: 't9',
    loTag: 'KB & Kesuburan',
    question:
      'Pernyataan mana yang sesuai bukti medis soal kesuburan setelah berhenti KB dan metode senggama terputus?',
    options: [
      'Pakai IUD atau KB hormonal bikin mayoritas perempuan jadi mandul permanen',
      'Sekitar 83,1% perempuan hamil dalam 12 bulan setelah berhenti KB; sedangkan senggama terputus punya angka gagal lazim ≈20 kehamilan dari 100 perempuan per tahun',
      'Senggama terputus 99% aman dan melindungi dari infeksi menular seksual (IMS)',
      'Sterilisasi terbukti menyebabkan sakit jantung',
    ],
    correctIndex: 1,
    rationale:
      'Meta-analisis Girum & Wasie (2018) mencatat 83,1% kehamilan dalam 12 bulan setelah berhenti KB tanpa beda berarti antara KB hormonal dan IUD. Sementara senggama terputus punya angka gagal lazim ≈20/100 perempuan/tahun dan tidak melindungi dari IMS (WHO/CDC).',
    source: 'Girum & Wasie 2018 · WHO Family Planning Handbook · CDC',
  },
  {
    id: 't10',
    loTag: 'Batas Edukasi & PMOS',
    question:
      'Kalau kamu curiga mengalami PMDD atau PMOS (nama baru PCOS), apa peran kelas In Her Cycle?',
    options: [
      'Kamu bisa langsung mendiagnosis diri sendiri lewat kuis ini',
      'Moderator grup bisa meresepkan obat atau suplemen di chat',
      'Kelas membekali literasi dan Kartu Konsultasi; diagnosis dan terapi tetap dilakukan oleh dokter atau psikolog klinis',
      'Keluhan cukup diabaikan selama belum menikah',
    ],
    correctIndex: 2,
    rationale:
      'Kelas ini tidak mendiagnosis siapa pun. PMOS (Lancet 2026) dan PMDD hanya bisa ditegakkan melalui pemeriksaan dokter SpOG atau psikolog klinis.',
    source: 'Lancet 2026 · Prinsip Keselamatan LnG',
  },
];

export const CASE_STUDIES_M2: CaseStudyItem[] = [
  {
    id: 'cs1',
    title: 'Kasus 1 · Siklus 36–37 Hari tapi Selalu Rutin',
    profile: 'Perempuan 27 tahun, kerja penuh waktu, rajin mencatat 4 siklus terakhir.',
    pattern: 'Panjang siklus: 36, 37, 36, 35 hari. Lama haid 5 hari, aliran sedang, tidak ada flek di luar jadwal.',
    correctLevel: 'normal',
    recommendedAction: 'amati',
    explanation:
      'Masih dalam batas normal FIGO 2018 (panjang 24–38 hari, durasi ≤8 hari, selisih terpendek–terpanjang cuma 2 hari). Walau sedikit di atas batas 35 hari versi ACOG, polanya stabil banget dan tidak ada tanda bahaya—cukup lanjut dicatat.',
    source: 'FIGO 2018 · Bull dkk. 2019',
  },
  {
    id: 'cs2',
    title: 'Kasus 2 · Haid Tidak Berhenti Sampai 27 Hari',
    profile: 'Perempuan 29 tahun, pernah menjalani terapi hormon beberapa bulan lalu.',
    pattern: 'Darah keluar terus selama 27 hari berturut-turut dengan volume naik-turun, badan mulai terasa lemas.',
    correctLevel: 'evaluate',
    recommendedAction: 'periksa',
    explanation:
      'Perlu segera diperiksa ke dokter. Menurut FIGO 2018, perdarahan lebih dari 8 hari sudah terlalu lama, apalagi sampai 27 hari disertai lemas (risiko anemia). Jangan ditunggu berhenti sendiri.',
    source: 'FIGO 2018 · AFP 2019',
  },
  {
    id: 'cs3',
    title: 'Kasus 3 · Siklus Mundur 5 Hari Waktu Lagi Stres Berat',
    profile: 'Perempuan 24 tahun, lagi merawat orang tua sakit sambil menyusun tugas akhir.',
    pattern: 'Biasanya 29–31 hari; bulan ini mundur jadi 35 hari saat tidur cuma 4–5 jam semalam. Lama haid tetap 6 hari dan tidak nyeri berat.',
    correctLevel: 'observe',
    recommendedAction: 'ubah',
    explanation:
      'Perlu diamati dulu. Selisih 6 hari masih masuk batas teratur FIGO (≤9 hari untuk usia 18–25 tahun). Stres dan kurang tidur memang bisa menggeser jadwal haid (Poitras dkk.). Pantau 2 siklus ke depan sambil membenahi tidur; kalau terus memanjang lewat 38 hari, baru periksa.',
    source: 'FIGO 2018 · Poitras dkk.',
  },
  {
    id: 'cs4',
    title: 'Kasus 4 · Flek Berulang di Hari ke-18 & Setelah Berhubungan',
    profile: 'Perempuan 31 tahun, sudah menikah, memakai KB non-hormonal.',
    pattern: 'Siklus 29 hari dan haid 5 hari, tapi 2 bulan terakhir muncul flek di tengah siklus dan setelah berhubungan intim.',
    correctLevel: 'evaluate',
    recommendedAction: 'periksa',
    explanation:
      'Perlu dicek ke bidan atau dokter. Flek di antara jadwal haid dan perdarahan setelah berhubungan selalu butuh pemeriksaan untuk mengecek kondisi serviks dan penyebab lainnya.',
    source: 'NHS Scotland · AFP 2019',
  },
  {
    id: 'cs5',
    title: 'Kasus 5 · Tidak Haid Selama 95 Hari',
    profile: 'Perempuan 26 tahun, belum menikah, berat badan turun drastis 3 bulan terakhir karena diet ketat.',
    pattern: 'Terakhir haid lebih dari 3 bulan lalu (>90 hari). Sebelumnya rutin 32–34 hari.',
    correctLevel: 'evaluate',
    recommendedAction: 'periksa',
    explanation:
      'Perlu diperiksa ke dokter. Jeda tanpa haid lebih dari 90 hari (saat tidak hamil/menyusui) perlu ditelusuri untuk melihat kecukupan asupan energi, fungsi tiroid, atau kerja ovarium.',
    source: 'ACOG 2015 · FIGO 2018',
  },
  {
    id: 'cs6',
    title: 'Kasus 6 · Kram Haid Makin Parah dari Bulan ke Bulan',
    profile: 'Perempuan 28 tahun, pengguna IUD atau baru menikah, takut periksa karena khawatir dengar kabar buruk.',
    pattern: 'Siklus 30 hari dan haid 6 hari, tapi 4 bulan terakhir nyerinya makin berat sampai tidak sanggup kerja walau sudah dikompres hangat.',
    correctLevel: 'evaluate',
    recommendedAction: 'periksa',
    explanation:
      'Perlu diperiksa. Nyeri yang makin lama makin berat hingga melumpuhkan aktivitas bisa jadi tanda dismenore sekunder (misalnya endometriosis, mioma, atau posisi IUD perlu dicek). Bawa Kartu Konsultasi dan ajak teman atau keluarga supaya kamu merasa lebih aman.',
    source: 'AFP 2021 · AFP 2014',
  },
];

export const RED_FLAG_LIST = [
  {
    id: 'rf-duration',
    title: 'Haid berlangsung lebih dari 8 hari',
    detail: 'FIGO 2018 menilai perdarahan > 8 hari sudah berkepanjangan (ACOG menyarankan cek sejak > 7 hari).',
    urgency: 'Segera jadwalkan periksa',
  },
  {
    id: 'rf-gap',
    title: 'Tidak haid > 90 hari (atau siklus sering > 38 / < 24 hari)',
    detail: 'Jeda 3 bulan tanpa haid di luar kehamilan atau menyusui perlu dicek penyebabnya (ACOG 2015 · FIGO 2018).',
    urgency: 'Jadwalkan periksa',
  },
  {
    id: 'rf-intermenstrual',
    title: 'Flek di antara jadwal haid atau setelah berhubungan intim',
    detail: 'Panduan NHS Scotland menekankan gejala ini selalu butuh pemeriksaan tenaga kesehatan.',
    urgency: 'Jadwalkan periksa',
  },
  {
    id: 'rf-volume',
    title: 'Darah sangat deras (pembalut penuh < 2 jam atau gumpalan besar berulang)',
    detail: 'Tanda kehilangan darah cukup banyak yang bisa memicu anemia defisiensi besi.',
    urgency: 'Prioritas periksa segera',
  },
  {
    id: 'rf-pain',
    title: 'Nyeri haid makin berat tiap bulan atau nyeri di luar jadwal haid',
    detail: 'Bisa mengarah ke dismenore sekunder seperti endometriosis bila tidak membaik dengan perawatan awal (AFP 2021).',
    urgency: 'Jadwalkan periksa',
  },
  {
    id: 'rf-systemic',
    title: 'Pusing berat, hampir pingsan, sesak, atau tampak sangat pucat',
    detail: 'Segera ke Puskesmas, dokter, atau IGD bila darurat untuk cek kadar Hb dan kondisi tubuh.',
    urgency: 'Periksa segera / IGD bila darurat',
  },
];

export const RED_FLAG_SCENARIOS_M3: RedFlagScenario[] = [
  {
    id: 'rfs1',
    situation:
      'Temanmu cerita kalau haidnya sudah 19 hari nggak berhenti, tapi ia takut ke dokter karena takut langsung divonis penyakit berat. Apa respons terbaikmu?',
    options: [
      {
        id: 'a',
        label: 'Sarankan tunggu sampai 1 bulan sambil minum teh herbal yang lagi viral.',
        isBest: false,
        feedback: 'Menunggu pada perdarahan > 8 hari justru berisiko bikin tubuhnya makin lemas dan anemia.',
      },
      {
        id: 'b',
        label: 'Dengarkan rasa takutnya tanpa menebak penyakit, sampaikan bahwa haid > 8 hari memang perlu dicek, lalu bantu ia menyiapkan Kartu Konsultasi ke Puskesmas, bidan, atau SpOG.',
        isBest: true,
        feedback: 'Tepat banget. Hangat, tidak asal mendiagnosis, memberi patokan jelas (> 8 hari), dan menawarkan pilihan layanan yang nyata termasuk Puskesmas/JKN.',
      },
      {
        id: 'c',
        label: 'Bilang saja di grup kalau itu pasti kista biar ia cepat takut dan langsung berangkat.',
        isBest: false,
        feedback: 'Menakut-nakuti atau mendiagnosis di grup justru bikin orang makin ciut dan menunda pemeriksaan.',
      },
    ],
    source: 'FIGO 2018 · Protokol Keselamatan LnG',
  },
  {
    id: 'rfs2',
    situation:
      'Kamu kram di hari ke-1 dan ke-2 tapi membaik setelah kompres hangat dan istirahat. Siklusmu rutin 30–32 hari, darah keluar 5 hari tanpa flek tambahan. Apa langkahmu?',
    options: [
      {
        id: 'a',
        label: 'Amati dan lanjutkan catatan rutin, karena pola ini masih dalam batas normal.',
        isBest: true,
        feedback: 'Betul. Tahu kapan tubuhmu masih baik-baik saja sama pentingnya dengan mengenali tanda bahaya, biar kamu bisa merasa lega.',
      },
      {
        id: 'b',
        label: 'Panik lalu langsung beli 4 macam suplemen hormon dari media sosial.',
        isBest: false,
        feedback: 'Nggak perlu beli suplemen tanpa alasan jelas. Pola 30–32 hari selama 5 hari itu sangat normal menurut FIGO maupun ACOG.',
      },
    ],
    source: 'FIGO 2018 · AFP 2021',
  },
  {
    id: 'rfs3',
    situation:
      'Sudah 3 bulan terakhir kamu sering menangis tak terkendali, merasa putus asa, dan nggak sanggup kerja setiap minggu menjelang haid. Langkah paling bijak?',
    options: [
      {
        id: 'a',
        label: 'Simpulkan sendiri itu pasti PMDD lalu dipendam karena malu.',
        isBest: false,
        feedback: 'Kamu nggak perlu menanggungnya sendirian atau menyalahkan diri. Kalau sampai mengganggu kerja dan hidup harian, kamu berhak dapat bantuan profesional.',
      },
      {
        id: 'b',
        label: 'Catat pola emosimu minimal 2 siklus, lalu jadwalkan ngobrol dengan psikolog klinis atau dokter.',
        isBest: true,
        feedback: 'Tepat. Catatan 2 siklus membantu psikolog atau dokter membedakan apakah itu PMS berat, PMDD, atau kelelahan akibat stres.',
      },
    ],
    source: 'Bencker dkk. 2025 · Modul 5',
  },
];

export const FACT_CHECK_CLAIMS: FactCheckClaim[] = [
  {
    id: 'fc1',
    claim: '"Siklus normal perempuan cuma 24–35 hari; kalau 36–38 hari pasti tidak normal."',
    context: 'Sering lewat di infografis medsos atau sesi tanya-jawab.',
    verdict: 'sebagian-selaras',
    verdictLabel: 'Sebagian Benar · Perlu Konteks',
    criteriaBreakdown: {
      siapa: 'Sering disampaikan narasumber yang hanya merujuk satu pedoman (ACOG 21–35 hari).',
      bukti: 'FIGO 2018 memakai rentang normal 24–38 hari, sedangkan ACOG dewasa memakai 21–35 hari. Jadi siklus 36–38 hari yang konsisten masih normal di FIGO.',
      tanggal: 'Pedoman FIGO direvisi pada 2018 dan masih dipakai secara global.',
      kepentingan: 'Biasanya bukan jualan produk, tapi penyederhanaan informasi tanpa menjelaskan sumbernya.',
    },
    summary: 'Selalu cek lembaga mana yang dirujuk dan lihat 4 ukuran siklus sekaligus, jangan cuma terpaku pada satu angka.',
    source: 'FIGO 2018 · ACOG 2015',
  },
  {
    id: 'fc2',
    claim: '"Semua gangguan hormon reproduksi pasti berawal dari gangguan metabolisme."',
    context: 'Sering muncul waktu membahas perubahan nama PCOS menjadi PMOS.',
    verdict: 'tidak-didukung',
    verdictLabel: 'Terlalu Menyamaratakan',
    criteriaBreakdown: {
      siapa: 'Kadang dipakai untuk menekankan pentingnya diet dan metabolisme.',
      bukti: 'Konsensus The Lancet (2026) memang mengganti nama PCOS menjadi PMOS (Polyendocrine Metabolic Ovarian Syndrome), tapi tidak menyebut semua gangguan haid berawal dari metabolisme.',
      tanggal: 'Konsensus terbit di 2026; kriteria diagnosis tetap ditegakkan dokter.',
      kepentingan: 'Hati-hati kalau kalimat ini dijadikan pembuka buat menjual paket diet atau suplemen metabolik mahal.',
    },
    summary: 'Nama PMOS memang resmi dari konsensus 2026, tapi gangguan siklus juga bisa datang dari mioma, polip, tiroid, stres, atau obat-obatan.',
    source: 'The Lancet 2026 · Yale Medicine',
  },
  {
    id: 'fc3',
    claim: '"Vaksin HPV berbahaya atau sudah percuma buat perempuan usia 20-an ke atas."',
    context: 'Keraguan yang sering disimpan sendiri dan ditanyakan di jalur privat.',
    verdict: 'tidak-didukung',
    verdictLabel: 'Mispersepsi · Diskusikan dengan Dokter',
    criteriaBreakdown: {
      siapa: 'Umumnya potongan video medsos tanpa rujukan lembaga kesehatan resmi.',
      bukti: 'Program vaksin HPV gratis pemerintah memang menyasar siswi kelas 5–6 / usia 11–12 tahun (cakupan dosis pertama >89% pada 2023). Untuk perempuan dewasa 18–49 tahun, dokter tetap bisa menilai manfaat dan jadwal vaksinasi mandiri.',
      tanggal: 'Laporan WHO Indonesia (2023) & UNICEF Indonesia (2025).',
      kepentingan: 'Kerap bercampur rumor ketakutan atau keraguan kehalalan; tanyakan langsung ke dokter dan rujukan resmi.',
    },
    summary: 'Paling ideal memang diberikan sejak remaja, tapi perempuan dewasa tetap boleh konsultasi ke dokter untuk menimbang manfaat vaksin mandiri.',
    source: 'WHO Indonesia 2023 · UNICEF Indonesia 2025',
  },
  {
    id: 'fc4',
    claim: '"KB steril (tubektomi) bikin perempuan kena penyakit jantung."',
    context: 'Rumor dari mulut ke mulut yang bikin ragu memilih kontrasepsi.',
    verdict: 'belum-terverifikasi',
    verdictLabel: 'Tidak Ada Bukti Medis',
    criteriaBreakdown: {
      siapa: 'Kabar lisan ("katanya pernah dengar..."), bukan rujukan dokter.',
      bukti: 'Pedoman KB internasional (WHO/CDC) tidak menemukan bukti bahwa sterilisasi menyebabkan penyakit jantung.',
      tanggal: 'Tidak ada studi klinis tepercaya yang membuktikan klaim ini.',
      kepentingan: 'Mitos sosial yang sering bikin perempuan takut mengambil keputusan KB secara sadar.',
    },
    summary: 'Jangan putuskan urusan KB cuma dari rumor. Bahas pilihan, manfaat, dan risikonya bersama bidan atau dokter SpOG.',
    source: 'WHO Family Planning Handbook',
  },
  {
    id: 'fc5',
    claim: '"Puasa intermittent (IF) harus diatur ketat per fase siklus, dan wajar kalau haid jadi sedikit setelah olahraga berat."',
    context: 'Tren kebugaran dan cycle-syncing yang populer di media sosial.',
    verdict: 'tidak-didukung',
    verdictLabel: 'Belum Didukung Bukti Kuat',
    criteriaBreakdown: {
      siapa: 'Populer di akun kebugaran dan tren cycle-syncing internasional.',
      bukti: 'Jirapak dkk. (2026) mencatat dampak IF pada hormon reproduksi perempuan masih belum jelas dan protokol per fase belum teruji. McNulty dkk. (2020) juga menunjukkan efek fase pada performa olahraga sangat kecil.',
      tanggal: 'Tinjauan sistematis 2020 dan 2026.',
      kepentingan: 'Sering jadi jualan kelas atau aplikasi kebugaran berbayar dengan janji cepat.',
    },
    summary: 'Makan teratur, tidur cukup, dan pilih olahraga yang pas sama tenagamu jauh lebih bermanfaat daripada ikut protokol fase yang kaku.',
    source: 'McNulty 2020 · Jirapak 2026',
  },
  {
    id: 'fc6',
    claim: '"Suplemen sintetik pasti merusak ginjal, hidup wajib \'low toxin\', dan es membekukan darah haid."',
    context: 'Campuran kepercayaan lama dan istilah tren gaya hidup sehat.',
    verdict: 'belum-terverifikasi',
    verdictLabel: 'Belum Terbukti / Kepercayaan Tradisional',
    criteriaBreakdown: {
      siapa: 'Campuran nasihat turun-temurun dan gaya bahasa pemasaran wellness.',
      bukti: 'Istilah "low toxin" tidak punya definisi medis baku. Klaim es membekukan darah rahim dan larangan mutlak suplemen sintetik belum punya dasar bukti kuat. Minuman kunyit hangat boleh diminum demi rasa nyaman, tapi bukan pengganti penanganan medis untuk nyeri berat.',
      tanggal: 'Seluruh klaim suplemen dan herbal wajib ditinjau dokter atau apoteker klinis.',
      kepentingan: 'Label "low toxin" sering dipakai untuk mematok harga mahal pada produk harian.',
    },
    summary: 'Bedakan dengan jujur mana fakta medis, mana kebiasaan tradisional yang bikin nyaman, dan mana bahasa marketing.',
    source: 'WHO 2011 · AFP 2021',
  },
];

export const SOURCE_REGISTER: SourceRegisterEntry[] = [
  {
    topic: 'Ukuran Siklus Normal',
    claim: 'Panjang siklus 24–38 hari, durasi ≤8 hari, selisih keteraturan ≤7 hari (usia 26–41) atau ≤9 hari (18–25 & 42–45), volume <80 mL.',
    evidenceType: 'RK',
    evidenceLabel: 'Panduan Klinis',
    reference: 'Munro dkk., FIGO Menstrual Disorders Committee (2018)',
    reviewStatus: 'Selaras · Siap tinjauan SpOG',
  },
  {
    topic: 'Siklus sebagai Tanda Kesehatan',
    claim: 'Siklus dewasa 21–35 hari (remaja 21–45 hari); haid >7 hari atau jeda >90 hari perlu diperiksa.',
    evidenceType: 'RK',
    evidenceLabel: 'Panduan Klinis',
    reference: 'ACOG Committee Opinion No. 651 (2015)',
    reviewStatus: 'Ditampilkan berdampingan dgn FIGO',
  },
  {
    topic: 'Variasi Siklus Nyata',
    claim: 'Rata-rata siklus 29,3 hari dan hanya 13% yang tepat 28 hari (dari >600.000 siklus).',
    evidenceType: 'FS',
    evidenceLabel: 'Fakta Riset',
    reference: 'Bull dkk., npj Digital Medicine (2019)',
    reviewStatus: 'Terverifikasi',
  },
  {
    topic: 'Tanda Bahaya Perdarahan',
    claim: 'Haid >8 hari, flek antar-haid, dan perdarahan setelah berhubungan selalu butuh evaluasi medis.',
    evidenceType: 'RK',
    evidenceLabel: 'Panduan Klinis',
    reference: 'Am Fam Physician (2019) · NHS Scotland',
    reviewStatus: 'Masuk protokol keselamatan',
  },
  {
    topic: 'PCOS Menjadi PMOS',
    claim: 'Konsensus 56 organisasi global memperkenalkan nama baru Polyendocrine Metabolic Ovarian Syndrome (PMOS).',
    evidenceType: 'RK',
    evidenceLabel: 'Konsensus Global',
    reference: 'The Lancet (2026); 407(10545):2329–2339',
    reviewStatus: 'Terverifikasi · Tanpa generalisasi',
  },
  {
    topic: 'Olahraga & Fase Haid',
    claim: 'Pengaruh fase siklus pada performa olahraga sangat kecil dengan kualitas bukti rendah.',
    evidenceType: 'FS',
    evidenceLabel: 'Fakta Riset',
    reference: 'McNulty dkk., Sports Medicine (2020)',
    reviewStatus: 'Terverifikasi',
  },
  {
    topic: 'Intermittent Fasting (IF)',
    claim: 'Dampak puasa intermittent pada hormon reproduksi perempuan belum jelas; aturan per fase belum teruji.',
    evidenceType: 'FS',
    evidenceLabel: 'Bukti Masih Terbatas',
    reference: 'Jirapak dkk., Nutrition & Health (2026) · Li dkk. (2021)',
    reviewStatus: 'Ditandai bukti terbatas',
  },
  {
    topic: 'Kesuburan Pasca KB & Senggama Terputus',
    claim: '83,1% hamil dalam 12 bulan setelah berhenti KB; senggama terputus ≈20 kehamilan per 100 perempuan per tahun.',
    evidenceType: 'FS',
    evidenceLabel: 'Fakta & Panduan',
    reference: 'Girum & Wasie (2018) · WHO Family Planning · CDC',
    reviewStatus: 'Terverifikasi',
  },
  {
    topic: 'Air Es, Kunyit & "Low Toxin"',
    claim: 'Efek air dingin ke rahim, kunyit pelancar haid, dan istilah "low toxin".',
    evidenceType: 'TRADISI',
    evidenceLabel: 'Tradisional / Belum Terbukti',
    reference: 'Tinjauan literatur Des 2026 · Menunggu review dokter & apoteker',
    reviewStatus: 'Diberi label non-medis',
  },
];

export const LIFE_STAGE_TRACKS = [
  {
    id: 'track-a' as const,
    title: 'Jalur A · Pra-Nikah, KB, Kesuburan & HPV Dewasa',
    audience: 'Buat kamu yang akan atau sudah menikah, memakai IUD, atau sedang merencanakan maupun menunda kehamilan.',
    speaker: 'Bidan & Dokter SpOG · Sesi Tertutup',
    highlights: [
      {
        heading: 'Kesuburan Setelah Berhenti KB',
        body: 'Analisis Girum & Wasie (2018) menemukan 83,1% perempuan hamil dalam 12 bulan setelah menghentikan kontrasepsi, dan tidak ada perbedaan berarti antara KB hormonal maupun IUD. Wajar kalau kamu sempat khawatir "nanti susah hamil nggak ya setelah lepas IUD?"—bawa pertanyaan itu ke bidan atau dokter.',
      },
      {
        heading: 'Fakta Efektivitas Senggama Terputus',
        body: 'Menurut WHO dan CDC, pemakaian sehari-hari metode senggama terputus tetap menghasilkan sekitar 20 kehamilan dari 100 perempuan per tahun (pemakaian sempurna sekitar 4), dan tidak melindungi dari infeksi menular seksual (IMS). Kalau belum siap hamil, lebih tenang memilih metode KB bersama bidan atau dokter.',
      },
      {
        heading: 'Vaksin HPV untuk Perempuan Dewasa',
        body: 'Program vaksin HPV gratis pemerintah menyasar siswi kelas 5–6 (usia 11–12 tahun). Kalau kamu berusia 18–49 tahun dan ingin tahu manfaat, keamanan, atau kehalalan vaksin HPV mandiri, kamu bisa langsung mendiskusikannya dengan dokter.',
      },
    ],
    sampleQuestions: [
      'Metode KB apa yang paling pas sama rencana kehamilan saya 1–2 tahun ke depan?',
      'Kalau saya lepas IUD atau berhenti KB, persiapan apa yang perlu saya lakukan dulu?',
      'Di usia dan kondisi saya sekarang, apakah vaksin HPV mandiri masih bermanfaat?',
    ],
  },
  {
    id: 'track-b' as const,
    title: 'Jalur B · Usia 40-an & Menuju Menopause',
    audience: 'Buat perempuan usia 40-an yang mulai merasakan jarak atau lama haid berubah.',
    speaker: 'Dokter SpOG · Sesi Tertutup',
    highlights: [
      {
        heading: 'Perubahan Wajar di Usia 42–45 Tahun',
        body: 'FIGO 2018 mencatat batas variasi jarak siklus pada usia 42–45 tahun memang sedikit lebih lebar (selisih sampai 9 hari) dibanding usia 26–41 tahun (sampai 7 hari) karena tubuh mulai memasuki masa transisi.',
      },
      {
        heading: 'Jangan Langsung Anggap Semua Perdarahan "Mau Menopause"',
        body: 'Walau jarak siklus mulai berubah, darah yang keluar lebih dari 8 hari, terlalu deras, atau flek di luar jadwal dan setelah berhubungan tetap harus dicek dokter—jangan langsung disimpulkan sebagai tanda menopause biasa.',
      },
    ],
    sampleQuestions: [
      'Apakah perubahan jadwal haid saya di usia 40-an ini masih wajar sebagai perimenopause?',
      'Pemeriksaan apa yang perlu dilakukan untuk memastikan tidak ada penyebab lain?',
      'Apa yang bisa saya lakukan biar tidur, energi, dan kesehatan tulang tetap terjaga di masa transisi ini?',
    ],
  },
  {
    id: 'track-c' as const,
    title: 'Jalur C · Kondisi Khusus (PMOS/PCOS & Kista)',
    audience: 'Bekal literasi awal buat kamu yang punya riwayat atau kecurigaan PMOS maupun kista—bukan pengganti konsultasi dokter.',
    speaker: 'Dokter SpOG · Literasi & Rujukan',
    highlights: [
      {
        heading: 'Mengenal PMOS (Nama Baru PCOS)',
        body: 'Konsensus global 56 organisasi di The Lancet (2026) memperkenalkan nama Polyendocrine Metabolic Ovarian Syndrome (PMOS) untuk menekankan keterkaitan hormon, metabolisme, dan ovarium. Diagnosis tetap hanya bisa ditegakkan dokter lewat pemeriksaan lengkap.',
      },
      {
        heading: 'Kista Ovarium & Pentingnya Kontrol',
        body: 'Tidak semua kista itu berbahaya—banyak kista fungsional yang bisa mengecil sendiri. Tapi kalau muncul nyeri panggul menetap, perut membesar, atau perdarahan tidak normal, pemantauan USG berkala bersama SpOG sangat membantu.',
      },
    ],
    sampleQuestions: [
      'Dari catatan siklus dan hasil cek saya, apakah kondisi ini cukup dipantau berkala atau butuh terapi?',
      'Tanda perbaikan apa saja yang realistis saya perhatikan 3–6 bulan ke depan?',
      'Kebiasaan harian mana yang paling berpengaruh untuk kondisi saya?',
    ],
  },
];
