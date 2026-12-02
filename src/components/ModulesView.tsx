import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  Copy,
  Eye,
  HeartHandshake,
  Lock,
  PlusCircle,
  RefreshCw,
  RotateCcw,
  SearchCheck,
  Sparkles,
  Stethoscope,
  Utensils,
  X,
} from 'lucide-react';
import {
  AssessmentState,
  ClinicalStatusLevel,
  ConversationScript,
  DecisionAction,
  LearningProgressState,
  MealPlanDay,
} from '../types/lms';
import { QUIZ_ITEMS } from '../data/cycleData';
import {
  CASE_STUDIES_M2,
  FACT_CHECK_CLAIMS,
  LIFE_STAGE_TRACKS,
  MODULES_CATALOG,
  RED_FLAG_LIST,
  RED_FLAG_SCENARIOS_M3,
} from '../data/curriculumData';
import { FactCheckView } from './FactCheckView';
import { FiqhTrackView } from './FiqhTrackView';
import { PrePostTestPanel } from './PrePostTestPanel';
import { emitSparkleFromEvent } from './motion/SparkleEngine';

export type CurriculumSectionId =
  | 'prepost'
  | 'm1'
  | 'm2'
  | 'm3'
  | 'm4'
  | 'm5'
  | 'm6'
  | 'factcheck'
  | 'fiqh';

interface ModulesViewProps {
  initialSection?: CurriculumSectionId;
  assessment: AssessmentState;
  learning: LearningProgressState;
  onSubmitAssessment: (
    mode: 'pre' | 'post',
    answers: Record<string, number>,
    score: number
  ) => void;
  onResetAssessment: (mode: 'pre' | 'post') => void;
  onSelectModuleDecision: (moduleId: string, decision: DecisionAction) => void;
  onSubmitQuizAnswer: (userChoseFact: boolean) => void;
  onAdvanceQuiz: () => void;
  onRestartQuiz: () => void;
  onAnswerCaseStudy: (caseId: string, level: ClinicalStatusLevel) => void;
  onAnswerRedFlagScenario: (scenarioId: string, optionId: string) => void;
  onUpdateMealPlan: (nextPlan: MealPlanDay[]) => void;
  onUpdateScript: (nextScript: ConversationScript) => void;
  onSelectLifeStageTrack: (trackId: 'track-a' | 'track-b' | 'track-c') => void;
  onAddQuestionToConsultCard: (questionText: string) => void;
  onAnswerFactCheck: (claimId: string, verdict: string) => void;
  onSelectFiqhOption: (nextKey: string) => void;
  onStepBackFiqh: () => void;
  onResetFiqh: () => void;
  onOpenCareTab: () => void;
}

const SCRIPT_PRESETS: Record<ConversationScript['recipient'], ConversationScript> = {
  nakes: {
    recipient: 'nakes',
    opener: 'Dokter/Bidan, saya bawa catatan jadwal haid saya beberapa bulan terakhir.',
    context: 'Saya agak gugup saat periksa, jadi saya tuliskan lama haid dan keluhan utama di Kartu Konsultasi ini.',
    ask: 'Apakah pola ini masih normal, dan pemeriksaan awal apa yang paling disarankan?',
  },
  pasangan: {
    recipient: 'pasangan',
    opener: 'Aku mau cerita sedikit soal jadwal haid dan kondisiku menjelang haid biar kita sama-sama paham.',
    context: 'Biasanya beberapa hari sebelum haid tenagaku turun dan aku lebih gampang sensitif—bukan karena aku marah sama kamu.',
    ask: 'Boleh bantu kasih ruang istirahat sebentar, atau temani aku kalau suatu saat perlu periksa ke bidan/dokter?',
  },
  keluarga: {
    recipient: 'keluarga',
    opener: 'Ibu/Kak, aku lagi belajar mencatat jadwal haidku supaya tahu mana yang normal dan mana yang perlu dicek.',
    context: 'Beberapa bulan ini gejalanya lumayan mengganggu, dan aku ingin cek ke Puskesmas atau dokter biar tenang.',
    ask: 'Aku butuh dukungan keluarga supaya tidak menunda pemeriksaan kalau memang perlu.',
  },
};

const DECISION_CHOICES: Array<{
  id: DecisionAction;
  label: string;
  desc: string;
  Icon: typeof Eye;
}> = [
  {
    id: 'amati',
    label: 'Amati',
    desc: 'Pola masih aman; lanjutkan catatan rutin.',
    Icon: Eye,
  },
  {
    id: 'ubah',
    label: 'Ubah Kebiasaan',
    desc: 'Rapikan tidur, gizi lokal, gerak, atau stres.',
    Icon: RefreshCw,
  },
  {
    id: 'periksa',
    label: 'Periksa',
    desc: 'Siapkan Kartu Konsultasi ke bidan/dokter.',
    Icon: Stethoscope,
  },
];

export function ModulesView({
  initialSection = 'm1',
  assessment,
  learning,
  onSubmitAssessment,
  onResetAssessment,
  onSelectModuleDecision,
  onSubmitQuizAnswer,
  onAdvanceQuiz,
  onRestartQuiz,
  onAnswerCaseStudy,
  onAnswerRedFlagScenario,
  onUpdateMealPlan,
  onUpdateScript,
  onSelectLifeStageTrack,
  onAddQuestionToConsultCard,
  onAnswerFactCheck,
  onSelectFiqhOption,
  onStepBackFiqh,
  onResetFiqh,
  onOpenCareTab,
}: ModulesViewProps) {
  const [activeSection, setActiveSection] =
    useState<CurriculumSectionId>(initialSection);
  const [copiedScript, setCopiedScript] = useState(false);

  // 1-card-at-a-time steppers to eliminate walls of text
  const [caseIdx, setCaseIdx] = useState(0);
  const [caseDir, setCaseDir] = useState<'forward' | 'backward'>('forward');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [scenarioDir, setScenarioDir] = useState<'forward' | 'backward'>('forward');
  const [mealDayIdx, setMealDayIdx] = useState(0);

  const coreTrackIds = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'factcheck'];
  const completedCoreCount = coreTrackIds.filter((id) =>
    learning.completedModules.includes(id)
  ).length;
  const progressPct = Math.round((completedCoreCount / coreTrackIds.length) * 100);

  const currentModule = MODULES_CATALOG.find((m) => m.id === activeSection);
  const currentQuizItem = QUIZ_ITEMS[learning.quizIndex];
  const isCurrentQuizCorrect =
    learning.quizAnsweredCurrent &&
    learning.quizLastChoiceWasFact === currentQuizItem.isFact;

  const currentCase = CASE_STUDIES_M2[caseIdx];
  const currentCasePicked = learning.caseAnswers[currentCase.id];
  const currentScenario = RED_FLAG_SCENARIOS_M3[scenarioIdx];
  const currentScenarioPickedId = learning.redFlagScenarioAnswers[currentScenario.id];
  const currentScenarioPickedOpt = currentScenario.options.find(
    (o) => o.id === currentScenarioPickedId
  );

  const activeMealDay = learning.mealPlan[mealDayIdx] || learning.mealPlan[0];

  const selectedTrackData =
    LIFE_STAGE_TRACKS.find((t) => t.id === learning.selectedLifeStageTrack) ||
    LIFE_STAGE_TRACKS[0];

  const goCase = (next: number) => {
    if (next < 0 || next >= CASE_STUDIES_M2.length) return;
    setCaseDir(next >= caseIdx ? 'forward' : 'backward');
    setCaseIdx(next);
  };

  const goScenario = (next: number) => {
    if (next < 0 || next >= RED_FLAG_SCENARIOS_M3.length) return;
    setScenarioDir(next >= scenarioIdx ? 'forward' : 'backward');
    setScenarioIdx(next);
  };

  const handleCopyScript = async () => {
    const text = `${learning.script.opener}\n${learning.script.context}\n${learning.script.ask}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedScript(true);
      window.setTimeout(() => setCopiedScript(false), 2400);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const renderDecisionBar = (moduleId: string) => {
    const selectedDecision = learning.moduleDecisions[moduleId];
    return (
      <div className="pt-5 border-t border-[rgba(94,33,43,0.14)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-serif text-xl font-bold text-ink-primary">
              Pilih Satu Langkah Penutup Modul
            </h4>
            <p className="text-xs text-ink-secondary">
              Dari materi ini, langkah apa yang paling pas untuk kondisimu sekarang?
            </p>
          </div>
          {selectedDecision && (
            <span className="alert-enter inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent-sage text-accent-sageText text-xs font-bold">
              <CheckCircle2
                key={selectedDecision}
                className="check-draw w-3.5 h-3.5"
                aria-hidden="true"
              />
              <span>Modul Selesai</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {DECISION_CHOICES.map(({ id, label, desc, Icon }) => {
            const active = selectedDecision === id;
            return (
              <button
                key={id}
                type="button"
                onClick={(e) => {
                  emitSparkleFromEvent(e, 'celebrate');
                  onSelectModuleDecision(moduleId, id);
                }}
                aria-pressed={active}
                className={`pressable p-3.5 rounded-[12px] border text-left space-y-1 ${
                  active
                    ? 'border-accent-primary bg-accent-primary text-[#FFFDFC]'
                    : 'border-[rgba(94,33,43,0.16)] bg-surface-elevated hover:bg-surface-subtle text-ink-primary'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </span>
                <span className="block text-xs opacity-85 leading-snug">{desc}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section
      id="panel-curriculum"
      role="tabpanel"
      aria-labelledby="tab-desk-curriculum"
      className="space-y-5 panel-enter"
    >
      {/* Overall Cohort Header & GPU ScaleX Progress */}
      <div className="surface-panel rounded-[16px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink-primary">
              Kurikulum 6 Minggu
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary mt-1 prose-measure">
              Tiap modul dibuka dengan ringkasan 30 detik &amp; latihan singkat — detail bacaan lengkap tersedia saat kamu ingin mendalami.
            </p>
          </div>

          <div className="text-left sm:text-right shrink-0">
            <span className="text-xs font-semibold text-ink-secondary block">
              Progres Belajar
            </span>
            <span className="font-serif text-3xl font-bold text-accent-primary tabular-nums">
              {progressPct}%
            </span>{' '}
            <span className="text-xs text-ink-muted tabular-nums">
              ({completedCoreCount}/{coreTrackIds.length} selesai)
            </span>
          </div>
        </div>

        <div
          className="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden border border-[rgba(94,33,43,0.1)]"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPct}
          aria-label="Progres penyelesaian kurikulum kohor 6 minggu"
        >
          <div
            className="w-full h-full bg-accent-primary rounded-full progress-scale-bar"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        {/* Section Navigator */}
        <div
          role="tablist"
          aria-label="Pilih Modul Kurikulum"
          className="flex flex-wrap gap-2 pt-3 border-t border-[rgba(94,33,43,0.12)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'prepost'}
            onClick={() => setActiveSection('prepost')}
            className={`pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
              activeSection === 'prepost'
                ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                : 'bg-surface-elevated text-ink-primary border-[rgba(94,33,43,0.16)] hover:bg-surface-subtle'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pre/Post-Test</span>
            {assessment.preTestCompleted && (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          {MODULES_CATALOG.map((mod) => {
            const isActive = activeSection === mod.id;
            const isDone = learning.completedModules.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSection(mod.id)}
                className={`pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                    : isDone
                      ? 'bg-accent-sage/75 text-accent-sageText border-[rgba(61,85,56,0.28)]'
                      : 'bg-surface-elevated text-ink-primary border-[rgba(94,33,43,0.16)] hover:bg-surface-subtle'
                }`}
              >
                {mod.isPrivateTrack && (
                  <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {mod.code} · {mod.title}
                </span>
                {isDone && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'factcheck'}
            onClick={() => setActiveSection('factcheck')}
            className={`pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
              activeSection === 'factcheck'
                ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                : Object.keys(learning.factCheckAnswers).length === FACT_CHECK_CLAIMS.length
                  ? 'bg-accent-sage/75 text-accent-sageText border-[rgba(61,85,56,0.28)]'
                  : 'bg-surface-elevated text-ink-primary border-[rgba(94,33,43,0.16)] hover:bg-surface-subtle'
            }`}
          >
            <SearchCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Fact-check Corner</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'fiqh'}
            onClick={() => setActiveSection('fiqh')}
            className={`pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
              activeSection === 'fiqh'
                ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                : learning.fiqhCompleted
                  ? 'bg-accent-sage/75 text-accent-sageText border-[rgba(61,85,56,0.28)]'
                  : 'bg-surface-subtle text-ink-secondary border-[rgba(94,33,43,0.14)] hover:bg-accent-blush'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Opsional: Fikih Darah</span>
          </button>
        </div>
      </div>

      {/* Special Sections */}
      {activeSection === 'prepost' && (
        <PrePostTestPanel
          assessment={assessment}
          onSubmitTest={onSubmitAssessment}
          onResetTest={onResetAssessment}
        />
      )}

      {activeSection === 'factcheck' && (
        <FactCheckView
          answers={learning.factCheckAnswers}
          onSelectAnswer={onAnswerFactCheck}
        />
      )}

      {activeSection === 'fiqh' && (
        <FiqhTrackView
          fiqhHistory={learning.fiqhHistory}
          onSelectOption={onSelectFiqhOption}
          onStepBack={onStepBackFiqh}
          onReset={onResetFiqh}
          onOpenCareTab={onOpenCareTab}
        />
      )}

      {/* Structured Module M1–M6 Workspace */}
      {currentModule && (
        <div className="surface-panel rounded-[16px] p-5 sm:p-7 space-y-6 panel-enter">
          {/* Header + Key Visual Stat Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pb-5 border-b border-[rgba(94,33,43,0.12)]">
            <div className="lg:col-span-8 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="px-2.5 py-0.5 rounded-full bg-accent-blush text-accent-primary">
                  Minggu {currentModule.week} · {currentModule.code}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-accent-sage text-accent-sageText">
                  {currentModule.speaker}
                </span>
                <span className="text-ink-muted font-medium">
                  {currentModule.duration}
                </span>
              </div>
              <h3 className="font-serif text-3xl font-bold text-ink-primary">
                {currentModule.title}
              </h3>
              <p className="text-sm text-ink-secondary prose-measure">
                {currentModule.subtitle}
              </p>
            </div>

            {/* Key Visual Stat Pill (scannable in 2 seconds!) */}
            <div className="lg:col-span-4 editorial-wash rounded-[14px] p-4 space-y-1">
              <span className="font-serif text-4xl font-bold text-accent-primary leading-none tabular-nums block">
                {currentModule.keyStat.figure}
              </span>
              <p className="text-xs font-semibold text-ink-primary leading-snug">
                {currentModule.keyStat.caption}
              </p>
              <span className="text-[11px] text-ink-muted block">
                {currentModule.keyStat.source}
              </span>
            </div>
          </div>

          {/* Intinya dalam 30 Detik + Collapsible Full Scientific Detail */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">
              Intinya dalam 30 Detik
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {currentModule.quickBullets.map((b, i) => (
                <div
                  key={i}
                  className="surface-tinted rounded-[12px] p-3.5 text-xs sm:text-sm text-ink-secondary leading-snug"
                >
                  <strong className="text-ink-primary block mb-0.5">
                    {b.lead}
                  </strong>
                  <span>{b.text}</span>
                </div>
              ))}
            </div>

            <details className="acc-panel">
              <summary className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-ink-secondary">
                <span>
                  Baca penjelasan lengkap &amp; rujukan ({currentModule.evidenceAnchors.join(' · ')})
                </span>
                <ChevronDown className="acc-chevron w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
              </summary>
              <ul className="p-4 space-y-2.5 prose-measure">
                {currentModule.corePoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                  >
                    <Sparkles
                      className="w-4 h-4 text-accent-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          {/* MODULE 1 INTERACTIVE: 5-Card Myth vs Fact Quiz + Collapsible FIGO/ACOG Table */}
          {currentModule.id === 'm1' && (
            <div className="space-y-5 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="editorial-wash rounded-[14px] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif text-2xl font-bold text-ink-primary">
                    Latihan M1 · Mitos vs. Fakta (5 Kartu)
                  </h4>
                  <span className="px-3 py-1 rounded-full bg-surface-elevated border border-[rgba(94,33,43,0.14)] text-xs font-bold text-ink-primary tabular-nums">
                    {learning.quizCompleted
                      ? `Skor Akhir: ${learning.quizScore}/${QUIZ_ITEMS.length}`
                      : `Kartu ${learning.quizIndex + 1}/${QUIZ_ITEMS.length} · Skor: ${learning.quizScore}`}
                  </span>
                </div>

                {learning.quizCompleted ? (
                  <div className="alert-enter bg-surface-elevated rounded-[12px] p-5 border border-[rgba(94,33,43,0.12)] text-center space-y-3">
                    <p className="font-serif text-3xl font-bold text-ink-primary">
                      Skor M1: {learning.quizScore} dari {QUIZ_ITEMS.length} benar (
                      {Math.round((learning.quizScore / QUIZ_ITEMS.length) * 100)}%)
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={onRestartQuiz}
                        className="pressable min-h-[40px] px-4 py-2 rounded-[10px] bg-surface-subtle hover:bg-accent-blush text-ink-primary text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ulangi Kuis</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveSection('m2')}
                        className="pressable btn-halo min-h-[40px] px-4 py-2 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <span>Lanjut ke Modul 2</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="overflow-x-clip">
                    <div
                      key={currentQuizItem.id}
                      className="step-enter-forward bg-surface-elevated rounded-[12px] p-5 border border-[rgba(94,33,43,0.12)] space-y-4"
                    >
                      <p className="font-serif text-xl sm:text-2xl font-semibold text-ink-primary leading-snug prose-measure">
                        {currentQuizItem.statement}
                      </p>

                      {!learning.quizAnsweredCurrent ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => onSubmitQuizAnswer(false)}
                            className="pressable min-h-[46px] px-4 py-2.5 rounded-[12px] border-2 border-accent-primary bg-surface-elevated hover:bg-accent-primary text-accent-primary hover:text-[#FFFDFC] text-sm font-bold inline-flex items-center justify-center gap-2"
                          >
                            <X className="w-4 h-4" aria-hidden="true" />
                            <span>Ini Mitos</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onSubmitQuizAnswer(true)}
                            className="pressable min-h-[46px] px-4 py-2.5 rounded-[12px] border-2 border-accent-sageText bg-surface-elevated hover:bg-accent-sageText text-accent-sageText hover:text-[#FFFDFC] text-sm font-bold inline-flex items-center justify-center gap-2"
                          >
                            <Check className="w-4 h-4" aria-hidden="true" />
                            <span>Ini Fakta</span>
                          </button>
                        </div>
                      ) : (
                        <div className="alert-enter pt-4 border-t border-[rgba(94,33,43,0.12)] space-y-3">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                              isCurrentQuizCorrect
                                ? 'bg-accent-sage text-accent-sageText'
                                : 'bg-accent-blush text-accent-primary'
                            }`}
                          >
                            {isCurrentQuizCorrect
                              ? 'Jawabanmu Tepat'
                              : 'Mari Simak Penjelasannya'}
                          </span>
                          <p className="text-sm text-ink-secondary leading-relaxed prose-measure">
                            {currentQuizItem.explanation}{' '}
                            <span className="text-xs text-ink-muted">
                              ({currentQuizItem.source})
                            </span>
                          </p>
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={onAdvanceQuiz}
                              className="pressable min-h-[42px] px-4 py-2 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
                            >
                              <span>
                                {learning.quizIndex === QUIZ_ITEMS.length - 1
                                  ? 'Lihat Skor Akhir'
                                  : 'Kartu Berikutnya'}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <details className="acc-panel">
                <summary className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-ink-primary">
                  <span>Tabel Rujukan Cepat: FIGO 2018 vs ACOG 2015</span>
                  <ChevronDown className="acc-chevron w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                </summary>
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[520px]">
                    <thead>
                      <tr className="border-b border-[rgba(94,33,43,0.14)] text-ink-muted text-xs">
                        <th className="py-2 pr-3 font-bold">Ukuran</th>
                        <th className="py-2 px-3 font-bold">FIGO 2018</th>
                        <th className="py-2 px-3 font-bold">ACOG 2015</th>
                        <th className="py-2 pl-3 font-bold">Artinya</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(94,33,43,0.1)]">
                      <tr>
                        <td className="py-2.5 pr-3 font-bold text-ink-primary">Panjang Siklus</td>
                        <td className="py-2.5 px-3 tabular-nums font-semibold text-accent-sageText">24–38 hari</td>
                        <td className="py-2.5 px-3 tabular-nums text-ink-secondary">21–35 hari</td>
                        <td className="py-2.5 pl-3 text-ink-secondary">36–38 hr yang rutin masih normal di FIGO.</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 font-bold text-ink-primary">Lama Haid</td>
                        <td className="py-2.5 px-3 tabular-nums font-semibold text-accent-sageText">≤ 8 hari</td>
                        <td className="py-2.5 px-3 tabular-nums text-ink-secondary">&gt; 7 hr cek</td>
                        <td className="py-2.5 pl-3 text-ink-secondary">Lewat 8 hari perlu diperiksa dokter.</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 font-bold text-ink-primary">Keteraturan</td>
                        <td className="py-2.5 px-3 tabular-nums font-semibold text-accent-sageText">Selisih ≤ 7 / ≤ 9 hr</td>
                        <td className="py-2.5 px-3 text-ink-secondary">Jeda ≥ 90 hr cek</td>
                        <td className="py-2.5 pl-3 text-ink-secondary">Geser 3–5 hari antar bulan itu wajar.</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 font-bold text-ink-primary">Volume</td>
                        <td className="py-2.5 px-3 tabular-nums font-semibold text-accent-sageText">&lt; 80 mL</td>
                        <td className="py-2.5 px-3 text-ink-secondary">Tembus &lt; 2 jam cek</td>
                        <td className="py-2.5 pl-3 text-ink-secondary">Perhatikan apakah mengganggu &amp; bikin lemas.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </details>
            </div>
          )}

          {/* MODULE 2 INTERACTIVE: 1-Case-per-Screen Deck (6 Real Cases) */}
          {currentModule.id === 'm2' && (
            <div className="space-y-4 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-ink-primary">
                    Latihan M2 · Tebak 6 Kasus Siklus Nyata
                  </h4>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    1 cerita per layar: normal, pantau dulu, atau periksa?
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-subtle text-xs font-bold text-ink-primary tabular-nums">
                  {Object.keys(learning.caseAnswers).length}/{CASE_STUDIES_M2.length} selesai
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih kasus">
                {CASE_STUDIES_M2.map((c, idx) => {
                  const isCurr = idx === caseIdx;
                  const answered = Boolean(learning.caseAnswers[c.id]);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => goCase(idx)}
                      aria-current={isCurr ? 'step' : undefined}
                      className={`pressable w-8 h-8 rounded-[9px] text-xs font-bold tabular-nums border ${
                        isCurr
                          ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                          : answered
                            ? 'bg-accent-sage text-accent-sageText border-[rgba(61,85,56,0.3)]'
                            : 'bg-surface-subtle text-ink-secondary border-[rgba(94,33,43,0.14)]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="overflow-x-clip">
                <article
                  key={currentCase.id}
                  className={`${
                    caseDir === 'forward' ? 'step-enter-forward' : 'step-enter-backward'
                  } surface-tinted rounded-[14px] p-5 space-y-3.5`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="font-serif text-xl sm:text-2xl font-bold text-ink-primary">
                      {currentCase.title}
                    </h5>
                    {currentCasePicked && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          currentCasePicked === currentCase.correctLevel
                            ? 'bg-accent-sage text-accent-sageText'
                            : 'bg-status-amberBg text-status-amberText'
                        }`}
                      >
                        {currentCasePicked === currentCase.correctLevel
                          ? 'Tebakan Tepat'
                          : 'Yuk Cek Penjelasannya'}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-ink-muted">{currentCase.profile}</p>
                  <p className="text-sm font-medium text-ink-primary leading-relaxed">
                    {currentCase.pattern}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'normal', label: 'Masih Normal' },
                        { id: 'observe', label: 'Pantau Dulu' },
                        { id: 'evaluate', label: 'Perlu Periksa' },
                      ] as const
                    ).map((opt) => {
                      const active = currentCasePicked === opt.id;
                      const showRight =
                        Boolean(currentCasePicked) &&
                        opt.id === currentCase.correctLevel;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onAnswerCaseStudy(currentCase.id, opt.id)}
                          aria-pressed={active}
                          className={`pressable min-h-[42px] px-4 py-2 rounded-[10px] border text-xs font-semibold ${
                            showRight
                              ? 'bg-accent-sage border-accent-sageText text-accent-sageText'
                              : active
                                ? 'bg-accent-primary border-accent-primary text-[#FFFDFC]'
                                : 'bg-surface-elevated border-[rgba(94,33,43,0.16)] text-ink-secondary hover:bg-surface-subtle'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {currentCasePicked && (
                    <p className="alert-enter text-xs sm:text-sm text-ink-secondary bg-surface-elevated rounded-[10px] p-3.5 border border-[rgba(94,33,43,0.1)] leading-relaxed">
                      <strong className="text-ink-primary">Penjelasan:</strong>{' '}
                      {currentCase.explanation}{' '}
                      <span className="text-ink-muted">({currentCase.source})</span>
                    </p>
                  )}
                </article>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={caseIdx === 0}
                  onClick={() => goCase(caseIdx - 1)}
                  className="pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-surface-subtle hover:bg-accent-blush disabled:opacity-40 text-ink-primary text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kasus Sebelumnya</span>
                </button>
                <button
                  type="button"
                  disabled={caseIdx === CASE_STUDIES_M2.length - 1}
                  onClick={() => goCase(caseIdx + 1)}
                  className="pressable min-h-[40px] px-4 py-1.5 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover disabled:opacity-40 text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span>Kasus Berikutnya</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* MODULE 3 INTERACTIVE: Compact Red Flag Accordions + 1-Scenario-at-a-Time */}
          {currentModule.id === 'm3' && (
            <div className="space-y-5 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif text-2xl font-bold text-ink-primary">
                    6 Tanda Bahaya (Ketuk untuk Detail)
                  </h4>
                  <button
                    type="button"
                    onClick={onOpenCareTab}
                    className="pressable btn-halo min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Isi Kartu Konsultasi</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {RED_FLAG_LIST.map((rf) => (
                    <details
                      key={rf.id}
                      className="acc-panel bg-status-alertBg/55 border-[rgba(140,29,46,0.22)]"
                    >
                      <summary className="px-3.5 py-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-status-alertText leading-snug">
                          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{rf.title}</span>
                        </span>
                        <ChevronDown className="acc-chevron w-4 h-4 text-status-alertText/70 shrink-0" />
                      </summary>
                      <div className="px-4 pb-3 pt-2 text-xs text-ink-secondary leading-relaxed">
                        <span className="font-bold text-status-alertText block mb-0.5">
                          {rf.urgency}
                        </span>
                        {rf.detail}
                      </div>
                    </details>
                  ))}
                </div>
              </div>

              {/* 1-Scenario-per-Screen Deck */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif text-2xl font-bold text-ink-primary">
                    Latihan M3 · Kalau Ini Terjadi, Apa Langkahmu?
                  </h4>
                  <div className="flex items-center gap-1.5">
                    {RED_FLAG_SCENARIOS_M3.map((sc, idx) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => goScenario(idx)}
                        className={`pressable px-2.5 py-1 rounded-[8px] text-xs font-bold border ${
                          idx === scenarioIdx
                            ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                            : learning.redFlagScenarioAnswers[sc.id]
                              ? 'bg-accent-sage text-accent-sageText border-[rgba(61,85,56,0.3)]'
                              : 'bg-surface-subtle text-ink-secondary border-[rgba(94,33,43,0.14)]'
                        }`}
                      >
                        #{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-clip">
                  <div
                    key={currentScenario.id}
                    className={`${
                      scenarioDir === 'forward'
                        ? 'step-enter-forward'
                        : 'step-enter-backward'
                    } surface-tinted rounded-[14px] p-5 space-y-3`}
                  >
                    <p className="text-sm font-semibold text-ink-primary leading-relaxed prose-measure">
                      {currentScenario.situation}
                    </p>
                    <div className="space-y-2">
                      {currentScenario.options.map((opt) => {
                        const isSelected = currentScenarioPickedId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              onAnswerRedFlagScenario(currentScenario.id, opt.id)
                            }
                            aria-pressed={isSelected}
                            className={`pressable w-full p-3.5 rounded-[10px] border text-left text-xs sm:text-sm leading-snug ${
                              isSelected
                                ? opt.isBest
                                  ? 'bg-accent-sage border-accent-sageText text-accent-sageText font-semibold'
                                  : 'bg-status-alertBg border-status-alertText text-status-alertText font-semibold'
                                : 'bg-surface-elevated border-[rgba(94,33,43,0.15)] text-ink-secondary hover:bg-surface-subtle'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                    {currentScenarioPickedOpt && (
                      <p className="alert-enter text-xs sm:text-sm text-ink-secondary bg-surface-elevated rounded-[10px] p-3 border border-[rgba(94,33,43,0.1)]">
                        <strong className="text-ink-primary">Catatan:</strong>{' '}
                        {currentScenarioPickedOpt.feedback}{' '}
                        <span className="text-ink-muted">({currentScenario.source})</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 4 INTERACTIVE: 7-Day Pill Selector (1 Day at a Time!) */}
          {currentModule.id === 'm4' && (
            <div className="space-y-4 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div>
                <h4 className="font-serif text-2xl font-bold text-ink-primary inline-flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                  <span>Latihan M4 · Rencana Makan Bahan Lokal 7 Hari</span>
                </h4>
                <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
                  Pilih hari untuk menyesuaikan menu rumah/warung terdekat dan gerak ringanmu. Otomatis tersimpan.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Pilih hari rencana makan"
              >
                {learning.mealPlan.map((d, idx) => {
                  const active = idx === mealDayIdx;
                  return (
                    <button
                      key={d.day}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setMealDayIdx(idx)}
                      className={`pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-xs font-bold ${
                        active
                          ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                          : 'bg-surface-elevated text-ink-primary border-[rgba(94,33,43,0.16)] hover:bg-surface-subtle'
                      }`}
                    >
                      {d.day.slice(0, 3)}
                    </button>
                  );
                })}
              </div>

              <div
                key={activeMealDay.day}
                className="readout-swap surface-tinted rounded-[14px] p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif text-2xl font-bold text-ink-primary">
                    {activeMealDay.day}
                  </span>
                  <span className="text-xs font-semibold text-accent-sageText bg-accent-sage px-3 py-1 rounded-full">
                    {activeMealDay.focus}
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="active-meal-input"
                    className="block text-xs font-bold text-ink-primary mb-1"
                  >
                    Menu Gizi Seimbang Lokal
                  </label>
                  <textarea
                    id="active-meal-input"
                    rows={2}
                    value={activeMealDay.localMenu}
                    onChange={(e) => {
                      const next = learning.mealPlan.map((m, i) =>
                        i === mealDayIdx ? { ...m, localMenu: e.target.value } : m
                      );
                      onUpdateMealPlan(next);
                    }}
                    className="w-full px-3.5 py-2 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.16)] text-xs sm:text-sm text-ink-primary leading-relaxed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="active-move-input"
                    className="block text-xs font-bold text-ink-primary mb-1"
                  >
                    Gerak &amp; Istirahat (Ikut Tenaga Hari Ini)
                  </label>
                  <input
                    id="active-move-input"
                    type="text"
                    value={activeMealDay.movementNote}
                    onChange={(e) => {
                      const next = learning.mealPlan.map((m, i) =>
                        i === mealDayIdx ? { ...m, movementNote: e.target.value } : m
                      );
                      onUpdateMealPlan(next);
                    }}
                    className="w-full min-h-[42px] px-3.5 py-1.5 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.16)] text-xs sm:text-sm text-ink-primary"
                  />
                </div>
              </div>
            </div>
          )}

          {/* MODULE 5 INTERACTIVE: 3-Sentence Conversation Script Builder */}
          {currentModule.id === 'm5' && (
            <div className="space-y-4 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-ink-primary inline-flex items-center gap-2">
                    <HeartHandshake className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                    <span>Latihan M5 · Siapkan 3 Kalimat Pembuka Obrolan</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
                    Pilih mau cerita ke siapa, lalu ubah dengan bahasamu sendiri.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyScript}
                  className="pressable btn-halo min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copiedScript ? 'Tersalin!' : 'Salin 3 Kalimat'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'nakes', label: 'Dokter / Bidan' },
                    { id: 'pasangan', label: 'Pasangan' },
                    { id: 'keluarga', label: 'Keluarga / Orang Tua' },
                  ] as const
                ).map((rec) => (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => onUpdateScript(SCRIPT_PRESETS[rec.id])}
                    aria-pressed={learning.script.recipient === rec.id}
                    className={`pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-xs font-semibold ${
                      learning.script.recipient === rec.id
                        ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                        : 'bg-surface-elevated text-ink-primary border-[rgba(94,33,43,0.16)] hover:bg-surface-subtle'
                    }`}
                  >
                    {rec.label}
                  </button>
                ))}
              </div>

              <div className="surface-tinted rounded-[14px] p-4 sm:p-5 space-y-3">
                <div>
                  <label
                    htmlFor="script-opener"
                    className="block text-xs font-bold text-ink-primary mb-1"
                  >
                    1. Pembuka Hangat
                  </label>
                  <textarea
                    id="script-opener"
                    rows={2}
                    value={learning.script.opener}
                    onChange={(e) =>
                      onUpdateScript({ ...learning.script, opener: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.16)] text-xs sm:text-sm text-ink-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="script-context"
                    className="block text-xs font-bold text-ink-primary mb-1"
                  >
                    2. Yang Kamu Rasakan
                  </label>
                  <textarea
                    id="script-context"
                    rows={2}
                    value={learning.script.context}
                    onChange={(e) =>
                      onUpdateScript({ ...learning.script, context: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.16)] text-xs sm:text-sm text-ink-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="script-ask"
                    className="block text-xs font-bold text-ink-primary mb-1"
                  >
                    3. Dukungan / Pertanyaanmu
                  </label>
                  <textarea
                    id="script-ask"
                    rows={2}
                    value={learning.script.ask}
                    onChange={(e) =>
                      onUpdateScript({ ...learning.script, ask: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.16)] text-xs sm:text-sm text-ink-primary"
                  />
                </div>
              </div>
            </div>
          )}

          {/* MODULE 6 INTERACTIVE: Private Life-Stage Tracks with Collapsible Highlights */}
          {currentModule.id === 'm6' && (
            <div className="space-y-4 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {LIFE_STAGE_TRACKS.map((tr) => {
                  const active = learning.selectedLifeStageTrack === tr.id;
                  return (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => onSelectLifeStageTrack(tr.id)}
                      aria-pressed={active}
                      className={`pressable p-4 rounded-[12px] border text-left space-y-1 ${
                        active
                          ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                          : 'bg-surface-elevated text-ink-primary border-[rgba(94,33,43,0.16)] hover:bg-surface-subtle'
                      }`}
                    >
                      <span className="block text-xs sm:text-sm font-bold leading-snug">
                        {tr.title}
                      </span>
                      <span className="block text-[11px] opacity-85 leading-snug">
                        {tr.audience}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="editorial-wash rounded-[14px] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[rgba(94,33,43,0.12)]">
                  <h4 className="font-serif text-2xl font-bold text-ink-primary">
                    {selectedTrackData.title}
                  </h4>
                  <span className="text-xs font-bold text-accent-sageText bg-accent-sage px-3 py-1 rounded-full">
                    {selectedTrackData.speaker}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {selectedTrackData.highlights.map((hl, idx) => (
                    <details key={hl.heading} open={idx === 0} className="acc-panel">
                      <summary className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-ink-primary">
                        <span>{hl.heading}</span>
                        <ChevronDown className="acc-chevron w-4 h-4 text-ink-muted shrink-0" />
                      </summary>
                      <p className="px-4 pb-3.5 pt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed prose-measure">
                        {hl.body}
                      </p>
                    </details>
                  ))}
                </div>

                <div className="pt-1 space-y-2">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-ink-primary">
                    Pertanyaan Siap Pakai untuk Bidan / SpOG
                  </h5>
                  <div className="space-y-2">
                    {selectedTrackData.sampleQuestions.map((qText, qIdx) => (
                      <div
                        key={qIdx}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-surface-elevated rounded-[10px] p-3 border border-[rgba(94,33,43,0.12)]"
                      >
                        <p className="text-xs sm:text-sm text-ink-secondary">{qText}</p>
                        <button
                          type="button"
                          onClick={() => onAddQuestionToConsultCard(qText)}
                          className="pressable shrink-0 px-3 py-1.5 rounded-[8px] bg-surface-subtle hover:bg-accent-blush text-accent-primary text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap self-start sm:self-auto"
                        >
                          <PlusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Salin ke Kartu</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3 Closing Decisions Bar */}
          {renderDecisionBar(currentModule.id)}
        </div>
      )}
    </section>
  );
}
