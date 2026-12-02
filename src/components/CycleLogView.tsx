import React, { useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Edit3,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { AppState, CycleRecord } from '../types/lms';
import {
  FLOW_OPTIONS,
  MOOD_OPTIONS,
  PHASE_CONTENT,
  RED_FLAG_SYMPTOMS,
  SYMPTOM_OPTIONS,
  TODAY_STR,
} from '../data/cycleData';
import {
  buildCalendarMonth,
  calculateCycleStatus,
  computeCycleLengthsFromHistory,
  formatDateID,
  formatFullDayDateID,
  formatMonthYearID,
  getSortedCycleHistory,
} from '../utils/cycleLogic';

interface CycleLogViewProps {
  appState: AppState;
  onSelectDate: (dateStr: string) => void;
  onQuickLogDate: (dateStr: string) => void;
  onUpdateDateMood: (dateStr: string, mood: string) => void;
  onUpdateDateFlow: (
    dateStr: string,
    flow: NonNullable<AppState['logs'][string]['flow']>
  ) => void;
  onToggleDateSymptom: (dateStr: string, symptom: string) => void;
  onAddCycleRecord: (record: Omit<CycleRecord, 'id'>) => void;
  onDeleteCycleRecord: (id: string) => void;
}

const WEEKDAY_HEADERS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function CycleLogView({
  appState,
  onSelectDate,
  onQuickLogDate,
  onUpdateDateMood,
  onUpdateDateFlow,
  onToggleDateSymptom,
  onAddCycleRecord,
  onDeleteCycleRecord,
}: CycleLogViewProps) {
  const todayParts = TODAY_STR.split('-').map(Number);
  const [viewYear, setViewYear] = useState(todayParts[0]);
  const [viewMonth, setViewMonth] = useState(todayParts[1] - 1);
  const [monthDir, setMonthDir] = useState<'forward' | 'backward' | null>(null);
  const [isEditingSelected, setIsEditingSelected] = useState(false);

  // Add past cycle record form
  const [newStart, setNewStart] = useState('');
  const [newDuration, setNewDuration] = useState('6');
  const [newNotes, setNewNotes] = useState('');
  const [historyErr, setHistoryErr] = useState<string | null>(null);

  const { leadingEmptyDays, cells } = buildCalendarMonth(
    viewYear,
    viewMonth,
    appState,
    appState.logs,
    TODAY_STR,
    appState.cycleHistory
  );

  const selectedDate = appState.selectedCalendarDate;
  const selectedStatus = calculateCycleStatus(selectedDate, appState);
  const selectedLog = appState.logs[selectedDate];
  const hasSelectedLog = Boolean(
    selectedLog &&
      (selectedLog.mood ||
        selectedLog.symptoms.length > 0 ||
        (selectedLog.flow && selectedLog.flow !== 'none'))
  );

  const sortedHistory = getSortedCycleHistory(appState.cycleHistory);
  const cycleLengths = computeCycleLengthsFromHistory(sortedHistory);

  const handlePrevMonth = () => {
    setMonthDir('backward');
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    setMonthDir('forward');
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleAddHistory = (e: React.FormEvent) => {
    e.preventDefault();
    const dur = parseInt(newDuration, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(newStart)) {
      setHistoryErr('Pilih tanggal Hari ke-1 haid yang valid.');
      return;
    }
    if (Number.isNaN(dur) || dur < 1 || dur > 45) {
      setHistoryErr('Durasi haid harus antara 1 hingga 45 hari.');
      return;
    }
    if (appState.cycleHistory.some((r) => r.startDate === newStart)) {
      setHistoryErr('Tanggal awal siklus tersebut sudah tercatat.');
      return;
    }
    setHistoryErr(null);
    onAddCycleRecord({
      startDate: newStart,
      periodDuration: dur,
      notes: newNotes.trim() || undefined,
    });
    setNewStart('');
    setNewDuration('6');
    setNewNotes('');
  };

  const shortPhase = PHASE_CONTENT[selectedStatus.phaseKey].badge
    .split('·')[0]
    .trim();
  const phasePillText = selectedStatus.isBeforeStart
    ? 'Sebelum HPHT terakhir'
    : `${selectedStatus.isFutureCycle ? 'Prediksi ' : ''}Hari ke-${selectedStatus.cycleDay} · ${shortPhase}`;

  return (
    <div className="space-y-6 panel-enter">
      {/* Legend Strip */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary">
            Kalender &amp; Riwayat Siklus
          </h3>
          <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
            Catat minimal 3 kali mulai haid supaya kamu bisa lihat seberapa teratur jadwalmu dari bulan ke bulan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-ink-secondary bg-surface-elevated px-3.5 py-2 rounded-[12px] border border-[rgba(94,33,43,0.13)]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Droplet className="w-3.5 h-3.5 text-accent-primary fill-accent-primary" aria-hidden="true" />
            <span>Haid Tercatat</span>
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <CalendarClock className="w-3.5 h-3.5 text-accent-primary" aria-hidden="true" />
            <span>Prediksi Haid</span>
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-accent-sageText" aria-hidden="true" />
            <span>Ovulasi</span>
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <AlertTriangle className="w-3.5 h-3.5 text-status-alertText" aria-hidden="true" />
            <span>Tanda Bahaya</span>
          </span>
        </div>
      </div>

      {/* 2-Column Calendar + Day Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 surface-panel rounded-[16px] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-5">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Bulan sebelumnya"
              className="pressable min-h-[44px] min-w-[44px] rounded-[12px] bg-surface-subtle hover:bg-accent-blush text-ink-primary border border-[rgba(94,33,43,0.12)] flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="text-center">
              <h4 className="font-serif text-2xl font-bold text-ink-primary">
                {formatMonthYearID(viewYear, viewMonth)}
              </h4>
              <p className="text-[11px] text-ink-muted">
                Ketuk tanggal untuk melihat atau mengubah catatan harian
              </p>
            </div>

            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Bulan berikutnya"
              className="pressable min-h-[44px] min-w-[44px] rounded-[12px] bg-surface-subtle hover:bg-accent-blush text-ink-primary border border-[rgba(94,33,43,0.12)] flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="grid grid-cols-7 gap-1.5 text-center text-xs font-bold text-ink-muted mb-2"
            aria-hidden="true"
          >
            {WEEKDAY_HEADERS.map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          <div className="overflow-x-clip">
            <div
              key={`${viewYear}-${viewMonth}`}
              role="grid"
              aria-label="Kalender siklus bulanan"
              className={`grid grid-cols-7 gap-1.5 ${
                monthDir === 'forward'
                  ? 'step-enter-forward'
                  : monthDir === 'backward'
                    ? 'step-enter-backward'
                    : ''
              }`}
            >
            {Array.from({ length: leadingEmptyDays }).map((_, idx) => (
              <div key={`empty-${idx}`} aria-hidden="true" />
            ))}

            {cells.map((cell) => {
              const isSelected = cell.dateStr === selectedDate;
              let toneClasses =
                'bg-surface-subtle/60 hover:bg-surface-subtle text-ink-primary font-medium';

              if (cell.kind === 'period') {
                toneClasses = 'bg-accent-primary text-[#FFFDFC] font-bold';
              } else if (cell.kind === 'predicted_period') {
                toneClasses =
                  'bg-accent-blush text-ink-primary border border-dashed border-accent-primary font-semibold';
              } else if (cell.kind === 'ovulation') {
                toneClasses =
                  'bg-accent-sage text-accent-sageText border border-[rgba(61,85,56,0.3)] font-bold';
              }

              const ringClasses = isSelected
                ? 'ring-2 ring-ink-primary ring-offset-2 ring-offset-surface-elevated z-10'
                : cell.isToday
                  ? 'ring-1 ring-accent-primary'
                  : '';

              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => {
                    onSelectDate(cell.dateStr);
                    setIsEditingSelected(false);
                  }}
                  aria-pressed={isSelected}
                  aria-label={`${formatFullDayDateID(cell.dateStr)}, ${cell.statusText}${cell.hasLog ? ', memiliki catatan' : ''}${cell.hasRedFlagLog ? ', memiliki catatan tanda bahaya' : ''}`}
                  className={`pressable min-h-[48px] rounded-[11px] p-1 flex flex-col items-center justify-between text-xs tabular-nums relative ${toneClasses} ${ringClasses}`}
                >
                  <span className="h-3 flex items-center justify-center">
                    {cell.hasRedFlagLog ? (
                      <AlertTriangle
                        className={`w-3 h-3 ${
                          cell.kind === 'period' ? 'text-[#FCEAEA]' : 'text-status-alertText'
                        }`}
                        aria-hidden="true"
                      />
                    ) : cell.kind === 'period' ? (
                      <Droplet className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                    ) : cell.kind === 'ovulation' ? (
                      <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                    ) : null}
                  </span>
                  <span className="leading-none">{cell.dayNumber}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      cell.hasLog
                        ? cell.kind === 'period'
                          ? 'bg-[#FFFDFC]'
                          : 'bg-ink-primary'
                        : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
            </div>
          </div>
        </div>

        {/* Right: Day Inspector */}
        <aside
          aria-labelledby="inspector-heading"
          aria-live="polite"
          className="lg:col-span-5 editorial-wash rounded-[16px] p-5 sm:p-6 space-y-4"
        >
          <div className="border-b border-[rgba(94,33,43,0.12)] pb-4">
            <div className="flex items-center justify-between gap-2">
              <h4
                id="inspector-heading"
                className="font-serif text-2xl font-bold text-ink-primary"
              >
                {formatFullDayDateID(selectedDate)}
              </h4>
              {hasSelectedLog && (
                <button
                  type="button"
                  onClick={() => setIsEditingSelected((v) => !v)}
                  aria-expanded={isEditingSelected}
                  className="pressable px-2.5 py-1.5 rounded-[10px] bg-surface-elevated hover:bg-surface-subtle text-ink-primary border border-[rgba(94,33,43,0.16)] text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <Edit3 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isEditingSelected ? 'Selesai' : 'Ubah'}</span>
                </button>
              )}
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-elevated border border-[rgba(94,33,43,0.14)] text-xs font-semibold text-accent-primary tabular-nums">
              {phasePillText}
            </div>
          </div>

          <div className="space-y-4">
            {hasSelectedLog || isEditingSelected ? (
              <>
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-ink-muted block">
                    Suasana Hati &amp; Aliran
                  </span>
                  {isEditingSelected ? (
                    <div className="space-y-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {MOOD_OPTIONS.map(({ label }) => {
                          const active = selectedLog?.mood === label;
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => onUpdateDateMood(selectedDate, label)}
                              aria-pressed={active}
                              className={`pressable px-3 py-1.5 rounded-[10px] text-xs font-semibold border ${
                                active
                                  ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                                  : 'bg-surface-elevated text-ink-primary border-[rgba(94,33,43,0.14)] hover:bg-accent-blush'
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {FLOW_OPTIONS.map(({ value, label }) => {
                          const active = (selectedLog?.flow || 'none') === value;
                          return (
                            <button
                              key={value}
                              type="button"
                              onClick={() => onUpdateDateFlow(selectedDate, value)}
                              aria-pressed={active}
                              className={`pressable px-2.5 py-1 rounded-[10px] text-xs font-semibold border ${
                                active
                                  ? 'bg-accent-blush text-accent-primary border-accent-primary'
                                  : 'bg-surface-elevated text-ink-secondary border-[rgba(94,33,43,0.14)]'
                              }`}
                            >
                              Aliran: {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm font-bold text-ink-primary">
                      {selectedLog?.mood || 'Belum dipilih'} · Aliran:{' '}
                      {FLOW_OPTIONS.find((f) => f.value === (selectedLog?.flow || 'none'))
                        ?.label || 'Tidak ada'}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[rgba(94,33,43,0.1)] space-y-2">
                  <span className="text-xs font-bold text-ink-muted block">
                    Sinyal Fisik &amp; Tanda Bahaya
                  </span>
                  {isEditingSelected ? (
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {SYMPTOM_OPTIONS.map((sym) => {
                          const active = selectedLog?.symptoms.includes(sym);
                          return (
                            <button
                              key={sym}
                              type="button"
                              onClick={() => onToggleDateSymptom(selectedDate, sym)}
                              aria-pressed={active}
                              className={`pressable px-2.5 py-1.5 rounded-[10px] text-xs font-semibold border ${
                                active
                                  ? 'bg-accent-sage text-accent-sageText border-accent-sageText'
                                  : 'bg-surface-elevated text-ink-primary border-[rgba(94,33,43,0.14)] hover:bg-surface-subtle'
                              }`}
                            >
                              {sym}
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {RED_FLAG_SYMPTOMS.map((sym) => {
                          const active = selectedLog?.symptoms.includes(sym);
                          return (
                            <button
                              key={sym}
                              type="button"
                              onClick={() => onToggleDateSymptom(selectedDate, sym)}
                              aria-pressed={active}
                              className={`pressable px-2.5 py-1.5 rounded-[10px] text-xs font-semibold border ${
                                active
                                  ? 'bg-status-alertText text-[#FFFDFC] border-status-alertText'
                                  : 'bg-status-alertBg/70 text-status-alertText border-[rgba(140,29,46,0.25)]'
                              }`}
                            >
                              {sym}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedLog && selectedLog.symptoms.length > 0 ? (
                        selectedLog.symptoms.map((sym) => {
                          const isFlag = RED_FLAG_SYMPTOMS.includes(sym);
                          return (
                            <span
                              key={sym}
                              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                isFlag
                                  ? 'bg-status-alertBg text-status-alertText border border-[rgba(140,29,46,0.25)]'
                                  : 'bg-accent-sage text-accent-sageText'
                              }`}
                            >
                              {sym}
                            </span>
                          );
                        })
                      ) : (
                        <span className="text-xs text-ink-muted">
                          Belum ada gejala tercatat
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setIsEditingSelected((v) => !v)}
                  className="pressable w-full min-h-[42px] px-4 py-2 rounded-[12px] bg-surface-elevated hover:bg-surface-subtle text-ink-primary border border-[rgba(94,33,43,0.2)] text-xs font-semibold"
                >
                  {isEditingSelected ? 'Selesai Memperbarui' : 'Ubah Catatan Tanggal Ini'}
                </button>
              </>
            ) : (
              <div className="py-3 text-center space-y-3">
                <p className="font-serif italic text-lg text-ink-primary">
                  Belum ada catatan pada tanggal ini.
                </p>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Mencatat aliran, nyeri, dan suasana hati membantumu membawa data objektif untuk dirimu dan tenaga kesehatan.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onQuickLogDate(selectedDate);
                    setIsEditingSelected(true);
                  }}
                  className="pressable min-h-[44px] px-4 py-2.5 rounded-[12px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold whitespace-nowrap"
                >
                  Tambah Catatan Tanggal Ini
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Multi-Cycle History Manager (LO2: Read Your Pattern) */}
      <div className="surface-panel rounded-[16px] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[rgba(94,33,43,0.12)]">
          <div>
            <h4 className="font-serif text-2xl font-bold text-ink-primary">
              Riwayat Multi-Siklus (Hitungan Panjang &amp; Keteraturan)
            </h4>
            <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
              Panjang siklus dihitung otomatis dari Hari ke-1 haid ke sehari sebelum Hari ke-1 haid berikutnya.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-surface-subtle text-xs font-bold text-ink-primary tabular-nums self-start sm:self-auto">
            {sortedHistory.length} siklus tercatat
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Recorded Cycles Table */}
          <div className="lg:col-span-7 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-[rgba(94,33,43,0.14)] text-ink-muted text-xs">
                  <th className="py-2 pr-3 font-semibold">Hari ke-1 Haid</th>
                  <th className="py-2 px-3 font-semibold">Durasi</th>
                  <th className="py-2 px-3 font-semibold">Panjang Siklus</th>
                  <th className="py-2 pl-3 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(94,33,43,0.1)]">
                {sortedHistory.map((rec, idx) => {
                  const len = idx < cycleLengths.length ? cycleLengths[idx] : null;
                  const isLongBleed = rec.periodDuration > 8;
                  return (
                    <tr key={rec.id}>
                      <td className="py-3 pr-3">
                        <span className="font-semibold text-ink-primary tabular-nums block">
                          {formatDateID(rec.startDate)}
                        </span>
                        {rec.notes && (
                          <span className="text-xs text-ink-muted block mt-0.5">
                            {rec.notes}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 tabular-nums whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                            isLongBleed
                              ? 'bg-status-alertBg text-status-alertText'
                              : 'bg-surface-subtle text-ink-primary'
                          }`}
                        >
                          {rec.periodDuration} hari
                        </span>
                      </td>
                      <td className="py-3 px-3 tabular-nums whitespace-nowrap text-ink-secondary font-medium">
                        {len !== null ? `${len} hari` : 'Siklus berjalan'}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        {sortedHistory.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onDeleteCycleRecord(rec.id)}
                            aria-label={`Hapus catatan siklus ${formatDateID(rec.startDate)}`}
                            className="pressable p-2 rounded-[8px] text-ink-muted hover:text-status-alertText hover:bg-status-alertBg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Add New Cycle Record Form */}
          <form
            onSubmit={handleAddHistory}
            className="lg:col-span-5 surface-tinted rounded-[14px] p-4 space-y-3"
          >
            <h5 className="text-xs font-bold uppercase tracking-wider text-ink-primary">
              Tambah Catatan Siklus Baru / Lampau
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="new-cycle-start"
                  className="block text-xs font-semibold text-ink-secondary mb-1"
                >
                  Tanggal Hari ke-1
                </label>
                <input
                  id="new-cycle-start"
                  type="date"
                  value={newStart}
                  onChange={(e) => setNewStart(e.target.value)}
                  required
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs text-ink-primary tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="new-cycle-dur"
                  className="block text-xs font-semibold text-ink-secondary mb-1"
                >
                  Durasi Haid (hari)
                </label>
                <input
                  id="new-cycle-dur"
                  type="number"
                  min={1}
                  max={45}
                  value={newDuration}
                  onChange={(e) => setNewDuration(e.target.value)}
                  required
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs text-ink-primary tabular-nums"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="new-cycle-notes"
                className="block text-xs font-semibold text-ink-secondary mb-1"
              >
                Catatan Singkat (opsional)
              </label>
              <input
                id="new-cycle-notes"
                type="text"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="Mis. sedang stres kerja, aliran deras hari ke-2"
                maxLength={120}
                className="w-full min-h-[40px] px-3 py-1.5 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs text-ink-primary"
              />
            </div>

            {historyErr && (
              <p role="alert" className="text-xs font-semibold text-status-alertText">
                {historyErr}
              </p>
            )}

            <button
              type="submit"
              className="pressable w-full min-h-[42px] px-4 py-2 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Simpan ke Riwayat Siklus</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
