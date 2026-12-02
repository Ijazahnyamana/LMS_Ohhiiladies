import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Cloud,
  Droplet,
  Eye,
  Heart,
  Leaf,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import {
  AppState,
  CycleRecord,
  DailyLog,
  OnboardingState,
  PhaseKey,
} from '../types/lms';
import {
  FLOW_OPTIONS,
  MOOD_OPTIONS,
  PHASE_CONTENT,
  PHASE_ORDER,
  RED_FLAG_SYMPTOMS,
  SYMPTOM_OPTIONS,
  TODAY_STR,
} from '../data/cycleData';
import {
  calculateCycleStatus,
  CyclePatternAssessment,
} from '../utils/cycleLogic';
import { CycleLogView } from './CycleLogView';
import { CycleRing } from './CycleRing';
import { OnboardingBanner } from './OnboardingBanner';
import { PhilosophyBanner } from './motion/PhilosophyBanner';
import { RevealSection } from './motion/RevealSection';
import { emitSparkleFromEvent } from './motion/SparkleEngine';

interface RhythmViewProps {
  appState: AppState;
  pattern: CyclePatternAssessment;
  previewPhaseKey: PhaseKey | null;
  onPreviewPhase: (phase: PhaseKey | null) => void;
  onLogPeriodStartToday: () => void;
  onSelectMood: (dateStr: string, mood: string) => void;
  onSelectFlow: (
    dateStr: string,
    flow: NonNullable<DailyLog['flow']>
  ) => void;
  onToggleSymptom: (dateStr: string, symptom: string) => void;
  onSelectCalendarDate: (dateStr: string) => void;
  onQuickLogDate: (dateStr: string) => void;
  onAddCycleRecord: (record: Omit<CycleRecord, 'id'>) => void;
  onDeleteCycleRecord: (id: string) => void;
  onCompleteOnboarding: (next: OnboardingState) => void;
  onOpenCareTab: () => void;
  onOpenCurriculumTab: () => void;
  onGoToPreTest: () => void;
}

const MOOD_ICONS = {
  leaf: Leaf,
  sun: Sun,
  cloud: Cloud,
  moon: Moon,
  heart: Heart,
} as const;

export function RhythmView({
  appState,
  pattern,
  previewPhaseKey,
  onPreviewPhase,
  onLogPeriodStartToday,
  onSelectMood,
  onSelectFlow,
  onToggleSymptom,
  onSelectCalendarDate,
  onQuickLogDate,
  onAddCycleRecord,
  onDeleteCycleRecord,
  onCompleteOnboarding,
  onOpenCareTab,
  onOpenCurriculumTab,
  onGoToPreTest,
}: RhythmViewProps) {
  const [subView, setSubView] = useState<'overview' | 'calendar'>('overview');

  const status = calculateCycleStatus(TODAY_STR, appState);
  const activePhaseKey = previewPhaseKey ?? status.phaseKey;
  const content = PHASE_CONTENT[activePhaseKey];
  const { ranges } = status;

  const todayLog: DailyLog = appState.logs[TODAY_STR] ?? {
    mood: null,
    symptoms: [],
    flow: 'none',
    time: null,
  };
  const hasLogToday = Boolean(
    todayLog.mood ||
      todayLog.symptoms.length > 0 ||
      (todayLog.flow && todayLog.flow !== 'none')
  );

  const statusTone =
    pattern.overallLevel === 'evaluate'
      ? {
          wrap: 'bg-status-alertBg border-[rgba(140,29,46,0.32)]',
          badge: 'bg-status-alertText text-[#FFFDFC]',
          label: 'Perlu Evaluasi Tenaga Kesehatan',
          Icon: AlertTriangle,
        }
      : pattern.overallLevel === 'observe'
        ? {
            wrap: 'bg-status-amberBg border-[rgba(122,74,16,0.28)]',
            badge: 'bg-status-amberText text-[#FFFDFC]',
            label: 'Perlu Observasi',
            Icon: Eye,
          }
        : {
            wrap: 'bg-accent-sage/70 border-[rgba(61,85,56,0.28)]',
            badge: 'bg-accent-sageText text-[#FFFDFC]',
            label: 'Dalam Rentang Rujukan',
            Icon: CheckCircle2,
          };

  const StatusIcon = statusTone.Icon;

  return (
    <section
      id="panel-rhythm"
      role="tabpanel"
      aria-labelledby="tab-desk-rhythm"
      className="space-y-6 panel-enter"
    >
      {/* Pekan 0 Onboarding & UU PDP Consent */}
      <OnboardingBanner
        onboarding={appState.onboarding}
        preTestCompleted={appState.assessment.preTestCompleted}
        onCompleteOnboarding={onCompleteOnboarding}
        onGoToPreTest={onGoToPreTest}
      />

      {/* Top Action Strip + Sub-View Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink-primary">
            Siklusku · <span className="italic font-semibold text-accent-primary">&ldquo;Normal gak ya?&rdquo;</span>
          </h2>
          <p className="text-xs sm:text-sm text-ink-secondary mt-1">
            Lihat apakah jadwal, lama haid, dan gejala terbarumu masih dalam batas normal menurut FIGO 2018 &amp; ACOG 2015.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Tampilan Siklus"
            className="inline-flex p-1 rounded-[12px] bg-surface-subtle border border-[rgba(94,33,43,0.12)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subView === 'overview'}
              onClick={() => setSubView('overview')}
              className={`pressable min-h-[38px] px-3 py-1.5 rounded-[9px] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                subView === 'overview'
                  ? 'bg-surface-elevated text-ink-primary border border-[rgba(94,33,43,0.14)]'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <Activity className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ringkasan &amp; Check-in</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subView === 'calendar'}
              onClick={() => setSubView('calendar')}
              className={`pressable min-h-[38px] px-3 py-1.5 rounded-[9px] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                subView === 'calendar'
                  ? 'bg-surface-elevated text-ink-primary border border-[rgba(94,33,43,0.14)]'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kalender &amp; Multi-Siklus</span>
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              emitSparkleFromEvent(e, 'tap');
              onLogPeriodStartToday();
            }}
            className="pressable btn-halo min-h-[44px] px-4 py-2 rounded-[12px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <Droplet
              className="w-4 h-4 text-[#FCEAEA] fill-[#FCEAEA] shrink-0"
              aria-hidden="true"
            />
            <span>Hari Ini Mulai Haid</span>
          </button>
        </div>
      </div>

      {/* Live "Normal gak ya?" 4-Parameter Assessment & Red Flag Safety Protocol */}
      <div className={`ui-transition rounded-[16px] border p-5 sm:p-6 space-y-5 ${statusTone.wrap}`}>
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2">
            <span
              className={`ui-transition inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${statusTone.badge}`}
            >
              <StatusIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{statusTone.label}</span>
            </span>
            <h3 className="font-serif text-2xl sm:text-[28px] font-bold text-ink-primary leading-snug">
              {pattern.headline}
            </h3>
            <p className="text-xs sm:text-sm text-ink-secondary prose-measure leading-relaxed">
              {pattern.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCareTab}
              className="pressable btn-halo min-h-[44px] px-4 py-2 rounded-[12px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              <span>
                {pattern.overallLevel === 'evaluate'
                  ? 'Buka Kartu Konsultasi & Rujukan'
                  : 'Lihat Kartu Konsultasi'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 4 Clinical Parameters Row (non-uniform one-shot wave stagger <= 260ms) */}
        <div className="wave-group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[rgba(94,33,43,0.14)]">
          <div className="bg-surface-elevated/90 rounded-[12px] p-3.5 border border-[rgba(94,33,43,0.12)]">
            <span className="text-[11px] font-bold text-ink-muted block">
              1. Frekuensi (Panjang Siklus)
            </span>
            <p className="font-serif text-2xl font-bold text-ink-primary tabular-nums mt-0.5">
              {pattern.averageCycleLength} hari
            </p>
            <p className="text-[11px] text-ink-secondary mt-1 leading-snug">
              FIGO: 24–38 hari ({pattern.figoFrequencyOk ? 'Sesuai' : 'Di luar'}) · ACOG: 21–35 hari ({pattern.acogFrequencyOk ? 'Sesuai' : 'Di atas'})
            </p>
          </div>

          <div className="bg-surface-elevated/90 rounded-[12px] p-3.5 border border-[rgba(94,33,43,0.12)]">
            <span className="text-[11px] font-bold text-ink-muted block">
              2. Durasi Perdarahan
            </span>
            <p className="font-serif text-2xl font-bold text-ink-primary tabular-nums mt-0.5">
              {pattern.latestPeriodDuration} hari
            </p>
            <p className="text-[11px] text-ink-secondary mt-1 leading-snug">
              Rujukan FIGO: ≤ 8 hari ({pattern.figoDurationOk ? 'Dalam batas' : 'Berkepanjangan'})
            </p>
          </div>

          <div className="bg-surface-elevated/90 rounded-[12px] p-3.5 border border-[rgba(94,33,43,0.12)]">
            <span className="text-[11px] font-bold text-ink-muted block">
              3. Keteraturan (Usia {appState.ageGroup})
            </span>
            <p className="font-serif text-2xl font-bold text-ink-primary tabular-nums mt-0.5">
              {pattern.variationDays !== null
                ? `Selisih ${pattern.variationDays} hari`
                : 'Catat ≥2 siklus'}
            </p>
            <p className="text-[11px] text-ink-secondary mt-1 leading-snug">
              {pattern.variationDays !== null
                ? `Rentang ${pattern.shortestCycle}–${pattern.longestCycle} hr · Batas FIGO ≤ ${pattern.regularityLimit} hr`
                : `Batas FIGO untuk usiamu: ≤ ${pattern.regularityLimit} hari`}
            </p>
          </div>

          <div className="bg-surface-elevated/90 rounded-[12px] p-3.5 border border-[rgba(94,33,43,0.12)]">
            <span className="text-[11px] font-bold text-ink-muted block">
              4. Sinyal Tanda Bahaya
            </span>
            <p
              className={`font-serif text-2xl font-bold tabular-nums mt-0.5 ${
                pattern.activeRedFlags.length > 0
                  ? 'text-status-alertText'
                  : 'text-accent-sageText'
              }`}
            >
              {pattern.activeRedFlags.length > 0
                ? `${pattern.activeRedFlags.length} Sinyal`
                : 'Tidak Ada'}
            </p>
            <p className="text-[11px] text-ink-secondary mt-1 leading-snug">
              Keputusan awal:{' '}
              <strong className="text-ink-primary uppercase">
                {pattern.recommendedDecision === 'periksa'
                  ? 'Periksa'
                  : pattern.recommendedDecision === 'ubah'
                    ? 'Ubah Kebiasaan'
                    : 'Amati'}
              </strong>
            </p>
          </div>
        </div>

        {/* Specific Red Flags or Observations List */}
        {(pattern.activeRedFlags.length > 0 || pattern.observations.length > 0) && (
          <div className="alert-enter bg-surface-elevated/95 rounded-[12px] p-4 border border-[rgba(94,33,43,0.12)] space-y-2">
            {pattern.activeRedFlags.map((flag, i) => (
              <p
                key={`rf-${i}`}
                className="text-xs sm:text-sm font-medium text-status-alertText flex items-start gap-2"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{flag}</span>
              </p>
            ))}
            {pattern.observations.map((obs, i) => (
              <p
                key={`obs-${i}`}
                className="text-xs sm:text-sm text-ink-secondary flex items-start gap-2"
              >
                <Eye className="w-4 h-4 text-status-amberText shrink-0 mt-0.5" aria-hidden="true" />
                <span>{obs}</span>
              </p>
            ))}
          </div>
        )}
      </div>

      {subView === 'calendar' ? (
        <CycleLogView
          appState={appState}
          onSelectDate={onSelectCalendarDate}
          onQuickLogDate={onQuickLogDate}
          onUpdateDateMood={onSelectMood}
          onUpdateDateFlow={onSelectFlow}
          onToggleDateSymptom={onToggleSymptom}
          onAddCycleRecord={onAddCycleRecord}
          onDeleteCycleRecord={onDeleteCycleRecord}
        />
      ) : (
        <>
          {/* Phase Explorer + Cycle Ring */}
          <div className="editorial-wash rounded-[16px] p-5 sm:p-7 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <CycleRing
                  status={status}
                  activePhaseKey={activePhaseKey}
                  cycleLength={appState.cycleLength}
                  previewPhaseKey={previewPhaseKey}
                />
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-sage text-accent-sageText border border-[rgba(61,85,56,0.22)] text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{content.badge}</span>
                  </span>

                  {previewPhaseKey && (
                    <button
                      type="button"
                      onClick={() => onPreviewPhase(null)}
                      className="pressable min-h-[34px] px-3 py-1 rounded-full bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Kembali ke Hari Aktual</span>
                    </button>
                  )}
                </div>

                <div key={activePhaseKey} className="readout-swap space-y-3">
                  <blockquote className="font-serif italic text-2xl sm:text-[26px] text-ink-primary font-semibold leading-snug prose-measure">
                    {content.quote}
                  </blockquote>

                  <p className="text-sm text-ink-secondary leading-relaxed prose-measure">
                    {content.summary}
                  </p>
                </div>

                <div className="pt-1">
                  <span className="text-xs font-semibold text-ink-secondary block mb-2">
                    Jelajahi 4 Fase Siklus (Simulasi Langsung):
                  </span>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                    role="group"
                    aria-label="Pilih fase siklus untuk simulasi panduan"
                  >
                    {PHASE_ORDER.map((key) => {
                      const info = PHASE_CONTENT[key];
                      const range = ranges[key];
                      const isSelected = key === activePhaseKey;
                      const rangeLabel =
                        range.end >= range.start
                          ? `Hari ${range.start}–${range.end}`
                          : 'Fleksibel';

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => onPreviewPhase(key)}
                          aria-pressed={isSelected}
                          className={`pressable min-h-[48px] px-3 py-2 rounded-[12px] border text-left ${
                            isSelected
                              ? 'border-accent-primary bg-accent-primary text-[#FFFDFC]'
                              : 'border-[rgba(94,33,43,0.16)] bg-surface-elevated hover:bg-surface-subtle text-ink-primary'
                          }`}
                        >
                          <span className="block text-xs font-bold leading-tight whitespace-nowrap">
                            {info.shortName}
                          </span>
                          <span className="block text-[11px] opacity-80 tabular-nums mt-0.5 whitespace-nowrap">
                            {rangeLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Structured Evidence-Grounded Guidance (Flat divided columns, no nested heavy cards) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6 border-t border-[rgba(94,33,43,0.13)]">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-accent-sageText shrink-0" aria-hidden="true" />
                  <h4 className="font-serif text-lg font-bold text-ink-primary">
                    Gerak &amp; Energi Personal
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {content.activity}
                </p>
              </div>

              <div className="space-y-2 md:border-l md:border-[rgba(94,33,43,0.1)] md:pl-5">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-accent-primary shrink-0" aria-hidden="true" />
                  <h4 className="font-serif text-lg font-bold text-ink-primary">
                    Gizi Lokal &amp; Perawatan
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {content.nutrition}
                </p>
              </div>

              <div className="space-y-2 md:border-l md:border-[rgba(94,33,43,0.1)] md:pl-5">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-accent-primary shrink-0" aria-hidden="true" />
                  <h4 className="font-serif text-lg font-bold text-ink-primary">
                    Refleksi &amp; Catatan Bukti
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {content.reflection}
                </p>
                <p className="text-[11px] text-ink-muted pt-1 leading-relaxed">
                  {content.evidenceNote}
                </p>
              </div>
            </div>
          </div>

          {/* Daily Check-in Card (Mood + Flow + Daily Symptoms + Red Flag Signals) */}
          <RevealSection>
            <section
              aria-labelledby="checkin-heading"
              className="surface-panel rounded-[16px] p-5 sm:p-7 space-y-6"
            >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[rgba(94,33,43,0.12)]">
              <div>
                <h3
                  id="checkin-heading"
                  className="font-serif text-2xl font-bold text-ink-primary"
                >
                  Check-in Harian
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
                  Pilih suasana hati, deras aliran, dan rasa di badanmu hari ini—cukup sekali ketuk.
                </p>
              </div>

              <div aria-live="polite" className="self-start sm:self-auto">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-sage text-accent-sageText border border-[rgba(61,85,56,0.22)] text-xs font-semibold tabular-nums">
                  {hasLogToday ? (
                    <>
                      <Check
                        key={todayLog.time || 'saved'}
                        className="check-draw w-3.5 h-3.5 shrink-0"
                        strokeWidth={2.3}
                        aria-hidden="true"
                      />
                      <span>Tersimpan · {todayLog.time || 'Hari ini'}</span>
                    </>
                  ) : (
                    <span>Belum ada catatan hari ini</span>
                  )}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Mood + Flow */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <p
                    id="mood-group-label"
                    className="text-xs font-bold uppercase tracking-wider text-ink-secondary mb-2.5"
                  >
                    1. Suasana Hati
                  </p>
                  <div
                    role="group"
                    aria-labelledby="mood-group-label"
                    className="grid grid-cols-2 sm:grid-cols-5 gap-2"
                  >
                    {MOOD_OPTIONS.map(({ label, icon }, idx) => {
                      const IconComp = MOOD_ICONS[icon];
                      const isSelected = todayLog.mood === label;
                      const spanLastOnMobile =
                        idx === MOOD_OPTIONS.length - 1 ? 'col-span-2 sm:col-span-1' : '';
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={(e) => {
                            emitSparkleFromEvent(e, 'tap');
                            onSelectMood(TODAY_STR, label);
                          }}
                          aria-pressed={isSelected}
                          className={`pressable min-h-[64px] p-2 rounded-[12px] flex flex-col items-center justify-center gap-1 text-center ${spanLastOnMobile} ${
                            isSelected
                              ? 'border-2 border-accent-primary bg-accent-blush text-ink-primary'
                              : 'border border-[rgba(94,33,43,0.14)] bg-surface-subtle/60 hover:bg-surface-subtle text-ink-secondary'
                          }`}
                        >
                          <IconComp className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                          <span className="text-xs font-semibold whitespace-nowrap">
                            {label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p
                    id="flow-group-label"
                    className="text-xs font-bold uppercase tracking-wider text-ink-secondary mb-2.5"
                  >
                    2. Aliran Darah / Flek Hari Ini
                  </p>
                  <div
                    role="group"
                    aria-labelledby="flow-group-label"
                    className="flex flex-wrap gap-2"
                  >
                    {FLOW_OPTIONS.map(({ value, label }) => {
                      const isSelected = (todayLog.flow || 'none') === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => onSelectFlow(TODAY_STR, value)}
                          aria-pressed={isSelected}
                          className={`pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-xs font-semibold whitespace-nowrap ${
                            isSelected
                              ? 'border-accent-primary bg-accent-primary text-[#FFFDFC]'
                              : 'border-[rgba(94,33,43,0.16)] bg-surface-elevated hover:bg-surface-subtle text-ink-secondary'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Physical Symptoms + Red Flag Signals */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <p
                    id="symptom-group-label"
                    className="text-xs font-bold uppercase tracking-wider text-ink-secondary mb-2.5"
                  >
                    3. Sinyal Fisik Harian
                  </p>
                  <div
                    role="group"
                    aria-labelledby="symptom-group-label"
                    className="flex flex-wrap gap-2"
                  >
                    {SYMPTOM_OPTIONS.map((symptom) => {
                      const isSelected = todayLog.symptoms.includes(symptom);
                      return (
                        <button
                          key={symptom}
                          type="button"
                          onClick={() => onToggleSymptom(TODAY_STR, symptom)}
                          aria-pressed={isSelected}
                          className={`pressable min-h-[40px] px-3 py-1.5 rounded-[10px] border text-xs whitespace-nowrap ${
                            isSelected
                              ? 'border-accent-sageText bg-accent-sage text-accent-sageText font-bold'
                              : 'border-[rgba(94,33,43,0.16)] bg-surface-elevated hover:bg-surface-subtle text-ink-secondary font-semibold'
                          }`}
                        >
                          {symptom}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p
                    id="redflag-group-label"
                    className="text-xs font-bold uppercase tracking-wider text-status-alertText mb-2.5 inline-flex items-center gap-1.5"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>4. Sinyal Tanda Bahaya (Picu Panduan Evaluasi)</span>
                  </p>
                  <div
                    role="group"
                    aria-labelledby="redflag-group-label"
                    className="flex flex-wrap gap-2"
                  >
                    {RED_FLAG_SYMPTOMS.map((flagSym) => {
                      const isSelected = todayLog.symptoms.includes(flagSym);
                      return (
                        <button
                          key={flagSym}
                          type="button"
                          onClick={() => onToggleSymptom(TODAY_STR, flagSym)}
                          aria-pressed={isSelected}
                          className={`pressable min-h-[40px] px-3 py-1.5 rounded-[10px] border text-xs whitespace-nowrap ${
                            isSelected
                              ? 'border-status-alertText bg-status-alertText text-[#FFFDFC] font-bold'
                              : 'border-[rgba(140,29,46,0.28)] bg-status-alertBg/75 hover:bg-status-alertBg text-status-alertText font-semibold'
                          }`}
                        >
                          {flagSym}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            </section>
          </RevealSection>

          {/* Editorial Deep Burgundy Philosophy Banner (adapted from mariejadicentil.com) */}
          <RevealSection>
            <PhilosophyBanner onExploreCurriculum={onOpenCurriculumTab} />
          </RevealSection>
        </>
      )}
    </section>
  );
}
