import React from 'react';
import {
  Activity,
  BookOpen,
  ClipboardList,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { LearningTrack, MainTabId } from '../types/lms';
import { TODAY_STR } from '../data/cycleData';
import { formatFullDayDateID } from '../utils/cycleLogic';
import { BrandMark } from './BrandMark';

interface HeaderNavProps {
  userName: string;
  activeTab: MainTabId;
  track: LearningTrack;
  hasRedFlags: boolean;
  onSelectTab: (tab: MainTabId) => void;
  onOpenSettings: () => void;
}

const NAV_TABS: Array<{
  id: MainTabId;
  label: string;
  mobileLabel: string;
  Icon: typeof Activity;
}> = [
  {
    id: 'rhythm',
    label: 'Siklusku',
    mobileLabel: 'Siklusku',
    Icon: Activity,
  },
  {
    id: 'curriculum',
    label: 'Kurikulum 6 Pekan',
    mobileLabel: 'Kurikulum',
    Icon: BookOpen,
  },
  {
    id: 'care',
    label: 'Kartu & Rujukan',
    mobileLabel: 'Rujukan',
    Icon: ClipboardList,
  },
  {
    id: 'community',
    label: 'Ruang Aman',
    mobileLabel: 'Ruang Aman',
    Icon: ShieldCheck,
  },
];

export function HeaderNav({
  userName,
  activeTab,
  track,
  hasRedFlags,
  onSelectTab,
  onOpenSettings,
}: HeaderNavProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const order: MainTabId[] = ['rhythm', 'curriculum', 'care', 'community'];
    const idx = order.indexOf(activeTab);
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const nextTab = order[(idx + dir + order.length) % order.length];
    onSelectTab(nextTab);
    document.getElementById(`tab-desk-${nextTab}`)?.focus();
  };

  return (
    <>
      <header className="no-print sticky top-0 z-30 bg-canvas/92 backdrop-blur-md border-b border-[rgba(94,33,43,0.13)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[14px] bg-surface-elevated border border-[rgba(94,33,43,0.14)] overflow-hidden flex items-center justify-center shrink-0">
              <BrandMark variant="full" alt="Logo Ladies & Gentlewomen" />
            </div>

            <div className="min-w-0">
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-ink-primary leading-tight truncate">
                Oh hii,{' '}
                <span className="italic font-semibold text-accent-primary">
                  {userName}
                </span>
              </h1>
              <p className="text-xs text-ink-secondary truncate">
                <span className="sm:hidden font-medium">Know Your Own Normal</span>
                <span className="hidden sm:inline">
                  In Her Cycle:{' '}
                  <span className="font-semibold">Know Your Own Normal</span> ·{' '}
                  {track === 'dasar' ? 'Jalur Dasar' : 'Jalur Pendalaman'}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSettings}
              className="pressable min-h-[44px] px-3.5 sm:px-4 py-2 rounded-[12px] bg-surface-elevated hover:bg-surface-subtle text-ink-primary border border-[rgba(94,33,43,0.22)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <SlidersHorizontal
                className="w-4 h-4 text-accent-primary shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span>Atur Siklus</span>
            </button>
          </div>
        </div>

        {/* Desktop Top Navigation */}
        <div className="hidden md:block border-t border-[rgba(94,33,43,0.08)] bg-surface-elevated/75">
          <div className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between gap-4">
            <nav
              role="tablist"
              aria-label="Navigasi Utama In Her Cycle"
              className="inline-flex p-1 rounded-[14px] bg-surface-subtle border border-[rgba(94,33,43,0.12)] gap-1"
            >
              {NAV_TABS.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                const showCareIndicator = id === 'care' && hasRedFlags;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`tab-desk-${id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onSelectTab(id)}
                    onKeyDown={handleKeyDown}
                    className={`pressable min-h-[42px] px-4 py-2 rounded-[11px] text-sm inline-flex items-center gap-2 whitespace-nowrap ${
                      isActive
                        ? 'font-semibold bg-accent-primary text-[#FFFDFC]'
                        : 'font-medium text-ink-secondary hover:text-ink-primary hover:bg-surface-elevated/90'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                    <span>{label}</span>
                    {showCareIndicator && (
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isActive ? 'bg-[#FCEAEA]' : 'bg-status-alertText'
                        }`}
                        aria-label="Ada sinyal tanda bahaya tercatat"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <span className="hidden lg:inline text-xs font-medium text-ink-muted whitespace-nowrap tabular-nums">
              {formatFullDayDateID(TODAY_STR)} · @oh.hiiladies
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Persistent Bottom Dock (< 768px) */}
      <nav
        role="tablist"
        aria-label="Navigasi Utama Mobile"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-elevated/96 backdrop-blur-md border-t border-[rgba(94,33,43,0.15)] px-2 py-1.5"
      >
        <div className="grid grid-cols-4 gap-1 max-w-lg mx-auto">
          {NAV_TABS.map(({ id, mobileLabel, Icon }) => {
            const isActive = activeTab === id;
            const showCareIndicator = id === 'care' && hasRedFlags;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-mob-${id}`}
                aria-selected={isActive}
                aria-controls={`panel-${id}`}
                onClick={() => onSelectTab(id)}
                className={`pressable relative min-h-[48px] py-1.5 px-1 rounded-[12px] flex flex-col items-center justify-center gap-1 whitespace-nowrap ${
                  isActive
                    ? 'bg-accent-blush text-accent-primary font-bold'
                    : 'text-ink-secondary font-medium'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
                <span className="text-[11px] leading-none">{mobileLabel}</span>
                {showCareIndicator && (
                  <span
                    className="absolute top-1.5 right-3 w-2 h-2 rounded-full bg-status-alertText"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
