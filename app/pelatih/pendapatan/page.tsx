'use client';

import { useMemo, useState } from 'react';
import { Calendar, FileText } from 'lucide-react';
import { PelatihShell } from '../components/PelatihShell';
import {
  INITIAL_SESSIONS,
  SALARY_SLIPS,
  SalarySlip,
} from '../data/mockPelatih';
import { PendapatanSummary } from './components/PendapatanSummary';
import { PendapatanSessionTable } from './components/PendapatanSessionTable';
import { SlipGajiTable } from './components/SlipGajiTable';
import { SlipGajiModal } from './components/SlipGajiModal';

export default function PelatihPendapatanPage() {
  const [selectedMonth, setSelectedMonth] = useState<string>('2026-12');
  const [selectedSlip, setSelectedSlip] = useState<SalarySlip | null>(null);

  const completedSessions = useMemo(
    () =>
      INITIAL_SESSIONS.filter(
        (s) => s.status === 'Hadir' && s.date.startsWith(selectedMonth)
      ),
    [selectedMonth]
  );

  const currentSlip = useMemo(
    () => SALARY_SLIPS.find((s) => s.monthKey === selectedMonth) ?? SALARY_SLIPS[0],
    [selectedMonth]
  );

  const avgFeePerSession = useMemo(() => {
    if (currentSlip.totalSessions === 0) return 0;
    return Math.round(currentSlip.sessionEarnings / currentSlip.totalSessions);
  }, [currentSlip]);

  return (
    <PelatihShell
      title="Pendapatan & Gaji Pelatih"
      subtitle="Rekap honor mengajar les private, tunjangan transport, dan riwayat slip gaji"
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Periode Gaji:</span>
            <select
              aria-label="Pilih periode gaji"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-[#072640]"
            >
              {SALARY_SLIPS.map((slip) => (
                <option key={slip.id} value={slip.monthKey}>
                  {slip.period}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setSelectedSlip(currentSlip)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors self-start sm:self-auto cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#0891B2]" />
            <span>Lihat Slip Periode Ini</span>
          </button>
        </div>

        <PendapatanSummary
          currentSlip={currentSlip}
          avgFeePerSession={avgFeePerSession}
        />

        <PendapatanSessionTable
          periodLabel={currentSlip.period}
          sessions={completedSessions}
        />

        <SlipGajiTable
          slips={SALARY_SLIPS}
          onSelectSlip={(slip) => setSelectedSlip(slip)}
        />
      </div>

      {selectedSlip && (
        <SlipGajiModal
          slip={selectedSlip}
          onClose={() => setSelectedSlip(null)}
        />
      )}
    </PelatihShell>
  );
}
