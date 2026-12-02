import React, { useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Lock,
  MessageSquarePlus,
  PlayCircle,
  Send,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import {
  AnonymousQuestion,
  AppState,
  HabitPlanState,
  ReactionPollEntry,
} from '../types/lms';
import {
  GOVERNANCE_PRINCIPLES,
  LIVE_SESSIONS_SCHEDULE,
  WEEKLY_THEMES,
} from '../data/communityData';
import { MODULES_CATALOG } from '../data/curriculumData';
import { offsetDateStr, TODAY_STR } from '../data/cycleData';
import { detectRedFlagKeywords, formatDateID } from '../utils/cycleLogic';
import { RevealSection } from './motion/RevealSection';
import { emitSparkleFromEvent } from './motion/SparkleEngine';

interface SafeSpaceViewProps {
  appState: AppState;
  onSubmitQuestion: (q: Omit<AnonymousQuestion, 'id' | 'createdAt' | 'status'>) => void;
  onUpdateHabitPlan: (next: HabitPlanState) => void;
  onSubmitReactionPoll: (entry: ReactionPollEntry) => void;
  onOpenCareTab: () => void;
}

export function SafeSpaceView({
  appState,
  onSubmitQuestion,
  onUpdateHabitPlan,
  onSubmitReactionPoll,
  onOpenCareTab,
}: SafeSpaceViewProps) {
  // Anonymous Question form state
  const [weekTheme, setWeekTheme] = useState(WEEKLY_THEMES[0]);
  const [questionText, setQuestionText] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);
  const [lastEscalation, setLastEscalation] = useState<string[] | null>(null);

  // Reaction Poll (Level 1 Evaluation)
  const [pollModule, setPollModule] = useState('m1');
  const [clarity, setClarity] = useState(5);
  const [safety, setSafety] = useState(5);
  const [actionability, setActionability] = useState(5);
  const [pollNote, setPollNote] = useState('');

  const liveDetectedFlags = detectRedFlagKeywords(questionText);

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = questionText.trim();
    if (trimmed.length < 8) return;

    const flags = detectRedFlagKeywords(trimmed);
    onSubmitQuestion({
      weekTheme,
      question: trimmed,
      isPrivate: isPrivate || flags.length > 0,
      triggeredRedFlags: flags,
    });
    setLastEscalation(flags.length > 0 ? flags : null);
    setQuestionText('');
  };

  // Rolling 7 days for Habit Check-in
  const last7Days = Array.from({ length: 7 }, (_, i) =>
    offsetDateStr(TODAY_STR, i - 6)
  );

  const toggleHabitDay = (dateStr: string) => {
    const exists = appState.habitPlan.checkedDays.includes(dateStr);
    const nextDays = exists
      ? appState.habitPlan.checkedDays.filter((d) => d !== dateStr)
      : [...appState.habitPlan.checkedDays, dateStr];
    onUpdateHabitPlan({ ...appState.habitPlan, checkedDays: nextDays });
  };

  const handlePollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitReactionPoll({
      moduleId: pollModule,
      clarity,
      safety,
      actionability,
      note: pollNote.trim(),
      submittedAt: TODAY_STR,
    });
    setPollNote('');
  };

  return (
    <section
      id="panel-community"
      role="tabpanel"
      aria-labelledby="tab-desk-community"
      className="space-y-6 panel-enter"
    >
      {/* Header */}
      <div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink-primary">
          Ruang Aman, Sesi Live &amp; Teman Belajar
        </h2>
        <p className="text-xs sm:text-sm text-ink-secondary mt-1 prose-measure leading-relaxed">
          Dibuat tenang biar kamu yang sibuk kerja atau merawat keluarga tetap bisa belajar tanpa pusing mengejar ratusan chat. Ada ruang tanya anonim, jadwal kelas maksimal 60 menit lengkap dengan rekaman, dan catatan kebiasaan.
        </p>
      </div>

      {/* 1. Anonymous Question Queue + Automatic Red Flag Escalation */}
      <div className="surface-panel rounded-[16px] p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[rgba(94,33,43,0.12)]">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary inline-flex items-center gap-2">
              <MessageSquarePlus className="w-5 h-5 text-accent-primary" aria-hidden="true" />
              <span>Kanal Pertanyaan Anonim &amp; Antrean Tema Mingguan</span>
            </h3>
            <p className="text-xs sm:text-sm text-ink-secondary mt-1 prose-measure">
              Pertanyaan sensitif (KB, fertilitas, takut periksa, seksualitas) dipisah dari grup besar agar kamu aman bertanya.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-sage text-accent-sageText text-xs font-bold self-start whitespace-nowrap">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Privasi Berlapis</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Submission Form */}
          <form onSubmit={handleQuestionSubmit} className="lg:col-span-6 space-y-4">
            <div>
              <label
                htmlFor="anon-theme"
                className="block text-xs font-bold text-ink-primary mb-1.5"
              >
                Tema Mingguan
              </label>
              <select
                id="anon-theme"
                value={weekTheme}
                onChange={(e) => setWeekTheme(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.2)] text-xs sm:text-sm text-ink-primary"
              >
                {WEEKLY_THEMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="anon-question"
                className="block text-xs font-bold text-ink-primary mb-1.5"
              >
                Tulis Pertanyaanmu (Tanpa Nama / Anonim)
              </label>
              <textarea
                id="anon-question"
                rows={4}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Contoh: Haid saya bulan ini sudah 12 hari belum berhenti, apakah perlu langsung ke dokter? Atau pertanyaan privat soal IUD/KB..."
                className="w-full px-3.5 py-2.5 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.2)] text-xs sm:text-sm text-ink-primary leading-relaxed"
              />
            </div>

            {/* Real-time Red-Flag Escalation Preview */}
            {liveDetectedFlags.length > 0 && (
              <div
                role="alert"
                className="alert-enter rounded-[12px] p-4 bg-status-alertBg border border-[rgba(140,29,46,0.3)] space-y-2.5"
              >
                <p className="text-xs font-bold text-status-alertText flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Protokol Tanda Bahaya Terdeteksi Otomatis</span>
                </p>
                <ul className="text-xs text-status-alertText space-y-1">
                  {liveDetectedFlags.map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  <strong>Respons Templat Klinis (Non-Diagnostik):</strong> Keluhan yang kamu tulis mengandung sinyal tanda bahaya yang tidak aman dijawab di grup besar. Pertanyaanmu akan diarahkan ke jalur privat, dan kami sangat menyarankan pemeriksaan langsung ke Puskesmas/JKN, bidan, atau dokter SpOG.
                </p>
                <button
                  type="button"
                  onClick={onOpenCareTab}
                  className="pressable min-h-[38px] px-3.5 py-1.5 rounded-[10px] bg-status-alertText text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Siapkan Kartu Konsultasi Sekarang</span>
                </button>
              </div>
            )}

            <label className="flex items-start gap-2.5 text-xs text-ink-secondary cursor-pointer">
              <input
                type="checkbox"
                checked={isPrivate || liveDetectedFlags.length > 0}
                onChange={(e) => setIsPrivate(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#6E2B36] shrink-0"
              />
              <span>
                Tandai sebagai <strong className="text-ink-primary">Jalur Privat (1:1 Bidan / Sesi Tertutup)</strong> — tidak ditampilkan di rekap notulen umum.
              </span>
            </label>

            <button
              type="submit"
              disabled={questionText.trim().length < 8}
              className="pressable btn-halo min-h-[44px] px-5 py-2.5 rounded-[12px] bg-accent-primary hover:bg-accent-primaryHover disabled:opacity-45 disabled:cursor-not-allowed text-[#FFFDFC] text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Kirim ke Antrean Aman</span>
            </button>
          </form>

          {/* Submitted Queue */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">
                Antrean Pertanyaan &amp; Status Eskalasi ({appState.anonymousQuestions.length})
              </h4>
            </div>

            {lastEscalation && (
              <div className="rounded-[12px] p-3.5 bg-status-alertBg border border-[rgba(140,29,46,0.28)] text-xs text-status-alertText">
                Pertanyaanmu telah dicatat sebagai <strong>Eskalasi Klinis Privat</strong>. Gunakan tab <strong>Kartu &amp; Rujukan</strong> untuk menyiapkan kunjungan ke bidan/dokter.
              </div>
            )}

            <div className="scroll-contain space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
              {appState.anonymousQuestions.map((item) => (
                <article
                  key={item.id}
                  className="surface-tinted rounded-[12px] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-ink-muted">{item.weekTheme}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold ${
                        item.status === 'eskalasi-klinis'
                          ? 'bg-status-alertBg text-status-alertText'
                          : item.status === 'dijawab-notulen'
                            ? 'bg-accent-sage text-accent-sageText'
                            : 'bg-surface-elevated text-ink-secondary border border-[rgba(94,33,43,0.14)]'
                      }`}
                    >
                      {item.status === 'eskalasi-klinis'
                        ? 'Eskalasi Tanda Bahaya (Privat)'
                        : item.status === 'dijawab-notulen'
                          ? 'Terjawab di Notulen'
                          : item.isPrivate
                            ? 'Antrean Privat 1:1'
                            : 'Antrean Q&A Mingguan'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-primary leading-relaxed">
                    {item.question}
                  </p>
                  <span className="text-[11px] text-ink-muted block tabular-nums">
                    Masuk: {formatDateID(item.createdAt)} · Identitas disembunyikan
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Live Sessions <= 60 mins + Recordings & Written Notes Archive */}
      <RevealSection>
        <div className="surface-panel rounded-[16px] p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[rgba(94,33,43,0.12)]">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary inline-flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-accent-primary" aria-hidden="true" />
              <span>Jadwal Sesi Live ≤ 60 Menit, Rekaman &amp; Notulen</span>
            </h3>
            <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
              Selalu direkam dengan notulen tertulis ringkas agar peserta dengan beban kerja &amp; pengasuhan tetap bisa belajar di sela waktu.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {LIVE_SESSIONS_SCHEDULE.map((sess) => (
            <article
              key={sess.week}
              className="surface-tinted rounded-[14px] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="text-accent-primary">Pekan {sess.week} · {sess.duration}</span>
                  {sess.isPrivateSession && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-blush text-accent-primary">
                      <Lock className="w-3 h-3" aria-hidden="true" />
                      Tertutup
                    </span>
                  )}
                </div>
                <h4 className="font-serif text-xl font-bold text-ink-primary leading-snug">
                  {sess.title}
                </h4>
                <p className="text-xs font-semibold text-accent-sageText">
                  Narasumber: {sess.speaker}
                </p>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {sess.notesSummary}
                </p>
              </div>

              <div className="pt-3 border-t border-[rgba(94,33,43,0.1)] space-y-1.5 text-[11px]">
                <p className="text-ink-primary font-semibold tabular-nums">
                  Utama: {sess.slotPrimary}
                </p>
                <p className="text-ink-muted tabular-nums">
                  Alternatif: {sess.slotAlternative}
                </p>
                <span className="inline-flex items-center gap-1 text-accent-sageText font-bold pt-1">
                  <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{sess.recordingStatus}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
        </div>
      </RevealSection>

      {/* 3. Integration: 30-Day Habit Plan, Habit Buddy & 3-Question Reaction Poll */}
      <RevealSection>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 30-Day Habit Plan + Habit Buddy */}
        <div className="lg:col-span-6 editorial-wash rounded-[16px] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-accent-primary" aria-hidden="true" />
            <h3 className="font-serif text-2xl font-bold text-ink-primary">
              Rencana 30 Hari &amp; Habit Buddy
            </h3>
          </div>
          <p className="text-xs text-ink-secondary leading-relaxed">
            Mengunci perubahan perilaku (pemantauan diri &amp; dukungan kelompok kecil 8–12 orang) tanpa menambah beban tugas belajar.
          </p>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="habit-goal"
                className="block text-xs font-bold text-ink-primary mb-1"
              >
                Komitmen Realistis 30 Hari ke Depan
              </label>
              <textarea
                id="habit-goal"
                rows={2}
                value={appState.habitPlan.goal30Days}
                onChange={(e) =>
                  onUpdateHabitPlan({
                    ...appState.habitPlan,
                    goal30Days: e.target.value,
                  })
                }
                className="w-full px-3.5 py-2 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs sm:text-sm text-ink-primary"
              />
            </div>

            <div>
              <label
                htmlFor="habit-buddy"
                className="block text-xs font-bold text-ink-primary mb-1"
              >
                Nama Habit Buddy / Kelompok Kecil (Opsional)
              </label>
              <input
                id="habit-buddy"
                type="text"
                value={appState.habitPlan.buddyName}
                onChange={(e) =>
                  onUpdateHabitPlan({
                    ...appState.habitPlan,
                    buddyName: e.target.value,
                  })
                }
                placeholder="Mis. Kak Rani · Grup Kecil 02"
                className="w-full min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs sm:text-sm text-ink-primary"
              />
            </div>

            <div className="pt-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-ink-primary">
                  Check-in Kepatuhan 7 Hari Terakhir
                </span>
                <span className="text-xs font-bold text-accent-sageText tabular-nums">
                  {appState.habitPlan.checkedDays.length} hari tercatat
                </span>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {last7Days.map((dStr) => {
                  const checked = appState.habitPlan.checkedDays.includes(dStr);
                  const dayNum = dStr.split('-')[2];
                  return (
                    <button
                      key={dStr}
                      type="button"
                      onClick={(e) => {
                        emitSparkleFromEvent(e, 'tap');
                        toggleHabitDay(dStr);
                      }}
                      aria-pressed={checked}
                      aria-label={`Tandai kebiasaan tanggal ${formatDateID(dStr)}`}
                      className={`pressable min-h-[48px] rounded-[10px] border flex flex-col items-center justify-center gap-0.5 text-xs tabular-nums ${
                        checked
                          ? 'bg-accent-sage border-accent-sageText text-accent-sageText font-bold'
                          : 'bg-surface-elevated border-[rgba(94,33,43,0.15)] text-ink-secondary hover:bg-surface-subtle'
                      }`}
                    >
                      <span>{dayNum}</span>
                      {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 3-Question Reaction Poll (Kirkpatrick Level 1) */}
        <form
          onSubmit={handlePollSubmit}
          className="lg:col-span-6 surface-panel rounded-[16px] p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-2xl font-bold text-ink-primary inline-flex items-center gap-2">
              <Star className="w-5 h-5 text-accent-primary" aria-hidden="true" />
              <span>Poll Reaksi Sesi (3 Pertanyaan)</span>
            </h3>
            <span className="text-xs font-semibold text-ink-muted tabular-nums">
              {appState.reactionPolls.length} umpan balik
            </span>
          </div>
          <p className="text-xs text-ink-secondary leading-relaxed">
            Beri masukan jujur biar kelas berikutnya makin nyaman dan relevan buatmu. Kritik langsung sangat kami tunggu.
          </p>

          <div>
            <label
              htmlFor="poll-module"
              className="block text-xs font-bold text-ink-primary mb-1"
            >
              Modul / Sesi yang Dinilai
            </label>
            <select
              id="poll-module"
              value={pollModule}
              onChange={(e) => setPollModule(e.target.value)}
              className="w-full min-h-[40px] px-3 py-1.5 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs sm:text-sm text-ink-primary"
            >
              {MODULES_CATALOG.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.code} · {m.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2.5 text-xs">
            {[
              { label: '1. Kejelasan & relevansi materi', value: clarity, set: setClarity },
              { label: '2. Rasa aman & nyaman untuk bertanya', value: safety, set: setSafety },
              { label: '3. Mudah diterapkan di keseharian', value: actionability, set: setActionability },
            ].map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-center justify-between gap-2"
              >
                <span className="font-semibold text-ink-primary">{row.label}</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => row.set(n)}
                      aria-pressed={row.value === n}
                      className={`pressable w-8 h-8 rounded-[8px] text-xs font-bold tabular-nums border ${
                        row.value === n
                          ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                          : 'bg-surface-subtle text-ink-secondary border-[rgba(94,33,43,0.14)]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div>
            <label
              htmlFor="poll-note"
              className="block text-xs font-bold text-ink-primary mb-1"
            >
              Satu Hal yang Perlu Diperbaiki (Opsional)
            </label>
            <input
              id="poll-note"
              type="text"
              value={pollNote}
              onChange={(e) => setPollNote(e.target.value)}
              placeholder="Mis. Perbanyak contoh menu lokal atau tambah waktu Q&A..."
              className="w-full min-h-[40px] px-3 py-1.5 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs text-ink-primary"
            />
          </div>

          <button
            type="submit"
            className="pressable btn-halo min-h-[42px] px-4 py-2 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Simpan Evaluasi Reaksi</span>
          </button>
        </form>
        </div>
      </RevealSection>

      {/* 4. Governance & Trust Charter (Collapsible) */}
      <RevealSection>
        <details className="acc-panel">
          <summary className="px-5 py-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-serif text-xl sm:text-2xl font-bold text-ink-primary">
              <ShieldCheck className="w-5 h-5 text-accent-sageText shrink-0" aria-hidden="true" />
              <span>Komitmen Privasi &amp; Kemandirian Edukasi LnG</span>
            </span>
            <ChevronDown className="acc-chevron w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
          </summary>
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {GOVERNANCE_PRINCIPLES.map((g) => (
              <div
                key={g.title}
                className="surface-tinted rounded-[12px] p-4 space-y-1.5"
              >
                <h4 className="text-xs sm:text-sm font-bold text-ink-primary">
                  {g.title}
                </h4>
                <p className="text-xs text-ink-secondary leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </details>
      </RevealSection>
    </section>
  );
}
