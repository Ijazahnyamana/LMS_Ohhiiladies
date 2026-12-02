import {
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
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
    desc: 'Apakah penulis memiliki kompetensi klinis (SpOG, bidan, ahli gizi, psikolog, apoteker) atau hanya akun anonim/influencer?',
  },
  {
    key: 'Bukti',
    Icon: FileSearch,
    desc: 'Merujuk panduan klinis (FIGO, ACOG, WHO) atau studi peer-reviewed, atau sekadar testimoni tunggal?',
  },
  {
    key: 'Tanggal',
    Icon: CalendarClock,
    desc: 'Kapan materi diterbitkan atau direvisi? Ilmu kesehatan terus diperbarui (mis. konsensus PMOS 2026).',
  },
  {
    key: 'Kepentingan',
    Icon: Scale,
    desc: 'Adakah sponsor, jualan suplemen, atau promosi produk yang disembunyikan di balik narasi ketakutan?',
  },
];

const VERDICT_OPTIONS = [
  { id: 'sebagian-selaras', label: 'Sebagian Selaras (Perlu Konteks)' },
  { id: 'tidak-didukung', label: 'Tidak Didukung / Mispersepsi' },
  { id: 'belum-terverifikasi', label: 'Belum Terverifikasi / Tradisional' },
];

export function FactCheckView({
  answers,
  onSelectAnswer,
}: FactCheckViewProps) {
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-6 panel-enter">
      {/* 4 Criteria Framework */}
      <div className="editorial-wash rounded-[16px] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary">
              Fact-check Corner · Pilah Informasi Kredibel
            </h3>
            <p className="text-xs sm:text-sm text-ink-secondary prose-measure mt-1 leading-relaxed">
              Latih kemampuan LO4 untuk menguji klaim viral seputar siklus, vaksin HPV, suplemen, dan diet dengan 4 kriteria sumber.
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-full bg-surface-elevated border border-[rgba(94,33,43,0.14)] text-xs font-bold text-ink-primary tabular-nums self-start sm:self-auto whitespace-nowrap">
            {answeredCount}/{FACT_CHECK_CLAIMS.length} klaim diuji
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {CRITERIA.map(({ key, Icon, desc }) => (
            <div
              key={key}
              className="bg-surface-elevated/92 rounded-[12px] p-4 border border-[rgba(94,33,43,0.12)] space-y-1.5"
            >
              <div className="flex items-center gap-2 text-accent-primary">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-sm font-bold text-ink-primary">{key}</span>
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Claims Evaluator */}
      <div className="surface-panel rounded-[16px] p-5 sm:p-6 space-y-5">
        <div className="pb-4 border-b border-[rgba(94,33,43,0.12)]">
          <h4 className="font-serif text-2xl font-bold text-ink-primary">
            Uji 6 Klaim Populer dari Komunitas &amp; Media Sosial
          </h4>
          <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
            Pilih penilaianmu untuk tiap klaim, lalu lihat bedah 4 kriteria dan rujukan klinisnya.
          </p>
        </div>

        <div className="space-y-6">
          {FACT_CHECK_CLAIMS.map((item, idx) => {
            const chosen = answers[item.id];
            const isRevealed = Boolean(chosen);
            const isMatch = chosen === item.verdict;

            return (
              <article
                key={item.id}
                className="pt-5 first:pt-0 border-t first:border-t-0 border-[rgba(94,33,43,0.12)] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-accent-primary">
                    Klaim #{idx + 1} · {item.context}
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

                <p className="font-serif text-xl sm:text-2xl font-semibold text-ink-primary leading-snug prose-measure">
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
                        className={`pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-xs font-semibold ${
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
                  <div className="alert-enter surface-tinted rounded-[12px] p-4 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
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
                    <p className="text-xs sm:text-sm font-medium text-ink-primary pt-2 border-t border-[rgba(94,33,43,0.1)]">
                      Kesimpulan praktis: {item.summary}{' '}
                      <span className="text-ink-muted font-normal">({item.source})</span>
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Transparent Source & Review Register (Section 24.2) */}
      <div className="surface-panel rounded-[16px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(94,33,43,0.12)]">
          <div>
            <h4 className="font-serif text-2xl font-bold text-ink-primary inline-flex items-center gap-2">
              <SearchCheck className="w-5 h-5 text-accent-primary" aria-hidden="true" />
              <span>Register Sumber &amp; Tata Kelola Klinis</span>
            </h4>
            <p className="text-xs text-ink-secondary mt-0.5">
              Setiap klaim memisahkan secara jujur antara Fakta Ilmiah (FS), Rekomendasi Klinis (RK), dan Kepercayaan Tradisional/Belum Terverifikasi (Desember 2026).
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-sage text-accent-sageText text-xs font-bold">
            <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Wajib Review SpOG &amp; Apoteker Sebelum Final</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[rgba(94,33,43,0.14)] text-ink-muted">
                <th className="py-2.5 pr-3 font-bold">Topik</th>
                <th className="py-2.5 px-3 font-bold">Ringkasan Bukti</th>
                <th className="py-2.5 px-3 font-bold">Jenis</th>
                <th className="py-2.5 px-3 font-bold">Sumber</th>
                <th className="py-2.5 pl-3 font-bold">Status Review</th>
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
      </div>
    </div>
  );
}
