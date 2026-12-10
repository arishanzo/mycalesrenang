'use client';

import { useMemo, useState } from 'react';
import { Calendar, FileText } from 'lucide-react';
import { PelatihShell } from '../components/PelatihShell';
import { usePelatihSession } from '../hook/usePelatihSession';
import { usePelatihGaji } from '../hook/usePelatihGaji';
import { usePelatihAbsensi } from '../hook/usePelatihAbsensi';
import { PelatihSlipGaji, PelatihAbsensiLes } from '../daftar/types/pelatih.types';
import { PendapatanSummary } from './components/PendapatanSummary';
import { PendapatanSessionTable } from './components/PendapatanSessionTable';
import { SlipGajiTable } from './components/SlipGajiTable';
import { SlipGajiModal } from './components/SlipGajiModal';

function getThisMonth() {
  return new Date().toISOString().slice(0, 7);
}

function formatRupiah(amount: number) {
  const safe = isNaN(amount) || !isFinite(amount) ? 0 : amount;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR',
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(safe);
}

function labelPeriode(monthKey: string) {
  if (!monthKey) return '-';
  const [y, m] = monthKey.split('-');
  return new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' })
    .format(new Date(Number(y), Number(m) - 1, 1));
}

export default function PelatihPendapatanPage() {
  const { pelatih } = usePelatihSession();
  const { slipGaji, loading: loadingSlip } = usePelatihGaji(pelatih?.id);
  const { absensi, loading: loadingAbsensi } = usePelatihAbsensi(pelatih?.id);

  // Default ke bulan ini, fallback ke slip pertama jika bulan ini tidak ada
  const [selectedMonth, setSelectedMonth] = useState<string>(() => getThisMonth());
  const [selectedSlip, setSelectedSlip] = useState<PelatihSlipGaji | null>(null);

  // Slip yang aktif dipilih — cari dari DB, bisa null jika belum ada
  const currentSlip = useMemo<PelatihSlipGaji | null>(
    () => slipGaji.find((s) => s.periode_bulan === selectedMonth) ?? null,
    [slipGaji, selectedMonth]
  );

  // Sesi hadir di periode aktif — langsung dari absensi real
  const sessionsPeriode = useMemo<PelatihAbsensiLes[]>(
    () => {
      const sesiUnik = new Map<string, PelatihAbsensiLes>();
      absensi
        .filter((a) => a.status_kehadiran === 'Hadir' && a.tanggal_sesi?.startsWith(selectedMonth))
        .forEach((a) => {
          const identity = a.pertemuan_ke ?? a.id ?? a.kode_sesi;
          sesiUnik.set(`${a.penugasan_id}:${identity}`, a);
        });
      return Array.from(sesiUnik.values());
    },
    [absensi, selectedMonth]
  );

  // Hitung dari absensi real (bukan dari slip, karena slip mungkin belum ada)
  const totalHonorSesi = useMemo(
    () => sessionsPeriode.reduce((sum, a) => sum + Number(a.honor_per_sesi ?? 0), 0),
    [sessionsPeriode]
  );
  const totalTransport = useMemo(
    () => sessionsPeriode.reduce((sum, a) => sum + Number(a.tunjangan_transport ?? 0), 0),
    [sessionsPeriode]
  );
  const honorPeriode = Number(currentSlip?.pendapatan_sesi ?? totalHonorSesi);
  const ongkosPeriode = Number(currentSlip?.total_transport ?? totalTransport);
  const totalDiterima = honorPeriode + ongkosPeriode;
  const avgPerSesi = sessionsPeriode.length > 0
    ? Math.round(totalDiterima / sessionsPeriode.length)
    : 0;

  // Daftar bulan unik dari absensi + slip untuk dropdown
  const periodeOptions = useMemo(() => {
    const fromSlip = slipGaji.map((s) => s.periode_bulan);
    const fromAbsensi = absensi
      .map((a) => a.tanggal_sesi?.slice(0, 7))
      .filter(Boolean) as string[];
    const all = Array.from(new Set([getThisMonth(), ...fromSlip, ...fromAbsensi])).sort().reverse();
    return all;
  }, [slipGaji, absensi]);

  const loading = loadingSlip || loadingAbsensi;

  return (
    <PelatihShell
      title="Pendapatan & Gaji Pelatih"
      subtitle="Rekap honor mengajar, ongkos pelatih, dan riwayat slip gaji"
    >
      <div className="space-y-6">

        {/* Toolbar periode */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Periode:</span>
            <select
              aria-label="Pilih periode gaji"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-[#072640]"
            >
              {periodeOptions.map((m) => (
                <option key={m} value={m}>{labelPeriode(m)}</option>
              ))}
            </select>
          </div>

          {currentSlip && (
            <button
              type="button"
              onClick={() => setSelectedSlip(currentSlip)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors self-start sm:self-auto cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#0891B2]" />
              <span>Lihat Slip Periode Ini</span>
            </button>
          )}
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-slate-400">Memuat data...</div>
        ) : (
          <>
            {/* Summary cards — dari slip jika ada, fallback dari kalkulasi absensi */}
            <PendapatanSummary
              periode={labelPeriode(selectedMonth)}
              totalSesi={sessionsPeriode.length}
              honorSesi={honorPeriode}
              transport={ongkosPeriode}
              totalDiterima={totalDiterima}
              avgPerSesi={avgPerSesi}
              formatRupiah={formatRupiah}
            />

            {/* Tabel sesi hadir periode ini */}
            <PendapatanSessionTable
              periode={labelPeriode(selectedMonth)}
              sessions={sessionsPeriode}
              formatRupiah={formatRupiah}
            />

            {/* Riwayat slip gaji — kosong jika tidak ada */}
            <SlipGajiTable
              slips={slipGaji}
              onSelectSlip={setSelectedSlip}
              formatRupiah={formatRupiah}
              labelPeriode={labelPeriode}
            />
          </>
        )}
      </div>

      {selectedSlip && (
        <SlipGajiModal
          slip={selectedSlip}
          pelatihNama={pelatih?.nama_lengkap ?? ''}
          pelatihKode={pelatih?.kode_pelatih ?? ''}
          rekeningPelatih={pelatih ?? null}
          formatRupiah={formatRupiah}
          labelPeriode={labelPeriode}
          onClose={() => setSelectedSlip(null)}
        />
      )}
    </PelatihShell>
  );
}
