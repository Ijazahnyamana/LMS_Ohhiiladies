import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCalendarMonth,
  buildConsultationCardPlainText,
  calculateCycleStatus,
  computeCycleLengthsFromHistory,
  describeArc,
  detectRedFlagKeywords,
  evaluateCyclePattern,
  formatDateID,
  formatFullDayDateID,
  getFiqhNode,
  getFigoRegularityLimit,
  getPhaseRanges,
  toggleSymptomList,
  validateCycleSettings,
} from './cycleLogic';
import { FIQH_NODES, QUIZ_ITEMS } from '../data/cycleData';
import {
  CASE_STUDIES_M2,
  FACT_CHECK_CLAIMS,
  MODULES_CATALOG,
  PRE_POST_TEST_QUESTIONS,
} from '../data/curriculumData';

test('getPhaseRanges calculates proportional ranges for 6-day period and 29-day cycle', () => {
  const ranges = getPhaseRanges(6, 29);
  assert.deepEqual(ranges.menstrual, { start: 1, end: 6 });
  assert.deepEqual(ranges.follicular, { start: 7, end: 13 });
  assert.deepEqual(ranges.ovulatory, { start: 14, end: 17 });
  assert.deepEqual(ranges.luteal, { start: 18, end: 29 });
});

test('calculateCycleStatus computes Day 10 Follicular for Nov 10 -> Nov 19', () => {
  const status = calculateCycleStatus('2026-11-19', {
    lastPeriodStart: '2026-11-10',
    periodDuration: 6,
    cycleLength: 29,
  });

  assert.equal(status.isBeforeStart, false);
  assert.equal(status.cycleDay, 10);
  assert.equal(status.phaseKey, 'follicular');
  assert.equal(status.daysUntilNext, 20);
});

test('getFigoRegularityLimit respects FIGO 2018 age thresholds', () => {
  assert.equal(getFigoRegularityLimit('18-25'), 9);
  assert.equal(getFigoRegularityLimit('26-41'), 7);
  assert.equal(getFigoRegularityLimit('42-45'), 9);
});

test('computeCycleLengthsFromHistory sorts records and computes intervals accurately', () => {
  const lengths = computeCycleLengthsFromHistory([
    { id: 'c2', startDate: '2026-10-10', periodDuration: 5 },
    { id: 'c1', startDate: '2026-09-10', periodDuration: 6 },
    { id: 'c3', startDate: '2026-11-11', periodDuration: 6 },
  ]);
  assert.deepEqual(lengths, [30, 32]);
});

test('evaluateCyclePattern flags prolonged bleeding (>8 days) as evaluate/periksa', () => {
  const result = evaluateCyclePattern(
    [
      { id: 'c1', startDate: '2026-10-01', periodDuration: 6 },
      { id: 'c2', startDate: '2026-11-01', periodDuration: 27 },
    ],
    {
      ageGroup: '26-41',
      lastPeriodStart: '2026-11-01',
      periodDuration: 27,
      cycleLength: 31,
    },
    {},
    '2026-11-28'
  );
  assert.equal(result.overallLevel, 'evaluate');
  assert.equal(result.recommendedDecision, 'periksa');
  assert.equal(result.figoDurationOk, false);
  assert.ok(result.activeRedFlags.some((f) => f.includes('27 hari')));
});

test('evaluateCyclePattern flags >90-day gap and intermenstrual spotting red flags', () => {
  const gapRes = evaluateCyclePattern(
    [{ id: 'c1', startDate: '2026-08-01', periodDuration: 5 }],
    {
      ageGroup: '26-41',
      lastPeriodStart: '2026-08-01',
      periodDuration: 5,
      cycleLength: 30,
    },
    {},
    '2026-11-10'
  );
  assert.equal(gapRes.overallLevel, 'evaluate');
  assert.ok(gapRes.daysSinceLastPeriod > 90);

  const symRes = evaluateCyclePattern(
    [
      { id: 'c1', startDate: '2026-10-01', periodDuration: 5 },
      { id: 'c2', startDate: '2026-10-31', periodDuration: 5 },
      { id: 'c3', startDate: '2026-11-30', periodDuration: 5 },
    ],
    {
      ageGroup: '26-41',
      lastPeriodStart: '2026-11-30',
      periodDuration: 5,
      cycleLength: 30,
    },
    {
      '2026-11-20': {
        mood: 'Sensitif',
        symptoms: ['Flek Antar-Haid'],
      },
    },
    '2026-12-02'
  );
  assert.equal(symRes.overallLevel, 'evaluate');
  assert.ok(symRes.activeRedFlags.some((f) => f.includes('Flek Antar-Haid')));
});

test('evaluateCyclePattern transparently differentiates FIGO 24-38 vs ACOG 21-35 for 36-day cycle', () => {
  const res = evaluateCyclePattern(
    [
      { id: 'c1', startDate: '2026-09-01', periodDuration: 5 },
      { id: 'c2', startDate: '2026-10-07', periodDuration: 5 },
      { id: 'c3', startDate: '2026-11-12', periodDuration: 5 },
    ],
    {
      ageGroup: '26-41',
      lastPeriodStart: '2026-11-12',
      periodDuration: 5,
      cycleLength: 36,
    },
    {},
    '2026-12-02'
  );
  assert.equal(res.figoFrequencyOk, true);
  assert.equal(res.acogFrequencyOk, false);
  assert.equal(res.activeRedFlags.length, 0);
  assert.equal(res.overallLevel, 'observe');
});

test('detectRedFlagKeywords detects clinical escalation triggers without false positives', () => {
  assert.ok(
    detectRedFlagKeywords('Kak haidku sudah 27 hari belum berhenti').length > 0
  );
  assert.ok(
    detectRedFlagKeywords('Sudah 4 bulan gak haid padahal tidak hamil').length > 0
  );
  assert.ok(
    detectRedFlagKeywords('Keluar flek setelah berhubungan intim').length > 0
  );
  assert.ok(
    detectRedFlagKeywords('Nyeri haid sangat berat sampai hampir pingsan').length > 0
  );
  assert.equal(
    detectRedFlagKeywords('Siklus saya 30 hari dan durasi 5 hari, apakah normal?').length,
    0
  );
});

test('buildCalendarMonth builds November 2026 with period, ovulation, and red-flag markers', () => {
  const { leadingEmptyDays, cells } = buildCalendarMonth(
    2026,
    10,
    {
      lastPeriodStart: '2026-11-10',
      periodDuration: 6,
      cycleLength: 29,
    },
    {
      '2026-11-19': {
        mood: 'Tenang',
        symptoms: ['Flek Antar-Haid'],
        time: '17:30',
      },
    },
    '2026-11-19'
  );

  assert.equal(leadingEmptyDays, 0);
  assert.equal(cells.length, 30);

  const nov10 = cells.find((c) => c.dayNumber === 10);
  const nov19 = cells.find((c) => c.dayNumber === 19);
  const nov23 = cells.find((c) => c.dayNumber === 23);

  assert.equal(nov10?.kind, 'period');
  assert.equal(nov19?.isToday, true);
  assert.equal(nov19?.hasLog, true);
  assert.equal(nov19?.hasRedFlagLog, true);
  assert.equal(nov23?.kind, 'ovulation');
});

test('describeArc, toggleSymptomList, validateCycleSettings, and consultation text formatter work', () => {
  const arc = describeArc(120, 120, 94, 0, 90);
  assert.ok(arc.startsWith('M '));
  assert.ok(arc.includes(' A 94 94 0 0 0 '));

  assert.deepEqual(toggleSymptomList(['A'], 'B'), ['A', 'B']);
  assert.deepEqual(toggleSymptomList(['A', 'B'], 'A'), ['B']);

  // Allows prolonged bleeding > 15 days to be logged for safety triage
  const okProlonged = validateCycleSettings({
    userName: 'Aisyah',
    ageGroup: '26-41',
    lastPeriodStart: '2026-11-10',
    periodDuration: 27,
    cycleLength: 35,
  });
  assert.equal(okProlonged.valid, true);

  assert.equal(formatDateID('2026-11-19'), '19 November 2026');
  assert.equal(formatFullDayDateID('2026-11-19'), 'Kamis, 19 November 2026');

  const pattern = evaluateCyclePattern(
    [{ id: 'c1', startDate: '2026-11-10', periodDuration: 6 }],
    {
      ageGroup: '26-41',
      lastPeriodStart: '2026-11-10',
      periodDuration: 6,
      cycleLength: 29,
    },
    {},
    '2026-11-19'
  );
  const txt = buildConsultationCardPlainText({
    userName: 'Nadia',
    ageGroup: '26-41',
    lastPeriodStart: '2026-11-10',
    pattern,
    mainConcern: 'Cek rutin',
    durationContext: '3 bulan',
    questions: ['Q1', 'Q2', 'Q3'],
    facilityLabel: 'Puskesmas / JKN',
    companionPlan: 'Bersama kakak',
  });
  assert.ok(txt.includes('KARTU KONSULTASI PRIBADI'));
  assert.ok(txt.includes('Puskesmas / JKN'));
});

test('Curriculum datasets & Fiqh tree integrity checks pass', () => {
  assert.equal(MODULES_CATALOG.length, 6);
  assert.equal(QUIZ_ITEMS.length, 5);
  assert.equal(PRE_POST_TEST_QUESTIONS.length, 10);
  assert.equal(CASE_STUDIES_M2.length, 6);
  assert.equal(FACT_CHECK_CLAIMS.length, 6);

  for (const q of PRE_POST_TEST_QUESTIONS) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
  }

  for (const key of Object.keys(FIQH_NODES)) {
    const node = getFiqhNode(key);
    if (!node.isResult) {
      for (const opt of node.options) {
        assert.ok(FIQH_NODES[opt.next], `Missing fiqh node: ${opt.next}`);
      }
    }
  }
});
