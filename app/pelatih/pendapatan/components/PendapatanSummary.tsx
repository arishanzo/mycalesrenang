interface PendapatanSummaryProps {
  periode: string;
  totalSesi: number;
  honorSesi: number;
  transport: number;
  totalDiterima: number;
  avgPerSesi: number;
  formatRupiah: (n: number) => string;
}

export function PendapatanSummary({
  periode, totalSesi, honorSesi, transport,
  totalDiterima, avgPerSesi, formatRupiah,
}: PendapatanSummaryProps) {
  const fmt = (n: number) => formatRupiah(isNaN(n) || !isFinite(n) ? 0 : n);

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-[#061829] text-white rounded-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/65">Total Pendapatan</p>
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
        <p className="text-xs font-medium text-slate-500">Rincian Honor & Ongkos Pelatih</p>
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Honor Mengajar</span>
            <span className="font-semibold text-slate-900 tabular-nums">{fmt(honorSesi)}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Ongkos Pelatih</span>
            <span className="font-semibold text-slate-900 tabular-nums">{fmt(transport)}</span>
          </div>
        </div>
        <p className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400 tabular-nums">
          Rata-rata {fmt(avgPerSesi)} / sesi
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 p-5 flex flex-col justify-between">
        <p className="text-xs font-medium text-slate-500">Perhitungan Gaji</p>
        <div className="mt-3 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-500">Honor Pelatih</span>
            <span className="font-semibold text-slate-900 tabular-nums">{fmt(honorSesi)}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-500">Ongkos Pelatih</span>
            <span className="font-semibold text-slate-900 tabular-nums">+ {fmt(transport)}</span>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-2">
            <span className="font-semibold text-slate-700">Total ({totalSesi} sesi)</span>
            <span className="font-bold text-marine-900 tabular-nums">{fmt(totalDiterima)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
