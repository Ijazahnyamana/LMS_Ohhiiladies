import {
  AppState,
  FiqhNode,
  MealPlanDay,
  PhaseContent,
  PhaseKey,
  QuizItem,
} from '../types/lms';

export type {
  AppState,
  CycleRecord,
  CycleSettings,
  DailyLog,
  FiqhNode,
  PhaseContent,
  PhaseKey,
  QuizItem,
} from '../types/lms';

export function getLocalTodayStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function offsetDateStr(baseDateStr: string, offsetDays: number): string {
  const [y, m, d] = baseDateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + offsetDays);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export const TODAY_STR = getLocalTodayStr();

const DEFAULT_LATEST_START = offsetDateStr(TODAY_STR, -9); // Hari ke-10 (Follicular)
const DEFAULT_PREV_START_1 = offsetDateStr(DEFAULT_LATEST_START, -29);
const DEFAULT_PREV_START_2 = offsetDateStr(DEFAULT_PREV_START_1, -31);

export const DEFAULT_MEAL_PLAN: MealPlanDay[] = [
  {
    day: 'Senin',
    focus: 'Zat besi & protein lokal',
    localMenu: 'Nasi merah/putih, tumis bayam, tempe orek, ikan kembung bakar, dan jeruk lokal biar penyerapan zat besinya lebih optimal.',
    movementNote: 'Jalan cepat 20 menit sore hari kalau badan masih segar',
  },
  {
    day: 'Selasa',
    focus: 'Serat & kenyang lebih lama',
    localMenu: 'Gado-gado tahu telur rebus, pepaya potong, dan camilan kacang hijau rebus.',
    movementNote: 'Peregangan punggung dan bahu 15 menit sepulang kerja',
  },
  {
    day: 'Rabu',
    focus: 'Karbohidrat kompleks & magnesium',
    localMenu: 'Nasi atau ubi kukus, sayur bening katuk, ayam panggang rempah, dan pisang.',
    movementNote: 'Latihan beban tubuh ringan di rumah 20 menit',
  },
  {
    day: 'Kamis',
    focus: 'Hidrasi & protein harian',
    localMenu: 'Soto bening ayam suwir dengan taoge, perkedel tahu, dan air putih minimal 2 liter.',
    movementNote: 'Jalan santai 25 menit, usahakan tidur sebelum 22.30',
  },
  {
    day: 'Jumat',
    focus: 'Zat besi hewani & folat',
    localMenu: 'Tumis kangkung, hati ayam bumbu kunyit atau ikan tongkol, plus lalap tomat.',
    movementNote: 'Peregangan ringan 15 menit atau istirahat kalau lagi capek',
  },
  {
    day: 'Sabtu',
    focus: 'Makan enak & pemulihan',
    localMenu: 'Oat pisang kayu manis, pecel sayur telur dadar, dan edamame atau kacang rebus.',
    movementNote: 'Olahraga yang paling kamu nikmati sekitar 30 menit',
  },
  {
    day: 'Minggu',
    focus: 'Siap-siap buat minggu depan',
    localMenu: 'Sup kacang merah wortel ayam, tempe kukus atau panggang, dan buah potong.',
    movementNote: 'Tarik napas pelan 10 menit dan rapikan jam tidur',
  },
];

export const DEFAULT_APP_STATE: AppState = {
  userName: 'Nadia',
  ageGroup: '26-41',
  lastPeriodStart: DEFAULT_LATEST_START,
  periodDuration: 6,
  cycleLength: 30,
  cycleHistory: [
    {
      id: 'cyc-1',
      startDate: DEFAULT_PREV_START_2,
      periodDuration: 5,
      notes: 'Aliran sedang, kram ringan di hari pertama.',
    },
    {
      id: 'cyc-2',
      startDate: DEFAULT_PREV_START_1,
      periodDuration: 6,
      notes: 'Geser 2 hari waktu kerjaan lagi padat.',
    },
    {
      id: 'cyc-3',
      startDate: DEFAULT_LATEST_START,
      periodDuration: 6,
      notes: 'Siklus yang sedang berjalan.',
    },
  ],
  logs: {
    [DEFAULT_LATEST_START]: {
      mood: 'Lelah',
      symptoms: ['Kram Perut', 'Nyeri Punggung'],
      flow: 'medium',
      sleepHours: 6.5,
      stressLevel: 'sedang',
      time: '08:15',
    },
    [offsetDateStr(DEFAULT_LATEST_START, 1)]: {
      mood: 'Sensitif',
      symptoms: ['Kram Perut', 'Kembung (Bloating)'],
      flow: 'heavy',
      sleepHours: 6,
      stressLevel: 'sedang',
      time: '09:40',
    },
    [offsetDateStr(DEFAULT_LATEST_START, 2)]: {
      mood: 'Melankolis',
      symptoms: ['Kembung (Bloating)'],
      flow: 'medium',
      sleepHours: 7,
      stressLevel: 'rendah',
      time: '20:10',
    },
    [offsetDateStr(DEFAULT_LATEST_START, 5)]: {
      mood: 'Berenergi',
      symptoms: ['Tubuh Nyaman'],
      flow: 'light',
      sleepHours: 7.5,
      stressLevel: 'rendah',
      time: '10:05',
    },
    [TODAY_STR]: {
      mood: 'Tenang',
      symptoms: ['Tubuh Nyaman'],
      flow: 'none',
      sleepHours: 7,
      stressLevel: 'rendah',
      time: '09:00',
    },
  },
  selectedCalendarDate: TODAY_STR,
  onboarding: {
    completed: false,
    consentPrivacyAccepted: false,
    consentNonDiagnosticAccepted: false,
    track: 'dasar',
    focus: 'pembaca-siklus',
    preferredSlot: 'malam-kerja',
  },
  assessment: {
    preTestAnswers: {},
    preTestCompleted: false,
    preTestScore: null,
    postTestAnswers: {},
    postTestCompleted: false,
    postTestScore: null,
  },
  learning: {
    completedModules: [],
    moduleDecisions: {},
    quizIndex: 0,
    quizScore: 0,
    quizAnsweredCurrent: false,
    quizLastChoiceWasFact: null,
    quizCompleted: false,
    caseAnswers: {},
    redFlagScenarioAnswers: {},
    mealPlan: DEFAULT_MEAL_PLAN,
    script: {
      recipient: 'nakes',
      opener: 'Dokter/Bidan, saya bawa catatan jadwal haid saya beberapa bulan terakhir.',
      context: 'Saya ingin memastikan apakah lama haid dan kram yang saya rasa masih wajar atau perlu diperiksa lebih lanjut.',
      ask: 'Pemeriksaan awal apa yang perlu saya jalani, dan gejala apa yang harus saya pantau di rumah?',
    },
    selectedLifeStageTrack: 'track-a',
    factCheckAnswers: {},
    fiqhHistory: ['start'],
    fiqhCompleted: false,
  },
  consultationCard: {
    mainConcern: 'Ingin memastikan apakah siklus saya yang kadang maju-mundur dan gejala menjelang haid masih tergolong normal.',
    durationContext: 'Sudah saya catat selama 3 siklus terakhir.',
    questions: [
      'Apakah panjang siklus dan lama haid saya sekarang masih dalam batas normal?',
      'Apakah saya perlu cek tambahan seperti USG atau tes Hb/zat besi dari gejala ini?',
      'Langkah perawatan atau penyesuaian pola hidup apa yang paling realistis buat saya?',
    ],
    preferredFacility: 'puskesmas-jkn',
    companionPlan: 'Berencana ditemani saudara/teman, lalu mencatat penjelasan dokter langsung di HP.',
  },
  anonymousQuestions: [
    {
      id: 'aq-demo-1',
      weekTheme: 'Pekan 1 · Know Your Normal',
      question: 'Kak, siklusku selalu 36–37 hari tapi rutin tiap bulan. Itu masih normal nggak ya soalnya sering dengar batasnya 35 hari?',
      isPrivate: false,
      createdAt: offsetDateStr(TODAY_STR, -2),
      triggeredRedFlags: [],
      status: 'dijawab-notulen',
    },
    {
      id: 'aq-demo-2',
      weekTheme: 'Pekan 3 · Tanda Bahaya & Persiapan Periksa',
      question: 'Jujur aku belum pernah periksa ke dokter kandungan karena takut langsung diperiksa yang sakit. Biasanya di kunjungan pertama ngapain aja sih?',
      isPrivate: true,
      createdAt: offsetDateStr(TODAY_STR, -1),
      triggeredRedFlags: [],
      status: 'antrean',
    },
  ],
  habitPlan: {
    goal30Days: 'Catat tanggal hari pertama haid, berapa hari darah keluar, dan 1 keluhan utama minimal selama 1 siklus penuh.',
    buddyName: '',
    checkedDays: [offsetDateStr(TODAY_STR, -2), offsetDateStr(TODAY_STR, -1), TODAY_STR],
  },
  reactionPolls: [],
};

export const PHASE_CONTENT: Record<PhaseKey, PhaseContent> = {
  menstrual: {
    key: 'menstrual',
    shortName: 'Menstrual',
    badge: 'Fase Menstrual · Masa Haid',
    quote:
      '"Catat hari pertama darah keluar penuh sebagai Hari ke-1, lalu perhatikan berapa hari berlangsung dan bagaimana rasanya di badan."',
    summary:
      'Saat estrogen dan progesteron turun, dinding rahim meluruh menjadi darah haid. Rujukan FIGO 2018 menetapkan lama haid normal sampai 8 hari (ACOG menyarankan cek bila lebih dari 7 hari). Catat derasnya aliran dan nyerinya supaya kamu tahu pola normalmu sendiri.',
    activity:
      'Boleh banget tetap bergerak saat haid kalau badanmu kuat. Tinjauan McNulty dkk. (2020) menunjukkan perubahan fase tidak banyak memengaruhi performa olahraga, jadi ikuti saja tenaga dan kenyamananmu hari ini, mau istirahat atau jalan santai sama-sama sah.',
    nutrition:
      'Makan teratur dengan lauk kaya zat besi yang gampang dicari, seperti bayam, hati ayam, ikan kembung, tempe, atau kacang hijau, ditambah buah bervitamin C. Kompres hangat atau obat pereda nyeri sesuai anjuran medis juga terbukti membantu kram haid primer (AFP 2021).',
    reflection:
      'Tanyakan ke diri sendiri: kram bulan ini masih bisa diredakan, atau justru makin parah tiap bulan? Kalau nyeri terus memburuk, siapkan Kartu Konsultasi untuk cek ke bidan atau dokter.',
    evidenceNote:
      'Sumber: FIGO 2018 (durasi ≤ 8 hari); AFP 2021 (kompres hangat, gerak, NSAID lini pertama); McNulty 2020 (gerak ikut energi pribadi).',
    spiritual:
      'Catatan fikih (opsional): Selama haid, kamu bisa mengisi jeda ibadah dengan dzikir, doa, atau menyimak kajian. Perlu diingat juga, meski batas haid dalam fikih sampai 15 hari, secara medis darah lebih dari 8 hari sudah perlu diperiksa.',
  },
  follicular: {
    key: 'follicular',
    shortName: 'Follicular',
    badge: 'Fase Follicular · Usai Haid',
    quote:
      '"Haid baru selesai dan estrogen mulai naik pelan. Waktu yang pas buat mengecek ulang catatan haidmu kemarin."',
    summary:
      'Setelah darah berhenti, tubuh mulai mematangkan sel telur baru dan kadar estrogen naik perlahan. Panjang fase inilah yang paling sering bikin siklus tiap perempuan berbeda-beda, dari 24 sampai 38 hari.',
    activity:
      'Banyak yang mulai merasa lebih segar di fase ini, walau tiap orang bisa beda. Susun jadwal olahraga dan kerja ikut waktumu yang realistis, tidak perlu memaksakan aturan ketat per fase.',
    nutrition:
      'Cukup makan piring gizi seimbang dengan protein lokal (telur, ikan, tahu, tempe), sayur beragam, dan cukup minum. Kamu tidak wajib beli suplemen mahal atau ikut diet ekstrem.',
    reflection:
      'Lihat lagi catatan haid kemarin: total berapa hari darah keluar, dan sempat ada flek di luar jadwal nggak? Data sederhana ini sangat berguna kalau suatu hari kamu perlu konsultasi.',
    evidenceNote:
      'Sumber: Bull dkk. 2019 (variasi panjang siklus banyak dipengaruhi fase folikular); McNulty 2020 (tidak ada protokol olahraga kaku per fase).',
    spiritual:
      'Catatan fikih (opsional): Masa suci untuk menata kembali rutinitas salat dan ibadah harian dengan tenang.',
  },
  ovulatory: {
    key: 'ovulatory',
    shortName: 'Ovulatory',
    badge: 'Fase Ovulatory · Masa Subur',
    quote:
      '"Ovulasi nggak selalu jatuh di Hari ke-14. Tubuhmu punya jadwalnya sendiri."',
    summary:
      'Lonjakan hormon LH memicu pelepasan sel telur, biasanya sekitar 12–16 hari sebelum haid berikutnya datang (jadi bukan selalu Hari ke-14). Cairan serviks biasanya terasa lebih jernih dan lentur; itu tanda alami yang wajar.',
    activity:
      'Lanjutkan aktivitas dan olahraga seperti biasa sesuai energimu. Kadang muncul nyeri ringan sebentar di salah satu sisi perut bawah, tapi kalau nyerinya tajam sekali atau keluar darah di tengah siklus, sebaiknya tetap dicek.',
    nutrition:
      'Jaga jam makan tetap teratur, cukup serat, dan banyak minum air putih. Hati-hati dengan tren puasa ekstrem yang diatur per fase karena bukti ilmiahnya pada hormon perempuan masih sangat terbatas (Jirapak 2026).',
    reflection:
      'Kenali sinyal tubuhmu tanpa panik. Kalau kamu sedang merencanakan kehamilan atau justru ingin menundanya, cek data efektivitas KB yang jujur di Modul 6.',
    evidenceNote:
      'Sumber: Bull dkk. 2019 (hari ovulasi mengikuti panjang siklus); Jirapak dkk. 2026 (dampak intermittent fasting pada hormon reproduksi belum jelas).',
    spiritual:
      'Catatan fikih (opsional): Jaga ritme baik untuk diri sendiri dan saling menguatkan sesama perempuan di sekitarmu.',
  },
  luteal: {
    key: 'luteal',
    shortName: 'Luteal',
    badge: 'Fase Luteal · Menjelang Haid',
    quote:
      '"Kalau kamu gampang capek, lapar, atau lebih sensitif menjelang haid, kamu nggak lemah. Yang penting kita tahu batas wajarnya."',
    summary:
      'Setelah ovulasi, progesteron naik lalu turun menjelang haid berikutnya bila tidak ada kehamilan. Wajar kalau muncul mood swing, craving, kembung, atau badan cepat lelah. Stres harian juga bisa membuat gejala ini terasa lebih berat (Bencker 2025).',
    activity:
      'Jaga jam tidur dan kurangi agenda yang tidak mendesak. Pilih gerak ringan yang membantu kepala lebih lega tanpa bikin badan makin habis tenaganya.',
    nutrition:
      'Makan teratur dengan karbohidrat yang bikin kenyang lama (nasi, ubi, kentang, oat) dan protein biar gula darah stabil. Kalau kopi bikin jantung berdebar atau makin cemas menjelang haid, coba kurangi dulu.',
    reflection:
      'Coba bedakan PMS yang masih bisa diatasi dengan perubahan emosi ekstrem yang sampai mengganggu kerja atau hubungan tiap bulan. Jangan mendiagnosis PMDD sendiri; ajak ngobrol psikolog atau dokter, lalu pakai bantuan skrip di Modul 5.',
    evidenceNote:
      'Sumber: Bencker dkk. 2025 (kaitan stres dan gejala pramenstruasi); Poitras dkk. (kaitan stres dengan siklus tidak teratur).',
    spiritual:
      'Catatan fikih (opsional): Beri izin pada diri sendiri untuk pelan-pelan, istirahat tanpa rasa bersalah, dan minta dukungan saat butuh.',
  },
};

export const PHASE_ORDER: PhaseKey[] = [
  'menstrual',
  'follicular',
  'ovulatory',
  'luteal',
];

export const MOOD_OPTIONS = [
  { label: 'Tenang', icon: 'leaf' as const },
  { label: 'Berenergi', icon: 'sun' as const },
  { label: 'Sensitif', icon: 'cloud' as const },
  { label: 'Lelah', icon: 'moon' as const },
  { label: 'Melankolis', icon: 'heart' as const },
];

export const FLOW_OPTIONS: Array<{
  value: NonNullable<AppState['logs'][string]['flow']>;
  label: string;
}> = [
  { value: 'none', label: 'Tidak ada' },
  { value: 'spotting', label: 'Flek / Bercak' },
  { value: 'light', label: 'Ringan' },
  { value: 'medium', label: 'Sedang' },
  { value: 'heavy', label: 'Deras' },
];

export const SYMPTOM_OPTIONS = [
  'Kram Perut',
  'Kembung (Bloating)',
  'Nyeri Punggung',
  'Sakit Kepala',
  'Payudara Sensitif',
  'Craving / Lapar Berlebih',
  'Tubuh Nyaman',
];

export const RED_FLAG_SYMPTOMS = [
  'Flek Antar-Haid',
  'Perdarahan Pascakoitus',
  'Nyeri Progresif Berat',
  'Pembalut Penuh < 2 Jam',
  'Pusing Berat / Pingsan',
];

export const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'q1',
    statement:
      '"Siklus haid yang sehat wajib tepat 28 hari setiap bulan."',
    isFact: false,
    explanation:
      'Mitos. Dari lebih dari 600.000 siklus yang diteliti Bull dkk. (2019), cuma 13% yang tepat 28 hari dengan rata-rata 29,3 hari. Pedoman FIGO 2018 memakai batas normal 24–38 hari, sementara ACOG dewasa memakai 21–35 hari.',
    source: 'FIGO 2018 · ACOG 2015 · Bull dkk. 2019',
  },
  {
    id: 'q2',
    statement:
      '"Siklus 36 hari yang rutin setiap bulan masih tergolong normal menurut rujukan FIGO 2018."',
    isFact: true,
    explanation:
      'Fakta. FIGO 2018 menetapkan rentang normal 24–38 hari. Karena batas tiap lembaga bisa sedikit berbeda (ACOG dewasa memakai 21–35 hari), kita selalu tampilkan keduanya supaya kamu nggak langsung panik.',
    source: 'Munro dkk. · FIGO 2018',
  },
  {
    id: 'q3',
    statement:
      '"Kalau haid maju-mundur, penyebabnya pasti \'hormon berantakan\' dan cukup minum suplemen atau detoks."',
    isFact: false,
    explanation:
      'Mitos. Istilah "hormon berantakan" terlalu samar. Siklus bisa berubah karena stres, kurang tidur, perubahan berat badan, efek KB, sampai kondisi medis (seperti tiroid, PMOS, atau polip) yang perlu dicek tenaga kesehatan.',
    source: 'ACOG 2015 · Poitras dkk. · AFP 2019',
  },
  {
    id: 'q4',
    statement:
      '"Perempuan harus ikut aturan olahraga berat atau ringan yang kaku sesuai 4 fase siklus biar hormon nggak rusak."',
    isFact: false,
    explanation:
      'Mitos. Tinjauan McNulty dkk. (2020) menunjukkan dampak fase siklus pada performa olahraga sangat kecil dan buktinya masih lemah. Patokan paling sehat tetap energi dan rasa nyaman badanmu sendiri.',
    source: 'McNulty dkk., Sports Med 2020',
  },
  {
    id: 'q5',
    statement:
      '"Haid lebih dari 8 hari, tidak haid lebih dari 90 hari, atau flek di luar jadwal haid termasuk tanda bahaya yang perlu diperiksa."',
    isFact: true,
    explanation:
      'Fakta. Menurut FIGO 2018, ACOG 2015, dan NHS Scotland, darah keluar >8 hari, jeda >90 hari, flek antar-haid/setelah berhubungan, serta nyeri yang makin parah tiap bulan perlu dicek ke bidan atau dokter, jangan dibiarkan.',
    source: 'FIGO 2018 · AFP 2019 · NHS Scotland',
  },
];

export const FIQH_NODES: Record<string, FiqhNode> = {
  start: {
    stepNumber: 1,
    stepLabel: 'Langkah 1 dari 3 · Total Lama Darah Keluar',
    question:
      'Kalau dijumlahkan sejak pertama kali terlihat, berapa lama darah keluar?',
    options: [
      {
        title: 'Kurang dari 24 jam',
        desc: 'Cuma berupa flek atau bercak beberapa jam lalu berhenti total.',
        next: 'res_istihadhah_short',
      },
      {
        title: '24 jam atau lebih',
        desc: 'Darah keluar terus-menerus atau putus-putus, tapi kalau dijumlah mencapai 24 jam atau lebih.',
        next: 'step_range',
      },
    ],
  },
  step_range: {
    stepNumber: 2,
    stepLabel: 'Langkah 2 dari 3 · Rentang Hari Keluarnya Darah',
    question:
      'Dihitung dari hari pertama darah muncul sampai berhenti, berapa hari total rentang waktunya?',
    options: [
      {
        title: 'Masih dalam 15 hari 15 malam',
        desc: 'Darah berhenti sebelum atau tepat di hari ke-15, dan sebelumnya sudah suci minimal 15 hari.',
        next: 'res_haid_normal',
      },
      {
        title: 'Lebih dari 15 hari 15 malam',
        desc: 'Darah masih terus keluar melewati batas maksimal haid 15 hari 15 malam.',
        next: 'step_pattern',
      },
    ],
  },
  step_pattern: {
    stepNumber: 3,
    stepLabel: 'Langkah 3 dari 3 · Kebiasaan Haid Sebelumnya',
    question:
      'Karena darah keluar lewat 15 hari 15 malam, bagaimana kebiasaan haidmu di bulan-bulan sebelumnya?',
    options: [
      {
        title: "Punya kebiasaan haid yang jelas (Mu'tadah)",
        desc: 'Kamu tahu lama haidmu biasanya berapa hari (misalnya rutin 6 atau 7 hari).',
        next: 'res_mutadah',
      },
      {
        title: "Baru pertama kali / belum ada pola tetap (Mubtadi'ah)",
        desc: 'Ini haid pertama atau selama ini lamanya belum pernah menentu.',
        next: 'res_mubtadiah',
      },
    ],
  },
  res_istihadhah_short: {
    isResult: true,
    statusBadge: 'Fikih: Darah Istihadhah (Bukan Haid)',
    statusTone: 'sage',
    headline: 'Tetap Wajib Salat & Puasa Seperti Biasa',
    guidance: [
      'Karena total lama darah keluar kurang dari 24 jam, secara fikih darah ini dihukumi istihadhah (bukan haid).',
      'Bersihkan area kemaluan sebelum wudu, pakai pembalut atau pantyliner bersih, lalu berwudu setiap kali masuk waktu salat wajib.',
      'Tidak perlu mandi wajib setelah bercaknya berhenti.',
    ],
    clinicalNote:
      'Catatan Medis: Kalau bercak ini muncul di tengah siklus (di luar jadwal haid) atau setelah berhubungan intim, tetap jadwalkan cek ke bidan atau dokter untuk mencari tahu penyebabnya (NHS Scotland).',
  },
  res_haid_normal: {
    isResult: true,
    statusBadge: 'Fikih: Darah Haid',
    statusTone: 'burgundy',
    headline: 'Tidak Salat & Puasa Selama Masa Haid',
    guidance: [
      'Darah memenuhi syarat minimal 24 jam, masih di dalam batas 15 hari 15 malam, dan didahului masa suci minimal 15 hari.',
      'Selama darah masih keluar, kamu tidak salat (tidak perlu diganti) dan tidak berpuasa (puasa wajib diganti di hari lain).',
      'Begitu darah berhenti total dan muncul tanda suci (cairan putih jernih atau kapas bersih), segera mandi wajib untuk kembali salat.',
    ],
    clinicalNote:
      'Catatan Medis: Di fikih batas maksimal haid memang 15 hari, tapi secara medis (FIGO 2018) darah yang keluar lebih dari 8 hari sudah dianggap terlalu lama. Kalau lewat hari ke-8 masih terus keluar, jangan tunggu hari ke-15—segera cek ke Puskesmas, bidan, atau SpOG.',
  },
  res_mutadah: {
    isResult: true,
    statusBadge: "Fikih: Haid + Istihadhah (Mu'tadah)",
    statusTone: 'burgundy',
    headline: 'Ikuti Kebiasaan Lama + Mandi Wajib Setelah Hari ke-15',
    guidance: [
      'Hari-hari awal sesuai kebiasaan haidmu (misalnya hari ke-1 sampai ke-7) dihitung sebagai masa haid.',
      'Mulai hari ke-8 dan seterusnya dihitung sebagai darah istihadhah.',
      'Setelah melewati hari ke-15, segera mandi wajib, salat dengan berwudu tiap masuk waktu, dan ganti (qadha) salat yang sempat terlewat pada hari-hari istihadhah.',
    ],
    clinicalNote:
      'Tanda Bahaya Medis: Perdarahan lewat 15 hari jauh melewati batas aman FIGO (≤ 8 hari). Segera siapkan Kartu Konsultasi dan periksakan ke Puskesmas/JKN, bidan, atau dokter SpOG.',
  },
  res_mubtadiah: {
    isResult: true,
    statusBadge: "Fikih: Haid + Istihadhah (Mubtadi'ah)",
    statusTone: 'sage',
    headline: 'Gunakan Kaidah Tamyiz (Membedakan Ciri Darah)',
    guidance: [
      'Kalau kamu bisa membedakan ciri darahnya (Tamyiz): darah yang gelap/hitam dan kental dihitung haid (selama tidak lebih dari 15 hari), sedangkan darah encer/merah muda dihitung istihadhah.',
      'Kalau warna dan sifat darahnya sama semua, masa haid ditetapkan 6 atau 7 hari (mengikuti kebiasaan umum perempuan), sisanya istihadhah.',
      'Lewat hari ke-15, wajib mandi besar dan berwudu tiap masuk waktu salat.',
    ],
    clinicalNote:
      'Tanda Bahaya Medis: Perdarahan lewat 15 hari tetap perlu segera diperiksa ke tenaga medis supaya penyebabnya jelas dan kamu tidak jatuh ke anemia.',
  },
};
