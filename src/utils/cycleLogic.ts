import {
  AgeGroup,
  ClinicalStatusLevel,
  CycleRecord,
  CycleSettings,
  DailyLog,
  DecisionAction,
  PhaseKey,
} from '../types/lms';
import { FIQH_NODES, RED_FLAG_SYMPTOMS } from '../data/cycleData';

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const DAYS_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

export type CalendarDayKind =
  | 'period'
  | 'predicted_period'
  | 'ovulation'
  | 'regular';

export interface PhaseRange {
  start: number;
  end: number;
}

export type PhaseRanges = Record<PhaseKey, PhaseRange>;

export interface CycleStatus {
  isBeforeStart: boolean;
  cycleDay: number;
  rawCycleDay: number;
  isFutureCycle: boolean;
  phaseKey: PhaseKey;
  daysUntilNext: number;
  ranges: PhaseRanges;
}

export interface CalendarCell {
  dateStr: string;
  dayNumber: number;
  kind: CalendarDayKind;
  statusText: string;
  cycleDay: number | null;
  phase: PhaseKey | null;
  hasLog: boolean;
  hasRedFlagLog: boolean;
  isToday: boolean;
}

export interface CyclePatternAssessment {
  overallLevel: ClinicalStatusLevel;
  recommendedDecision: DecisionAction;
  headline: string;
  summary: string;
  measuredCycleLengths: number[];
  averageCycleLength: number;
  shortestCycle: number | null;
  longestCycle: number | null;
  variationDays: number | null;
  regularityLimit: number; // 7 for 26-41, 9 for 18-25 & 42-45 (FIGO 2018)
  latestPeriodDuration: number;
  daysSinceLastPeriod: number;
  figoFrequencyOk: boolean;
  acogFrequencyOk: boolean;
  figoDurationOk: boolean;
  regularityOk: boolean;
  activeRedFlags: string[];
  observations: string[];
}

export function parseDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function toDateStr(
  year: number,
  monthIndex: number,
  day: number
): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function formatDateID(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${d} ${MONTHS_ID[m - 1]} ${y}`;
}

export function formatFullDayDateID(dateStr: string): string {
  const date = parseDate(dateStr);
  const dayName = DAYS_ID[date.getDay()];
  return `${dayName}, ${formatDateID(dateStr)}`;
}

export function formatMonthYearID(year: number, monthIndex: number): string {
  return `${MONTHS_ID[monthIndex]} ${year}`;
}

export function diffDaysBetween(
  fromDateStr: string,
  toDateStrVal: string
): number {
  const from = parseDate(fromDateStr);
  const to = parseDate(toDateStrVal);
  return Math.round((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24));
}

export function getFigoRegularityLimit(ageGroup: AgeGroup): number {
  return ageGroup === '26-41' ? 7 : 9;
}

export function getSortedCycleHistory(records: CycleRecord[]): CycleRecord[] {
  return [...records].sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function computeCycleLengthsFromHistory(records: CycleRecord[]): number[] {
  const sorted = getSortedCycleHistory(records);
  const lengths: number[] = [];
  for (let i = 1; i < sorted.length; i++) {
    const diff = diffDaysBetween(sorted[i - 1].startDate, sorted[i].startDate);
    if (diff > 0) {
      lengths.push(diff);
    }
  }
  return lengths;
}

/**
 * Evaluates user's personal cycle history & daily logs against FIGO 2018 & ACOG 2015
 * strictly as non-diagnostic Cycle Literacy & Decision guidance.
 */
export function evaluateCyclePattern(
  cycleHistory: CycleRecord[],
  settings: Pick<CycleSettings, 'ageGroup' | 'lastPeriodStart' | 'periodDuration' | 'cycleLength'>,
  logs: Record<string, DailyLog>,
  todayStr: string
): CyclePatternAssessment {
  const sorted = getSortedCycleHistory(cycleHistory);
  const lengths = computeCycleLengthsFromHistory(sorted);
  const regularityLimit = getFigoRegularityLimit(settings.ageGroup);

  const latestRecord = sorted[sorted.length - 1];
  const latestStart = latestRecord ? latestRecord.startDate : settings.lastPeriodStart;
  const latestPeriodDuration = latestRecord
    ? latestRecord.periodDuration
    : settings.periodDuration;

  const averageCycleLength =
    lengths.length > 0
      ? Math.round(lengths.reduce((acc, v) => acc + v, 0) / lengths.length)
      : settings.cycleLength;

  const shortestCycle = lengths.length > 0 ? Math.min(...lengths) : null;
  const longestCycle = lengths.length > 0 ? Math.max(...lengths) : null;
  const variationDays =
    shortestCycle !== null && longestCycle !== null
      ? longestCycle - shortestCycle
      : null;

  const daysSinceLastPeriod = Math.max(0, diffDaysBetween(latestStart, todayStr));

  const figoFrequencyOk = averageCycleLength >= 24 && averageCycleLength <= 38;
  const acogFrequencyOk = averageCycleLength >= 21 && averageCycleLength <= 35;
  const figoDurationOk = latestPeriodDuration <= 8;
  const regularityOk = variationDays === null ? true : variationDays <= regularityLimit;

  const activeRedFlags: string[] = [];
  const observations: string[] = [];

  // 1. Prolonged bleeding (> 8 days per FIGO 2018)
  const prolongedRecord = sorted.find((r) => r.periodDuration > 8);
  if (latestPeriodDuration > 8 || prolongedRecord) {
    const maxDur = Math.max(
      latestPeriodDuration,
      ...sorted.map((r) => r.periodDuration)
    );
    activeRedFlags.push(
      `Lama haidmu tercatat ${maxDur} hari, sudah lewat batas normal FIGO (maksimal 8 hari).`
    );
  } else if (latestPeriodDuration === 8) {
    observations.push(
      'Lama haid 8 hari masih masuk batas FIGO (≤ 8 hari), tapi sudah lewat batas cek ACOG (> 7 hari). Perhatikan seberapa deras alirannya.'
    );
  }

  // 2. Amenorrhea / > 90 days since last period
  if (daysSinceLastPeriod > 90) {
    activeRedFlags.push(
      `Sudah ${daysSinceLastPeriod} hari sejak haid terakhirmu (lebih dari 90 hari), sebaiknya segera dicek ke tenaga kesehatan.`
    );
  }

  // 3. Cycle frequency outside FIGO 24-38 days
  if (averageCycleLength < 24 || averageCycleLength > 38) {
    activeRedFlags.push(
      `Rata-rata siklusmu ${averageCycleLength} hari, berada di luar rentang normal FIGO (24–38 hari).`
    );
  } else if (!acogFrequencyOk) {
    observations.push(
      `Rata-rata siklusmu ${averageCycleLength} hari—masih masuk rentang FIGO (24–38 hari), walau sedikit di atas batas ACOG dewasa (21–35 hari). Kalau rutin dan tanpa keluhan berat, lanjutkan dulu pemantauannya.`
    );
  }

  // 4. Regularity variation > limit
  if (variationDays !== null && variationDays > regularityLimit) {
    observations.push(
      `Jarak antara siklus terpendek (${shortestCycle} hari) dan terpanjangmu (${longestCycle} hari) berselisih ${variationDays} hari—sedikit lewat batas teratur FIGO ≤ ${regularityLimit} hari untuk usia ${settings.ageGroup} tahun.`
    );
  }

  // 5. Recent Red Flag symptoms from daily logs (within last 60 days)
  const recentFlaggedSymptoms = new Set<string>();
  for (const [dateKey, entry] of Object.entries(logs)) {
    const ageDays = diffDaysBetween(dateKey, todayStr);
    if (ageDays >= -1 && ageDays <= 60) {
      for (const sym of entry.symptoms) {
        if (RED_FLAG_SYMPTOMS.includes(sym)) {
          recentFlaggedSymptoms.add(sym);
        }
      }
    }
  }

  for (const sym of recentFlaggedSymptoms) {
    activeRedFlags.push(`Kamu mencatat tanda bahaya "${sym}" dalam 60 hari terakhir.`);
  }

  let overallLevel: ClinicalStatusLevel = 'normal';
  let recommendedDecision: DecisionAction = 'amati';
  let headline = 'Polamu saat ini masih dalam batas normal';
  let summary =
    'Dari panjang siklus, lama haid, keteraturan (FIGO 2018), dan catatan gejala terbarumu, semuanya masih dalam rentang wajar. Lanjutkan mencatat ya supaya kamu makin kenal ritme tubuhmu.';

  if (activeRedFlags.length > 0) {
    overallLevel = 'evaluate';
    recommendedDecision = 'periksa';
    headline = 'Ada tanda yang sebaiknya dicek ke bidan atau dokter';
    summary =
      'Catatanmu menunjukkan satu atau lebih tanda di luar batas normal. Ini bukan vonis atau diagnosis—cukup jadi pengingat untuk menyiapkan Kartu Konsultasi dan memeriksakan diri ke Puskesmas/JKN, bidan, atau dokter kandungan.';
  } else if (observations.length > 0 || lengths.length < 2) {
    overallLevel = 'observe';
    recommendedDecision = lengths.length < 2 ? 'amati' : 'ubah';
    headline =
      lengths.length < 2
        ? 'Yuk catat minimal 2–3 siklus dulu'
        : 'Polamu perlu diamati sedikit lebih dekat';
    summary =
      lengths.length < 2
        ? 'Tambahkan 1–2 tanggal mulai haid sebelumnya di Riwayat Siklus supaya kamu bisa lihat apakah jarak siklusmu sudah teratur.'
        : 'Belum ada tanda bahaya mendesak, tapi ada geseran yang melewati batas keteraturan atau batas ACOG. Pantau 2 siklus ke depan sambil menjaga tidur dan stres, atau periksa kalau tren ini terus berulang.';
  }

  return {
    overallLevel,
    recommendedDecision,
    headline,
    summary,
    measuredCycleLengths: lengths,
    averageCycleLength,
    shortestCycle,
    longestCycle,
    variationDays,
    regularityLimit,
    latestPeriodDuration,
    daysSinceLastPeriod,
    figoFrequencyOk,
    acogFrequencyOk,
    figoDurationOk,
    regularityOk,
    activeRedFlags,
    observations,
  };
}

/**
 * Red-flag keyword detector for Anonymous Safe Space questions (Slide 11 & Section 24.2).
 */
export function detectRedFlagKeywords(text: string): string[] {
  const normalized = text.toLowerCase();
  const matches: string[] = [];

  const rules: Array<{ label: string; regex: RegExp }> = [
    {
      label: 'Haid berkepanjangan (lebih dari 8 hari, berminggu-minggu, atau berbulan-bulan)',
      regex:
        /((haid|mens|darah|perdarahan|durasi\s*haid).{0,25}(\b(9|[1-4][0-9])\s*hari\b|2\s*minggu|3\s*minggu|sebulan|2\s*bulan|berbulan|ga\s*berhenti|tidak\s*berhenti|belum\s*berhenti)|terus[- ]?terusan\s*(haid|mens|keluar darah))/i,
    },
    {
      label: 'Lama tidak haid (lebih dari 90 hari atau 3 bulan ke atas)',
      regex:
        /((tidak|ga|gak|nggak|belum)\s*(haid|mens|datang bulan).{0,25}([3-9]\s*bulan|90\s*hari|setengah tahun|setahun)|([3-9]\s*bulan|90\s*hari|setengah tahun|setahun).{0,25}(tidak|ga|gak|nggak|belum)\s*(haid|mens|datang bulan)|amenor)/i,
    },
    {
      label: 'Flek di luar jadwal haid atau setelah berhubungan intim',
      regex:
        /(pascakoitus|setelah\s*(berhubungan|hb|intim|seks)|flek\s*(antar|di luar|terus|sering)|darah\s*di\s*luar\s*(haid|jadwal))/i,
    },
    {
      label: 'Nyeri berat makin parah, pembalut cepat penuh, atau hampir pingsan',
      regex:
        /(pingsan|hampir\s*pingsan|nyeri\s*(sangat\s*berat|tak\s*tertahankan|makin\s*berat|progresif)|pembalut\s*(penuh|tembus).{0,15}(1|2)\s*jam|gumpalan\s*besar)/i,
    },
  ];

  for (const rule of rules) {
    if (rule.regex.test(normalized)) {
      matches.push(rule.label);
    }
  }

  return matches;
}

export function getPhaseRanges(
  periodDurationInput: number,
  cycleLengthInput: number
): PhaseRanges {
  const total = Math.max(21, cycleLengthInput);
  const pEnd = Math.max(2, Math.min(15, periodDurationInput));
  const ovCenter = Math.max(pEnd + 3, total - 14);
  const ovStart = Math.max(pEnd + 1, ovCenter - 1);
  const ovEnd = Math.min(total - 2, ovCenter + 2);

  return {
    menstrual: { start: 1, end: pEnd },
    follicular: { start: pEnd + 1, end: ovStart - 1 },
    ovulatory: { start: ovStart, end: ovEnd },
    luteal: { start: ovEnd + 1, end: total },
  };
}

export function calculateCycleStatus(
  targetDateStr: string,
  settings: Pick<
    CycleSettings,
    'lastPeriodStart' | 'periodDuration' | 'cycleLength'
  >
): CycleStatus {
  const diffDays = diffDaysBetween(settings.lastPeriodStart, targetDateStr);
  const cycleLength = Math.max(21, settings.cycleLength);
  const ranges = getPhaseRanges(settings.periodDuration, cycleLength);

  if (diffDays < 0) {
    return {
      isBeforeStart: true,
      cycleDay: 0,
      rawCycleDay: 0,
      isFutureCycle: false,
      phaseKey: 'follicular',
      daysUntilNext: Math.abs(diffDays),
      ranges,
    };
  }

  const rawCycleDay = diffDays + 1;
  const normalizedDay = ((rawCycleDay - 1) % cycleLength) + 1;
  const isFutureCycle = rawCycleDay > cycleLength;

  let phaseKey: PhaseKey = 'follicular';
  if (normalizedDay <= ranges.menstrual.end) {
    phaseKey = 'menstrual';
  } else if (
    normalizedDay >= ranges.ovulatory.start &&
    normalizedDay <= ranges.ovulatory.end
  ) {
    phaseKey = 'ovulatory';
  } else if (normalizedDay >= ranges.luteal.start) {
    phaseKey = 'luteal';
  }

  const daysUntilNext = Math.max(0, cycleLength - normalizedDay + 1);

  return {
    isBeforeStart: false,
    cycleDay: normalizedDay,
    rawCycleDay,
    isFutureCycle,
    phaseKey,
    daysUntilNext,
    ranges,
  };
}

export function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angleInDegrees: number
): { x: number; y: number } {
  const rad = (angleInDegrees * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M',
    start.x.toFixed(2),
    start.y.toFixed(2),
    'A',
    r,
    r,
    0,
    largeArcFlag,
    0,
    end.x.toFixed(2),
    end.y.toFixed(2),
  ].join(' ');
}

export function buildCalendarMonth(
  year: number,
  monthIndex: number,
  settings: Pick<
    CycleSettings,
    'lastPeriodStart' | 'periodDuration' | 'cycleLength'
  >,
  logs: Record<string, DailyLog>,
  todayStr: string,
  cycleHistory: CycleRecord[] = []
): { leadingEmptyDays: number; cells: CalendarCell[] } {
  const firstDayOfMonth = new Date(year, monthIndex, 1);
  const leadingEmptyDays = firstDayOfMonth.getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cycleLength = Math.max(21, settings.cycleLength);
  const periodDuration = Math.max(2, Math.min(15, settings.periodDuration));
  const ranges = getPhaseRanges(periodDuration, cycleLength);

  const cells: CalendarCell[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = toDateStr(year, monthIndex, day);
    const diffDays = diffDaysBetween(settings.lastPeriodStart, dateStr);

    let kind: CalendarDayKind = 'regular';
    let statusText = 'Hari siklus biasa';
    let cycleDay: number | null = null;
    let phase: PhaseKey | null = null;

    // Check historical logged periods first
    const matchedHistoricalPeriod = cycleHistory.find((rec) => {
      const delta = diffDaysBetween(rec.startDate, dateStr);
      return delta >= 0 && delta < rec.periodDuration;
    });

    if (matchedHistoricalPeriod) {
      kind = 'period';
      statusText = 'Masa haid tercatat';
      cycleDay = diffDaysBetween(matchedHistoricalPeriod.startDate, dateStr) + 1;
      phase = 'menstrual';
    } else if (diffDays >= 0) {
      const dayInCycle = (diffDays % cycleLength) + 1;
      const isFirstLoggedCycle = diffDays < cycleLength;
      cycleDay = dayInCycle;
      const status = calculateCycleStatus(dateStr, settings);
      phase = status.phaseKey;

      if (dayInCycle <= periodDuration) {
        kind = isFirstLoggedCycle ? 'period' : 'predicted_period';
        statusText = isFirstLoggedCycle
          ? 'Masa haid tercatat'
          : 'Prediksi masa haid';
      } else if (
        dayInCycle >= ranges.ovulatory.start &&
        dayInCycle <= ranges.ovulatory.end
      ) {
        kind = 'ovulation';
        statusText = 'Estimasi fase ovulasi / masa subur';
      }
    }

    const log = logs[dateStr];
    const hasLog = Boolean(
      log && (log.mood || log.symptoms.length > 0 || (log.flow && log.flow !== 'none'))
    );
    const hasRedFlagLog = Boolean(
      log && log.symptoms.some((s) => RED_FLAG_SYMPTOMS.includes(s))
    );

    cells.push({
      dateStr,
      dayNumber: day,
      kind,
      statusText,
      cycleDay,
      phase,
      hasLog,
      hasRedFlagLog,
      isToday: dateStr === todayStr,
    });
  }

  return { leadingEmptyDays, cells };
}

export function toggleSymptomList(current: string[], symptom: string): string[] {
  if (current.includes(symptom)) {
    return current.filter((item) => item !== symptom);
  }
  return [...current, symptom];
}

export function validateCycleSettings(input: {
  userName: string;
  ageGroup?: AgeGroup;
  lastPeriodStart: string;
  periodDuration: number;
  cycleLength: number;
}): { valid: boolean; error?: string; sanitized?: CycleSettings } {
  const trimmedName = input.userName.trim();
  if (!trimmedName) {
    return { valid: false, error: 'Nama panggilan tidak boleh kosong.' };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.lastPeriodStart)) {
    return { valid: false, error: 'Tanggal HPHT harus valid.' };
  }
  if (
    Number.isNaN(input.periodDuration) ||
    input.periodDuration < 1 ||
    input.periodDuration > 45
  ) {
    return {
      valid: false,
      error: 'Durasi haid tercatat harus antara 1 hingga 45 hari (agar tanda bahaya > 8 hari tetap bisa dicatat).',
    };
  }
  if (
    Number.isNaN(input.cycleLength) ||
    input.cycleLength < 15 ||
    input.cycleLength > 120
  ) {
    return {
      valid: false,
      error: 'Rata-rata siklus harus antara 15 hingga 120 hari.',
    };
  }

  return {
    valid: true,
    sanitized: {
      userName: trimmedName,
      ageGroup: input.ageGroup || '26-41',
      lastPeriodStart: input.lastPeriodStart,
      periodDuration: input.periodDuration,
      cycleLength: input.cycleLength,
    },
  };
}

export function getFiqhNode(nodeKey: string) {
  return FIQH_NODES[nodeKey] || FIQH_NODES.start;
}

export function buildConsultationCardPlainText(params: {
  userName: string;
  ageGroup: AgeGroup;
  lastPeriodStart: string;
  pattern: CyclePatternAssessment;
  mainConcern: string;
  durationContext: string;
  questions: [string, string, string];
  facilityLabel: string;
  companionPlan: string;
}): string {
  const {
    userName,
    ageGroup,
    lastPeriodStart,
    pattern,
    mainConcern,
    durationContext,
    questions,
    facilityLabel,
    companionPlan,
  } = params;

  const lines = [
    '================================================',
    'KARTU KONSULTASI PRIBADI — IN HER CYCLE (LnG)',
    'Know Your Own Normal · Dokumen Ringkasan Non-Diagnostik',
    '================================================',
    `Nama / Kelompok Usia : ${userName} (${ageGroup} tahun)`,
    `HPHT Terakhir        : ${formatDateID(lastPeriodStart)}`,
    `Rata-rata Siklus     : ${pattern.averageCycleLength} hari (FIGO normal: 24–38 · ACOG dewasa: 21–35)`,
    `Durasi Haid Terakhir : ${pattern.latestPeriodDuration} hari (FIGO normal: ≤ 8 hari)`,
    pattern.variationDays !== null
      ? `Variasi Keteraturan  : ${pattern.variationDays} hari (${pattern.shortestCycle}–${pattern.longestCycle} hari; batas FIGO ≤ ${pattern.regularityLimit} hari)`
      : 'Variasi Keteraturan  : Belum cukup data (< 2 siklus tercatat)',
    '',
    'CATATAN TANDA BAHAYA / OBSERVASI:',
    ...(pattern.activeRedFlags.length > 0
      ? pattern.activeRedFlags.map((rf) => `- [PERLU EVALUASI] ${rf}`)
      : pattern.observations.length > 0
        ? pattern.observations.map((obs) => `- [OBSERVASI] ${obs}`)
        : ['- Tidak ada tanda bahaya klinis yang terdeteksi dari catatan saat ini.']),
    '',
    'KELUHAN / FOKUS UTAMA:',
    mainConcern || '-',
    `Konteks Durasi: ${durationContext || '-'}`,
    '',
    '3 PERTANYAAN PRIORITAS UNTUK TENAGA KESEHATAN:',
    ...questions.map((q, idx) => `${idx + 1}. ${q || '-'}`),
    '',
    `Rencana Layanan      : ${facilityLabel}`,
    `Rencana Pendampingan : ${companionPlan || '-'}`,
    '================================================',
  ];

  return lines.join('\n');
}
