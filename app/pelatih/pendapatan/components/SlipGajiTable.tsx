'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import { SalarySlip, formatRupiah } from '../../data/mockPelatih';
import { Pagination } from '../../components/Pagination';

const PAGE_SIZE = 10;
const PAGE_SIZE_MOBILE = 5;

const SLIP_STATUS_STYLE = {
  'Sudah Ditransfer': 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
  'Menunggu Pencairan': 'bg-amber-50 text-amber-700 ring-amber-200/80',
};

interface SlipGajiTableProps {
  slips: SalarySlip[];
  onSelectSlip: (slip: SalarySlip) => void;
}

export function SlipGajiTable({ slips, onSelectSlip }: SlipGajiTableProps) {
  const [pageDesktop, setPageDesktop] = useState(1);
  const [pageMobile, setPageMobile] = useState(1);

  const totalPagesDesktop = Math.ceil(slips.length / PAGE_SIZE);
  const totalPagesMobile = Math.ceil(slips.length / PAGE_SIZE_MOBILE);

  const paginatedDesktop = slips.slice((pageDesktop - 1) * PAGE_SIZE, pageDesktop * PAGE_SIZE);
  const paginatedMobile = slips.slice((pageMobile - 1) * PAGE_SIZE_MOBILE, pageMobile * PAGE_SIZE_MOBILE);

  return (
    <section className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="text-sm font-semibold text-slate-900">Riwayat Slip Gaji</h2>
      </div>

      <>
        {/* ── MOBILE CARD VIEW ── */}
        <div className="md:hidden divide-y divide-slate-100">
          {paginatedMobile.map((slip) => (
            <div key={slip.id} className="p-4 flex flex-col gap-3">
              {/* Top: periode + status */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 text-sm leading-tight">{slip.period}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-mono">{slip.id}</p>
                </div>
                <span className={`shrink-0 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium ring-1 ${SLIP_STATUS_STYLE[slip.status]}`}>
                  {slip.status}
                </span>
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-2">
                <span className="flex-1 text-center rounded-lg bg-slate-50 border border-slate-100 py-2">
                  <p className="text-[10px] text-slate-400 mb-0.5">Total Sesi</p>
                  <p className="text-xs font-semibold text-slate-800 tabular-nums">{slip.totalSessions}x</p>
                </span>
                <span className="flex-1 text-center rounded-lg bg-slate-50 border border-slate-100 py-2">
                  <p className="text-[10px] text-slate-400 mb-0.5">Total Diterima</p>
                  <p className="text-xs font-semibold text-slate-900 tabular-nums">{formatRupiah(slip.totalAmount)}</p>
                </span>
              </div>

              {/* Paid info + action */}
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] text-slate-400">
                  {slip.status === 'Sudah Ditransfer' ? `Ditransfer: ${slip.paidAt}` : `Estimasi: ${slip.paidAt}`}
                  {' · '}{slip.bankInfo}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectSlip(slip)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-slate-400" />
                  <span>Detail</span>
                </button>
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
                <th className="py-3 px-5">Periode</th>
                <th className="py-3 px-4">Total Sesi</th>
                <th className="py-3 px-4 text-right">Total Diterima</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5 text-right">Slip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {paginatedDesktop.map((slip) => (
                <tr key={slip.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-5">
                    <p className="font-medium text-slate-900">{slip.period}</p>
                    <p className="text-[11px] text-slate-400">{slip.id}</p>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 tabular-nums">
                    {slip.totalSessions} pertemuan
                  </td>
                  <td className="py-3.5 px-4 text-right font-semibold text-slate-900 tabular-nums">
                    {formatRupiah(slip.totalAmount)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ring-1 ${SLIP_STATUS_STYLE[slip.status]}`}>
                      {slip.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => onSelectSlip(slip)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-slate-400" />
                      <span>Detail</span>
                    </button>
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
    </section>
  );
}
