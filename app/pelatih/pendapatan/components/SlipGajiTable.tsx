'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import { PelatihSlipGaji } from '../../daftar/types/pelatih.types';
import { Pagination } from '../../components/Pagination';

const PAGE_SIZE = 10;
const PAGE_SIZE_MOBILE = 10;

const SLIP_STATUS_STYLE: Record<string, string> = {
  'Sudah Ditransfer': 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
  'Menunggu Pencairan': 'bg-amber-50 text-amber-700 ring-amber-200/80',
};

interface SlipGajiTableProps {
  slips: PelatihSlipGaji[];
  onSelectSlip: (slip: PelatihSlipGaji) => void;
  formatRupiah: (n: number) => string;
  labelPeriode: (monthKey: string) => string;
}

export function SlipGajiTable({ slips, onSelectSlip, formatRupiah, labelPeriode }: SlipGajiTableProps) {
  const [pageDesktop, setPageDesktop] = useState(1);
  const [pageMobile, setPageMobile] = useState(1);

  const totalPagesDesktop = Math.ceil(slips.length / PAGE_SIZE);
  const totalPagesMobile = Math.ceil(slips.length / PAGE_SIZE_MOBILE);
  const paginatedDesktop = slips.slice((pageDesktop - 1) * PAGE_SIZE, pageDesktop * PAGE_SIZE);
  const paginatedMobile = slips.slice((pageMobile - 1) * PAGE_SIZE_MOBILE, pageMobile * PAGE_SIZE_MOBILE);

  const statusStyle = (s: PelatihSlipGaji) =>
    SLIP_STATUS_STYLE[s.status_pencairan ?? 'Menunggu Pencairan'] ?? SLIP_STATUS_STYLE['Menunggu Pencairan'];
  const totalDiterima = (slip: PelatihSlipGaji) =>
    Number(slip.pendapatan_sesi ?? 0) + Number(slip.total_transport ?? 0);

  return (
    <section className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="text-sm font-semibold text-slate-900">Riwayat Slip Gaji</h2>
      </div>

      {slips.length === 0 ? (
        <div className="py-10 px-6 text-center text-xs text-slate-400">
          Belum ada slip gaji yang diterbitkan.
        </div>
      ) : (
        <>
          {/* MOBILE */}
          <div className="md:hidden divide-y divide-slate-100">
            {paginatedMobile.map((slip) => (
              <div key={slip.kode_slip} className="p-4 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 text-sm leading-tight">
                      {slip.label_periode || labelPeriode(slip.periode_bulan)}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-mono">{slip.kode_slip}</p>
                  </div>
                  <span className={`shrink-0 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium ring-1 ${statusStyle(slip)}`}>
                    {slip.status_pencairan ?? 'Menunggu Pencairan'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex-1 text-center rounded-lg bg-slate-50 border border-slate-100 py-2">
                    <p className="text-[10px] text-slate-400 mb-0.5">Total Sesi</p>
                    <p className="text-xs font-semibold text-slate-800 tabular-nums">{slip.total_sesi ?? 0}x</p>
                  </span>
                  <span className="flex-1 text-center rounded-lg bg-slate-50 border border-slate-100 py-2">
                    <p className="text-[10px] text-slate-400 mb-0.5">Total Pendapatan</p>
                    <p className="text-xs font-semibold text-slate-900 tabular-nums">{formatRupiah(totalDiterima(slip))}</p>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-slate-400">
                    {slip.status_pencairan === 'Sudah Ditransfer' ? `Dibayar: ${slip.tanggal_dibayar ?? '-'}` : 'Menunggu pencairan'}
                    {slip.info_rekening_tujuan ? ` · ${slip.info_rekening_tujuan}` : ''}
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

          {/* DESKTOP */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">Periode</th>
                  <th className="py-3 px-4">Total Sesi</th>
                  <th className="py-3 px-4 text-right">Honor</th>
                  <th className="py-3 px-4 text-right">Ongkos Pelatih</th>
                  <th className="py-3 px-4 text-right">Total Pendapatan</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Slip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {paginatedDesktop.map((slip) => (
                  <tr key={slip.kode_slip} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-5">
                      <p className="font-medium text-slate-900">{slip.label_periode || labelPeriode(slip.periode_bulan)}</p>
                      <p className="text-[11px] text-slate-400">{slip.kode_slip}</p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 tabular-nums">{slip.total_sesi ?? 0}x</td>
                    <td className="py-3.5 px-4 text-right text-slate-700 tabular-nums">{formatRupiah(slip.pendapatan_sesi ?? 0)}</td>
                    <td className="py-3.5 px-4 text-right text-slate-700 tabular-nums">
                      {formatRupiah(slip.total_transport ?? 0)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(totalDiterima(slip))}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ring-1 ${statusStyle(slip)}`}>
                        {slip.status_pencairan ?? 'Menunggu Pencairan'}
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
      )}
    </section>
  );
}
