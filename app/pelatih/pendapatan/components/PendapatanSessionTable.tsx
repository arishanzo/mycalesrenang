'use client';

import { useState } from 'react';
import { Clock } from 'lucide-react';
import { PelatihAbsensiLes } from '../../daftar/types/pelatih.types';
import { Pagination } from '../../components/Pagination';

const PAGE_SIZE = 10;
const PAGE_SIZE_MOBILE = 5;

function formatDate(dateStr: string) {
  if (!dateStr) return '-';
  const d = new Date(`${dateStr}T00:00:00`);
  if (isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
}

interface PendapatanSessionTableProps {
  periode: string;
  sessions: PelatihAbsensiLes[];
  formatRupiah: (n: number) => string;
}

export function PendapatanSessionTable({ periode, sessions, formatRupiah }: PendapatanSessionTableProps) {
  const [pageDesktop, setPageDesktop] = useState(1);
  const [pageMobile, setPageMobile] = useState(1);

  const totalPagesDesktop = Math.ceil(sessions.length / PAGE_SIZE);
  const totalPagesMobile = Math.ceil(sessions.length / PAGE_SIZE_MOBILE);
  const paginatedDesktop = sessions.slice((pageDesktop - 1) * PAGE_SIZE, pageDesktop * PAGE_SIZE);
  const paginatedMobile = sessions.slice((pageMobile - 1) * PAGE_SIZE_MOBILE, pageMobile * PAGE_SIZE_MOBILE);

  return (
    <section className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="text-sm font-semibold text-slate-900">Rincian Honor per Sesi ({periode})</h2>
        <p className="text-xs text-slate-400 mt-0.5">Sesi dengan status Hadir pada periode ini</p>
      </div>

      {sessions.length === 0 ? (
        <div className="py-10 px-6 text-center text-xs text-slate-400">
          Belum ada sesi hadir pada periode ini.
        </div>
      ) : (
        <>
          {/* MOBILE */}
          <div className="md:hidden divide-y divide-slate-100">
            {paginatedMobile.map((a) => {
              const honor = Number(a.honor_per_sesi ?? 0);
              const ongkos = Number(a.tunjangan_transport ?? 0);
              const subtotal = honor + ongkos;
              return (
                <div key={a.id ?? a.kode_sesi} className="p-4 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{a.hari_sesi}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{a.fokus_materi ?? '-'}</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(subtotal)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="tabular-nums">{formatDate(a.tanggal_sesi)} · {a.jam_sesi}</span>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="flex-1 text-center rounded-lg bg-slate-50 border border-slate-100 py-2">
                      <p className="text-[10px] text-slate-400 mb-0.5">Honor Sesi</p>
                      <p className="text-xs font-semibold text-slate-800 tabular-nums">{formatRupiah(honor)}</p>
                    </span>
                    <span className="text-slate-300">+</span>
                    <span className="flex-1 text-center rounded-lg bg-slate-50 border border-slate-100 py-2">
                      <p className="text-[10px] text-slate-400 mb-0.5">Ongkos Pelatih</p>
                      <p className="text-xs font-semibold text-slate-800 tabular-nums">
                        {ongkos > 0 ? formatRupiah(ongkos) : '—'}
                      </p>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="md:hidden">
            <Pagination currentPage={pageMobile} totalPages={totalPagesMobile} onPageChange={setPageMobile} />
          </div>

          {/* DESKTOP */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">Tanggal & Jam</th>
                  <th className="py-3 px-4">Hari</th>
                  <th className="py-3 px-4">Fokus Materi</th>
                  <th className="py-3 px-4 text-right">Honor Sesi</th>
                  <th className="py-3 px-4 text-right">Ongkos Pelatih</th>
                  <th className="py-3 px-5 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {paginatedDesktop.map((a) => (
                  <tr key={a.id ?? a.kode_sesi} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-5 text-slate-600 whitespace-nowrap tabular-nums">
                      {formatDate(a.tanggal_sesi)} · {a.jam_sesi}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{a.hari_sesi}</td>
                    <td className="py-3.5 px-4 text-slate-600">{a.fokus_materi ?? '-'}</td>
                    <td className="py-3.5 px-4 text-right text-slate-700 tabular-nums">
                      {formatRupiah(Number(a.honor_per_sesi ?? 0))}
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-500 tabular-nums">
                      {Number(a.tunjangan_transport ?? 0) > 0 ? formatRupiah(Number(a.tunjangan_transport ?? 0)) : '—'}
                    </td>
                    <td className="py-3.5 px-5 text-right font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(Number(a.honor_per_sesi ?? 0) + Number(a.tunjangan_transport ?? 0))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="hidden md:block">
            <Pagination currentPage={pageDesktop} totalPages={totalPagesDesktop} onPageChange={setPageDesktop} />
          </div>
        </>
      )}
    </section>
  );
}
