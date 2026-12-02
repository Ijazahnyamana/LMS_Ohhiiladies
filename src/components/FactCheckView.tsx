import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  FileSearch,
  Scale,
  SearchCheck,
  UserCheck,
} from 'lucide-react';
import { FACT_CHECK_CLAIMS, SOURCE_REGISTER } from '../data/curriculumData';

interface FactCheckViewProps {
  answers: Record<string, string>;
  onSelectAnswer: (claimId: string, verdict: string) => void;
}

const CRITERIA = [
  {
    key: 'Siapa',
    Icon: UserCheck,
    desc: 'Punya latar medis (SpOG, bidan, ahli gizi, psikolog, apoteker) atau akun anonim?',
  },
  {
    key: 'Bukti',
    Icon: FileSearch,
    desc: 'Merujuk panduan klinis (FIGO, ACOG, WHO) atau sekadar testimoni tunggal?',
  },
  {
    key: 'Tanggal',
    Icon: CalendarClock,
    desc: 'Kapan terbit/direvisi? Ilmu kesehatan terus diperbarui (mis. PMOS 2026).',
  },
  {
    key: 'Kepentingan',
    Icon: Scale,
    desc: 'Ada jualan produk, sponsor, atau promosi tersembunyi di balik ceritanya?',
  },
];

const VERDICT_OPTIONS = [
  { id: 'sebagian-selaras', label: 'Sebagian Benar (Perlu Konteks)' },
  { id: 'tidak-didukung', label: 'Tidak Didukung / Mispersepsi' },
  { id: 'belum-terverifikasi', label: 'Belum Terbukti / Tradisional' },
];

export function FactCheckView({
  answers,
  onSelectAnswer,
}: FactCheckViewProps) {
  const [claimIdx, setClaimIdx] = useState(0);
  const [dir, setDir] = useState<'forward' | 'backward'>('forward');

  const answeredCount = Object.keys(answers).length;
  const totalClaims = FACT_CHECK_CLAIMS.length;
  const item = FACT_CHECK_CLAIMS[claimIdx];
  const chosen = answers[item.id];
  const isRevealed = Boolean(chosen);
  const isMatch = chosen === item.verdict;

  const goClaim = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalClaims) return;
    setDir(nextIdx >= claimIdx ? 'forward' : 'backward');
    setClaimIdx(nextIdx);
  };

  return (
    <div className="space-y-5 panel-enter">
      {/* Compact Header + Collapsible 4 Criteria */}
      <div className="editorial-wash rounded-[16px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary">
              Fact-check Corner · Saring Info Viral
            </h3>
            <p className="text-xs sm:text-sm text-ink-secondary prose-measure mt-1">
              Uji 1 klaim per layar memakai 4 cek cepat: <strong>Siapa · Bukti · Tanggal · Kepentingan</strong>.
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-full bg-surface-elevated border border-[rgba(94,33,43,0.14)] text-xs font-bold text-ink-primary tabular-nums self-start sm:self-auto whitespace-nowrap">
            {answeredCount}/{totalClaims} klaim diuji
          </span>
        </div>

        <details className="acc-panel">
          <summary className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold text-ink-primary">
            <span>Cara Cepat Cek 4 Kriteria Sumber</span>
            <ChevronDown className="acc-chevron w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
          </summary>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CRITERIA.map(({ key, Icon, desc }) => (
              <div
                key={key}
                className="surface-tinted rounded-[10px] p-3 space-y-1"
              >
                <div className="flex items-center gap-1.5 text-accent-primary">
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold text-ink-primary">{key}</span>
                </div>
                <p className="text-[11px] text-ink-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </details>
      </div>

      {/* 1-Claim-per-Screen Interactive Deck */}
      <div className="surface-panel rounded-[16px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih nomor klaim">
            {FACT_CHECK_CLAIMS.map((c, idx) => {
              const isCurrent = idx === claimIdx;
              const done = Boolean(answers[c.id]);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => goClaim(idx)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`pressable w-8 h-8 rounded-[9px] text-xs font-bold tabular-nums border ${
                    isCurrent
                      ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                      : done
                        ? 'bg-accent-sage text-accent-sageText border-[rgba(61,85,56,0.3)]'
                        : 'bg-surface-subtle text-ink-secondary border-[rgba(94,33,43,0.14)]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <span className="text-xs font-semibold text-ink-muted tabular-nums">
            Klaim {claimIdx + 1} dari {totalClaims}
          </span>
        </div>

        <div className="overflow-x-clip">
          <article
            key={item.id}
            className={`${
              dir === 'forward' ? 'step-enter-forward' : 'step-enter-backward'
            } surface-tinted rounded-[14px] p-5 space-y-4`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-accent-primary">
                {item.context}
              </span>
              {isRevealed && (
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    isMatch
                      ? 'bg-accent-sage text-accent-sageText'
                      : 'bg-status-amberBg text-status-amberText'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{item.verdictLabel}</span>
                </span>
              )}
            </div>

            <p className="font-serif text-xl sm:text-2xl font-bold text-ink-primary leading-snug prose-measure">
              {item.claim}
            </p>

            <div className="flex flex-wrap gap-2">
              {VERDICT_OPTIONS.map((opt) => {
                const active = chosen === opt.id;
                const isTrueVerdict = isRevealed && opt.id === item.verdict;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectAnswer(item.id, opt.id)}
                    aria-pressed={active}
                    className={`pressable min-h-[42px] px-3.5 py-2 rounded-[10px] border text-xs font-semibold ${
                      isTrueVerdict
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

            {isRevealed && (
              <div className="alert-enter bg-surface-elevated rounded-[12px] p-4 border border-[rgba(94,33,43,0.12)] space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-ink-primary leading-relaxed">
                  Intinya: {item.summary}{' '}
                  <span className="text-ink-muted font-normal">({item.source})</span>
                </p>

                <details className="acc-panel">
                  <summary className="px-3.5 py-2 flex items-center justify-between gap-2 text-xs font-semibold text-ink-secondary">
                    <span>Lihat bedah 4 kriteria (Siapa · Bukti · Tanggal · Kepentingan)</span>
                    <ChevronDown className="acc-chevron w-3.5 h-3.5 text-ink-muted shrink-0" />
                  </summary>
                  <div className="p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <p className="text-ink-secondary leading-relaxed">
                      <strong className="text-ink-primary">Siapa:</strong>{' '}
                      {item.criteriaBreakdown.siapa}
                    </p>
                    <p className="text-ink-secondary leading-relaxed">
                      <strong className="text-ink-primary">Bukti:</strong>{' '}
                      {item.criteriaBreakdown.bukti}
                    </p>
                    <p className="text-ink-secondary leading-relaxed">
                      <strong className="text-ink-primary">Tanggal:</strong>{' '}
                      {item.criteriaBreakdown.tanggal}
                    </p>
                    <p className="text-ink-secondary leading-relaxed">
                      <strong className="text-ink-primary">Kepentingan:</strong>{' '}
                      {item.criteriaBreakdown.kepentingan}
                    </p>
                  </div>
                </details>
              </div>
            )}
          </article>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={claimIdx === 0}
            onClick={() => goClaim(claimIdx - 1)}
            className="pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-surface-subtle hover:bg-accent-blush disabled:opacity-40 text-ink-primary text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Klaim Sebelumnya</span>
          </button>
          <button
            type="button"
            disabled={claimIdx === totalClaims - 1}
            onClick={() => goClaim(claimIdx + 1)}
            className="pressable min-h-[40px] px-4 py-1.5 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover disabled:opacity-40 text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <span>Klaim Berikutnya</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Collapsible Transparent Source & Review Register */}
      <details className="acc-panel">
        <summary className="px-5 py-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <SearchCheck className="w-5 h-5 text-accent-primary shrink-0" aria-hidden="true" />
            <div>
              <span className="font-serif text-xl font-bold text-ink-primary block leading-tight">
                Daftar Lengkap Sumber &amp; Status Review ({SOURCE_REGISTER.length} Rujukan)
              </span>
              <span className="text-xs text-ink-secondary">
                Klik untuk melihat rincian bukti FIGO, ACOG, WHO, Lancet, hingga kebiasaan tradisional.
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-sage text-accent-sageText text-[11px] font-bold">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Transparan</span>
            </span>
            <ChevronDown className="acc-chevron w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
          </div>
        </summary>

        <div className="p-5 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[rgba(94,33,43,0.14)] text-ink-muted">
                <th className="py-2 pr-3 font-bold">Topik</th>
                <th className="py-2 px-3 font-bold">Ringkasan Bukti</th>
                <th className="py-2 px-3 font-bold">Jenis</th>
                <th className="py-2 px-3 font-bold">Sumber</th>
                <th className="py-2 pl-3 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(94,33,43,0.1)]">
              {SOURCE_REGISTER.map((row) => (
                <tr key={row.topic}>
                  <td className="py-3 pr-3 font-bold text-ink-primary align-top whitespace-nowrap">
                    {row.topic}
                  </td>
                  <td className="py-3 px-3 text-ink-secondary leading-relaxed align-top">
                    {row.claim}
                  </td>
                  <td className="py-3 px-3 align-top whitespace-nowrap">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full font-bold text-[11px] ${
                        row.evidenceType === 'RK' || row.evidenceType === 'FS'
                          ? 'bg-accent-sage text-accent-sageText'
                          : 'bg-status-amberBg text-status-amberText'
                      }`}
                    >
                      {row.evidenceLabel}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-ink-secondary align-top">
                    {row.reference}
                  </td>
                  <td className="py-3 pl-3 text-ink-muted align-top whitespace-nowrap">
                    {row.reviewStatus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
