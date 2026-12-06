'use client';

import { Search, SlidersHorizontal } from 'lucide-react';
import { AttendanceStatus } from '../../data/mockPelatih';

const FILTER_OPTIONS: Array<'Semua' | AttendanceStatus> = [
  'Semua',
  'Terjadwal',
  'Hadir',
  'Reschedule',
  'Tidak Hadir',
];

interface AbsensiFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  scope: 'today' | 'all';
  onScopeChange: (value: 'today' | 'all') => void;
  statusFilter: 'Semua' | AttendanceStatus;
  onStatusFilterChange: (value: 'Semua' | AttendanceStatus) => void;
}

export function AbsensiFilters({
  search,
  onSearchChange,
  scope,
  onScopeChange,
  statusFilter,
  onStatusFilterChange,
}: AbsensiFiltersProps) {
  return (
    <section className="bg-white rounded-xl border border-slate-200/80 p-4 space-y-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari nama siswa, kolam, atau paket..."
            className="w-full h-10 pl-9 pr-3.5 rounded-lg border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5 transition-all"
          />
        </div>

        <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 border border-slate-200/60 self-start">
          <button
            type="button"
            onClick={() => onScopeChange('today')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              scope === 'today'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Hari Ini
          </button>
          <button
            type="button"
            onClick={() => onScopeChange('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              scope === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Semua Jadwal
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pt-1">
        <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        {FILTER_OPTIONS.map((opt) => {
          const active = statusFilter === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onStatusFilterChange(opt)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'bg-[#072640] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </section>
  );
}
