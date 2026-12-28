'use client';

import { useState } from 'react';
import { AdminShell } from '../components/AdminShell';
import { UseGetBooking } from '../hook/useGetBooking';
import { BookingSubmission } from '@/app/types/types';
import Image from 'next/image';
import { CheckCircle2, Eye, Trash } from 'lucide-react';
import { deleteTransaksi, updateStatusBooking } from '@/app/services/transaksi.services';
import Swal from 'sweetalert2';
import { MYCA_PACKAGES } from '@/app/libs/data';

const BADGE: Record<string, string> = {
  "Terkonfirmasi":
    "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  "Menunggu Konfirmasi":
    "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  "Pembayaran Diterima":
    "bg-red-50 text-red-600 ring-1 ring-red-200",
};


const PROGRAM_COLOR: Record<string, string> = {
  privat: 'bg-marine-100 text-marine-700',
  semiprivat: 'bg-blue-50 text-blue-700',
  grup: 'bg-cyan-50 text-cyan-700',

};




const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID');

export default function TransaksiPage() {
   const { booking } =  UseGetBooking();
    const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [filterMetode, setFilterMetode] = useState('Semua');
  const [filterStartDate, setFilterStartDate] = useState(''); // format: yyyy-mm-dd
  const [filterEndDate, setFilterEndDate] = useState(''); // format: yyyy-mm-dd
  const [detail, setDetail] = useState<BookingSubmission | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 40;

  const toDateAtLocalStart = (dateStr: string) => {
    // dateStr: yyyy-mm-dd from <input type="date">
    if (!dateStr) return null;
    const [y, m, d] = dateStr.split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d, 0, 0, 0, 0);
  };

  const startBoundary = toDateAtLocalStart(filterStartDate);
  const endDate = toDateAtLocalStart(filterEndDate);
  const endBoundary = endDate
    ? new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate() + 1)
    : null;
  const normalizeToLocalDate = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth(), date.getDate());

  const dateFilteredBookings = booking?.filter((s) => {
    const submittedAt = new Date(s.submitted_at ?? '');
    const submittedDate = isFinite(submittedAt.getTime())
      ? normalizeToLocalDate(submittedAt)
      : null;

    return (
      (!startBoundary || (submittedDate !== null && submittedDate >= startBoundary)) &&
      (!endBoundary || (submittedDate !== null && submittedDate < endBoundary))
    );
  }) ?? [];

  const filtered = dateFilteredBookings.filter((s) => {
    const matchSearch =
      s.student_name.toLowerCase().includes(search.toLowerCase()) ||
      s.phone.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'Semua' || s.status === filterStatus;
    const matchProgram =
      filterMetode === 'Semua' ||
      MYCA_PACKAGES.find((p) => p.id === s?.package_id)?.type === filterMetode;

    return matchSearch && matchStatus && matchProgram;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const totalLunas = dateFilteredBookings
    .filter((t) => t.status === 'Terkonfirmasi')
    .reduce((a, t) => a + t.total_price, 0);
  const monthKey = (date: Date) =>
    date.toLocaleDateString('en-US', {
      month: 'numeric',
      year: 'numeric',
      timeZone: 'Asia/Jakarta',
    });
  const now = new Date();
  const totalBulanIni = dateFilteredBookings
    .filter((t) => {
      const submittedAt = new Date(t.submitted_at ?? '');
      return (
        t.status === 'Terkonfirmasi' &&
        isFinite(submittedAt.getTime()) &&
        monthKey(submittedAt) === monthKey(now)
      );
    })
    .reduce((a, t) => a + t.total_price, 0);

  const totalPending = dateFilteredBookings
    .filter(
      (t) =>
        t.status === 'Menunggu Konfirmasi' ||
        t.status === 'Perpanjangan - Menunggu Konfirmasi',
    )
    .reduce((a, t) => a + t.total_price, 0);

const bulanNama = now.toLocaleDateString('id-ID', { month: 'long', timeZone: 'Asia/Jakarta' });
const tahun = now.toLocaleDateString('id-ID', { year: 'numeric', timeZone: 'Asia/Jakarta' });

  const stats = [
    { label: 'Total Transaksi', value: `${booking?.length}`, sub: 'semua waktu', color: '#296da4' },
    { label: 'Pendapatan Lunas', value: fmt(totalLunas), sub: 'terkonfirmasi', color: '#059669' },
    { label: 'Menunggu', value: fmt(totalPending), sub: 'belum dikonfirmasi', color: '#d97706' },
    { label: 'Bulan Ini', value: fmt(totalBulanIni), sub: `${bulanNama}-${tahun}`, color: '#7c3aed' },
  ];

 const handleKonfirmasi = async (t: BookingSubmission) => {
   const newStatus = "Terkonfirmasi";
   setLoading(true);
  try {
    const res = await updateStatusBooking(t.id, newStatus);

    if (res) {
      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Konfirmasi berhasil dilakukan.",
        timer: 2000,
        showConfirmButton: false,
     })
    } else {
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: "Konfirmasi gagal, coba lagi.",
      })
    }
  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Error!",
      text: "Terjadi kesalahan server." + err,
    })

  } finally {
     setTimeout(() => {
        window.location.reload();
      }, 4500);
    setLoading(false);
  }
};


const handleHapus = async (id: string) => {
  Swal.fire({
    title: "Yakin hapus?",
    text: "Data Transaksi ini akan dihapus permanen.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Ya, hapus!",
    cancelButtonText: "Batal",
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await deleteTransaksi(id); // panggil API delete
        Swal.fire({
          icon: "success",
          title: "Berhasil!",
          text: "Transaksi Berhasil dihapus.",
          timer: 2000,
          showConfirmButton: false,
        });
      } catch {
        Swal.fire({
          icon: "error",
          title: "Gagal!",
          text: "Terjadi kesalahan saat menghapus",
        });
      } finally{
         setTimeout(() => {
            window.location.reload();
          }, 3000);
      }
    }
  });
};


  return (
    <AdminShell title="Transaksi" subtitle="Riwayat dan kelola transaksi pembayaran">
      <div className="space-y-3">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-slate-200 p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-marine-400 text-[11px] font-medium">{s.label}</p>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.color }} />
              </div>
              <p className="text-marine-950 font-bold text-base leading-none">{s.value}</p>
              <p className="text-marine-400 text-[10px] mt-1">{s.sub}</p>
              <div className="mt-2 h-0.5 bg-slate-100 rounded-full">
                <div className="h-0.5 rounded-full w-2/3" style={{ background: s.color }} />
              </div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
          <div className="relative flex-1 min-w-0">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-marine-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.099zm-5.242 1.656a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z"/>
              </svg>
            </span>
            <input type="text" placeholder="Cari nama atau ID transaksi..."
              value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50 outline-none focus:border-marine-400 focus:bg-white transition-all text-marine-900 placeholder:text-marine-300" />
          </div>
          <div className="flex gap-2 shrink-0 flex-wrap sm:flex-nowrap">
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={filterStartDate}
                onChange={(e) => {
                  setFilterStartDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="text-xs border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50 text-marine-700 outline-none focus:border-marine-400 cursor-pointer"
                aria-label="Tanggal mulai"
              />
              <span className="text-[11px] text-marine-300">s/d</span>
              <input
                type="date"
                value={filterEndDate}
                onChange={(e) => {
                  setFilterEndDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="text-xs border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50 text-marine-700 outline-none focus:border-marine-400 cursor-pointer"
                aria-label="Tanggal berakhir"
              />
              <button
                type="button"
                onClick={() => {
                  setFilterStartDate('');
                  setFilterEndDate('');
                  setCurrentPage(1);
                }}
                className="text-xs text-slate-600 hover:text-slate-800 font-medium flex items-center gap-1 transition-colors px-2.5 py-2 rounded-lg hover:bg-slate-50 border border-slate-200 bg-white"
              >
                Reset
              </button>
            </div>

            <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
              className="text-xs border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50 text-marine-700 outline-none focus:border-marine-400 cursor-pointer">
              {['Semua', 'Terkonfirmasi', 'Menunggu Konfirmasi'].map((o) => <option key={o}>{o}</option>)}
            </select>
            <select value={filterMetode} onChange={(e) => { setFilterMetode(e.target.value); setCurrentPage(1); }}
              className="text-xs border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50 text-marine-700 outline-none focus:border-marine-400 cursor-pointer">
              {['Semua', 'privat', 'semiprivat', 'grup'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
       
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-2.5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <p className="text-marine-500 text-[11px] font-semibold uppercase tracking-wider">{filtered.length} transaksi</p>
            <p className="text-marine-400 text-[10px]">Halaman {currentPage} dari {totalPages || 1}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100">
                  {['Kode Booking', 'Siswa', 'Paket',  'Nominal', 'Status',  'Program', 'Category', 'Type',  'Tanggal Mulai', 'Lihat Pembayaran', 'referensi', 'Aksi'].map((h) => (
                    <th key={h} className="text-left px-3 py-2.5 text-marine-400 font-semibold uppercase tracking-wide text-[10px] whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {paginated.map((t) => (
                  <tr key={t.id} className="hover:bg-marine-50/40 transition-colors">
                    <td className="px-3 py-2.5">
                      <span className="font-mono text-[10px] text-marine-500 bg-marine-50 px-1.5 py-0.5 rounded">{t.booking_code}</span>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0"
                          style={{ background: 'linear-gradient(135deg,#1a5182,#3b8bc4)' }}>
                          {t.student_name.charAt(0)}
                        </div>
                        <span className="text-marine-900 font-semibold whitespace-nowrap">{t.student_name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-marine-500">{t.package_id}</td>
                    <td className="px-3 py-2.5 text-marine-900 font-semibold whitespace-nowrap">{fmt(t.total_price)}</td>
                     <td className="px-3 py-2.5">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${BADGE[t.status]}`}>{t.status}</span>
                    </td>
                       <td className="px-3 py-2.5">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full`}>{MYCA_PACKAGES.find(p => p.id === t?.package_id)?.name}</span>
                    </td>

                       <td className="px-3 py-2.5">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full`}>{MYCA_PACKAGES.find(p => p.id === t?.package_id)?.category}</span>
                    </td>

                    <td className="px-3 py-2.5">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full  ${PROGRAM_COLOR[MYCA_PACKAGES.find(p => p.id === t?.package_id)?.type ?? '']}`}>{MYCA_PACKAGES.find(p => p.id === t?.package_id)?.type || ''}</span>
                    </td>
                   
                   
                      <td className="px-3 py-2.5 text-marine-400 whitespace-nowrap">{new Date(t.start_date).toLocaleDateString('id-ID')}</td>

                  
                     <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2">
                            <button
                            onClick={() => setDetail(t)}
                            className="rounded-lg hover:bg-marine-100 text-marine-400 hover:text-marine-700 transition-colors"
                            >
                            <Eye />
                            </button>
                        </div>
                        </td>

                            <td className="px-3 py-2.5 text-marine-600">{t.referensi}</td>
                  

                    <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2">
              <button
                onClick={() => handleKonfirmasi(t)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg 
                          bg-gradient-to-r from-green-500 to-emerald-600 
                          text-white text-xs font-semibold shadow-sm 
                          hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <CheckCircle2 className='w-4 h-4' />
                <span> { loading ? 'Prosess...' : ' Konfirmasi' }</span>
              </button>

                <button
                            onClick={() => handleHapus(t.id)}
                            className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1 transition-colors"
                            >
                            <Trash />
                            </button>
                            </div>
            </td>

                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={11} className="text-center py-10 text-marine-300 text-xs">Tidak ada transaksi ditemukan.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-1 py-3">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-marine-600 hover:bg-marine-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              ‹ Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
              .reduce<(number | string)[]>((acc, p, idx, arr) => {
                if (idx > 0 && (p as number) - (arr[idx - 1] as number) > 1) acc.push('...');
                acc.push(p);
                return acc;
              }, [])
              .map((p, idx) =>
                p === '...' ? (
                  <span key={`e-${idx}`} className="px-2 text-marine-300 text-xs">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p as number)}
                    className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                      currentPage === p
                        ? 'bg-marine-600 text-white border-marine-600'
                        : 'border-slate-200 text-marine-600 hover:bg-marine-50'
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-marine-600 hover:bg-marine-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next ›
            </button>
          </div>
        )}
      </div>

   {/* Detail Modal */}
{detail && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 
                  bg-black/40 backdrop-blur-sm">
    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
      
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between 
                      bg-gradient-to-r from-slate-900 to-blue-900">
        <div>
          <p className="text-white font-semibold text-sm">Detail Bukti Pembayaran</p>
          <p className="text-slate-300 text-[11px] font-mono">{detail.id}</p>
        </div>
        <button
          onClick={() => setDetail(null)}
          className="text-slate-300 hover:text-white transition-colors"
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        {/* Image Preview */}
        <div className="flex justify-center">
          <Image
            width={300}
            height={200}
            className="rounded-lg shadow-md object-cover"
            src={`https://api.lesrenangmyca.com/api/transkasi/buktitf/${detail?.paymentProof}`}
            alt="Bukti Pembayaran"
            unoptimized
          />
        </div>

        {/* Status */}
        <div className="flex items-center justify-between py-2 border-t border-slate-100">
          <span className="text-slate-500 text-xs">Status</span>
          <span
            className={`text-[11px] font-semibold px-3 py-1 rounded-full 
                        ${detail ? BADGE[detail.status] : ''}`}
          >
            {detail?.status}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 flex gap-2">
        <button
          onClick={() => setDetail(null)}
          className="flex-1 py-2 rounded-lg text-xs font-semibold 
                     border border-slate-200 text-slate-600 
                     hover:bg-slate-50 transition-colors"
        >
          Tutup
        </button>
      </div>
    </div>
  </div>
)}



    </AdminShell>
  );
}
