import { useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  HeartHandshake,
  Printer,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { AppState, ConsultationCardData } from '../types/lms';
import { CARE_PATHWAYS } from '../data/communityData';
import { RED_FLAG_LIST } from '../data/curriculumData';
import {
  buildConsultationCardPlainText,
  CyclePatternAssessment,
  formatDateID,
} from '../utils/cycleLogic';
import { FannedCardStack } from './motion/FannedCardStack';
import { RevealSection } from './motion/RevealSection';
import { emitSparkleFromEvent } from './motion/SparkleEngine';

interface CareReferralViewProps {
  appState: AppState;
  pattern: CyclePatternAssessment;
  onUpdateCard: (next: ConsultationCardData) => void;
}

export function CareReferralView({
  appState,
  pattern,
  onUpdateCard,
}: CareReferralViewProps) {
  const [copied, setCopied] = useState(false);
  const card = appState.consultationCard;

  const selectedFacility =
    CARE_PATHWAYS.find((f) => f.id === card.preferredFacility) ||
    CARE_PATHWAYS[0];

  const handleQuestionChange = (index: 0 | 1 | 2, value: string) => {
    const nextQ: [string, string, string] = [...card.questions] as [
      string,
      string,
      string,
    ];
    nextQ[index] = value;
    onUpdateCard({ ...card, questions: nextQ });
  };

  const handleCopyPlainText = async () => {
    const plain = buildConsultationCardPlainText({
      userName: appState.userName,
      ageGroup: appState.ageGroup,
      lastPeriodStart: appState.lastPeriodStart,
      pattern,
      mainConcern: card.mainConcern,
      durationContext: card.durationContext,
      questions: card.questions,
      facilityLabel: selectedFacility.name,
      companionPlan: card.companionPlan,
    });
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="panel-care"
      role="tabpanel"
      aria-labelledby="tab-desk-care"
      className="space-y-6 panel-enter"
    >
      {/* Header + Fanned Printable Card Stack Teaser (adapted from mariejadicentil.com) */}
      <div className="no-print editorial-wash rounded-[16px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink-primary">
              Kartu Konsultasi &amp; Jalur Periksa
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary mt-1 prose-measure leading-relaxed">
              Biar kamu nggak bingung atau deg-degan waktu ke faskes: bawa ringkasan siklus ini dan lihat pilihan layanan publik maupun privat yang paling pas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                emitSparkleFromEvent(e, 'tap');
                handleCopyPlainText();
              }}
              className="pressable min-h-[42px] px-4 py-2 rounded-[10px] bg-surface-elevated hover:bg-surface-subtle text-ink-primary border border-[rgba(94,33,43,0.2)] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="check-draw w-4 h-4 text-accent-sageText" aria-hidden="true" />
                  <span>Teks Kartu Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                  <span>Salin Ringkasan</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={(e) => {
                emitSparkleFromEvent(e, 'tap');
                handlePrint();
              }}
              className="pressable btn-halo min-h-[42px] px-4 py-2 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>
        </div>

        <div className="shrink-0">
          <FannedCardStack
            averageCycleLength={pattern.averageCycleLength}
            latestDuration={pattern.latestPeriodDuration}
            facilityShortName={selectedFacility.name.split('(')[0].trim()}
            questionCount={card.questions.filter((q) => q.trim().length > 0).length}
          />
        </div>
      </div>

      {/* Printable Consultation Card Builder */}
      <div className="print-only-card surface-panel rounded-[16px] p-5 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(94,33,43,0.14)]">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary">
              Kartu Konsultasi Pribadi · In Her Cycle
            </h3>
            <p className="text-xs text-ink-secondary mt-0.5">
              Bawa catatan ini (cetak atau tunjukkan langsung di HP) waktu periksa ke Puskesmas, bidan, atau dokter kandungan supaya kamu nggak blank saat ditanya riwayat haidmu.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-surface-subtle text-xs font-bold text-ink-primary self-start sm:self-auto whitespace-nowrap">
            Dokumen Non-Diagnostik
          </span>
        </div>

        {/* Auto-synced Cycle Data Summary */}
        <div className="editorial-wash rounded-[14px] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-primary">
              Ringkasan Otomatis dari Catatan Siklusmu
            </span>
            <span className="text-xs font-semibold text-ink-secondary tabular-nums">
              {appState.userName} · Kelompok Usia {appState.ageGroup} tahun
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="bg-surface-elevated rounded-[10px] p-3 border border-[rgba(94,33,43,0.12)]">
              <span className="text-ink-muted block">HPHT Terakhir</span>
              <strong className="text-ink-primary text-sm tabular-nums mt-0.5 block">
                {formatDateID(appState.lastPeriodStart)}
              </strong>
            </div>
            <div className="bg-surface-elevated rounded-[10px] p-3 border border-[rgba(94,33,43,0.12)]">
              <span className="text-ink-muted block">Rata-rata Siklus</span>
              <strong className="text-ink-primary text-sm tabular-nums mt-0.5 block">
                {pattern.averageCycleLength} hari
              </strong>
              <span className="text-[11px] text-ink-muted">FIGO 24–38 hr</span>
            </div>
            <div className="bg-surface-elevated rounded-[10px] p-3 border border-[rgba(94,33,43,0.12)]">
              <span className="text-ink-muted block">Durasi Haid Terakhir</span>
              <strong className="text-ink-primary text-sm tabular-nums mt-0.5 block">
                {pattern.latestPeriodDuration} hari
              </strong>
              <span className="text-[11px] text-ink-muted">FIGO ≤ 8 hr</span>
            </div>
            <div className="bg-surface-elevated rounded-[10px] p-3 border border-[rgba(94,33,43,0.12)]">
              <span className="text-ink-muted block">Selisih Keteraturan</span>
              <strong className="text-ink-primary text-sm tabular-nums mt-0.5 block">
                {pattern.variationDays !== null
                  ? `${pattern.variationDays} hari`
                  : 'Baru 1 siklus'}
              </strong>
              <span className="text-[11px] text-ink-muted">
                Batas FIGO ≤ {pattern.regularityLimit} hr
              </span>
            </div>
          </div>

          {pattern.activeRedFlags.length > 0 && (
            <div className="rounded-[10px] p-3 bg-status-alertBg border border-[rgba(140,29,46,0.28)] space-y-1">
              <span className="text-xs font-bold text-status-alertText inline-flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                Sinyal Tanda Bahaya Tercatat:
              </span>
              {pattern.activeRedFlags.map((rf, i) => (
                <p key={i} className="text-xs text-status-alertText">
                  • {rf}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Editable Personal Consultation Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label
                htmlFor="cc-concern"
                className="block text-xs font-bold text-ink-primary mb-1.5"
              >
                1. Keluhan atau Hal Utama yang Ingin Dipastikan
              </label>
              <textarea
                id="cc-concern"
                rows={3}
                value={card.mainConcern}
                onChange={(e) =>
                  onUpdateCard({ ...card, mainConcern: e.target.value })
                }
                placeholder="Mis. haid berlangsung 10 hari, kram makin berat 3 bulan terakhir, atau ingin diskusi lepas IUD..."
                className="w-full px-3.5 py-2.5 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.2)] text-xs sm:text-sm text-ink-primary leading-relaxed"
              />
            </div>

            <div>
              <label
                htmlFor="cc-duration"
                className="block text-xs font-bold text-ink-primary mb-1.5"
              >
                2. Sejak Kapan Diamati &amp; Konteks Hidup
              </label>
              <input
                id="cc-duration"
                type="text"
                value={card.durationContext}
                onChange={(e) =>
                  onUpdateCard({ ...card, durationContext: e.target.value })
                }
                placeholder="Mis. Sejak 3 bulan terakhir saat beban kerja tinggi / pasca menikah..."
                className="w-full min-h-[42px] px-3.5 py-2 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.2)] text-xs sm:text-sm text-ink-primary"
              />
            </div>

            <div>
              <label
                htmlFor="cc-companion"
                className="block text-xs font-bold text-ink-primary mb-1.5"
              >
                3. Rencana Kenyamanan &amp; Pendamping (Mengatasi Rasa Gugup)
              </label>
              <input
                id="cc-companion"
                type="text"
                value={card.companionPlan}
                onChange={(e) =>
                  onUpdateCard({ ...card, companionPlan: e.target.value })
                }
                placeholder="Mis. Mengajak sahabat/kakak atau meminta dokter menjelaskan langkah pemeriksaan terlebih dahulu"
                className="w-full min-h-[42px] px-3.5 py-2 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.2)] text-xs sm:text-sm text-ink-primary"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-2.5">
              <span className="block text-xs font-bold text-ink-primary">
                4. Tiga Pertanyaan Penting untuk Bidan / Dokter
              </span>
              {([0, 1, 2] as const).map((idx) => (
                <div key={idx}>
                  <label
                    htmlFor={`cc-q-${idx}`}
                    className="sr-only"
                  >{`Pertanyaan prioritas ${idx + 1}`}</label>
                  <div className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-accent-blush text-accent-primary text-xs font-bold flex items-center justify-center shrink-0 mt-2 tabular-nums">
                      {idx + 1}
                    </span>
                    <input
                      id={`cc-q-${idx}`}
                      type="text"
                      value={card.questions[idx]}
                      onChange={(e) => handleQuestionChange(idx, e.target.value)}
                      className="w-full min-h-[42px] px-3.5 py-2 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.2)] text-xs sm:text-sm text-ink-primary"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <span className="block text-xs font-bold text-ink-primary mb-2">
                5. Tujuan Layanan yang Dipilih
              </span>
              <div className="grid grid-cols-2 gap-2">
                {CARE_PATHWAYS.map((pw) => {
                  const active = card.preferredFacility === pw.id;
                  return (
                    <button
                      key={pw.id}
                      type="button"
                      onClick={() =>
                        onUpdateCard({ ...card, preferredFacility: pw.id })
                      }
                      aria-pressed={active}
                      className={`pressable min-h-[44px] px-3 py-2 rounded-[10px] border text-left text-xs font-semibold ${
                        active
                          ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                          : 'bg-surface-elevated text-ink-primary border-[rgba(94,33,43,0.16)] hover:bg-surface-subtle'
                      }`}
                    >
                      {pw.name.split('(')[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Care Pathways Map (Public JKN/Puskesmas + Bidan + SpOG + Psikolog) */}
      <RevealSection className="no-print">
        <div className="surface-panel rounded-[16px] p-5 sm:p-7 space-y-5">
        <div className="pb-4 border-b border-[rgba(94,33,43,0.12)]">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary inline-flex items-center gap-2">
            <Building2 className="w-5 h-5 text-accent-primary" aria-hidden="true" />
            <span>Peta Jenis Layanan &amp; Apa yang Terjadi Saat Periksa</span>
          </h3>
          <p className="text-xs sm:text-sm text-ink-secondary mt-1 prose-measure leading-relaxed">
            Kamu tidak harus langsung mengambil layanan berbayar mahal. Sesuai tata kelola LnG, tersedia pilihan fasilitas publik (Puskesmas/JKN) maupun konsultasi 1:1.
          </p>
        </div>

        <div className="space-y-2.5">
          {CARE_PATHWAYS.map((pw, idx) => (
            <details key={pw.id} open={idx === 0} className="acc-panel">
              <summary className="px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <span className="font-serif text-lg sm:text-xl font-bold text-ink-primary block leading-snug">
                    {pw.name}
                  </span>
                  <span className="text-xs text-ink-secondary block">
                    {pw.accessNote}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-accent-sage text-accent-sageText text-[11px] font-bold whitespace-nowrap">
                    {pw.badge}
                  </span>
                  <ChevronDown className="acc-chevron w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                </div>
              </summary>

              <div className="px-4 pb-4 pt-3 space-y-3">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ink-primary block">
                    Kapan Cocok Berkunjung:
                  </span>
                  <ul className="space-y-1">
                    {pw.whenToVisit.map((item, i) => (
                      <li
                        key={i}
                        className="text-xs text-ink-secondary flex items-start gap-1.5 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-accent-sageText shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-[rgba(94,33,43,0.1)] text-xs text-ink-secondary leading-relaxed">
                  <strong className="text-ink-primary inline-flex items-center gap-1">
                    <HeartHandshake className="w-3.5 h-3.5 text-accent-primary" aria-hidden="true" />
                    Yang terjadi di ruang periksa:
                  </strong>{' '}
                  {pw.whatToExpect}
                </div>
              </div>
            </details>
          ))}
        </div>
        </div>
      </RevealSection>

      {/* Quick 1-Page Red Flag Reference (Collapsible) */}
      <RevealSection className="no-print">
        <details className="acc-panel">
          <summary className="px-5 py-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-serif text-xl sm:text-2xl font-bold text-ink-primary">
              <ShieldAlert className="w-5 h-5 text-status-alertText shrink-0" aria-hidden="true" />
              <span>Cek Cepat: 6 Tanda Bahaya yang Perlu Periksa</span>
            </span>
            <ChevronDown className="acc-chevron w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
          </summary>
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {RED_FLAG_LIST.map((rf) => (
              <div
                key={rf.id}
                className="rounded-[12px] p-3.5 bg-status-alertBg/65 border border-[rgba(140,29,46,0.2)] space-y-1"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-status-alertText inline-flex items-center gap-1">
                  <Stethoscope className="w-3 h-3" aria-hidden="true" />
                  {rf.urgency}
                </span>
                <p className="text-xs sm:text-sm font-bold text-ink-primary leading-snug">
                  {rf.title}
                </p>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {rf.detail}
                </p>
              </div>
            ))}
          </div>
        </details>
      </RevealSection>
    </section>
  );
}
