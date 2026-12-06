interface AbsensiStatsProps {
  todayTotal: number;
  todayDone: number;
  pendingCount: number;
  totalHadir: number;
}

export function AbsensiStats({
  todayTotal,
  todayDone,
  pendingCount,
  totalHadir,
}: AbsensiStatsProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-xl border border-slate-200/80 p-5">
        <p className="text-xs font-medium text-slate-500">Jadwal Hari Ini</p>
        <div className="mt-2 flex items-baseline justify-between">
          <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {todayTotal} Sesi
          </p>
          <span className="text-xs font-medium text-[#0891B2]">
            {todayDone} selesai
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 p-5">
        <p className="text-xs font-medium text-slate-500">Menunggu Absensi</p>
        <div className="mt-2 flex items-baseline justify-between">
          <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {pendingCount} Sesi
          </p>
          <span className="text-xs text-slate-400">Perlu konfirmasi</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 p-5">
        <p className="text-xs font-medium text-slate-500">Total Kehadiran Tercatat</p>
        <div className="mt-2 flex items-baseline justify-between">
          <p className="text-2xl font-semibold tracking-tight text-[#072640] tabular-nums">
            {totalHadir} Pertemuan
          </p>
          <span className="text-xs text-emerald-600 font-medium">Terverifikasi</span>
        </div>
      </div>
    </section>
  );
}
