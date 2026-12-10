'use client';

import { useMemo, useState, useCallback } from 'react';
import { ShieldCheck, ShieldAlert, Clock4 } from 'lucide-react';
import { PelatihShell } from '../components/PelatihShell';
import { usePelatihSession } from '../hook/usePelatihSession';
import { usePelatihPenugasan } from '../hook/usePelatihPenugasan';
import { usePelatihAbsensi } from '../hook/usePelatihAbsensi';
import { PelatihPenugasanSiswa } from '../daftar/types/pelatih.types';
import { AbsensiStats } from './components/AbsensiStats';
import { AbsensiFilters } from './components/AbsensiFilters';
import { AbsensiTable } from './components/AbsensiTable';
import { AbsensiDrawer } from './components/AbsensiDrawer';
import { getAbsensiByPelatihId, getPenugasanByPelatihId } from '@/app/services/pelatih.service';
import { PelatihAbsensiLes } from '../daftar/types/pelatih.types';

const TODAY = (() => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
})();

function toYMDLocal(dateStr: string): string {
  if (!dateStr) return '';
  if (dateStr.includes('T')) {
    const ms = Date.parse(dateStr);
    if (!isNaN(ms)) {
      const wib = new Date(ms + 7 * 60 * 60 * 1000);
      const y = wib.getUTCFullYear();
      const mo = String(wib.getUTCMonth() + 1).padStart(2, '0');
      const d = String(wib.getUTCDate()).padStart(2, '0');
      return `${y}-${mo}-${d}`;
    }
  }
  return dateStr.slice(0, 10);
}

type AccountStatus = 'active' | 'pending' | 'suspended';

const ACCOUNT_BANNER = {
  active: {
    icon: <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />,
    text: 'Akun Anda aktif dan terverifikasi. Semua fitur absensi tersedia.',
    style: 'bg-emerald-50/80 border-emerald-200 text-emerald-800',
  },
  pending: {
    icon: <Clock4 className="w-4 h-4 shrink-0 text-amber-500" />,
    text: 'Akun Anda sedang menunggu verifikasi admin. Fitur pencatatan absensi terbatas.',
    style: 'bg-amber-50/80 border-amber-200 text-amber-800',
  },
  suspended: {
    icon: <ShieldAlert className="w-4 h-4 shrink-0 text-rose-500" />,
    text: 'Akun Anda ditangguhkan. Hubungi admin MYCA untuk mengaktifkan kembali.',
    style: 'bg-rose-50/80 border-rose-200 text-rose-800',
  },
} as const;

export default function PelatihAbsensiPage() {
  const { pelatih, session } = usePelatihSession();
  const { penugasan: penugasanInit, loading: loadingPenugasan } = usePelatihPenugasan(pelatih?.id);
  const { absensi: absensiInit, loading: loadingAbsensi } = usePelatihAbsensi(pelatih?.id);

  // Data absensi dan penugasan di-refresh setelah simpan tanpa reload halaman.
  const [absensiOverride, setAbsensiOverride] = useState<PelatihAbsensiLes[] | null>(null);
  const [penugasanOverride, setPenugasanOverride] = useState<PelatihPenugasanSiswa[] | null>(null);
  const [refreshError, setRefreshError] = useState('');
  const penugasan = penugasanOverride ?? penugasanInit;
  const absensiList = absensiOverride ?? absensiInit;

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Aktif' | 'Selesai' | 'Dijeda' | 'Dibatalkan'>('Semua');
  const [scope, setScope] = useState<'today' | 'all'>('all');
  const [activePenugasan, setActivePenugasan] = useState<PelatihPenugasanSiswa | null>(null);

  const statusAkun = session?.user?.status_akun ?? pelatih?.status_akun ?? '';
  const accountStatus: AccountStatus =
    statusAkun === 'Aktif' ? 'active' :
    statusAkun === 'Nonaktif' ? 'suspended' : 'pending';

  const filteredPenugasan = useMemo(() => {
    const q = search.trim().toLowerCase();
    return penugasan.filter((p) => {
      if (statusFilter !== 'Semua' && p.status_penugasan !== statusFilter) return false;
      if (scope === 'today') {
        // tampilkan penugasan yang hari kursusnya sesuai hari ini
        const hariIni = new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(new Date());
        if (!p.hari_kursus.toLowerCase().includes(hariIni.toLowerCase())) return false;
      }
      if (!q) return true;
      return (
        p.nama_siswa.toLowerCase().includes(q) ||
        p.kode_booking.toLowerCase().includes(q) ||
        p.nama_lokasi_kolam.toLowerCase().includes(q) ||
        p.nama_program.toLowerCase().includes(q)
      );
    });
  }, [penugasan, search, statusFilter, scope]);

  const metrics = useMemo(() => {
    const hariIni = new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(new Date());
    const todayTotal = penugasan.filter((p) =>
      p.hari_kursus.toLowerCase().includes(hariIni.toLowerCase()) && p.status_penugasan === 'Aktif'
    ).length;
    const todayDone = absensiList.filter((a) => toYMDLocal(a.tanggal_sesi) === TODAY && a.status_kehadiran === 'Hadir').length;
    const totalHadir = absensiList.filter((a) => a.status_kehadiran === 'Hadir').length;
    const pendingCount = penugasan.filter((p) => p.status_penugasan === 'Aktif').length;
    return { todayTotal, todayDone, totalHadir, pendingCount };
  }, [penugasan, absensiList]);

  // Refresh absensi setelah simpan
  const handleSaved = useCallback(async () => {
    if (!pelatih?.id) return;
    try {
      const [freshAbsensi, freshPenugasan] = await Promise.all([
        getAbsensiByPelatihId(pelatih.id),
        getPenugasanByPelatihId(pelatih.id),
      ]);
      setAbsensiOverride(freshAbsensi);
      setPenugasanOverride(freshPenugasan);
      setRefreshError('');
    } catch (error: unknown) {
      setRefreshError(error instanceof Error ? error.message : 'Data absensi terbaru gagal dimuat.');
    }
  }, [pelatih]);

  const loading = loadingPenugasan || loadingAbsensi;

  return (
    <PelatihShell
      title="Absensi Les Private"
      subtitle="Daftar penugasan siswa dan pencatatan kehadiran sesi"
    >
      <div className="space-y-6">
        <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${ACCOUNT_BANNER[accountStatus].style}`}>
          {ACCOUNT_BANNER[accountStatus].icon}
          <span>{ACCOUNT_BANNER[accountStatus].text}</span>
        </div>

        {refreshError && (
          <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
            Absensi tersimpan, tetapi data terbaru gagal dimuat: {refreshError}
          </p>
        )}

        {loading ? (
          <div className="py-16 text-center text-sm text-slate-400">Memuat data...</div>
        ) : (
          <>
            <AbsensiStats
              todayTotal={metrics.todayTotal}
              todayDone={metrics.todayDone}
              pendingCount={metrics.pendingCount}
              totalHadir={metrics.totalHadir}
            />

            <AbsensiFilters
              search={search}
              onSearchChange={setSearch}
              scope={scope}
              onScopeChange={setScope}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />

            <AbsensiTable
              penugasan={filteredPenugasan}
              absensiList={absensiList}
              onAbsensi={setActivePenugasan}
            />
          </>
        )}
      </div>

      {activePenugasan && pelatih?.id && (
        <AbsensiDrawer
          key={activePenugasan.id}
          penugasan={activePenugasan}
          pelatihId={pelatih.id}
          absensiList={absensiList}
          onClose={() => setActivePenugasan(null)}
          onSaved={handleSaved}
        />
      )}
    </PelatihShell>
  );
}
