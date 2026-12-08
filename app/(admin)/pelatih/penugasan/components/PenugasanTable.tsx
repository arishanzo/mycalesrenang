'use client';

import { Pelatih, PelatihPenugasanSiswa } from '@/app/pelatih/daftar/types/pelatih.types';
import { Edit, Trash2 } from 'lucide-react';

type Props = {
  data: PelatihPenugasanSiswa[];
  pelatihList: Pelatih[];
  onEdit: (item: PelatihPenugasanSiswa) => void;
  onDelete: (id: number) => void;
};

const STATUS_COLOR: Record<string, string> = {
  Aktif: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Selesai: 'bg-slate-100 text-slate-600 border-slate-200',
  Dijeda: 'bg-amber-50 text-amber-700 border-amber-200',
  Dibatalkan: 'bg-red-50 text-red-600 border-red-200',
};

function formatTanggalIndonesia(value: string) {
  const dateOnly = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const date = dateOnly
    ? new Date(Date.UTC(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]), 12))
    : new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

function formatJamIndonesia(value: string) {
  const time = value.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  return time ? `${time[1].padStart(2, '0')}.${time[2]} WIB` : value;
}

export default function PenugasanTable({ data, pelatihList, onEdit, onDelete }: Props) {
  const getPelatihName = (id: number) =>
    pelatihList.find((p) => p.id === id)?.nama_lengkap ?? `ID ${id}`;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-2.5 border-b border-slate-100 bg-slate-50">
        <p className="text-marine-500 text-[11px] font-semibold uppercase tracking-wider">
          {data.length} penugasan ditemukan
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-100">
              {['No', 'Pelatih', 'Siswa', 'Kategori', 'Lokasi', 'Jadwal', 'Tgl Mulai', 'Status', 'Aksi'].map((h) => (
                <th key={h} className="text-left px-3 py-2.5 text-marine-400 font-semibold uppercase tracking-wide text-[10px] whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data.map((item, i) => (
              <tr key={item.id} className="hover:bg-marine-50/40 transition-colors">
                <td className="px-3 py-2.5 text-marine-400">{i + 1}</td>
                <td className="px-3 py-2.5 font-semibold text-marine-900 whitespace-nowrap">{getPelatihName(item.pelatih_id)}</td>
                <td className="px-3 py-2.5 text-marine-700 whitespace-nowrap">{item.nama_siswa}</td>
                <td className="px-3 py-2.5 text-marine-600 whitespace-nowrap">{item.kategori_kelas}</td>
                <td className="px-3 py-2.5 text-marine-600 whitespace-nowrap max-w-[140px] truncate">{item.nama_lokasi_kolam}</td>
                <td className="px-3 py-2.5 text-marine-600 whitespace-nowrap">
                  {item.hari_kursus} · {formatJamIndonesia(item.jam_kursus)}
                </td>
                <td className="px-3 py-2.5 text-marine-600 whitespace-nowrap">
                  {formatTanggalIndonesia(item.tanggal_mulai)}
                </td>
                <td className="px-3 py-2.5">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${STATUS_COLOR[item.status_penugasan ?? 'Aktif']}`}>
                    {item.status_penugasan}
                  </span>
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => onEdit(item)}
                      className="p-1.5 rounded-lg hover:bg-marine-100 text-marine-400 hover:text-marine-700 transition-colors">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => onDelete(item.id!)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={9} className="text-center py-10 text-marine-300">Tidak ada data penugasan.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
