export type PhaseKey = 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';

export type AgeGroup = '18-25' | '26-41' | '42-45';

export type LearningTrack = 'dasar' | 'pendalaman';

export type AudienceFocus =
  | 'pembaca-siklus'
  | 'gaya-hidup'
  | 'fase-hidup'
  | 'jadwal-padat';

export type MainTabId = 'rhythm' | 'curriculum' | 'care' | 'community';

export type DecisionAction = 'amati' | 'ubah' | 'periksa';

export type ClinicalStatusLevel = 'normal' | 'observe' | 'evaluate';

export interface CycleRecord {
  id: string;
  startDate: string; // YYYY-MM-DD (HPHT)
  periodDuration: number; // days of bleeding
  notes?: string;
}

export interface DailyLog {
  mood: string | null;
  symptoms: string[];
  flow?: 'none' | 'spotting' | 'light' | 'medium' | 'heavy';
  sleepHours?: number | null;
  stressLevel?: 'rendah' | 'sedang' | 'tinggi' | null;
  notes?: string;
  time?: string | null;
}

export interface CycleSettings {
  userName: string;
  ageGroup: AgeGroup;
  lastPeriodStart: string; // YYYY-MM-DD (kept synced with latest CycleRecord)
  periodDuration: number;
  cycleLength: number;
}

export interface OnboardingState {
  completed: boolean;
  consentPrivacyAccepted: boolean;
  consentNonDiagnosticAccepted: boolean;
  track: LearningTrack;
  focus: AudienceFocus;
  preferredSlot: 'malam-kerja' | 'akhir-pekan' | 'rekaman';
}

export interface AssessmentState {
  preTestAnswers: Record<string, number>;
  preTestCompleted: boolean;
  preTestScore: number | null;
  postTestAnswers: Record<string, number>;
  postTestCompleted: boolean;
  postTestScore: number | null;
}

export interface MealPlanDay {
  day: string;
  focus: string;
  localMenu: string;
  movementNote: string;
}

export interface ConversationScript {
  recipient: 'pasangan' | 'keluarga' | 'nakes';
  opener: string;
  context: string;
  ask: string;
}

export interface ConsultationCardData {
  mainConcern: string;
  durationContext: string;
  questions: [string, string, string];
  preferredFacility: 'puskesmas-jkn' | 'bidan' | 'spog' | 'psikolog';
  companionPlan: string;
}

export interface AnonymousQuestion {
  id: string;
  weekTheme: string;
  question: string;
  isPrivate: boolean;
  createdAt: string;
  triggeredRedFlags: string[];
  status: 'antrean' | 'eskalasi-klinis' | 'dijawab-notulen';
}

export interface HabitPlanState {
  goal30Days: string;
  buddyName: string;
  checkedDays: string[]; // YYYY-MM-DD
}

export interface ReactionPollEntry {
  moduleId: string;
  clarity: number; // 1-5
  safety: number; // 1-5
  actionability: number; // 1-5
  note: string;
  submittedAt: string;
}

export interface LearningProgressState {
  completedModules: string[]; // 'm1'..'m6', 'factcheck', 'fiqh'
  moduleDecisions: Record<string, DecisionAction>;
  // M1 Myth vs Fact quiz
  quizIndex: number;
  quizScore: number;
  quizAnsweredCurrent: boolean;
  quizLastChoiceWasFact: boolean | null;
  quizCompleted: boolean;
  // M2 Case studies
  caseAnswers: Record<string, ClinicalStatusLevel>;
  // M3 Red flag scenarios
  redFlagScenarioAnswers: Record<string, string>;
  // M4 7-day local meal plan
  mealPlan: MealPlanDay[];
  // M5 Communication script
  script: ConversationScript;
  // M6 Selected life-stage track
  selectedLifeStageTrack: 'track-a' | 'track-b' | 'track-c';
  // Fact-check corner
  factCheckAnswers: Record<string, string>;
  // Optional Spiritual Fiqh simulator
  fiqhHistory: string[];
  fiqhCompleted: boolean;
}

export interface AppState extends CycleSettings {
  cycleHistory: CycleRecord[];
  logs: Record<string, DailyLog>;
  selectedCalendarDate: string;
  onboarding: OnboardingState;
  assessment: AssessmentState;
  learning: LearningProgressState;
  consultationCard: ConsultationCardData;
  anonymousQuestions: AnonymousQuestion[];
  habitPlan: HabitPlanState;
  reactionPolls: ReactionPollEntry[];
}

export interface PhaseContent {
  key: PhaseKey;
  shortName: string;
  badge: string;
  quote: string;
  summary: string;
  activity: string;
  nutrition: string;
  reflection: string;
  evidenceNote: string;
  spiritual: string;
}

export interface QuizItem {
  id: string;
  statement: string;
  isFact: boolean;
  explanation: string;
  source: string;
}

export interface AssessmentQuestion {
  id: string;
  loTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  rationale: string;
  source: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  profile: string;
  pattern: string;
  correctLevel: ClinicalStatusLevel;
  explanation: string;
  recommendedAction: DecisionAction;
  source: string;
}

export interface RedFlagScenario {
  id: string;
  situation: string;
  options: Array<{
    id: string;
    label: string;
    isBest: boolean;
    feedback: string;
  }>;
  source: string;
}

export interface FactCheckClaim {
  id: string;
  claim: string;
  context: string;
  verdict: 'terverifikasi' | 'sebagian-selaras' | 'tidak-didukung' | 'belum-terverifikasi';
  verdictLabel: string;
  criteriaBreakdown: {
    siapa: string;
    bukti: string;
    tanggal: string;
    kepentingan: string;
  };
  summary: string;
  source: string;
}

export interface SourceRegisterEntry {
  topic: string;
  claim: string;
  evidenceType: 'FS' | 'RK' | 'IS' | 'BELUM' | 'TRADISI';
  evidenceLabel: string;
  reference: string;
  reviewStatus: string;
}

export interface FiqhOption {
  title: string;
  desc: string;
  next: string;
}

export interface FiqhQuestionNode {
  isResult?: false;
  stepNumber: number;
  stepLabel: string;
  question: string;
  options: FiqhOption[];
}

export interface FiqhResultNode {
  isResult: true;
  statusBadge: string;
  statusTone: 'sage' | 'burgundy';
  headline: string;
  guidance: string[];
  clinicalNote?: string;
}

export type FiqhNode = FiqhQuestionNode | FiqhResultNode;

export interface ModuleMetadata {
  id: 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6';
  week: number;
  code: string;
  title: string;
  subtitle: string;
  speaker: string;
  duration: string;
  loCode: string;
  loSummary: string;
  keyStat: {
    figure: string;
    caption: string;
    source: string;
  };
  quickBullets: Array<{
    lead: string;
    text: string;
  }>;
  evidenceAnchors: string[];
  corePoints: string[];
  isOptional?: boolean;
  isPrivateTrack?: boolean;
}
