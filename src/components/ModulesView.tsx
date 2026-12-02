import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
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
    opener: 'Dokter/Bidan, saya membawa catatan pola siklus saya selama beberapa bulan terakhir.',
    context: 'Saya agak gugup saat periksa, jadi saya menuliskan durasi haid dan gejala utama saya di Kartu Konsultasi ini.',
    ask: 'Apakah pola ini masih dalam rentang normal, dan pemeriksaan awal apa yang paling disarankan?',
  },
  pasangan: {
    recipient: 'pasangan',
    opener: 'Aku ingin cerita sedikit soal pola siklus dan kondisi fisikku menjelang haid biar kita sama-sama paham.',
    context: 'Biasanya beberapa hari sebelum haid energiku turun dan aku lebih mudah sensitif—ini bukan karena aku marah padamu.',
    ask: 'Boleh bantu aku dengan memberi ruang istirahat sebentar atau menemani kalau aku perlu periksa ke bidan/dokter?',
  },
  keluarga: {
    recipient: 'keluarga',
    opener: 'Ibu/Kak, aku lagi belajar mencatat kesehatan siklusku supaya tahu mana yang normal dan mana yang perlu diperiksa.',
    context: 'Beberapa bulan ini aku merasa gejalanya cukup mengganggu aktivitas, dan aku ingin mengeceknya ke faskes supaya tenang.',
    ask: 'Aku butuh dukungan dan pengertian supaya tidak menunda pemeriksaan medis bila memang diperlukan.',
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
    desc: 'Pola masih dalam rentang; lanjutkan pencatatan rutin.',
    Icon: Eye,
  },
  {
    id: 'ubah',
    label: 'Ubah Kebiasaan',
    desc: 'Sesuaikan tidur, gizi lokal, gerak, atau manajemen stres.',
    Icon: RefreshCw,
  },
  {
    id: 'periksa',
    label: 'Periksa',
    desc: 'Siapkan Kartu Konsultasi ke Puskesmas/bidan/dokter.',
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

  const selectedTrackData =
    LIFE_STAGE_TRACKS.find((t) => t.id === learning.selectedLifeStageTrack) ||
    LIFE_STAGE_TRACKS[0];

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
      <div className="pt-6 border-t border-[rgba(94,33,43,0.14)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-serif text-xl font-bold text-ink-primary">
              Pilih Satu Langkah Penutup Modul
            </h4>
            <p className="text-xs text-ink-secondary">
              Dari materi ini, keputusan apa yang paling pas untuk kondisimu sekarang?
            </p>
          </div>
          {selectedDecision && (
            <span className="alert-enter inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent-sage text-accent-sageText text-xs font-bold">
              <CheckCircle2
                key={selectedDecision}
                className="check-draw w-3.5 h-3.5"
                aria-hidden="true"
              />
              <span>Modul Ditandai Selesai</span>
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
      className="space-y-6 panel-enter"
    >
      {/* Overall Cohort Header & Progress */}
      <div className="surface-panel rounded-[16px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink-primary">
              Kurikulum 6 Minggu
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary mt-1 prose-measure">
              Belajar pelan-pelan dalam 6 modul singkat (≤60 menit + latihan praktis), Fact-check Corner, cek pemahaman awal–akhir, dan jalur opsional fikih.
            </p>
          </div>

          <div className="text-left sm:text-right shrink-0">
            <span className="text-xs font-semibold text-ink-secondary block">
              Progres Kurikulum Inti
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
          {/* Module Banner */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-[rgba(94,33,43,0.12)]">
            <div className="space-y-1.5">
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
              <p className="text-sm text-ink-secondary prose-measure leading-relaxed">
                {currentModule.subtitle}
              </p>
            </div>

            <div className="surface-tinted rounded-[12px] p-3.5 lg:max-w-xs shrink-0 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-accent-primary block">
                Yang Akan Kamu Kuasai · {currentModule.loCode}
              </span>
              <p className="text-xs text-ink-secondary leading-relaxed">
                {currentModule.loSummary}
              </p>
              <p className="text-[11px] text-ink-muted pt-1">
                Rujukan: {currentModule.evidenceAnchors.join(' · ')}
              </p>
            </div>
          </div>

          {/* Core Takeaways */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">
              Inti Materi Terverifikasi
            </h4>
            <ul className="space-y-2 prose-measure">
              {currentModule.corePoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                >
                  <Sparkles
                    className="w-4 h-4 text-accent-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* MODULE 1 INTERACTIVE: FIGO vs ACOG Table + Myth vs Fact Quiz */}
          {currentModule.id === 'm1' && (
            <div className="space-y-6 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="space-y-3">
                <h4 className="font-serif text-2xl font-bold text-ink-primary">
                  Kartu Rujukan Transparan: FIGO 2018 vs ACOG 2015
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
                    <thead>
                      <tr className="border-b border-[rgba(94,33,43,0.14)] text-ink-muted text-xs">
                        <th className="py-2.5 pr-3 font-bold">Parameter</th>
                        <th className="py-2.5 px-3 font-bold">FIGO 2018 (Global)</th>
                        <th className="py-2.5 px-3 font-bold">ACOG 2015 (Dewasa)</th>
                        <th className="py-2.5 pl-3 font-bold">Makna Praktis</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(94,33,43,0.1)]">
                      <tr>
                        <td className="py-3 pr-3 font-bold text-ink-primary">Frekuensi (Panjang Siklus)</td>
                        <td className="py-3 px-3 tabular-nums font-semibold text-accent-sageText">24–38 hari</td>
                        <td className="py-3 px-3 tabular-nums text-ink-secondary">21–35 hari (remaja 21–45)</td>
                        <td className="py-3 pl-3 text-ink-secondary">Siklus 36–38 hari yang teratur masih normal di FIGO.</td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-3 font-bold text-ink-primary">Durasi Perdarahan</td>
                        <td className="py-3 px-3 tabular-nums font-semibold text-accent-sageText">≤ 8 hari</td>
                        <td className="py-3 px-3 tabular-nums text-ink-secondary">&gt; 7 hari perlu evaluasi</td>
                        <td className="py-3 pl-3 text-ink-secondary">Darah &gt; 8 hari termasuk berkepanjangan (AUB).</td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-3 font-bold text-ink-primary">Keteraturan (Selisih)</td>
                        <td className="py-3 px-3 tabular-nums font-semibold text-accent-sageText">≤ 7 hr (26–41 th) · ≤ 9 hr (18–25 / 42–45)</td>
                        <td className="py-3 px-3 text-ink-secondary">Evaluasi bila jeda ≥ 90 hari</td>
                        <td className="py-3 pl-3 text-ink-secondary">Maju-mundur 3–5 hari antar bulan umumnya wajar.</td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-3 font-bold text-ink-primary">Volume Aliran</td>
                        <td className="py-3 px-3 tabular-nums font-semibold text-accent-sageText">&lt; 80 mL / siklus</td>
                        <td className="py-3 px-3 text-ink-secondary">Evaluasi bila tembus &lt; 2 jam</td>
                        <td className="py-3 pl-3 text-ink-secondary">Fokus pada dampak harian &amp; risiko anemia.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 5-Card Myth vs Fact Quiz */}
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
                    <p className="text-xs sm:text-sm text-ink-secondary max-w-lg mx-auto">
                      Lanjutkan dengan memilih 1 keputusan di bawah, lalu praktik membaca 6 studi kasus nyata di Modul 2.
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
                        className="pressable min-h-[40px] px-4 py-2 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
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
            </div>
          )}

          {/* MODULE 2 INTERACTIVE: 6 Real Anonymized Case Studies */}
          {currentModule.id === 'm2' && (
            <div className="space-y-5 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-ink-primary">
                    Latihan M2 · Tebak 6 Kasus Siklus Nyata
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
                    Coba nilai tiap pola cerita (tanpa nama asli): masih normal, perlu diamati dulu, atau sebaiknya periksa ke dokter?
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-subtle text-xs font-bold text-ink-primary tabular-nums">
                  {Object.keys(learning.caseAnswers).length}/{CASE_STUDIES_M2.length} kasus dinilai
                </span>
              </div>

              <div className="space-y-4">
                {CASE_STUDIES_M2.map((cs) => {
                  const picked = learning.caseAnswers[cs.id];
                  const isCorrect = picked === cs.correctLevel;
                  return (
                    <article
                      key={cs.id}
                      className="surface-tinted rounded-[14px] p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h5 className="font-serif text-xl font-bold text-ink-primary">
                          {cs.title}
                        </h5>
                        {picked && (
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                              isCorrect
                                ? 'bg-accent-sage text-accent-sageText'
                                : 'bg-status-amberBg text-status-amberText'
                            }`}
                          >
                            {isCorrect ? 'Klasifikasi Tepat' : 'Tinjau Kembali'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-ink-muted">{cs.profile}</p>
                      <p className="text-sm font-medium text-ink-primary leading-relaxed">
                        {cs.pattern}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {(
                          [
                            { id: 'normal', label: 'Dalam Rentang' },
                            { id: 'observe', label: 'Perlu Observasi' },
                            { id: 'evaluate', label: 'Perlu Evaluasi Medis' },
                          ] as const
                        ).map((opt) => {
                          const active = picked === opt.id;
                          const showRight = Boolean(picked) && opt.id === cs.correctLevel;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => onAnswerCaseStudy(cs.id, opt.id)}
                              aria-pressed={active}
                              className={`pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-xs font-semibold ${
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

                      {picked && (
                        <p className="text-xs sm:text-sm text-ink-secondary bg-surface-elevated rounded-[10px] p-3.5 border border-[rgba(94,33,43,0.1)] leading-relaxed panel-enter">
                          <strong className="text-ink-primary">Penjelasan:</strong>{' '}
                          {cs.explanation}{' '}
                          <span className="text-ink-muted">({cs.source})</span>
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* MODULE 3 INTERACTIVE: Red Flag Checklist + Decision Scenarios */}
          {currentModule.id === 'm3' && (
            <div className="space-y-6 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif text-2xl font-bold text-ink-primary">
                    Daftar Tanda Bahaya Satu Halaman
                  </h4>
                  <button
                    type="button"
                    onClick={onOpenCareTab}
                    className="pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Isi Kartu Konsultasi Pribadi</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {RED_FLAG_LIST.map((rf) => (
                    <div
                      key={rf.id}
                      className="rounded-[12px] p-4 bg-status-alertBg/70 border border-[rgba(140,29,46,0.22)] space-y-1.5"
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle
                          className="w-4 h-4 text-status-alertText shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-bold text-status-alertText">
                            {rf.title}
                          </p>
                          <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
                            {rf.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-serif text-2xl font-bold text-ink-primary">
                  Latihan M3 · Kalau Ini Terjadi, Apa Langkahmu?
                </h4>
                {RED_FLAG_SCENARIOS_M3.map((sc, idx) => {
                  const chosenOptId = learning.redFlagScenarioAnswers[sc.id];
                  const chosenOpt = sc.options.find((o) => o.id === chosenOptId);
                  return (
                    <div
                      key={sc.id}
                      className="surface-tinted rounded-[14px] p-4 sm:p-5 space-y-3"
                    >
                      <p className="text-xs font-bold text-accent-primary">
                        Skenario {idx + 1}
                      </p>
                      <p className="text-sm font-semibold text-ink-primary leading-relaxed prose-measure">
                        {sc.situation}
                      </p>
                      <div className="space-y-2">
                        {sc.options.map((opt) => {
                          const isSelected = chosenOptId === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => onAnswerRedFlagScenario(sc.id, opt.id)}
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
                      {chosenOpt && (
                        <p className="text-xs sm:text-sm text-ink-secondary bg-surface-elevated rounded-[10px] p-3 border border-[rgba(94,33,43,0.1)] panel-enter">
                          <strong className="text-ink-primary">Umpan Balik:</strong>{' '}
                          {chosenOpt.feedback}{' '}
                          <span className="text-ink-muted">({sc.source})</span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* MODULE 4 INTERACTIVE: 7-Day Indonesian Local Meal & Energy Planner */}
          {currentModule.id === 'm4' && (
            <div className="space-y-5 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-ink-primary inline-flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                    <span>Latihan M4 · Rencana Makan Bahan Lokal &amp; Gerak 7 Hari</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
                    Ubah saja menunya ikut masakan yang biasa ada di rumah atau warung dekatmu. Semua perubahan otomatis tersimpan.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {learning.mealPlan.map((dayItem, idx) => (
                  <div
                    key={dayItem.day}
                    className="surface-tinted rounded-[12px] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-lg font-bold text-ink-primary">
                        {dayItem.day}
                      </span>
                      <span className="text-[11px] font-semibold text-accent-sageText bg-accent-sage px-2.5 py-0.5 rounded-full">
                        {dayItem.focus}
                      </span>
                    </div>

                    <div>
                      <label
                        htmlFor={`meal-${idx}`}
                        className="block text-[11px] font-bold text-ink-muted mb-1"
                      >
                        Menu Gizi Seimbang Lokal
                      </label>
                      <textarea
                        id={`meal-${idx}`}
                        rows={2}
                        value={dayItem.localMenu}
                        onChange={(e) => {
                          const next = learning.mealPlan.map((m, i) =>
                            i === idx ? { ...m, localMenu: e.target.value } : m
                          );
                          onUpdateMealPlan(next);
                        }}
                        className="w-full px-3 py-2 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.16)] text-xs text-ink-primary leading-relaxed"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`move-${idx}`}
                        className="block text-[11px] font-bold text-ink-muted mb-1"
                      >
                        Gerak &amp; Istirahat (Sesuai Energi Personal)
                      </label>
                      <input
                        id={`move-${idx}`}
                        type="text"
                        value={dayItem.movementNote}
                        onChange={(e) => {
                          const next = learning.mealPlan.map((m, i) =>
                            i === idx ? { ...m, movementNote: e.target.value } : m
                          );
                          onUpdateMealPlan(next);
                        }}
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.16)] text-xs text-ink-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MODULE 5 INTERACTIVE: 3-Sentence Conversation Script Builder (LO8) */}
          {currentModule.id === 'm5' && (
            <div className="space-y-5 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-ink-primary inline-flex items-center gap-2">
                    <HeartHandshake className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                    <span>Latihan M5 · Siapkan 3 Kalimat Pembuka Obrolan</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
                    Pilih mau cerita ke siapa, lalu sesuaikan kalimatnya dengan gaya bicaramu sendiri biar nggak canggung waktu mulai ngobrol.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyScript}
                  className="pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copiedScript ? 'Tersalin!' : 'Salin 3 Kalimat'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'nakes', label: 'Untuk Dokter / Bidan' },
                    { id: 'pasangan', label: 'Untuk Pasangan' },
                    { id: 'keluarga', label: 'Untuk Keluarga / Orang Tua' },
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
                    Kalimat 1 · Pembuka Hangat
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
                    Kalimat 2 · Konteks / Pola yang Dirasakan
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
                    Kalimat 3 · Permintaan Dukungan / Pertanyaan Spesifik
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

          {/* MODULE 6 INTERACTIVE: Private Life-Stage Tracks */}
          {currentModule.id === 'm6' && (
            <div className="space-y-5 pt-4 border-t border-[rgba(94,33,43,0.12)]">
              <div className="rounded-[12px] p-4 bg-accent-blush/55 border border-[rgba(94,33,43,0.18)] flex items-start gap-3">
                <Lock className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  <strong className="text-ink-primary">Jalur Opsional &amp; Ruang Belajar Privat:</strong>{' '}
                  Topik KB, fertilitas, seksualitas, usia 40-an, dan kondisi spesifik (PMOS/kista) dipisahkan dari grup besar agar kamu bisa mempelajarinya dengan tenang tanpa rasa canggung.
                </p>
              </div>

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
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(94,33,43,0.12)]">
                  <h4 className="font-serif text-2xl font-bold text-ink-primary">
                    {selectedTrackData.title}
                  </h4>
                  <span className="text-xs font-bold text-accent-sageText bg-accent-sage px-3 py-1 rounded-full">
                    {selectedTrackData.speaker}
                  </span>
                </div>

                <div className="space-y-3">
                  {selectedTrackData.highlights.map((hl) => (
                    <div
                      key={hl.heading}
                      className="bg-surface-elevated rounded-[12px] p-4 border border-[rgba(94,33,43,0.12)] space-y-1"
                    >
                      <h5 className="text-sm font-bold text-ink-primary">{hl.heading}</h5>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed prose-measure">
                        {hl.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 space-y-2.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-ink-primary">
                    Daftar Pertanyaan Siap Pakai untuk Bidan / Dokter SpOG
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
                          <span>Salin ke Kartu Konsultasi</span>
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
