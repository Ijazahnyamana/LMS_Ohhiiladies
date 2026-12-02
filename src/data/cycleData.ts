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
    localMenu: 'Nasi merah/putih, tumis bayam + tempe orek, ikan kembung bakar, jeruk lokal (vitamin C)',
    movementNote: 'Jalan cepat 20 menit sore hari sesuai energi',
  },
  {
    day: 'Selasa',
    focus: 'Serat & energi stabil',
    localMenu: 'Gado-gado tahu telur rebus, buah pepaya, camilan kacang hijau rebus',
    movementNote: 'Peregangan punggung & bahu 15 menit selepas kerja',
  },
  {
    day: 'Rabu',
    focus: 'Karbohidrat kompleks & magnesium',
    localMenu: 'Ubi kukus / nasi, sayur bening katuk, ayam panggang rempah, pisang',
    movementNote: 'Latihan kekuatan ringan di rumah 20 menit',
  },
  {
    day: 'Kamis',
    focus: 'Hidrasi & protein nabati-hewani',
    localMenu: 'Soto bening ayam suwir + taoge, perkedel tahu, air putih ≥ 2L',
    movementNote: 'Jalan santai 25 menit + tidur sebelum 22.30',
  },
  {
    day: 'Jumat',
    focus: 'Sumber zat besi heme & folat',
    localMenu: 'Tumis kangkung, hati ayam bumbu kunyit atau ikan tongkol, lalap tomat',
    movementNote: 'Istirahat aktif / peregangan lembut 15 menit',
  },
  {
    day: 'Sabtu',
    focus: 'Gizi seimbang & pemulihan',
    localMenu: 'Oat pisang kayu manis, pecel sayur + telur dadar, edamame/kacang rebus',
    movementNote: 'Olahraga pilihan yang paling dinikmati 30 menit',
  },
  {
    day: 'Minggu',
    focus: 'Persiapan pekan depan (meal prep)',
    localMenu: 'Sup kacang merah + wortel + ayam, tempe kukus/panggang, buah potong',
    movementNote: 'Relaksasi napas 10 menit & cek jadwal tidur',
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
      notes: 'Aliran sedang, kram ringan di hari ke-1.',
    },
    {
      id: 'cyc-2',
      startDate: DEFAULT_PREV_START_1,
      periodDuration: 6,
      notes: 'Sedikit maju mundur 2 hari saat jadwal kerja padat.',
    },
    {
      id: 'cyc-3',
      startDate: DEFAULT_LATEST_START,
      periodDuration: 6,
      notes: 'Siklus aktif saat ini.',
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
      opener: 'Dokter/Bidan, saya membawa catatan pola siklus saya selama beberapa bulan terakhir.',
      context: 'Saya ingin memastikan apakah durasi haid dan gejala nyeri yang saya alami masih dalam rentang normal.',
      ask: 'Langkah pemeriksaan awal apa yang paling disarankan, dan tanda apa yang perlu saya pantau di rumah?',
    },
    selectedLifeStageTrack: 'track-a',
    factCheckAnswers: {},
    fiqhHistory: ['start'],
    fiqhCompleted: false,
  },
  consultationCard: {
    mainConcern: 'Ingin memastikan apakah variasi panjang siklus dan gejala menjelang haid saya masih dalam rentang rujukan.',
    durationContext: 'Diamati selama 3 siklus terakhir.',
    questions: [
      'Apakah pola panjang siklus dan durasi haid saya saat ini tergolong dalam rentang normal klinis?',
      'Apakah saya perlu pemeriksaan tambahan (seperti USG atau cek Hb/zat besi) berdasarkan gejala ini?',
      'Pilihan perawatan atau penyesuaian gaya hidup apa yang paling realistis dan berbasis bukti untuk kondisi saya?',
    ],
    preferredFacility: 'puskesmas-jkn',
    companionPlan: 'Berencana berangkat bersama teman/keluarga atau mencatat hasil konsultasi langsung di ponsel.',
  },
  anonymousQuestions: [
    {
      id: 'aq-demo-1',
      weekTheme: 'Pekan 1 · Know Your Normal',
      question: 'Siklus saya selalu 36–37 hari tapi konsisten setiap bulan. Apakah ini termasuk tidak normal karena di atas 35 hari?',
      isPrivate: false,
      createdAt: offsetDateStr(TODAY_STR, -2),
      triggeredRedFlags: [],
      status: 'dijawab-notulen',
    },
    {
      id: 'aq-demo-2',
      weekTheme: 'Pekan 3 · Red Flags & Care',
      question: 'Saya belum pernah periksa ke dokter kandungan karena takut langsung diperiksa yang menyakitkan. Apa yang biasanya terjadi di konsultasi pertama?',
      isPrivate: true,
      createdAt: offsetDateStr(TODAY_STR, -1),
      triggeredRedFlags: [],
      status: 'antrean',
    },
  ],
  habitPlan: {
    goal30Days: 'Mencatat hari pertama haid, durasi perdarahan, dan 1 gejala utama minimal selama 1 siklus penuh tanpa melewatkan tanda bahaya.',
    buddyName: '',
    checkedDays: [offsetDateStr(TODAY_STR, -2), offsetDateStr(TODAY_STR, -1), TODAY_STR],
  },
  reactionPolls: [],
};

export const PHASE_CONTENT: Record<PhaseKey, PhaseContent> = {
  menstrual: {
    key: 'menstrual',
    shortName: 'Menstrual',
    badge: 'Fase Menstrual · Peluruhan Endometrium',
    quote:
      '"Catat hari pertama darah keluar sebagai Hari ke-1, amati durasi dan kenyamanan tubuhmu tanpa menghakimi."',
    summary:
      'Lapisan rahim meluruh saat kadar estrogen dan progesteron turun. Menurut rujukan FIGO 2018, durasi haid normal adalah ≤ 8 hari (ACOG menyarankan evaluasi bila > 7 hari). Catat volume aliran dan skala nyeri untuk mengenali polamu sendiri.',
    activity:
      'Tidak ada larangan mutlak berolahraga saat haid. Riset McNulty dkk. (2020) menunjukkan efek fase pada performa bersifat trivial—sesuaikan intensitas dengan tingkat energi dan nyeri personalmu hari ini (mulai dari istirahat hingga gerak ringan/sedang).',
    nutrition:
      'Utamakan gizi seimbang berbasis bahan lokal kaya zat besi (bayam, hati ayam, ikan kembung, tempe, kacang hijau) disertai vitamin C. Kompres hangat atau obat pereda nyeri sesuai anjuran medis membantu dismenore primer (AFP 2021).',
    reflection:
      'Beri tanda pada hari ini: apakah kram masih dapat diatasi atau justru makin berat dari bulan ke bulan? Nyeri progresif adalah sinyal untuk menyiapkan Kartu Konsultasi.',
    evidenceNote:
      'Rujukan: FIGO 2018 (durasi ≤ 8 hari); AFP 2021 (kompres hangat, gerak & NSAID lini pertama untuk dismenore primer); McNulty 2020 (gerak sesuai energi personal).',
    spiritual:
      'Perspektif spiritual (opsional): Selama masa haid, rutinitas ibadah dapat disesuaikan dengan dzikir, doa, dan menyimak kajian. Bila perdarahan melampaui 8 hari, tetap jadwalkan evaluasi medis meski dalam fikih batas maksimal haid mencapai 15 hari.',
  },
  follicular: {
    key: 'follicular',
    shortName: 'Follicular',
    badge: 'Fase Follicular · Pematangan Folikel',
    quote:
      '"Fase ketika kadar estrogen mulai naik kembali; momen yang baik untuk membangun kebiasaan pencatatan yang konsisten."',
    summary:
      'Setelah perdarahan berhenti, hormon FSH merangsang pematangan folikel dan kadar estrogen meningkat bertahap. Panjang fase folikular inilah yang paling banyak menentukan mengapa panjang siklus tiap perempuan bisa bervariasi antara 24–38 hari.',
    activity:
      'Banyak perempuan merasa energi lebih stabil di fase ini, tetapi variasi individu sangat wajar. Jadwalkan aktivitas atau olahraga rutin sesuai waktu luang dan stamina harianmu—bukan karena aturan ketat fase.',
    nutrition:
      'Fokus pada piring gizi seimbang dengan protein hewani/nabati lokal (telur, ikan, tahu, tempe), sayuran beragam, dan hidrasi cukup. Tidak wajib mengonsumsi suplemen mahal atau diet ekstrem.',
    reflection:
      'Evaluasi catatan haidmu yang baru selesai: berapa hari total durasinya, dan apakah ada flek di luar jadwal? Data sederhana ini sangat bernilai bagi dirimu dan tenaga kesehatan.',
    evidenceNote:
      'Rujukan: Bull et al. 2019 (variasi panjang siklus terutama dipengaruhi fase folikular); McNulty 2020 (tidak ada protokol olahraga kaku per fase).',
    spiritual:
      'Perspektif spiritual (opsional): Masa suci untuk menata kembali ritme ibadah harian dengan tenang dan terukur.',
  },
  ovulatory: {
    key: 'ovulatory',
    shortName: 'Ovulatory',
    badge: 'Fase Ovulatory · Pelepasan Sel Telur',
    quote:
      '"Ovulasi tidak selalu terjadi di Hari ke-14—tubuhmu mengikuti ritme siklus pribadimu sendiri."',
    summary:
      'Lonjakan hormon LH memicu pelepasan sel telur, umumnya sekitar 12–16 hari sebelum haid berikutnya dimulai (bukan selalu Hari ke-14). Lendir serviks biasanya tampak lebih jernih dan elastis sebagai variasi fisiologis yang normal.',
    activity:
      'Lanjutkan rutinitas kerja dan olahraga sesuai kapasitas energimu. Bila muncul nyeri singkat di satu sisi perut bawah (mittelschmerz), umumnya ringan dan singkat; namun nyeri hebat atau perdarahan antar-haid tetap perlu dievaluasi.',
    nutrition:
      'Pertahankan pola makan teratur, cukup serat, dan air putih. Waspadai klaim diet ekstrem (seperti puasa ketat per fase) karena bukti ilmiahnya pada hormon reproduksi perempuan masih sangat terbatas (Jirapak 2026).',
    reflection:
      'Perhatikan sinyal alami tubuh seperti perubahan cairan serviks atau energi harian. Bagi yang sedang merencanakan atau menunda kehamilan, pelajari efektivitas metode KB berbasis bukti di Modul 6.',
    evidenceNote:
      'Rujukan: Bull et al. 2019 (waktu ovulasi bervariasi sesuai panjang siklus); Jirapak et al. 2026 (dampak TRE/IF pada hormon reproduksi belum jelas).',
    spiritual:
      'Perspektif spiritual (opsional): Manfaatkan kejernihan energi untuk merawat diri (Mamayu Hayuning Pribadi) dan saling menguatkan sesama (Sasama).',
  },
  luteal: {
    key: 'luteal',
    shortName: 'Luteal',
    badge: 'Fase Luteal · Menjelang Haid Berikutnya',
    quote:
      '"Perubahan emosi atau rasa lelah menjelang haid bukan berarti kamu lemah atau \'salah\'—pahami batas wajarnya."',
    summary:
      'Progesteron meningkat setelah ovulasi lalu turun menjelang haid berikutnya bila tidak terjadi pembuahan. Sebagian perempuan mengalami gejala PMS (mood swing, craving, kembung, lelah). Stres berkepanjangan dapat berasosiasi dengan gejala yang lebih terasa (Bencker 2025).',
    activity:
      'Lindungi waktu tidur dan kurangi beban komitmen yang tidak mendesak. Pilih aktivitas fisik yang membantu melepas ketegangan tanpa memicu kelelahan berlebih.',
    nutrition:
      'Makan teratur dengan karbohidrat kompleks lokal (ubi, nasi, oat, kentang), protein, serta batasi kafein berlebih bila memicu cemas atau sulit tidur. Makan cukup membantu meredakan craving tanpa rasa bersalah.',
    reflection:
      'Bedakan PMS ringan yang masih terkendali dengan gejala emosional berat yang mengganggu fungsi kerja/relasi (kemungkinan PMDD yang hanya dapat didiagnosis oleh dokter/psikolog). Latih kalimat pembuka untuk meminta dukungan di Modul 5.',
    evidenceNote:
      'Rujukan: Bencker et al. 2025 (asosiasi stres dan gejala pramenstruasi); Poitras et al. (asosiasi stres psikologis dengan ketidakteraturan siklus).',
    spiritual:
      'Perspektif spiritual (opsional): Jaga kelapangan hati, beristirahat tanpa rasa bersalah, dan minta bantuan tenaga profesional bila beban emosi terasa berat.',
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
      '"Siklus menstruasi yang normal harus selalu tepat 28 hari setiap bulan."',
    isFact: false,
    explanation:
      'Mitos. Studi >600.000 siklus (Bull dkk., 2019) menemukan hanya 13% siklus yang tepat 28 hari dengan rata-rata 29,3 hari. Rujukan klinis FIGO 2018 menetapkan rentang normal 24–38 hari (sementara ACOG dewasa memakai 21–35 hari).',
    source: 'FIGO 2018 · ACOG 2015 · Bull et al. 2019',
  },
  {
    id: 'q2',
    statement:
      '"Panjang siklus 36 hari yang konsisten setiap bulan masih termasuk dalam rentang normal menurut rujukan FIGO 2018."',
    isFact: true,
    explanation:
      'Fakta. FIGO 2018 menetapkan rentang frekuensi normal 24–38 hari. Itulah mengapa kurikulum ini menampilkan FIGO (24–38 hari) dan ACOG dewasa (21–35 hari) secara transparan—bukan hanya satu angka kaku.',
    source: 'Munro et al. · FIGO 2018',
  },
  {
    id: 'q3',
    statement:
      '"Semua keluhan siklus yang maju-mundur pasti disebabkan \'hormon berantakan\' dan cukup diatasi dengan suplemen atau diet detoks."',
    isFact: false,
    explanation:
      'Mitos. Istilah "hormon berantakan" terlalu umum. Perubahan siklus bisa berkaitan dengan stres, pola tidur, perubahan berat badan, efek KB, hingga kondisi medis (seperti gangguan tiroid, PMOS, atau polip) yang memerlukan evaluasi tenaga kesehatan.',
    source: 'ACOG 2015 · Poitras et al. · AFP 2019',
  },
  {
    id: 'q4',
    statement:
      '"Perempuan wajib mengikuti aturan olahraga berat/ringan yang kaku berdasarkan 4 fase siklus agar hormon tidak rusak."',
    isFact: false,
    explanation:
      'Mitos. Tinjauan sistematis & meta-analisis McNulty dkk. (2020) menunjukkan dampak fase siklus terhadap performa olahraga bersifat trivial dengan kualitas bukti rendah. Panduan terbaik adalah menyesuaikan intensitas dengan energi dan kenyamanan personal.',
    source: 'McNulty et al., Sports Med 2020',
  },
  {
    id: 'q5',
    statement:
      '"Perdarahan haid lebih dari 8 hari, jeda tanpa haid >90 hari, atau flek di antara siklus merupakan tanda bahaya yang perlu dievaluasi tenaga kesehatan."',
    isFact: true,
    explanation:
      'Fakta. Menurut FIGO 2018, ACOG 2015, dan panduan NHS Scotland, durasi >8 hari, jeda ≥90 hari, perdarahan antar-haid/pascakoitus, serta nyeri progresif berat perlu diperiksa ke bidan atau dokter—bukan sekadar ditunggu.',
    source: 'FIGO 2018 · AFP 2019 · NHS Scotland',
  },
];

export const FIQH_NODES: Record<string, FiqhNode> = {
  start: {
    stepNumber: 1,
    stepLabel: 'Langkah 1 dari 3 · Durasi Akumulatif Darah',
    question:
      'Berapa lama total durasi darah keluar (dihitung secara akumulatif sejak pertama kali terlihat)?',
    options: [
      {
        title: 'Kurang dari 24 jam',
        desc: 'Misalnya hanya berupa flek atau bercak darah selama beberapa jam lalu berhenti total.',
        next: 'res_istihadhah_short',
      },
      {
        title: 'Minimal 24 jam atau lebih',
        desc: 'Darah keluar terus-menerus maupun terputus-putus dengan total durasi mencapai 24 jam atau lebih.',
        next: 'step_range',
      },
    ],
  },
  step_range: {
    stepNumber: 2,
    stepLabel: 'Langkah 2 dari 3 · Rentang Waktu Keluarnya Darah',
    question:
      'Bagaimana total rentang waktu keluarnya darah tersebut sejak hari pertama darah muncul?',
    options: [
      {
        title: 'Masih dalam 15 hari 15 malam',
        desc: 'Darah berhenti sebelum atau tepat pada hari ke-15, dan didahului masa suci minimal 15 hari.',
        next: 'res_haid_normal',
      },
      {
        title: 'Lebih dari 15 hari 15 malam',
        desc: 'Darah masih terus keluar melewati batas maksimal masa haid 15 hari 15 malam.',
        next: 'step_pattern',
      },
    ],
  },
  step_pattern: {
    stepNumber: 3,
    stepLabel: 'Langkah 3 dari 3 · Pola Siklus Sebelumnya',
    question:
      'Karena darah keluar melebihi 15 hari 15 malam, bagaimana pola siklus haidmu pada bulan-bulan sebelumnya?',
    options: [
      {
        title: "Memiliki kebiasaan siklus teratur (Mu'tadah)",
        desc: 'Saya mengetahui kebiasaan lama durasi haid saya (misalnya biasanya haid 6 atau 7 hari).',
        next: 'res_mutadah',
      },
      {
        title: "Baru pertama kali mengalami / tidak menentu (Mubtadi'ah)",
        desc: 'Ini adalah haid pertama saya atau belum memiliki pola durasi kebiasaan yang tetap.',
        next: 'res_mubtadiah',
      },
    ],
  },
  res_istihadhah_short: {
    isResult: true,
    statusBadge: 'Perspektif Fikih: Darah Istihadhah (Bukan Haid)',
    statusTone: 'sage',
    headline: 'Tetap Wajib Salat & Puasa Seperti Biasa',
    guidance: [
      'Karena total durasi keluarnya darah kurang dari batas minimal haid (24 jam dalam rentang 15 hari), darah tersebut dihukumi sebagai darah istihadhah.',
      'Bersihkan area kemaluan sebelum berwudu, gunakan pembalut/pantyliner bersih, lalu berwudu setiap kali masuk waktu salat fardu.',
      'Tidak perlu mandi wajib (ghusl) setelah bercak darah tersebut berhenti.',
    ],
    clinicalNote:
      'Catatan Keselamatan Klinis: Bila bercak/flek ini terjadi di antara dua jadwal haid atau setelah berhubungan intim, panduan klinis (NHS Scotland) tetap menyarankan evaluasi ke bidan atau dokter untuk mengetahui penyebabnya.',
  },
  res_haid_normal: {
    isResult: true,
    statusBadge: 'Perspektif Fikih: Darah Haid',
    statusTone: 'burgundy',
    headline: 'Tidak Diperbolehkan Salat & Puasa Selama Masa Haid',
    guidance: [
      'Darah memenuhi syarat minimal 24 jam akumulatif, berada dalam rentang maksimal 15 hari 15 malam, serta didahului masa suci minimal 15 hari.',
      'Selama darah masih keluar, gugur kewajiban salat (tidak perlu di-qadha) dan haram berpuasa (wajib di-qadha di hari lain).',
      'Apabila darah telah berhenti total dan terlihat tanda suci (cairan putih jernih atau kapas kering), segera mandi wajib (ghusl) untuk kembali menunaikan salat.',
    ],
    clinicalNote:
      'Catatan Keselamatan Klinis: Secara fikih batas maksimal haid adalah 15 hari, namun secara medis (FIGO 2018) perdarahan > 8 hari sudah tergolong berkepanjangan. Jika darah terus keluar melewati hari ke-8, tetap jadwalkan pemeriksaan ke Puskesmas/bidan/SpOG.',
  },
  res_mutadah: {
    isResult: true,
    statusBadge: "Perspektif Fikih: Haid + Istihadhah (Mu'tadah)",
    statusTone: 'burgundy',
    headline:
      'Dikembalikan pada Kebiasaan Lama + Mandi Wajib Setelah Hari ke-15',
    guidance: [
      'Hari-hari awal sesuai kebiasaan siklus lamamu (misal hari ke-1 hingga ke-7) ditetapkan sebagai masa haid.',
      'Hari ke-8 hingga seterusnya dihukumi sebagai darah istihadhah.',
      'Setelah melewati batas 15 hari, segera mandi wajib (ghusl), laksanakan salat dengan berwudu tiap masuk waktu, serta meng-qadha salat yang tertinggal pada hari-hari istihadhah.',
    ],
    clinicalNote:
      'Tanda Bahaya Medis: Perdarahan > 15 hari tergolong perdarahan uterus abnormal berkepanjangan (FIGO > 8 hari). Segera buat Kartu Konsultasi dan periksakan diri ke tenaga kesehatan (Puskesmas/JKN, Bidan, atau dokter SpOG).',
  },
  res_mubtadiah: {
    isResult: true,
    statusBadge: "Perspektif Fikih: Haid + Istihadhah (Mubtadi'ah)",
    statusTone: 'sage',
    headline: 'Menggunakan Kaidah Tamyiz (Pembedaan Ciri Darah)',
    guidance: [
      'Jika dapat membedakan sifat darah (Tamyiz): darah yang berwarna gelap/hitam dan kental dihukumi haid (selama tidak lebih dari 15 hari), sedangkan darah encer/merah muda dihukumi istihadhah.',
      'Jika seluruh darah memiliki warna dan sifat yang sama (tidak dapat dibedakan), maka masa haid ditetapkan selama 6 atau 7 hari (mengikuti kebiasaan umum wanita), dan selebihnya dihukumi istihadhah.',
      'Setelah melewati hari ke-15, wajib mandi besar dan menjaga wudu setiap kali hendak menunaikan salat.',
    ],
    clinicalNote:
      'Tanda Bahaya Medis: Perdarahan > 15 hari tetap memerlukan evaluasi medis segera untuk mencegah anemia dan memeriksa penyebab klinisnya.',
  },
};
