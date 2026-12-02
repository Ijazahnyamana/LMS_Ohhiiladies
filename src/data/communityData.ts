export interface LiveSessionItem {
  week: number;
  title: string;
  speaker: string;
  slotPrimary: string;
  slotAlternative: string;
  duration: string;
  recordingStatus: 'Rekaman & Notulen Tersedia' | 'Terjadwal di Kohor';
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
    recordingStatus: 'Rekaman & Notulen Tersedia',
    notesSummary: '4 ukuran siklus normal, kenapa tidak harus 28 hari (Bull 2019), dan cara membaca Kartu Rujukan.',
  },
  {
    week: 2,
    title: 'M2 · Read Your Pattern (6 Kasus Nyata)',
    speaker: 'Fasilitator + Bidan',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit',
    recordingStatus: 'Rekaman & Notulen Tersedia',
    notesSummary: 'Cara menghitung panjang siklus dan keteraturan, plus membedakan pola wajar, perlu dipantau, dan perlu dicek.',
  },
  {
    week: 3,
    title: 'M3 · Red Flags & Seeking Care',
    speaker: 'Dokter SpOG + Bidan',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit',
    recordingStatus: 'Terjadwal di Kohor',
    notesSummary: 'Daftar tanda bahaya, cara menenangkan rasa takut ke dokter, dan latihan mengisi Kartu Konsultasi.',
  },
  {
    week: 4,
    title: 'M4 · Fuel, Move & Rest (Bahan Lokal)',
    speaker: 'Ahli Gizi',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit',
    recordingStatus: 'Terjadwal di Kohor',
    notesSummary: 'Menu gizi seimbang dari bahan sehari-hari, kapan perlu cek sebelum minum suplemen/TTD, plus fakta jujur soal IF dan olahraga.',
  },
  {
    week: 5,
    title: 'M5 · Mind & Emotions (PMS & Stres)',
    speaker: 'Psikolog Klinis',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit',
    recordingStatus: 'Terjadwal di Kohor',
    notesSummary: 'Batas PMS wajar vs kapan butuh psikolog/dokter, latihan menenangkan diri, dan diskusi kelompok kecil 8–12 orang.',
  },
  {
    week: 6,
    title: 'M6 · Life-Stage Tracks (Ruang Tertutup)',
    speaker: 'Bidan / Dokter SpOG',
    slotPrimary: 'Rabu, 19.30–20.30 WIB',
    slotAlternative: 'Sabtu, 13.00–14.00 WIB',
    duration: '≤ 60 menit · Kuota Terbatas',
    recordingStatus: 'Terjadwal di Kohor',
    notesSummary: 'Kelas pilihan privat: Pra-nikah/KB/Kesuburan & HPV dewasa, Usia 40-an, serta pengenalan PMOS & kista.',
    isPrivateSession: true,
  },
];

export const WEEKLY_THEMES = [
  'Pekan 1 · Know Your Normal (Rentang & Ukuran Siklus)',
  'Pekan 2 · Read Your Pattern (Cara Hitung & Tren)',
  'Pekan 3 · Tanda Bahaya & Persiapan Periksa',
  'Pekan 4 · Gizi Lokal, Suplemen & Gerak',
  'Pekan 5 · PMS, Emosi & Cara Komunikasi',
  'Pekan 6 · Topik Privat (KB, Kesuburan, HPV & Usia 40-an)',
];

export const CARE_PATHWAYS: CarePathwayItem[] = [
  {
    id: 'puskesmas-jkn',
    name: 'Puskesmas / Faskes Tingkat 1 (BPJS / JKN)',
    badge: 'Layanan Publik & Terjangkau',
    accessNote: 'Gratis atau terjangkau dengan JKN aktif, sekaligus pintu masuk rujukan resmi ke dokter kandungan rumah sakit.',
    whenToVisit: [
      'Cek awal saat haid lebih dari 8 hari, kram makin berat, atau cek Hb kalau sering pusing dan lemas.',
      'Konsultasi awal KB dan mengurus surat rujukan resmi ke poli kandungan (SpOG) bila dibutuhkan.',
    ],
    whatToExpect:
      'Dimulai dengan obrolan riwayat haid (tinggal tunjukkan Kartu Konsultasi!). Pemeriksaan fisik hanya dilakukan kalau memang perlu dan selalu dijelaskan dulu.',
  },
  {
    id: 'bidan',
    name: 'Bidan (Konseling 1:1 / Praktik Mandiri)',
    badge: 'Ramah Pemula & Santai',
    accessNote: 'Pas banget kalau kamu masih deg-degan buat langsung ke rumah sakit atau ingin ngobrol tenang soal KB dan catatan haid.',
    whenToVisit: [
      'Diskusi persiapan pra-nikah, memilih KB (IUD/hormonal), atau merencanakan kehamilan.',
      'Butuh teman ahli untuk membantu membaca catatan siklus sebelum memutuskan lanjut ke dokter SpOG.',
    ],
    whatToExpect:
      'Suasana ngobrolnya cenderung lebih santai dan personal. Bidan bisa membantu skrining awal dan langsung merujuk ke SpOG kalau ada tanda bahaya.',
  },
  {
    id: 'spog',
    name: 'Dokter Kandungan (SpOG)',
    badge: 'Pemeriksaan Lengkap & Diagnosis',
    accessNote: 'Bisa lewat rujukan BPJS/JKN dari Puskesmas maupun kunjungan mandiri di klinik atau rumah sakit.',
    whenToVisit: [
      'Haid lebih dari 8 hari, flek di luar jadwal atau setelah berhubungan, atau tidak haid lebih dari 90 hari.',
      'Nyeri makin berat tiap bulan, pemantauan kista, kecurigaan PMOS, atau perdarahan tidak biasa di usia 40-an.',
    ],
    whatToExpect:
      'Dokter akan membaca catatan siklusmu dulu. Jika perlu USG, pada banyak kasus cukup USG perut (transabdominal—nggak sakit, cuma diminta menahan buang air kecil sebentar). Kamu selalu boleh bertanya sebelum pemeriksaan apa pun dimulai.',
  },
  {
    id: 'psikolog',
    name: 'Psikolog Klinis / Layanan Kesehatan Jiwa',
    badge: 'Dukungan Emosi & Stres',
    accessNote: 'Kini tersedia di banyak Puskesmas tertentu, RS rujukan JKN, maupun layanan konseling online tepercaya.',
    whenToVisit: [
      'Perubahan emosi menjelang haid sangat berat sampai mengganggu kerja atau hubungan berulang tiap bulan.',
      'Kelelahan mental karena beban kerja dan merawat keluarga, atau kecemasan yang terasa berat ditanggung sendiri.',
    ],
    whatToExpect:
      'Sesi obrolan rahasia tanpa dihakimi untuk memetakan pemicu stres dan mencari cara merawat emosimu sehari-hari.',
  },
];

export const GOVERNANCE_PRINCIPLES = [
  {
    title: 'Tidak Mendiagnosis',
    desc: 'Semua materi, kuis, dan bacaan pola di sini dibuat untuk belajar, bukan pengganti diagnosis dokter. Kasus pribadi selalu diarahkan ke bidan atau dokter.',
  },
  {
    title: 'Privasi Terjaga (UU PDP)',
    desc: 'Catatan siklus dan Kartu Konsultasimu tersimpan hanya di HP atau laptopmu sendiri. Topik sensitif dipisah dari grup besar lewat form anonim dan sesi tertutup.',
  },
  {
    title: 'Edukasi Terpisah dari Promosi',
    desc: 'Materi belajar dan opsi faskes publik (Puskesmas/JKN) dipisah tegas dari promo mitra atau layanan berbayar agar informasinya tetap jujur.',
  },
  {
    title: 'Jujur Soal Sumber',
    desc: 'Tiap angka dan klaim mencantumkan rujukan jelasnya (FIGO, ACOG, WHO, jurnal ilmiah) serta memisahkan fakta medis dari kebiasaan tradisional.',
  },
];
