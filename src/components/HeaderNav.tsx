import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  const navRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Partial<Record<MainTabId, HTMLButtonElement | null>>>({});
  const [clipInset, setClipInset] = useState<string | null>(null);

  const measureClip = useCallback(() => {
    const container = navRef.current;
    const activeEl = tabRefs.current[activeTab];
    if (!container || !activeEl) return;

    const totalW = container.offsetWidth;
    if (totalW <= 0) return;

    const left = activeEl.offsetLeft;
    const right = Math.max(0, totalW - (left + activeEl.offsetWidth));
    setClipInset(`inset(4px ${right.toFixed(1)}px 4px ${left.toFixed(1)}px round 11px)`);
  }, [activeTab]);

  useLayoutEffect(() => {
    measureClip();
  }, [measureClip, hasRedFlags]);

  useEffect(() => {
    const handleResize = () => measureClip();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [measureClip]);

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
      <header className="no-print safe-top-bar sticky top-0 z-30 bg-canvas/92 backdrop-blur-md border-b border-[rgba(94,33,43,0.13)]">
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
              className="pressable hover-border-strong min-h-[44px] px-3.5 sm:px-4 py-2 rounded-[12px] bg-surface-elevated hover:bg-surface-subtle text-ink-primary border border-[rgba(94,33,43,0.2)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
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

        {/* Desktop Top Navigation with Synchronized Clip-Path Pill Overlay */}
        <div className="hidden md:block border-t border-[rgba(94,33,43,0.08)] bg-surface-elevated/75">
          <div className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between gap-4">
            <nav
              ref={navRef}
              role="tablist"
              aria-label="Navigasi Utama In Her Cycle"
              className="relative inline-flex p-1 rounded-[14px] bg-surface-subtle border border-[rgba(94,33,43,0.12)] gap-1"
            >
              {/* Base interactive tab row */}
              {NAV_TABS.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                const showCareIndicator = id === 'care' && hasRedFlags;
                return (
                  <button
                    key={id}
                    ref={(el) => {
                      tabRefs.current[id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-desk-${id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onSelectTab(id)}
                    onKeyDown={handleKeyDown}
                    className={`pressable min-h-[42px] px-4 py-2 rounded-[11px] text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap ${
                      !clipInset && isActive
                        ? 'bg-accent-primary text-[#FFFDFC]'
                        : 'text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                    <span>{label}</span>
                    {showCareIndicator && (
                      <span
                        className="w-2 h-2 rounded-full shrink-0 bg-status-alertText"
                        aria-label="Ada sinyal tanda bahaya tercatat"
                      />
                    )}
                  </button>
                );
              })}

              {/* Clipped active-state mirror (text + burgundy fill transition in perfect sync) */}
              {clipInset && (
                <div
                  aria-hidden="true"
                  className="tab-clip-overlay pointer-events-none absolute inset-0 inline-flex p-1 gap-1 bg-accent-primary rounded-[14px]"
                  style={{ clipPath: clipInset }}
                >
                  {NAV_TABS.map(({ id, label, Icon }) => {
                    const showCareIndicator = id === 'care' && hasRedFlags;
                    return (
                      <div
                        key={`mirror-${id}`}
                        className="min-h-[42px] px-4 py-2 rounded-[11px] text-sm font-semibold text-[#FFFDFC] inline-flex items-center gap-2 whitespace-nowrap"
                      >
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.85} />
                        <span>{label}</span>
                        {showCareIndicator && (
                          <span className="w-2 h-2 rounded-full shrink-0 bg-[#FCEAEA]" />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </nav>

            <span className="hidden lg:inline text-xs font-medium text-ink-muted whitespace-nowrap tabular-nums">
              {formatFullDayDateID(TODAY_STR)} · @oh.hiiladies
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Persistent Bottom Dock (< 768px) with safe-area padding */}
      <nav
        role="tablist"
        aria-label="Navigasi Utama Mobile"
        className="no-print safe-bottom-dock md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-elevated/96 backdrop-blur-md border-t border-[rgba(94,33,43,0.15)] px-2 pt-1.5"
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
                <Icon className="w-4 h-4" strokeWidth={isActive ? 2.1 : 1.85} aria-hidden="true" />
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
