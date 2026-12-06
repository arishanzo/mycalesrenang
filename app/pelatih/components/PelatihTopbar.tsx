'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { INITIAL_COACH_PROFILE } from '../data/mockPelatih';

const subscribeToNothing = () => () => {};
const getServerDate = () => '';
const getCurrentDate = () =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(new Date());

interface PelatihTopbarProps {
  title: string;
  subtitle?: string;
  initials: string;
  onOpenMenu: () => void;
}

export function PelatihTopbar({
  title,
  subtitle,
  initials,
  onOpenMenu,
}: PelatihTopbarProps) {
  const currentDate = useSyncExternalStore(
    subscribeToNothing,
    getCurrentDate,
    getServerDate
  );

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Buka menu navigasi"
          className="lg:hidden p-2 -ml-1 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-slate-900 truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-slate-500 truncate hidden sm:block">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {currentDate && (
          <span className="hidden md:inline-flex items-center px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
            {currentDate}
          </span>
        )}
        <Link
          href="/pelatih/biodata"
          className="flex items-center gap-2.5 pl-3 border-l border-slate-200 group"
        >
          <div className="w-8 h-8 rounded-full bg-[#072640] text-white text-xs font-semibold flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div className="hidden sm:block leading-tight text-left">
            <p className="text-xs font-semibold text-slate-800 group-hover:text-[#072640] transition-colors">
              {INITIAL_COACH_PROFILE.nickname}
            </p>
            <p className="text-[11px] text-slate-400">Instruktur Aktif</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
