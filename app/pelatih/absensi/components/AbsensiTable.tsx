'use client';

import { useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, FileText, MapPin, ScrollText } from 'lucide-react';
import { PelatihPenugasanSiswa, PelatihAbsensiLes } from '../../daftar/types/pelatih.types';
import { Pagination } from '../../components/Pagination';
import { CatatanAbsensiModal } from './CatatanAbsensiModal';

const PAGE_SIZE = 10;
const PAGE_SIZE_MOBILE = 5;

const STATUS_PENUGASAN_STYLE: Record<string, string> = {
  Aktif: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
  Selesai: 'bg-slate-100 text-slate-600 ring-slate-200/80',
  Dijeda: 'bg-amber-50 text-amber-700 ring-amber-200/80',
  Dibatalkan: 'bg-rose-50 text-rose-700 ring-rose-200/80',
};

const STATUS_KEHADIRAN_STYLE: Record<string, string> = {
  Hadir: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
  Terjadwal: 'bg-slate-100 text-slate-600 ring-slate-200/80',
  Reschedule: 'bg-amber-50 text-amber-700 ring-amber-200/80',
  'Tidak Hadir': 'bg-rose-50 text-rose-700 ring-rose-200/80',
};

function toYMD(dateStr: string): string {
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

function parseLocalDate(dateStr: string): Date | null {
  const ymd = toYMD(dateStr);
  if (!ymd) return null;
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatDate(dateStr: string) {
  const d = parseLocalDate(dateStr);
  if (!d) return dateStr || '-';
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
}

interface AbsensiTableProps {
  penugasan: PelatihPenugasanSiswa[];
  absensiList: PelatihAbsensiLes[];
  onAbsensi: (p: PelatihPenugasanSiswa) => void;
}

export function AbsensiTable({ penugasan, absensiList, onAbsensi }: AbsensiTableProps) {
  const [pageDesktop, setPageDesktop] = useState(1);
  const [pageMobile, setPageMobile] = useState(1);
  const [viewCatatan, setViewCatatan] = useState<{ absensiList: PelatihAbsensiLes[]; penugasan: PelatihPenugasanSiswa } | null>(null);

  const totalPagesDesktop = Math.ceil(penugasan.length / PAGE_SIZE);
  const totalPagesMobile = Math.ceil(penugasan.length / PAGE_SIZE_MOBILE);
  const paginatedDesktop = penugasan.slice((pageDesktop - 1) * PAGE_SIZE, pageDesktop * PAGE_SIZE);
  const paginatedMobile = penugasan.slice((pageMobile - 1) * PAGE_SIZE_MOBILE, pageMobile * PAGE_SIZE_MOBILE);

  const getAbsensiForPenugasan = (penugasan_id: number): PelatihAbsensiLes[] =>
    absensiList
      .filter((a) => a.penugasan_id === penugasan_id)
      .sort((a, b) => (b.tanggal_sesi > a.tanggal_sesi ? 1 : -1));

  const getTotalHadir = (penugasan_id: number): number =>
    absensiList.filter((a) => a.penugasan_id === penugasan_id && a.status_kehadiran === 'Hadir').length;

  const hasAnyCatatan = (list: PelatihAbsensiLes[]) => list.some((a) => !!(a.catatan_pelatih || a.fokus_materi));

  const empty = (
    <div className="py-14 px-6 text-center">
      <p className="text-sm font-medium text-slate-700">Belum ada penugasan siswa</p>
      <p className="text-xs text-slate-400 mt-1">Data penugasan akan muncul setelah admin menugaskan siswa.</p>
    </div>
  );

  const renderCard = (p: PelatihPenugasanSiswa) => {
    const absensiPenugasan = p.id ? getAbsensiForPenugasan(p.id) : [];
    const lastAbsensi = absensiPenugasan[0];
    const totalHadir = p.id ? getTotalHadir(p.id) : 0;
    const totalPertemuan = p.total_pertemuan ?? 0;
    const lesSelesai = p.status_penugasan === 'Selesai' || (totalPertemuan > 0 && totalHadir >= totalPertemuan);
    const statusPenugasan = lesSelesai ? 'Selesai' : p.status_penugasan ?? 'Aktif';
    const statusStyle = STATUS_PENUGASAN_STYLE[statusPenugasan] ?? STATUS_PENUGASAN_STYLE.Aktif;
    const canLihatCatatan = hasAnyCatatan(absensiPenugasan);

    return (
      <div key={p.id} className="p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-semibold text-slate-900 text-sm leading-tight">{p.nama_siswa}</p>
            <p className="text-xs text-slate-500 mt-0.5">{p.kategori_kelas} · {p.nama_program}</p>
            <p className="text-[11px] font-mono text-slate-400 mt-0.5">{p.kode_booking}</p>
          </div>
          <span className={`shrink-0 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium ring-1 ${statusStyle}`}>
            {statusPenugasan}
          </span>
        </div>
        <p className={`text-[11px] font-medium ${lesSelesai ? 'text-emerald-700' : 'text-slate-500'}`}>
          {lesSelesai ? 'Les selesai' : `Progres les: ${totalHadir}/${totalPertemuan || '-'} pertemuan`}
        </p>

        <div className="flex flex-col gap-1.5 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-[#0891B2] shrink-0" />
            <span>{p.hari_kursus} · {p.jam_kursus} WIB</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{p.nama_lokasi_kolam}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Mulai {formatDate(p.tanggal_mulai)}{p.tanggal_mulai ? ` · Tgl ${formatDate(p.tanggal_mulai)}` : ''}</span>
          </div>
        </div>

        {lastAbsensi ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-3 py-2 flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-[11px] text-emerald-800 leading-relaxed">
              <p className="font-semibold">Absensi terakhir: {formatDate(lastAbsensi.tanggal_sesi)} · {lastAbsensi.jam_sesi}</p>
              <p>Status: <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ring-1 ${STATUS_KEHADIRAN_STYLE[lastAbsensi.status_kehadiran ?? 'Terjadwal']}`}>{lastAbsensi.status_kehadiran}</span> · {totalHadir}x hadir</p>
              {lastAbsensi.fokus_materi && <p className="mt-0.5 text-emerald-700">Materi: {lastAbsensi.fokus_materi}</p>}
            </div>
          </div>
        ) : (
          <p className="text-[11px] text-slate-400 italic">Belum ada catatan absensi</p>
        )}

        <div className="flex gap-2">
          {canLihatCatatan && (
            <button
              type="button"
              onClick={() => setViewCatatan({ absensiList: absensiPenugasan, penugasan: p })}
              className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
            >
              <ScrollText className="w-3.5 h-3.5 text-slate-400" />
              <span>Lihat Catatan ({absensiPenugasan.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onAbsensi(p)}
            disabled={lesSelesai || p.status_penugasan === 'Dibatalkan'}
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-[#072640] hover:bg-[#0e3a60] text-white text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Catat Absensi</span>
          </button>
        </div>
      </div>
    );
  };

  const renderRow = (p: PelatihPenugasanSiswa) => {
    const absensiPenugasan = p.id ? getAbsensiForPenugasan(p.id) : [];
    const lastAbsensi = absensiPenugasan[0];
    const totalHadir = p.id ? getTotalHadir(p.id) : 0;
    const totalPertemuan = p.total_pertemuan ?? 0;
    const lesSelesai = p.status_penugasan === 'Selesai' || (totalPertemuan > 0 && totalHadir >= totalPertemuan);
    const statusPenugasan = lesSelesai ? 'Selesai' : p.status_penugasan ?? 'Aktif';
    const statusStyle = STATUS_PENUGASAN_STYLE[statusPenugasan] ?? STATUS_PENUGASAN_STYLE.Aktif;
    const canLihatCatatan = hasAnyCatatan(absensiPenugasan);

    return (
      <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
        <td className="py-4 px-5 align-top">
          <p className="font-semibold text-slate-900">{p.nama_siswa}</p>
          <p className="text-xs text-slate-500 mt-0.5">{p.kategori_kelas} · {p.nama_program}</p>
          <p className="text-[11px] font-mono text-slate-400 mt-0.5">{p.kode_booking}</p>
        </td>

        <td className="py-4 px-4 align-top whitespace-nowrap">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-800">
            <CalendarDays className="w-3.5 h-3.5 text-[#0891B2] shrink-0" />
            <span>{p.hari_kursus} · {p.jam_kursus} WIB</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{p.nama_lokasi_kolam}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
            {formatDate(p.tanggal_mulai)}
          </p>
        </td>

        <td className="py-4 px-4 align-top">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium ring-1 ${statusStyle}`}>
            {statusPenugasan}
          </span>
        </td>

        <td className="py-4 px-4 align-top">
          <span className={`text-xs font-medium ${lesSelesai ? 'text-emerald-700' : 'text-slate-600'}`}>
            {lesSelesai ? 'Les selesai' : `${totalHadir}/${totalPertemuan || '-'} pertemuan`}
          </span>
        </td>

        <td className="py-4 px-4 align-top">
          {lastAbsensi ? (
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="text-xs font-medium text-slate-800 tabular-nums">
                  {formatDate(lastAbsensi.tanggal_sesi)} · {lastAbsensi.jam_sesi}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ring-1 ${STATUS_KEHADIRAN_STYLE[lastAbsensi.status_kehadiran ?? 'Terjadwal']}`}>
                  {lastAbsensi.status_kehadiran}
                </span>
                <span className="text-[11px] text-slate-400">{totalHadir}x hadir</span>
              </div>
              {lastAbsensi.fokus_materi && (
                <p className="text-[11px] text-slate-500 line-clamp-1">{lastAbsensi.fokus_materi}</p>
              )}
            </div>
          ) : (
            <span className="text-xs text-slate-400 italic">Belum ada absensi</span>
          )}
        </td>

        <td className="py-4 px-5 align-top text-right">
          <div className="inline-flex items-center gap-2">
            {canLihatCatatan && (
              <button
                type="button"
                onClick={() => setViewCatatan({ absensiList: absensiPenugasan, penugasan: p })}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
              >
                <ScrollText className="w-3.5 h-3.5 text-slate-400" />
                <span>Lihat Catatan ({absensiPenugasan.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onAbsensi(p)}
              disabled={lesSelesai || p.status_penugasan === 'Dibatalkan'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Catat Absensi</span>
            </button>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <>
      <section className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Daftar Penugasan Siswa</h2>
          <span className="text-xs text-slate-400 tabular-nums">{penugasan.length} siswa</span>
        </div>

        {penugasan.length === 0 ? empty : (
          <>
            {/* MOBILE */}
            <div className="md:hidden divide-y divide-slate-100">
              {paginatedMobile.map(renderCard)}
            </div>
            <div className="md:hidden">
              <Pagination currentPage={pageMobile} totalPages={totalPagesMobile} onPageChange={setPageMobile} />
            </div>

            {/* DESKTOP */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-5">Siswa & Program</th>
                    <th className="py-3 px-4">Jadwal & Lokasi</th>
                    <th className="py-3 px-4">Status Penugasan</th>
                    <th className="py-3 px-4">Keterangan Les</th>
                    <th className="py-3 px-4">Absensi Terakhir</th>
                    <th className="py-3 px-5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {paginatedDesktop.map(renderRow)}
                </tbody>
              </table>
            </div>
            <div className="hidden md:block">
              <Pagination currentPage={pageDesktop} totalPages={totalPagesDesktop} onPageChange={setPageDesktop} />
            </div>
          </>
        )}
      </section>

      {viewCatatan && (
        <CatatanAbsensiModal
          absensiList={viewCatatan.absensiList}
          penugasan={viewCatatan.penugasan}
          onClose={() => setViewCatatan(null)}
        />
      )}
    </>
  );
}
