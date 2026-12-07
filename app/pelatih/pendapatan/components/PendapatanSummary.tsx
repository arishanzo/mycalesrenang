interface PendapatanSummaryProps {
  periode: string;
  totalSesi: number;
  honorSesi: number;
  transport: number;
  bonus: number;
  totalDiterima: number;
  avgPerSesi: number;
  statusPencairan: string | null;
  infoRekening: string | null;
  tanggalDibayar: string | null;
  formatRupiah: (n: number) => string;
}

export function PendapatanSummary({
  periode, totalSesi, honorSesi, transport, bonus,
  totalDiterima, avgPerSesi, statusPencairan, infoRekening, tanggalDibayar, formatRupiah,
}: PendapatanSummaryProps) {
  const sudahDibayar = statusPencairan === 'Sudah Ditransfer';
  const fmt = (n: number) => formatRupiah(isNaN(n) || !isFinite(n) ? 0 : n);

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-[#061829] text-white rounded-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/65">Total Pendapatan Bersih</p>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/10 text-cyan-300">
            {totalSesi} sesi
          </span>
        </div>
        <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums">
          {fmt(totalDiterima)}
        </p>
        <p className="mt-1.5 text-[11px] text-white/50">{periode}</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 p-5 flex flex-col justify-between">
        <p className="text-xs font-medium text-slate-500">Rincian Honor & Transport</p>
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Honor Mengajar</span>
            <span className="font-semibold text-slate-900 tabular-nums">{fmt(honorSesi)}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Transport</span>
            <span className="font-semibold text-slate-900 tabular-nums">{fmt(transport)}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Bonus</span>
            <span className="font-semibold text-slate-900 tabular-nums">{fmt(bonus)}</span>
          </div>
        </div>
        <p className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400 tabular-nums">
          Rata-rata {fmt(avgPerSesi)} / sesi
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 p-5 flex flex-col justify-between">
        <p className="text-xs font-medium text-slate-500">Status Pencairan</p>
        <div className="mt-3">
          {statusPencairan ? (
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ${
              sudahDibayar
                ? 'bg-emerald-50 text-emerald-700 ring-emerald-200/80'
                : 'bg-amber-50 text-amber-700 ring-amber-200/80'
            }`}>
              {statusPencairan}
            </span>
          ) : (
            <span className="text-xs text-slate-400 italic">Belum ada slip gaji</span>
          )}
        </div>
        <div className="mt-3 text-[11px] text-slate-500 space-y-0.5">
          {infoRekening && <p>Rekening: {infoRekening}</p>}
          {tanggalDibayar && (
            <p className="text-slate-400">
              {sudahDibayar ? 'Dibayar:' : 'Estimasi:'} {tanggalDibayar}
            </p>
          )}
          {!infoRekening && !tanggalDibayar && (
            <p className="text-slate-400 italic">Data slip belum tersedia</p>
          )}
        </div>
      </div>
    </section>
  );
}
