import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AudienceFocus,
  LearningTrack,
  OnboardingState,
} from '../types/lms';

interface OnboardingBannerProps {
  onboarding: OnboardingState;
  preTestCompleted: boolean;
  onCompleteOnboarding: (next: OnboardingState) => void;
  onGoToPreTest: () => void;
}

const FOCUS_OPTIONS: Array<{
  id: AudienceFocus;
  title: string;
  desc: string;
}> = [
  {
    id: 'pembaca-siklus',
    title: 'Pembaca Siklus (S1)',
    desc: 'Ingin tahu pola maju-mundur/durasi/flek masih normal atau perlu periksa.',
  },
  {
    id: 'gaya-hidup',
    title: 'Gaya Hidup & Nutrisi (S3)',
    desc: 'Ingin panduan gizi lokal, suplemen, dan gerak yang berbasis bukti.',
  },
  {
    id: 'fase-hidup',
    title: 'Perencana Fase Hidup (S2)',
    desc: 'Fokus pra-nikah, KB, fertilitas, atau pertanyaan privat (Jalur Modul 6).',
  },
  {
    id: 'jadwal-padat',
    title: 'Jadwal Padat / Beban Ganda (S4)',
    desc: 'Butuh sesi singkat ≤60 menit, rekaman, dan panduan ringkas tanpa beban.',
  },
];

export function OnboardingBanner({
  onboarding,
  preTestCompleted,
  onCompleteOnboarding,
  onGoToPreTest,
}: OnboardingBannerProps) {
  const [expanded, setExpanded] = useState(!onboarding.completed);
  const [track, setTrack] = useState<LearningTrack>(onboarding.track);
  const [focus, setFocus] = useState<AudienceFocus>(onboarding.focus);
  const [preferredSlot, setPreferredSlot] = useState<OnboardingState['preferredSlot']>(
    onboarding.preferredSlot
  );
  const [privacyOk, setPrivacyOk] = useState(onboarding.consentPrivacyAccepted);
  const [nonDiagOk, setNonDiagOk] = useState(onboarding.consentNonDiagnosticAccepted);
  const [error, setError] = useState<string | null>(null);

  if (onboarding.completed && !expanded) {
    return (
      <div className="surface-panel rounded-[16px] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <CheckCircle2
            className="w-4 h-4 text-accent-sageText shrink-0"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-ink-secondary">
            <strong className="text-ink-primary">Pekan 0 Selesai</strong> ·{' '}
            {onboarding.track === 'dasar' ? 'Jalur Dasar' : 'Jalur Pendalaman'} ·{' '}
            Persetujuan privasi &amp; tanpa diagnosis aktif.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!preTestCompleted && (
            <button
              type="button"
              onClick={onGoToPreTest}
              className="pressable min-h-[36px] px-3 py-1.5 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Mulai Pre-Test (10 Soal)</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="pressable min-h-[36px] px-3 py-1.5 rounded-[10px] bg-surface-subtle hover:bg-accent-blush text-ink-primary text-xs font-semibold whitespace-nowrap"
          >
            Ubah Jalur
          </button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    if (!privacyOk || !nonDiagOk) {
      setError('Mohon centang kedua persetujuan privasi dan kebijakan tanpa diagnosis untuk memulai kohor.');
      return;
    }
    setError(null);
    onCompleteOnboarding({
      completed: true,
      consentPrivacyAccepted: true,
      consentNonDiagnosticAccepted: true,
      track,
      focus,
      preferredSlot,
    });
    setExpanded(false);
  };

  return (
    <section
      aria-labelledby="onboarding-heading"
      className="editorial-wash rounded-[16px] p-5 sm:p-6 space-y-5 panel-enter"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[rgba(94,33,43,0.12)]">
        <div className="space-y-1">
          <h2
            id="onboarding-heading"
            className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary"
          >
            Pekan 0 · Onboarding &amp; Persetujuan Kohor 6 Minggu
          </h2>
          <p className="text-xs sm:text-sm text-ink-secondary prose-measure leading-relaxed">
            Janji belajar In Her Cycle:{' '}
            <em className="text-ink-primary font-medium">
              &ldquo;Dalam 6 minggu, kamu bisa membaca pola siklusmu sendiri, tahu kapan variasinya masih normal, dan tahu kapan serta ke siapa harus memeriksakan diri.&rdquo;
            </em>
          </p>
        </div>
        {onboarding.completed && (
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="pressable self-start px-3 py-1.5 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs font-semibold text-ink-primary"
          >
            Tutup
          </button>
        )}
      </div>

      {/* Step 1: Choose Track & Focus */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-ink-primary">
            1. Pilih Jalur Kedalaman &amp; Slot Belajar
          </h3>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setTrack('dasar')}
              aria-pressed={track === 'dasar'}
              className={`pressable p-3.5 rounded-[12px] border text-left ${
                track === 'dasar'
                  ? 'border-accent-primary bg-accent-primary text-[#FFFDFC]'
                  : 'border-[rgba(94,33,43,0.16)] bg-surface-elevated hover:bg-surface-subtle text-ink-primary'
              }`}
            >
              <span className="block text-sm font-bold">Jalur Dasar</span>
              <span className="block text-[11px] mt-1 opacity-85 leading-snug">
                Mulai dari dasar cara hitung siklus, ambang FIGO/ACOG, dan tanda bahaya.
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTrack('pendalaman')}
              aria-pressed={track === 'pendalaman'}
              className={`pressable p-3.5 rounded-[12px] border text-left ${
                track === 'pendalaman'
                  ? 'border-accent-primary bg-accent-primary text-[#FFFDFC]'
                  : 'border-[rgba(94,33,43,0.16)] bg-surface-elevated hover:bg-surface-subtle text-ink-primary'
              }`}
            >
              <span className="block text-sm font-bold">Jalur Pendalaman</span>
              <span className="block text-[11px] mt-1 opacity-85 leading-snug">
                Sudah tahu istilah dasar; fokus studi kasus, fact-check, dan penerapan.
              </span>
            </button>
          </div>

          <div className="pt-1 space-y-2">
            <span className="text-xs font-semibold text-ink-secondary inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-accent-primary" aria-hidden="true" />
              Preferensi Sesi Live (≤ 60 mnt · Selalu Direkam)
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'malam-kerja' as const, label: 'Malam Hari Kerja (19.30–20.30 WIB)' },
                { id: 'akhir-pekan' as const, label: 'Akhir Pekan Siang' },
                { id: 'rekaman' as const, label: 'Utama Rekaman & Notulen' },
              ].map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setPreferredSlot(slot.id)}
                  aria-pressed={preferredSlot === slot.id}
                  className={`pressable min-h-[38px] px-3 py-1.5 rounded-[10px] border text-xs font-semibold ${
                    preferredSlot === slot.id
                      ? 'border-accent-sageText bg-accent-sage text-accent-sageText'
                      : 'border-[rgba(94,33,43,0.16)] bg-surface-elevated text-ink-secondary hover:bg-surface-subtle'
                  }`}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-ink-primary">
            2. Pilih Fokus Kebutuhan Utamamu
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {FOCUS_OPTIONS.map((item) => {
              const active = focus === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFocus(item.id)}
                  aria-pressed={active}
                  className={`pressable p-3.5 rounded-[12px] border text-left ${
                    active
                      ? 'border-accent-primary bg-accent-blush/70 text-ink-primary'
                      : 'border-[rgba(94,33,43,0.14)] bg-surface-elevated hover:bg-surface-subtle text-ink-primary'
                  }`}
                >
                  <span className="block text-xs sm:text-sm font-bold">{item.title}</span>
                  <span className="block text-xs text-ink-secondary mt-1 leading-relaxed">
                    {item.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step 2: Explicit Privacy & Non-Diagnostic Consent */}
      <div className="pt-4 border-t border-[rgba(94,33,43,0.12)] space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-ink-primary inline-flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-accent-primary" aria-hidden="true" />
          3. Persetujuan Privasi &amp; Keselamatan (Wajib Sebelum Mulai)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <label className="flex items-start gap-3 p-3.5 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.14)] cursor-pointer">
            <input
              type="checkbox"
              checked={nonDiagOk}
              onChange={(e) => setNonDiagOk(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#6E2B36] shrink-0"
            />
            <span className="text-xs text-ink-secondary leading-relaxed">
              <strong className="text-ink-primary block mb-0.5">
                Kebijakan Tanpa Diagnosis
              </strong>
              Saya memahami bahwa In Her Cycle adalah program edukasi literasi siklus, bukan alat diagnosis medis atau pengganti pemeriksaan bidan/dokter.
            </span>
          </label>

          <label className="flex items-start gap-3 p-3.5 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.14)] cursor-pointer">
            <input
              type="checkbox"
              checked={privacyOk}
              onChange={(e) => setPrivacyOk(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#6E2B36] shrink-0"
            />
            <span className="text-xs text-ink-secondary leading-relaxed">
              <strong className="text-ink-primary block mb-0.5">
                Privasi Data Kesehatan (UU PDP No. 27/2022)
              </strong>
              Saya setuju data siklus, pre/post-test, dan kartu konsultasi saya disimpan secara lokal di peramban perangkat ini dan dapat saya hapus kapan saja.
            </span>
          </label>
        </div>

        {error && (
          <p
            role="alert"
            className="text-xs font-semibold text-status-alertText bg-status-alertBg border border-[rgba(140,29,46,0.28)] rounded-[10px] px-3.5 py-2.5"
          >
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs text-ink-muted inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-accent-sageText" aria-hidden="true" />
            <span>Materi diselaraskan dengan rujukan FIGO 2018, ACOG 2015, WHO &amp; tinjauan klinis.</span>
          </span>

          <button
            type="button"
            onClick={handleSave}
            className="pressable min-h-[44px] px-5 py-2.5 rounded-[12px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Aktifkan Jalur Belajarku</span>
          </button>
        </div>
      </div>
    </section>
  );
}
