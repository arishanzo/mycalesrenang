'use client';

import { CheckCircle2, Clock3 } from 'lucide-react';
import { Pelatih, PelatihSlipGaji } from '@/app/pelatih/daftar/types/pelatih.types';

type Props = {
  data: PelatihSlipGaji[];
  pelatihList: Pelatih[];
  onKonfirmasi: (item: PelatihSlipGaji) => void;
};

const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);

const formatTanggal = (value?: string) => {
  if (!value) return '-';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString('id-ID');
};

export default function GajiPelatihTable({ data, pelatihList, onKonfirmasi }: Props) {
  const getPelatihName = (id: number) =>
    pelatihList.find((pelatih) => pelatih.id === id)?.nama_lengkap ?? `Pelatih ID ${id}`;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 bg-slate-50 px-4 py-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-marine-500">
          {data.length} slip gaji ditemukan
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-100">
              {['No', 'Kode Slip', 'Pelatih', 'Periode', 'Sesi', 'Total Diterima', 'Rekening', 'Status', 'Aksi'].map((header) => (
                <th key={header} className="whitespace-nowrap px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wide text-marine-400">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data.map((item, index) => {
              const sudahDitransfer = item.status_pencairan === 'Sudah Ditransfer';
              return (
                <tr key={item.id} className="transition-colors hover:bg-marine-50/40">
                  <td className="px-3 py-3 text-marine-400">{index + 1}</td>
                  <td className="whitespace-nowrap px-3 py-3 font-mono font-semibold text-marine-900">{item.kode_slip}</td>
                  <td className="whitespace-nowrap px-3 py-3 font-semibold text-marine-800">{getPelatihName(item.pelatih_id)}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-marine-600">{item.label_periode}</td>
                  <td className="px-3 py-3 text-marine-600">{item.total_sesi ?? 0} sesi</td>
                  <td className="whitespace-nowrap px-3 py-3 font-bold text-marine-900">{formatRupiah(item.total_diterima ?? 0)}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-marine-600">{item.info_rekening_tujuan ?? '-'}</td>
                  <td className="px-3 py-3">
                    <div className="flex flex-col gap-1">
                      <span className={`inline-flex w-fit items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold ${
                        sudahDitransfer
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : 'border-amber-200 bg-amber-50 text-amber-700'
                      }`}>
                        {sudahDitransfer ? <CheckCircle2 size={12} /> : <Clock3 size={12} />}
                        {item.status_pencairan ?? 'Menunggu Pencairan'}
                      </span>
                      {sudahDitransfer && (
                        <span className="text-[10px] text-slate-400">{formatTanggal(item.tanggal_dibayar)}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    {sudahDitransfer ? (
                      <span className="text-[11px] font-medium text-slate-400">Sudah dikirim</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onKonfirmasi(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-marine-600 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-marine-700"
                      >
                        Konfirmasi Terkirim
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
            {data.length === 0 && (
              <tr>
                <td colSpan={9} className="py-10 text-center text-marine-300">Tidak ada data slip gaji.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
