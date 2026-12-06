import { SalarySlip, formatRupiah } from '../../data/mockPelatih';

interface PendapatanSummaryProps {
  currentSlip: SalarySlip;
  avgFeePerSession: number;
}

export function PendapatanSummary({
  currentSlip,
  avgFeePerSession,
}: PendapatanSummaryProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-[#061829] text-white rounded-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/65">Total Pendapatan Bersih</p>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/10 text-cyan-300">
            {currentSlip.totalSessions} sesi
          </span>
        </div>
        <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums">
          {formatRupiah(currentSlip.totalAmount)}
        </p>
        <p className="mt-1.5 text-[11px] text-white/50">{currentSlip.period}</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 p-5 flex flex-col justify-between">
        <p className="text-xs font-medium text-slate-500">
          Rincian Honor & Transport
        </p>
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Honor Mengajar</span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {formatRupiah(currentSlip.sessionEarnings)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Transport & Bonus</span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {formatRupiah(currentSlip.transportTotal + currentSlip.bonus)}
            </span>
          </div>
        </div>
        <p className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400 tabular-nums">
          Rata-rata {formatRupiah(avgFeePerSession)} / sesi
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 p-5 flex flex-col justify-between">
        <p className="text-xs font-medium text-slate-500">Status Pencairan</p>
        <div className="mt-3">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ${
              currentSlip.status === 'Sudah Ditransfer'
                ? 'bg-emerald-50 text-emerald-700 ring-emerald-200/80'
                : 'bg-amber-50 text-amber-700 ring-amber-200/80'
            }`}
          >
            {currentSlip.status}
          </span>
        </div>
        <div className="mt-3 text-[11px] text-slate-500 space-y-0.5">
          <p>Rekening: {currentSlip.bankInfo}</p>
          <p className="text-slate-400">Jadwal: {currentSlip.paidAt}</p>
        </div>
      </div>
    </section>
  );
}
