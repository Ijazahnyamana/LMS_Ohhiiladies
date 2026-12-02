/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { BrandMark } from './components/BrandMark';
import { CareReferralView } from './components/CareReferralView';
import { HeaderNav } from './components/HeaderNav';
import { CurriculumSectionId, ModulesView } from './components/ModulesView';
import { AmbientBackdrop } from './components/motion/AmbientBackdrop';
import { emitSparkle, SparkleOverlay } from './components/motion/SparkleEngine';
import { RhythmView } from './components/RhythmView';
import { SafeSpaceView } from './components/SafeSpaceView';
import { SettingsModal } from './components/SettingsModal';
import {
  DEFAULT_APP_STATE,
  QUIZ_ITEMS,
  TODAY_STR,
} from './data/cycleData';
import { FACT_CHECK_CLAIMS } from './data/curriculumData';
import {
  AnonymousQuestion,
  AppState,
  ClinicalStatusLevel,
  ConsultationCardData,
  ConversationScript,
  CycleRecord,
  CycleSettings,
  DailyLog,
  DecisionAction,
  HabitPlanState,
  MainTabId,
  MealPlanDay,
  OnboardingState,
  PhaseKey,
  ReactionPollEntry,
} from './types/lms';
import {
  calculateCycleStatus,
  computeCycleLengthsFromHistory,
  evaluateCyclePattern,
  formatDateID,
  getFiqhNode,
  getSortedCycleHistory,
  toggleSymptomList,
} from './utils/cycleLogic';

const STORAGE_KEY = 'in_her_cycle_state_v3';
const LEGACY_KEYS = ['in_her_cycle_state_v2', 'in_her_cycle_state_v1'];

interface ToastItem {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  closing?: boolean;
}

function normalizeSymptoms(symptoms: unknown): string[] {
  if (!Array.isArray(symptoms)) return [];
  return symptoms
    .filter((s): s is string => typeof s === 'string')
    .map((s) => {
      if (s === 'Fit & Nyaman' || s === 'Tubuh Bugar') return 'Tubuh Nyaman';
      if (s === 'Bloating') return 'Kembung (Bloating)';
      return s;
    });
}

function loadInitialState(): AppState {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      LEGACY_KEYS.map((k) => window.localStorage.getItem(k)).find(Boolean);
    if (!raw) return DEFAULT_APP_STATE;

    const parsed = JSON.parse(raw) as Partial<AppState>;
    const normalizedLogs: AppState['logs'] = {};
    if (parsed.logs && typeof parsed.logs === 'object') {
      for (const [dateKey, entry] of Object.entries(parsed.logs)) {
        if (entry && typeof entry === 'object') {
          normalizedLogs[dateKey] = {
            mood: typeof entry.mood === 'string' ? entry.mood : null,
            symptoms: normalizeSymptoms(entry.symptoms),
            flow: entry.flow || 'none',
            sleepHours:
              typeof entry.sleepHours === 'number' ? entry.sleepHours : null,
            stressLevel: entry.stressLevel || null,
            notes: typeof entry.notes === 'string' ? entry.notes : undefined,
            time: typeof entry.time === 'string' ? entry.time : null,
          };
        }
      }
    }

    const cycleHistory =
      Array.isArray(parsed.cycleHistory) && parsed.cycleHistory.length > 0
        ? parsed.cycleHistory
        : DEFAULT_APP_STATE.cycleHistory;

    return {
      userName: parsed.userName || DEFAULT_APP_STATE.userName,
      ageGroup: parsed.ageGroup || DEFAULT_APP_STATE.ageGroup,
      lastPeriodStart:
        parsed.lastPeriodStart || DEFAULT_APP_STATE.lastPeriodStart,
      periodDuration:
        typeof parsed.periodDuration === 'number'
          ? parsed.periodDuration
          : DEFAULT_APP_STATE.periodDuration,
      cycleLength:
        typeof parsed.cycleLength === 'number'
          ? parsed.cycleLength
          : DEFAULT_APP_STATE.cycleLength,
      cycleHistory,
      logs:
        Object.keys(normalizedLogs).length > 0
          ? normalizedLogs
          : DEFAULT_APP_STATE.logs,
      selectedCalendarDate:
        parsed.selectedCalendarDate || DEFAULT_APP_STATE.selectedCalendarDate,
      onboarding: {
        ...DEFAULT_APP_STATE.onboarding,
        ...(parsed.onboarding || {}),
      },
      assessment: {
        ...DEFAULT_APP_STATE.assessment,
        ...(parsed.assessment || {}),
      },
      learning: {
        ...DEFAULT_APP_STATE.learning,
        ...(parsed.learning || {}),
        mealPlan:
          Array.isArray(parsed.learning?.mealPlan) &&
          parsed.learning.mealPlan.length === 7
            ? parsed.learning.mealPlan
            : DEFAULT_APP_STATE.learning.mealPlan,
        script: {
          ...DEFAULT_APP_STATE.learning.script,
          ...(parsed.learning?.script || {}),
        },
      },
      consultationCard: {
        ...DEFAULT_APP_STATE.consultationCard,
        ...(parsed.consultationCard || {}),
      },
      anonymousQuestions: Array.isArray(parsed.anonymousQuestions)
        ? parsed.anonymousQuestions
        : DEFAULT_APP_STATE.anonymousQuestions,
      habitPlan: {
        ...DEFAULT_APP_STATE.habitPlan,
        ...(parsed.habitPlan || {}),
      },
      reactionPolls: Array.isArray(parsed.reactionPolls)
        ? parsed.reactionPolls
        : DEFAULT_APP_STATE.reactionPolls,
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

function getCurrentTimeHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<MainTabId>('rhythm');
  const [curriculumFocusSection, setCurriculumFocusSection] =
    useState<CurriculumSectionId>('m1');
  const [curriculumNavNonce, setCurriculumNavNonce] = useState(0);
  const [previewPhaseKey, setPreviewPhaseKey] = useState<PhaseKey | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch {
      // Ignore storage quota errors
    }
  }, [appState]);

  const pattern = useMemo(
    () =>
      evaluateCyclePattern(
        appState.cycleHistory,
        appState,
        appState.logs,
        TODAY_STR
      ),
    [appState]
  );

  const dismissToast = (id: number) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, closing: true } : t))
    );
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 240);
  };

  const showToast = (
    message: string,
    options?: { actionLabel?: string; onAction?: () => void }
  ) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [
      ...prev.slice(-2),
      {
        id,
        message,
        actionLabel: options?.actionLabel,
        onAction: options?.onAction,
      },
    ]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 4400);
  };

  const navigateToCurriculumSection = (section: CurriculumSectionId) => {
    setCurriculumFocusSection(section);
    setCurriculumNavNonce((n) => n + 1);
    setActiveTab('curriculum');
  };

  const handleLogPeriodStartToday = () => {
    const previousPeriodStart = appState.lastPeriodStart;
    const previousHistory = appState.cycleHistory;
    const previousSelectedDate = appState.selectedCalendarDate;

    setAppState((prev) => {
      const alreadyExists = prev.cycleHistory.some(
        (r) => r.startDate === TODAY_STR
      );
      const nextHistory = alreadyExists
        ? prev.cycleHistory
        : [
            ...prev.cycleHistory,
            {
              id: `cyc-${Date.now()}`,
              startDate: TODAY_STR,
              periodDuration: prev.periodDuration,
              notes: 'Dicatat mulai hari ini.',
            },
          ];
      const lengths = computeCycleLengthsFromHistory(nextHistory);
      const avgLen =
        lengths.length > 0
          ? Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length)
          : prev.cycleLength;

      return {
        ...prev,
        lastPeriodStart: TODAY_STR,
        cycleLength: avgLen,
        cycleHistory: nextHistory,
        selectedCalendarDate: TODAY_STR,
      };
    });
    setPreviewPhaseKey(null);

    showToast('Hari ke-1 haid dicatat hari ini dan masuk ke riwayat siklusmu.', {
      actionLabel: 'Batalkan',
      onAction: () => {
        setAppState((prev) => ({
          ...prev,
          lastPeriodStart: previousPeriodStart,
          cycleHistory: previousHistory,
          selectedCalendarDate: previousSelectedDate,
        }));
        showToast('Tanggal awal siklus dikembalikan seperti sebelumnya.');
      },
    });
  };

  const handleAddCycleRecord = (record: Omit<CycleRecord, 'id'>) => {
    setAppState((prev) => {
      const nextHistory = getSortedCycleHistory([
        ...prev.cycleHistory,
        { ...record, id: `cyc-${Date.now()}` },
      ]);
      const latest = nextHistory[nextHistory.length - 1];
      const lengths = computeCycleLengthsFromHistory(nextHistory);
      const avgLen =
        lengths.length > 0
          ? Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length)
          : prev.cycleLength;

      return {
        ...prev,
        cycleHistory: nextHistory,
        lastPeriodStart: latest.startDate,
        periodDuration: latest.periodDuration,
        cycleLength: avgLen,
      };
    });
    showToast(`Riwayat siklus ${formatDateID(record.startDate)} ditambahkan.`);
  };

  const handleDeleteCycleRecord = (id: string) => {
    setAppState((prev) => {
      const filtered = getSortedCycleHistory(
        prev.cycleHistory.filter((r) => r.id !== id)
      );
      if (filtered.length === 0) return prev;
      const latest = filtered[filtered.length - 1];
      const lengths = computeCycleLengthsFromHistory(filtered);
      const avgLen =
        lengths.length > 0
          ? Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length)
          : prev.cycleLength;
      return {
        ...prev,
        cycleHistory: filtered,
        lastPeriodStart: latest.startDate,
        periodDuration: latest.periodDuration,
        cycleLength: avgLen,
      };
    });
    showToast('Catatan siklus dihapus dari riwayat.');
  };

  const handleSelectDateMood = (dateStr: string, mood: string) => {
    const timeStr = getCurrentTimeHHMM();
    setAppState((prev) => {
      const existing = prev.logs[dateStr] ?? {
        mood: null,
        symptoms: [],
        flow: 'none' as const,
        time: null,
      };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [dateStr]: { ...existing, mood, time: timeStr },
        },
      };
    });
  };

  const handleSelectDateFlow = (
    dateStr: string,
    flow: NonNullable<DailyLog['flow']>
  ) => {
    const timeStr = getCurrentTimeHHMM();
    setAppState((prev) => {
      const existing = prev.logs[dateStr] ?? {
        mood: null,
        symptoms: [],
        flow: 'none' as const,
        time: null,
      };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [dateStr]: { ...existing, flow, time: timeStr },
        },
      };
    });
  };

  const handleToggleDateSymptom = (dateStr: string, symptom: string) => {
    const timeStr = getCurrentTimeHHMM();
    setAppState((prev) => {
      const existing = prev.logs[dateStr] ?? {
        mood: null,
        symptoms: [],
        flow: 'none' as const,
        time: null,
      };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [dateStr]: {
            ...existing,
            symptoms: toggleSymptomList(existing.symptoms, symptom),
            time: timeStr,
          },
        },
      };
    });
  };

  const handleQuickLogDate = (dateStr: string) => {
    const status = calculateCycleStatus(dateStr, appState);
    const defaultMood =
      status.phaseKey === 'menstrual'
        ? 'Lelah'
        : status.phaseKey === 'ovulatory'
          ? 'Berenergi'
          : 'Tenang';
    const defaultSymptoms =
      status.phaseKey === 'menstrual' ? ['Kram Perut'] : ['Tubuh Nyaman'];
    const timeStr = getCurrentTimeHHMM();

    setAppState((prev) => ({
      ...prev,
      logs: {
        ...prev.logs,
        [dateStr]: {
          mood: defaultMood,
          symptoms: defaultSymptoms,
          flow: status.phaseKey === 'menstrual' ? 'medium' : 'none',
          time: timeStr,
        },
      },
    }));

    showToast(`Catatan check-in ditambahkan untuk ${formatDateID(dateStr)}.`);
  };

  const handleSaveSettings = (nextSettings: CycleSettings) => {
    setAppState((prev) => {
      const sorted = getSortedCycleHistory(prev.cycleHistory);
      const updatedHistory =
        sorted.length > 0
          ? sorted.map((rec, i) =>
              i === sorted.length - 1
                ? {
                    ...rec,
                    startDate: nextSettings.lastPeriodStart,
                    periodDuration: nextSettings.periodDuration,
                  }
                : rec
            )
          : [
              {
                id: `cyc-${Date.now()}`,
                startDate: nextSettings.lastPeriodStart,
                periodDuration: nextSettings.periodDuration,
              },
            ];

      return {
        ...prev,
        ...nextSettings,
        cycleHistory: getSortedCycleHistory(updatedHistory),
      };
    });
    setPreviewPhaseKey(null);
    setIsSettingsOpen(false);
    showToast('Profil & pengaturan siklus diperbarui.');
  };

  const handleResetAllData = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      for (const k of LEGACY_KEYS) {
        window.localStorage.removeItem(k);
      }
    } catch {
      // Ignore
    }
    setAppState(DEFAULT_APP_STATE);
    setPreviewPhaseKey(null);
    showToast('Seluruh data lokal telah dikembalikan ke awal.');
  };

  const handleCompleteOnboarding = (next: OnboardingState) => {
    setAppState((prev) => ({ ...prev, onboarding: next }));
    emitSparkle('celebrate');
    showToast('Onboarding Pekan 0 selesai. Lanjutkan ke Pre-Test atau Modul 1!');
  };

  const handleSubmitAssessment = (
    mode: 'pre' | 'post',
    answers: Record<string, number>,
    score: number
  ) => {
    setAppState((prev) => ({
      ...prev,
      assessment:
        mode === 'pre'
          ? {
              ...prev.assessment,
              preTestAnswers: answers,
              preTestCompleted: true,
              preTestScore: score,
            }
          : {
              ...prev.assessment,
              postTestAnswers: answers,
              postTestCompleted: true,
              postTestScore: score,
            },
    }));
    emitSparkle('celebrate');
    showToast(
      `${mode === 'pre' ? 'Pre-Test' : 'Post-Test'} tersimpan: skor ${score}/10 (${score * 10}%).`
    );
  };

  const handleResetAssessment = (mode: 'pre' | 'post') => {
    setAppState((prev) => ({
      ...prev,
      assessment:
        mode === 'pre'
          ? {
              ...prev.assessment,
              preTestAnswers: {},
              preTestCompleted: false,
              preTestScore: null,
            }
          : {
              ...prev.assessment,
              postTestAnswers: {},
              postTestCompleted: false,
              postTestScore: null,
            },
    }));
  };

  const handleSelectModuleDecision = (
    moduleId: string,
    decision: DecisionAction
  ) => {
    setAppState((prev) => {
      const completed = prev.learning.completedModules.includes(moduleId)
        ? prev.learning.completedModules
        : [...prev.learning.completedModules, moduleId];
      return {
        ...prev,
        learning: {
          ...prev.learning,
          completedModules: completed,
          moduleDecisions: {
            ...prev.learning.moduleDecisions,
            [moduleId]: decision,
          },
        },
      };
    });
    const decisionText =
      decision === 'periksa'
        ? 'Periksa — buka Kartu Konsultasi kapan pun kamu siap'
        : decision === 'ubah'
          ? 'Ubah Kebiasaan'
          : 'Amati';
    showToast(`Keputusan tersimpan: ${decisionText}.`);
  };

  // M1 Myth vs Fact quiz handlers
  const handleSubmitQuizAnswer = (userChoseFact: boolean) => {
    setAppState((prev) => {
      if (prev.learning.quizAnsweredCurrent) return prev;
      const item = QUIZ_ITEMS[prev.learning.quizIndex];
      const isCorrect = userChoseFact === item.isFact;
      return {
        ...prev,
        learning: {
          ...prev.learning,
          quizAnsweredCurrent: true,
          quizLastChoiceWasFact: userChoseFact,
          quizScore: isCorrect
            ? prev.learning.quizScore + 1
            : prev.learning.quizScore,
        },
      };
    });
  };

  const handleAdvanceQuiz = () => {
    const isLast = appState.learning.quizIndex >= QUIZ_ITEMS.length - 1;
    setAppState((prev) => {
      if (prev.learning.quizIndex < QUIZ_ITEMS.length - 1) {
        return {
          ...prev,
          learning: {
            ...prev.learning,
            quizIndex: prev.learning.quizIndex + 1,
            quizAnsweredCurrent: false,
            quizLastChoiceWasFact: null,
          },
        };
      }
      return {
        ...prev,
        learning: {
          ...prev.learning,
          quizCompleted: true,
        },
      };
    });
    if (isLast) {
      emitSparkle('celebrate');
      showToast('Kuis M1 Know Your Normal selesai!');
    }
  };

  const handleRestartQuiz = () => {
    setAppState((prev) => ({
      ...prev,
      learning: {
        ...prev.learning,
        quizIndex: 0,
        quizScore: 0,
        quizAnsweredCurrent: false,
        quizLastChoiceWasFact: null,
        quizCompleted: false,
      },
    }));
  };

  const handleAnswerCaseStudy = (caseId: string, level: ClinicalStatusLevel) => {
    setAppState((prev) => ({
      ...prev,
      learning: {
        ...prev.learning,
        caseAnswers: { ...prev.learning.caseAnswers, [caseId]: level },
      },
    }));
  };

  const handleAnswerRedFlagScenario = (
    scenarioId: string,
    optionId: string
  ) => {
    setAppState((prev) => ({
      ...prev,
      learning: {
        ...prev.learning,
        redFlagScenarioAnswers: {
          ...prev.learning.redFlagScenarioAnswers,
          [scenarioId]: optionId,
        },
      },
    }));
  };

  const handleUpdateMealPlan = (nextPlan: MealPlanDay[]) => {
    setAppState((prev) => ({
      ...prev,
      learning: { ...prev.learning, mealPlan: nextPlan },
    }));
  };

  const handleUpdateScript = (nextScript: ConversationScript) => {
    setAppState((prev) => ({
      ...prev,
      learning: { ...prev.learning, script: nextScript },
    }));
  };

  const handleSelectLifeStageTrack = (
    trackId: 'track-a' | 'track-b' | 'track-c'
  ) => {
    setAppState((prev) => ({
      ...prev,
      learning: { ...prev.learning, selectedLifeStageTrack: trackId },
    }));
  };

  const handleAddQuestionToConsultCard = (questionText: string) => {
    setAppState((prev) => {
      const q = [...prev.consultationCard.questions] as [string, string, string];
      if (!q.includes(questionText)) {
        q[2] = questionText;
      }
      return {
        ...prev,
        consultationCard: { ...prev.consultationCard, questions: q },
      };
    });
    showToast('Pertanyaan disalin ke Kartu Konsultasi Pribadi.', {
      actionLabel: 'Lihat Kartu',
      onAction: () => setActiveTab('care'),
    });
  };

  const handleAnswerFactCheck = (claimId: string, verdict: string) => {
    setAppState((prev) => {
      const nextAnswers = {
        ...prev.learning.factCheckAnswers,
        [claimId]: verdict,
      };
      const allDone =
        Object.keys(nextAnswers).length >= FACT_CHECK_CLAIMS.length;
      const completedModules =
        allDone && !prev.learning.completedModules.includes('factcheck')
          ? [...prev.learning.completedModules, 'factcheck']
          : prev.learning.completedModules;
      return {
        ...prev,
        learning: {
          ...prev.learning,
          factCheckAnswers: nextAnswers,
          completedModules,
        },
      };
    });
  };

  const handleSelectFiqhOption = (nextKey: string) => {
    const nextNode = getFiqhNode(nextKey);
    setAppState((prev) => ({
      ...prev,
      learning: {
        ...prev.learning,
        fiqhHistory: [...prev.learning.fiqhHistory, nextKey],
        fiqhCompleted: prev.learning.fiqhCompleted || Boolean(nextNode.isResult),
      },
    }));
  };

  const handleStepBackFiqh = () => {
    setAppState((prev) => ({
      ...prev,
      learning: {
        ...prev.learning,
        fiqhHistory:
          prev.learning.fiqhHistory.length > 1
            ? prev.learning.fiqhHistory.slice(0, -1)
            : prev.learning.fiqhHistory,
      },
    }));
  };

  const handleResetFiqh = () => {
    setAppState((prev) => ({
      ...prev,
      learning: { ...prev.learning, fiqhHistory: ['start'] },
    }));
  };

  const handleUpdateConsultationCard = (next: ConsultationCardData) => {
    setAppState((prev) => ({ ...prev, consultationCard: next }));
  };

  const handleSubmitAnonymousQuestion = (
    payload: Omit<AnonymousQuestion, 'id' | 'createdAt' | 'status'>
  ) => {
    const newItem: AnonymousQuestion = {
      ...payload,
      id: `aq-${Date.now()}`,
      createdAt: TODAY_STR,
      status:
        payload.triggeredRedFlags.length > 0 ? 'eskalasi-klinis' : 'antrean',
    };
    setAppState((prev) => ({
      ...prev,
      anonymousQuestions: [newItem, ...prev.anonymousQuestions],
    }));
    showToast(
      payload.triggeredRedFlags.length > 0
        ? 'Terdeteksi tanda bahaya — pertanyaan masuk jalur eskalasi klinis privat.'
        : 'Pertanyaan anonim berhasil masuk antrean.'
    );
  };

  const handleUpdateHabitPlan = (next: HabitPlanState) => {
    setAppState((prev) => ({ ...prev, habitPlan: next }));
  };

  const handleSubmitReactionPoll = (entry: ReactionPollEntry) => {
    setAppState((prev) => ({
      ...prev,
      reactionPolls: [entry, ...prev.reactionPolls],
    }));
    showToast('Terima kasih! Umpan balik reaksimu telah tercatat.');
  };

  return (
    <div className="relative min-h-[100dvh] flex flex-col">
      {/* Ambient floating sage-blush glows + desktop pointer light + sparkle bursts */}
      <AmbientBackdrop />
      <SparkleOverlay />

      {/* Live Toast Region (Sonner-calibrated CSS transitions + symmetric bottom enter/exit) */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="no-print fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:w-96 z-50 pointer-events-none flex flex-col gap-2"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            data-closing={Boolean(toast.closing)}
            className="toast-item pointer-events-auto bg-ink-primary text-[#FFFDFC] px-4 py-3 rounded-[14px] border border-white/15 text-xs sm:text-sm flex items-center justify-between gap-3"
          >
            <span>{toast.message}</span>
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.();
                  dismissToast(toast.id);
                }}
                className="pressable min-h-[34px] px-3 py-1 rounded-[10px] bg-accent-blush text-ink-primary font-bold text-xs shrink-0 hover:bg-white"
              >
                {toast.actionLabel}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Header + 4-Tab Navigation */}
      <HeaderNav
        userName={appState.userName}
        activeTab={activeTab}
        track={appState.onboarding.track}
        hasRedFlags={pattern.activeRedFlags.length > 0}
        onSelectTab={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 pb-28 md:pb-12">
        {activeTab === 'rhythm' && (
          <RhythmView
            appState={appState}
            pattern={pattern}
            previewPhaseKey={previewPhaseKey}
            onPreviewPhase={setPreviewPhaseKey}
            onLogPeriodStartToday={handleLogPeriodStartToday}
            onSelectMood={handleSelectDateMood}
            onSelectFlow={handleSelectDateFlow}
            onToggleSymptom={handleToggleDateSymptom}
            onSelectCalendarDate={(dateStr) =>
              setAppState((prev) => ({
                ...prev,
                selectedCalendarDate: dateStr,
              }))
            }
            onQuickLogDate={handleQuickLogDate}
            onAddCycleRecord={handleAddCycleRecord}
            onDeleteCycleRecord={handleDeleteCycleRecord}
            onCompleteOnboarding={handleCompleteOnboarding}
            onOpenCareTab={() => setActiveTab('care')}
            onOpenCurriculumTab={() => setActiveTab('curriculum')}
            onGoToPreTest={() => navigateToCurriculumSection('prepost')}
          />
        )}

        {activeTab === 'curriculum' && (
          <ModulesView
            key={`${curriculumFocusSection}-${curriculumNavNonce}`}
            initialSection={curriculumFocusSection}
            assessment={appState.assessment}
            learning={appState.learning}
            onSubmitAssessment={handleSubmitAssessment}
            onResetAssessment={handleResetAssessment}
            onSelectModuleDecision={handleSelectModuleDecision}
            onSubmitQuizAnswer={handleSubmitQuizAnswer}
            onAdvanceQuiz={handleAdvanceQuiz}
            onRestartQuiz={handleRestartQuiz}
            onAnswerCaseStudy={handleAnswerCaseStudy}
            onAnswerRedFlagScenario={handleAnswerRedFlagScenario}
            onUpdateMealPlan={handleUpdateMealPlan}
            onUpdateScript={handleUpdateScript}
            onSelectLifeStageTrack={handleSelectLifeStageTrack}
            onAddQuestionToConsultCard={handleAddQuestionToConsultCard}
            onAnswerFactCheck={handleAnswerFactCheck}
            onSelectFiqhOption={handleSelectFiqhOption}
            onStepBackFiqh={handleStepBackFiqh}
            onResetFiqh={handleResetFiqh}
            onOpenCareTab={() => setActiveTab('care')}
          />
        )}

        {activeTab === 'care' && (
          <CareReferralView
            appState={appState}
            pattern={pattern}
            onUpdateCard={handleUpdateConsultationCard}
          />
        )}

        {activeTab === 'community' && (
          <SafeSpaceView
            appState={appState}
            onSubmitQuestion={handleSubmitAnonymousQuestion}
            onUpdateHabitPlan={handleUpdateHabitPlan}
            onSubmitReactionPoll={handleSubmitReactionPoll}
            onOpenCareTab={() => setActiveTab('care')}
          />
        )}

        <footer className="no-print mt-12 pt-6 border-t border-[rgba(94,33,43,0.13)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-[14px] bg-surface-elevated border border-[rgba(94,33,43,0.12)] overflow-hidden flex items-center justify-center shrink-0">
              <BrandMark variant="full" alt="Logo Ladies & Gentlewomen" />
            </div>
            <div>
              <p className="font-serif text-base font-bold text-ink-primary">
                Ladies &amp; Gentlewomen · In Her Cycle: Know Your Own Normal
              </p>
              <p className="text-xs text-ink-muted">
                Mamayu Hayuning Pribadi · Sasama · Bhawana · Edukasi Non-Diagnostik Berbasis Bukti
              </p>
            </div>
          </div>
          <p className="text-xs font-medium text-ink-muted">
            @oh.hiiladies · Rujukan FIGO 2018 &amp; ACOG 2015
          </p>
        </footer>
      </main>

      <SettingsModal
        isOpen={isSettingsOpen}
        initialSettings={{
          userName: appState.userName,
          ageGroup: appState.ageGroup,
          lastPeriodStart: appState.lastPeriodStart,
          periodDuration: appState.periodDuration,
          cycleLength: appState.cycleLength,
        }}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveSettings}
        onResetAllData={handleResetAllData}
      />
    </div>
  );
}
