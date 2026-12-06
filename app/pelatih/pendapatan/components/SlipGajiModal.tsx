'use client';

import { Printer, X } from 'lucide-react';
import {
  INITIAL_COACH_PROFILE,
  SalarySlip,
  formatRupiah,
} from '../../data/mockPelatih';

interface SlipGajiModalProps {
  slip: SalarySlip;
  onClose: () => void;
}

export function SlipGajiModal({ slip, onClose }: SlipGajiModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              Slip Honorarium Pelatih
            </p>
            <h3 className="text-base font-semibold text-slate-900 mt-1">
              MYCA Center of Aquatic
            </h3>
            <p className="text-xs text-slate-500">{slip.period}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup slip gaji"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3 pb-4 border-b border-slate-100">
            <div>
              <p className="text-slate-400">Nama Pelatih</p>
              <p className="font-semibold text-slate-900 mt-0.5">
                {INITIAL_COACH_PROFILE.fullName}
              </p>
            </div>
            <div>
              <p className="text-slate-400">ID Instruktur</p>
              <p className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                {INITIAL_COACH_PROFILE.coachCode}
              </p>
            </div>
            <div>
              <p className="text-slate-400">Nomor Slip</p>
              <p className="font-medium text-slate-700 mt-0.5 tabular-nums">
                {slip.id}
              </p>
            </div>
            <div>
              <p className="text-slate-400">Rekening Penerima</p>
              <p className="font-medium text-slate-700 mt-0.5">{slip.bankInfo}</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-600">
                Honor Mengajar ({slip.totalSessions} sesi)
              </span>
              <span className="font-medium text-slate-900 tabular-nums">
                {formatRupiah(slip.sessionEarnings)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Tunjangan Transport Home Visit</span>
              <span className="font-medium text-slate-900 tabular-nums">
                {formatRupiah(slip.transportTotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Bonus Performa & Kedisiplinan</span>
              <span className="font-medium text-slate-900 tabular-nums">
                {formatRupiah(slip.bonus)}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900">
              Total Diterima
            </span>
            <span className="text-lg font-semibold text-[#072640] tabular-nums">
              {formatRupiah(slip.totalAmount)}
            </span>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">Status: {slip.status}</span>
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
