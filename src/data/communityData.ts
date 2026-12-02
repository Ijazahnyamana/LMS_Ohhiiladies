export interface LiveSessionItem {
  week: number;
  title: string;
  speaker: string;
  slotPrimary: string;
  slotAlternative: string;
  duration: string;
  recordingStatus: 'Tersedia Rekaman & Notulen' | 'Terjadwal Kohor Pilot';
  notesSummary: string;
  isPrivateSession?: boolean;
}

export interface CarePathwayItem {
  id: 'puskesmas-jkn' | 'bidan' | 'spog' | 'psikolog';
  name: string;
  badge: string;
  accessNote: string;
  whenToVisit: string[];
  whatToExpect: string;
}

export const LIVE_SESSIONS_SCHEDULE: LiveSessionItem[] = [
  {
    week: 1,
    title: 'M1 · Know Your Normal (FIGO vs ACOG)',
    speaker: 'Dokter SpOG / Bidan',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit',
    recordingStatus: 'Tersedia Rekaman & Notulen',
    notesSummary: 'Ringkasan 4 parameter normal, mengapa siklus tidak harus 28 hari (Bull 2019), dan cara membaca Kartu Rujukan.',
  },
  {
    week: 2,
    title: 'M2 · Read Your Pattern (Studi Kasus Nyata)',
    speaker: 'Fasilitator + Bidan',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit',
    recordingStatus: 'Tersedia Rekaman & Notulen',
    notesSummary: 'Latihan menghitung panjang siklus, selisih keteraturan, dan membedakan pola normal vs perlu observasi vs evaluasi.',
  },
  {
    week: 3,
    title: 'M3 · Red Flags & Seeking Care',
    speaker: 'Dokter SpOG + Bidan',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit',
    recordingStatus: 'Terjadwal Kohor Pilot',
    notesSummary: 'Peta tanda bahaya 1 halaman, panduan menghadapi rasa takut periksa, dan praktik mengisi Kartu Konsultasi.',
  },
  {
    week: 4,
    title: 'M4 · Fuel, Move & Rest (Bahan Lokal)',
    speaker: 'Ahli Gizi',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit',
    recordingStatus: 'Terjadwal Kohor Pilot',
    notesSummary: 'Gizi seimbang lokal, kapan perlu cek sebelum konsumsi TTD/suplemen, serta fakta ilmiah IF & olahraga personal.',
  },
  {
    week: 5,
    title: 'M5 · Mind & Emotions (PMS, Stres & Komunikasi)',
    speaker: 'Psikolog Klinis',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit',
    recordingStatus: 'Terjadwal Kohor Pilot',
    notesSummary: 'Batas PMS wajar vs kebutuhan evaluasi psikologis, teknik regulasi singkat, dan kelompok kecil 8–12 orang.',
  },
  {
    week: 6,
    title: 'M6 · Life-Stage Tracks (Ruang Tertutup)',
    speaker: 'Bidan / Dokter SpOG',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit · Kapasitas Terbatas',
    recordingStatus: 'Terjadwal Kohor Pilot',
    notesSummary: 'Jalur pilihan privat: Pra-nikah/KB/Fertilitas & HPV dewasa, Usia 40-an, dan Pengenalan PMOS/Kista.',
    isPrivateSession: true,
  },
];

export const WEEKLY_THEMES = [
  'Pekan 1 · Know Your Normal (Rentang & Parameter)',
  'Pekan 2 · Read Your Pattern (Cara Hitung & Tren)',
  'Pekan 3 · Red Flags & Care (Tanda Bahaya & Persiapan Periksa)',
  'Pekan 4 · Fuel, Move & Rest (Gizi Lokal, Suplemen & Gerak)',
  'Pekan 5 · Mind & Emotions (PMS, Stres & Komunikasi)',
  'Pekan 6 · Life-Stage Privat (KB, Fertilitas, HPV & Usia 40-an)',
];

export const CARE_PATHWAYS: CarePathwayItem[] = [
  {
    id: 'puskesmas-jkn',
    name: 'Puskesmas / Faskes Tingkat 1 (JKN-BPJS)',
    badge: 'Layanan Publik & Terjangkau',
    accessNote: 'Tersedia gratis/terjangkau dengan kepesertaan JKN aktif; pintu masuk rujukan berjenjang resmi ke dokter SpOG.',
    whenToVisit: [
      'Pemeriksaan awal keluhan haid > 8 hari, nyeri makin berat, atau cek Hb bila sering lemas/pucat.',
      'Konsultasi awal kontrasepsi (KB) dan permintaan surat rujukan resmi ke poli kandungan RS bila diperlukan.',
    ],
    whatToExpect:
      'Dimulai dengan tanya-jawab riwayat siklus (bawa Kartu Konsultasi!). Pemeriksaan fisik dilakukan hanya bila perlu dan dengan penjelasan sebelumnya.',
  },
  {
    id: 'bidan',
    name: 'Bidan (Konsultasi 1:1 / Praktik Mandiri)',
    badge: 'Ramah Pemula & Jalur Pendamping',
    accessNote: 'Cocok bagi yang masih gugup untuk langsung ke rumah sakit atau butuh diskusi tenang soal KB dan pencatatan siklus.',
    whenToVisit: [
      'Ingin berdiskusi hangat soal persiapan pra-nikah, KB (IUD/hormonal), dan kesiapan kehamilan.',
      'Butuh pendampingan membaca catatan siklus sebelum memutuskan langkah lanjut ke SpOG.',
    ],
    whatToExpect:
      'Suasana konseling umumnya santai dan personal. Bidan dapat membantu skrining awal serta merujuk ke dokter SpOG bila ditemukan tanda bahaya.',
  },
  {
    id: 'spog',
    name: 'Dokter Spesialis Obstetri & Ginekologi (SpOG)',
    badge: 'Evaluasi Klinis & Diagnosis',
    accessNote: 'Dapat diakses melalui rujukan berjenjang JKN dari Puskesmas/klinik maupun kunjungan mandiri.',
    whenToVisit: [
      'Perdarahan berkepanjangan (> 8 hari), flek antar-haid/pascakoitus, atau tidak haid > 90 hari.',
      'Nyeri progresif berat (evaluasi endometriosis/mioma), evaluasi kista ovarium, kecurigaan PMOS, atau perdarahan abnormal usia 40-an.',
    ],
    whatToExpect:
      'Dokter akan meninjau Kartu Konsultasi, lalu mungkin menyarankan USG perut (transabdominal—tidak menyakitkan; cukup menahan buang air kecil) atau tes darah. Kamu selalu berhak bertanya dan meminta penjelasan sebelum prosedur.',
  },
  {
    id: 'psikolog',
    name: 'Psikolog Klinis / Layanan Kesehatan Mental',
    badge: 'Dukungan Emosional & Stres',
    accessNote: 'Tersedia di banyak Puskesmas tertentu (layanan psikolog), RS rujukan JKN, maupun layanan telekonseling terverifikasi.',
    whenToVisit: [
      'Gejala emosional menjelang haid sangat berat hingga mengganggu pekerjaan/relasi berulang kali (evaluasi PMS berat/PMDD).',
      'Kelelahan emosional akibat beban ganda, kecemasan berkepanjangan, atau pengalaman masa lalu yang memengaruhi kesehatan diri.',
    ],
    whatToExpect:
      'Sesi percakapan aman dan rahasia untuk membantu memetakan pemicu stres serta strategi regulasi emosi tanpa penghakiman.',
  },
];

export const GOVERNANCE_PRINCIPLES = [
  {
    title: 'Kebijakan Tanpa Diagnosis',
    desc: 'Semua konten, skor kuis, dan analisis pola di LMS ini bersifat edukatif—bukan diagnosis medis. Kasus individual diarahkan ke bidan atau dokter.',
  },
  {
    title: 'Privasi Data Kesehatan (UU PDP No. 27/2022)',
    desc: 'Catatan siklus dan kartu konsultasimu tersimpan secara lokal di peramban perangkatmu sendiri. Topik sensitif dipisahkan dari grup besar melalui formulir anonim dan sesi tertutup.',
  },
  {
    title: 'Pemisahan Tegas Edukasi vs Promosi',
    desc: 'Materi pembelajaran dan rujukan layanan publik (Puskesmas/JKN) dipisahkan dari voucher, promosi mitra, atau layanan berbayar agar objektivitas ilmu tetap terjaga.',
  },
  {
    title: 'Register Sumber & Review Klinis',
    desc: 'Setiap angka rujukan dan klaim ilmiah mencantumkan sumber (FIGO, ACOG, WHO, jurnal peer-reviewed) dan status review tenaga kesehatan.',
  },
];
