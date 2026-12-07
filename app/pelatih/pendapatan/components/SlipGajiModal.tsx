'use client';

import { Printer, X } from 'lucide-react';
import { PelatihSlipGaji } from '../../daftar/types/pelatih.types';

interface SlipGajiModalProps {
  slip: PelatihSlipGaji;
  pelatihNama: string;
  pelatihKode: string;
  formatRupiah: (n: number) => string;
  labelPeriode: (monthKey: string) => string;
  onClose: () => void;
}

export function SlipGajiModal({ slip, pelatihNama, pelatihKode, formatRupiah, labelPeriode, onClose }: SlipGajiModalProps) {
  const periode = slip.label_periode || labelPeriode(slip.periode_bulan);
  const totalTransportBonus = (slip.total_transport ?? 0) + (slip.jumlah_bonus ?? 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">

        <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              Slip Honorarium Pelatih
            </p>
            <h3 className="text-base font-semibold text-slate-900 mt-1">MYCA Center of Aquatic</h3>
            <p className="text-xs text-slate-500">{periode}</p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3 pb-4 border-b border-slate-100">
            <div>
              <p className="text-slate-400">Nama Pelatih</p>
              <p className="font-semibold text-slate-900 mt-0.5">{pelatihNama}</p>
            </div>
            <div>
              <p className="text-slate-400">ID Instruktur</p>
              <p className="font-semibold text-slate-900 mt-0.5 tabular-nums">{pelatihKode || '-'}</p>
            </div>
            <div>
              <p className="text-slate-400">Nomor Slip</p>
              <p className="font-medium text-slate-700 mt-0.5 tabular-nums">{slip.kode_slip}</p>
            </div>
            <div>
              <p className="text-slate-400">Rekening Penerima</p>
              <p className="font-medium text-slate-700 mt-0.5">{slip.info_rekening_tujuan ?? '-'}</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-600">Honor Mengajar ({slip.total_sesi ?? 0} sesi)</span>
              <span className="font-medium text-slate-900 tabular-nums">{formatRupiah(slip.pendapatan_sesi ?? 0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Tunjangan Transport</span>
              <span className="font-medium text-slate-900 tabular-nums">{formatRupiah(slip.total_transport ?? 0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Bonus Performa</span>
              <span className="font-medium text-slate-900 tabular-nums">{formatRupiah(slip.jumlah_bonus ?? 0)}</span>
            </div>
            {totalTransportBonus > 0 && (
              <div className="flex justify-between text-slate-400 text-[11px]">
                <span>Transport + Bonus</span>
                <span className="tabular-nums">{formatRupiah(totalTransportBonus)}</span>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900">Total Diterima</span>
            <span className="text-lg font-semibold text-[#072640] tabular-nums">
              {formatRupiah(slip.total_diterima ?? 0)}
            </span>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div className="text-[11px] text-slate-400 space-y-0.5">
            <p>Status: {slip.status_pencairan ?? 'Menunggu Pencairan'}</p>
            {slip.tanggal_dibayar && <p>Tanggal: {slip.tanggal_dibayar}</p>}
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak Slip</span>
          </button>
        </div>
      </div>
    </div>
  );
}
