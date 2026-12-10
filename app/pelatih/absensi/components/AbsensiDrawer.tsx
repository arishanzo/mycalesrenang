'use client';

import { useState } from 'react';
import { CalendarDays, Loader2, X } from 'lucide-react';
import { PelatihAbsensiLes, PelatihPenugasanSiswa } from '../../daftar/types/pelatih.types';
import { catatAbsensiDanHitungGaji } from '@/app/services/pelatih.service';
import { SKILL_TOPICS } from '../../data/mockPelatih';

const ATTENDANCE_OPTIONS = ['Hadir', 'Reschedule', 'Tidak Hadir'] as const;
type StatusKehadiran = typeof ATTENDANCE_OPTIONS[number];

const HARI_MAP: Record<string, number> = {
  Minggu: 0, Senin: 1, Selasa: 2, Rabu: 3, Kamis: 4, Jumat: 5, Sabtu: 6,
};

/**
 * Ambil YYYY-MM-DD dari string DB (bisa ISO UTC "2026-11-29T17:00:00.000Z"
 * atau plain "2026-11-30"). Jika ISO UTC, koreksi ke WIB (+7) dulu.
 */
function toYMD(dateStr: string): string {
  if (!dateStr) return '';
  // Plain date: "2026-11-30" atau "2026-11-30T..."
  // Jika ada 'Z' atau offset, parse sebagai UTC lalu tambah 7 jam
  if (dateStr.includes('T')) {
    const ms = Date.parse(dateStr);
    if (!isNaN(ms)) {
      const wib = new Date(ms + 7 * 60 * 60 * 1000);
      const y = wib.getUTCFullYear();
      const m = String(wib.getUTCMonth() + 1).padStart(2, '0');
      const d = String(wib.getUTCDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
  }
  return dateStr.slice(0, 10);
}

/** Format Date object ke YYYY-MM-DD tanpa konversi timezone */
function dateToYMD(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Hitung tanggal sesi berikutnya:
 * - Ada absensi terakhir untuk hari itu → +7 hari dari tanggal absensi terakhir
 * - Belum ada absensi → mulai dari tanggal_mulai penugasan, maju ke hari yang cocok
 */
function getNextSessionDate(
  hariName: string,
  tanggalMulai: string,
  lastAbsensiForHari?: PelatihAbsensiLes,
): string {
  const target = HARI_MAP[hariName];
  if (target === undefined) return toYMD(tanggalMulai);

  if (lastAbsensiForHari?.tanggal_sesi) {
    const [y, m, d] = toYMD(lastAbsensiForHari.tanggal_sesi).split('-').map(Number);
    const last = new Date(y, m - 1, d);
    last.setDate(last.getDate() + 7);
    return dateToYMD(last);
  }

  const [y, m, d] = toYMD(tanggalMulai).split('-').map(Number);
  const start = new Date(y, m - 1, d);
  const diff = (target - start.getDay() + 7) % 7;
  start.setDate(start.getDate() + diff);
  return dateToYMD(start);
}

interface AbsensiDrawerProps {
  penugasan: PelatihPenugasanSiswa;
  pelatihId: number;
  absensiList: PelatihAbsensiLes[];
  onClose: () => void;
  onSaved: () => Promise<void>;
}

export function AbsensiDrawer({ penugasan, pelatihId, absensiList, onClose, onSaved }: AbsensiDrawerProps) {
  const hariOptions = penugasan.hari_kursus.split(',').map((h) => h.trim()).filter(Boolean);
  const defaultHari = hariOptions[0];

  // Cari absensi terakhir per hari untuk penugasan ini
  const getLastAbsensiForHari = (h: string): PelatihAbsensiLes | undefined =>
    absensiList
      .filter((a) => a.penugasan_id === penugasan.id && a.hari_sesi === h)
      .sort((a, b) => toYMD(b.tanggal_sesi) > toYMD(a.tanggal_sesi) ? 1 : -1)[0];

  const [status, setStatus] = useState<StatusKehadiran>('Hadir');
  const [hari, setHari] = useState<string>(defaultHari);
  const [tanggal, setTanggal] = useState(() => getNextSessionDate(defaultHari, penugasan.tanggal_mulai, getLastAbsensiForHari(defaultHari)));
  const [jam, setJam] = useState(penugasan.jam_kursus);
  const [fokusMateri, setFokusMateri] = useState(SKILL_TOPICS[0]);
  const [catatanPelatih, setCatatanPelatih] = useState('');
  const [alasanReschedule, setAlasanReschedule] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleHariChange = (h: string) => {
    setHari(h);
    setTanggal(getNextSessionDate(h, penugasan.tanggal_mulai, getLastAbsensiForHari(h)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await catatAbsensiDanHitungGaji({
        pelatih_id: pelatihId,
        penugasan_id: penugasan.id!,
        kode_sesi: `SES-${penugasan.kode_booking}-${tanggal}-${Date.now()}`,
        hari_sesi: hari as PelatihAbsensiLes['hari_sesi'],
        tanggal_sesi: tanggal,
        jam_sesi: jam,
        status_kehadiran: status,
        fokus_materi: fokusMateri,
        catatan_pelatih: catatanPelatih.trim(),
        alasan_reschedule: status === 'Reschedule' ? alasanReschedule.trim() : undefined,
        waktu_presensi: status === 'Hadir' ? new Date().toISOString() : undefined,
      }, penugasan);
      await onSaved();
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan absensi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">

        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0891B2]">
              {penugasan.kode_booking}
            </p>
            <h3 className="text-lg font-semibold text-slate-900 mt-1">{penugasan.nama_siswa}</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {penugasan.kategori_kelas} · {penugasan.nama_program}
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">

          {/* Info penugasan */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <CalendarDays className="w-3.5 h-3.5 text-[#0891B2]" />
              <span>Jadwal Pendaftaran Siswa</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-slate-600">
              <div>
                <p className="text-[11px] text-slate-400">Hari Kursus</p>
                <p className="font-medium text-slate-800">{penugasan.hari_kursus}</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Jam Kursus</p>
                <p className="font-medium text-slate-800 tabular-nums">{penugasan.jam_kursus} WIB</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Lokasi Kolam</p>
                <p className="font-medium text-slate-800">{penugasan.nama_lokasi_kolam}</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Total Pertemuan</p>
                <p className="font-medium text-slate-800">{penugasan.total_pertemuan ?? '-'}x</p>
              </div>
            </div>
          </div>

          {/* Status kehadiran */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">Status Kehadiran</label>
            <div className="grid grid-cols-3 gap-2">
              {ATTENDANCE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStatus(opt)}
                  className={`py-2.5 px-3 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                    status === opt
                      ? 'border-[#072640] bg-[#072640]/5 text-[#072640] ring-1 ring-[#072640]'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Hari — hanya tampil jika ada lebih dari 1 hari */}
          {hariOptions.length > 1 && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Hari Sesi</label>
              <div className="flex flex-wrap gap-2">
                {hariOptions.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => handleHariChange(h)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                      hari === h
                        ? 'border-[#0891B2] bg-[#0891B2]/5 text-[#0891B2] ring-1 ring-[#0891B2]'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tanggal & Jam */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Tanggal Sesi
                <span className="ml-1 font-normal text-slate-400">(sesuai jadwal {hari})</span>
              </label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                required
                className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 tabular-nums focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Jam Mulai Sesi</label>
              <input
                type="time"
                value={jam}
                onChange={(e) => setJam(e.target.value)}
                required
                className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 tabular-nums focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5"
              />
            </div>
          </div>

          {/* Fokus materi */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Fokus Materi Latihan</label>
            <input
              type="text"
              value={fokusMateri}
              onChange={(e) => setFokusMateri(e.target.value)}
              placeholder="Contoh: latihan pernapasan dan koordinasi tangan"
              className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5"
            />
          </div>

          {/* Alasan reschedule */}
          {status === 'Reschedule' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Alasan Reschedule</label>
              <input
                type="text"
                value={alasanReschedule}
                onChange={(e) => setAlasanReschedule(e.target.value)}
                placeholder="Contoh: Hujan lebat, siswa sakit..."
                className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5"
              />
            </div>
          )}

          {/* Catatan pelatih */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Catatan Perkembangan Siswa</label>
            <textarea
              rows={4}
              value={catatanPelatih}
              onChange={(e) => setCatatanPelatih(e.target.value)}
              placeholder="Contoh: Teknik pernapasan sudah membaik, pertemuan berikutnya fokus koordinasi lengan..."
              className="w-full p-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5 resize-none"
            />
          </div>

          {error && (
            <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">{error}</p>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer">
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-xs font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:pointer-events-none"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{loading ? 'Menyimpan...' : 'Simpan Absensi'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
