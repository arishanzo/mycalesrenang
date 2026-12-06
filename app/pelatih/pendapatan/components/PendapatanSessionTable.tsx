'use client';

import { useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { PrivateSession, formatRupiah } from '../../data/mockPelatih';
import { Pagination } from '../../components/Pagination';

const PAGE_SIZE = 10;
const PAGE_SIZE_MOBILE = 5;

interface PendapatanSessionTableProps {
  periodLabel: string;
  sessions: PrivateSession[];
}

export function PendapatanSessionTable({ periodLabel, sessions }: PendapatanSessionTableProps) {
  const [pageDesktop, setPageDesktop] = useState(1);
  const [pageMobile, setPageMobile] = useState(1);

  const totalPagesDesktop = Math.ceil(sessions.length / PAGE_SIZE);
  const totalPagesMobile = Math.ceil(sessions.length / PAGE_SIZE_MOBILE);

  const paginatedDesktop = sessions.slice((pageDesktop - 1) * PAGE_SIZE, pageDesktop * PAGE_SIZE);
  const paginatedMobile = sessions.slice((pageMobile - 1) * PAGE_SIZE_MOBILE, pageMobile * PAGE_SIZE_MOBILE);

  return (
    <section className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="text-sm font-semibold text-slate-900">
          Rincian Honor per Sesi ({periodLabel})
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Dihitung otomatis dari sesi les private dengan status Hadir
        </p>
      </div>

      {sessions.length === 0 ? (
        <div className="py-10 px-6 text-center text-xs text-slate-500">
          Rincian per sesi untuk periode arsip tersedia pada dokumen slip gaji di bawah.
        </div>
      ) : (
        <>
          {/* ── MOBILE CARD VIEW ── */}
          <div className="md:hidden divide-y divide-slate-100">
            {paginatedMobile.map((ses) => (
              <div key={ses.id} className="p-4 flex flex-col gap-3">
                {/* Top: nama + subtotal */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 text-sm leading-tight">{ses.studentName}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{ses.category} · {ses.programName}</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-slate-900 tabular-nums">
                    {formatRupiah(ses.feePerSession + ses.transportAllowance)}
                  </p>
                </div>

                {/* Info rows */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="tabular-nums">{ses.date} · {ses.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{ses.locationName}</span>
                  </div>
                </div>

                {/* Fee breakdown */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="flex-1 text-center rounded-lg bg-slate-50 border border-slate-100 py-2">
                    <p className="text-[10px] text-slate-400 mb-0.5">Honor Sesi</p>
                    <p className="text-xs font-semibold text-slate-800 tabular-nums">{formatRupiah(ses.feePerSession)}</p>
                  </span>
                  <span className="text-slate-300 text-sm">+</span>
                  <span className="flex-1 text-center rounded-lg bg-slate-50 border border-slate-100 py-2">
                    <p className="text-[10px] text-slate-400 mb-0.5">Transport</p>
                    <p className="text-xs font-semibold text-slate-800 tabular-nums">
                      {ses.transportAllowance > 0 ? formatRupiah(ses.transportAllowance) : '—'}
                    </p>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="md:hidden">
            <Pagination currentPage={pageMobile} totalPages={totalPagesMobile} onPageChange={setPageMobile} />
          </div>

          {/* ── DESKTOP TABLE VIEW ── */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">Tanggal & Jam</th>
                  <th className="py-3 px-4">Siswa & Program</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4 text-right">Honor Sesi</th>
                  <th className="py-3 px-4 text-right">Transport</th>
                  <th className="py-3 px-5 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {paginatedDesktop.map((ses) => (
                  <tr key={ses.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-5 text-slate-600 whitespace-nowrap tabular-nums">
                      {ses.date} · {ses.time}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-slate-900">{ses.studentName}</p>
                      <p className="text-[11px] text-slate-400">{ses.locationName}</p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{ses.category}</td>
                    <td className="py-3.5 px-4 text-right text-slate-700 tabular-nums">
                      {formatRupiah(ses.feePerSession)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-500 tabular-nums">
                      {ses.transportAllowance > 0 ? formatRupiah(ses.transportAllowance) : '—'}
                    </td>
                    <td className="py-3.5 px-5 text-right font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(ses.feePerSession + ses.transportAllowance)}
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
