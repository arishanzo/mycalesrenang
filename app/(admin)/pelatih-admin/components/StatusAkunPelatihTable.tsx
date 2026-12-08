'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  UserRound,
  X,
} from 'lucide-react';
import { Pelatih } from '@/app/pelatih/daftar/types/pelatih.types';

type StatusAkun = NonNullable<Pelatih['status_akun']>;

type Props = {
  data: Pelatih[];
  onStatusChange: (pelatih: Pelatih, status: StatusAkun) => void;
};

const STATUSES: StatusAkun[] = [
  'Menunggu Verifikasi',
  'Micro-Teaching',
  'Aktif',
  'Nonaktif',
];

const STATUS_STYLES: Record<StatusAkun, string> = {
  'Menunggu Verifikasi': 'border-amber-200 bg-amber-50 text-amber-700',
  'Micro-Teaching': 'border-sky-200 bg-sky-50 text-sky-700',
  Aktif: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  Nonaktif: 'border-slate-200 bg-slate-100 text-slate-600',
};

const NEXT_STATUS: Partial<Record<StatusAkun, StatusAkun>> = {
  'Menunggu Verifikasi': 'Micro-Teaching',
  'Micro-Teaching': 'Aktif',
  Aktif: 'Nonaktif',
  Nonaktif: 'Aktif',
};

const ACTION_LABEL: Record<StatusAkun, string> = {
  'Menunggu Verifikasi': 'Konfirmasi',
  'Micro-Teaching': 'Aktifkan akun',
  Aktif: 'Nonaktifkan',
  Nonaktif: 'Aktifkan kembali',
};

function getSafeExternalUrl(value?: string) {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : null;
  } catch {
    return null;
  }
}

function formatDate(value?: string) {
  if (!value) return '-';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(date);
}

export default function StatusAkunPelatihTable({ data, onStatusChange }: Props) {
  const [statusFilter, setStatusFilter] = useState<StatusAkun | 'Semua'>('Semua');
  const [selectedPelatih, setSelectedPelatih] = useState<Pelatih | null>(null);
  const filteredData = useMemo(
    () => statusFilter === 'Semua'
      ? data
      : data.filter((pelatih) => (pelatih.status_akun ?? 'Menunggu Verifikasi') === statusFilter),
    [data, statusFilter],
  );
  const pendingCount = data.filter((pelatih) => !pelatih.status_akun || pelatih.status_akun === 'Menunggu Verifikasi').length;

  useEffect(() => {
    if (!selectedPelatih) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPelatih(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedPelatih]);

  return (
    <>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold text-marine-900">Status akun pelatih</h2>
            <p className="mt-0.5 text-xs text-marine-400">
              {pendingCount} akun menunggu verifikasi
            </p>
          </div>
          <div className="flex gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1">
            {(['Semua', ...STATUSES] as const).map((status) => {
              const count = status === 'Semua'
                ? data.length
                : data.filter((pelatih) => (pelatih.status_akun ?? 'Menunggu Verifikasi') === status).length;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                    statusFilter === status
                      ? 'bg-white text-marine-800 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {status} <span className="ml-1 text-slate-400">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                {['Pelatih', 'Kode pendaftaran', 'WhatsApp', 'Status akun', 'Detail', 'Aksi'].map((header) => (
                  <th key={header} className="whitespace-nowrap border-b border-slate-100 px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-marine-400">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredData.map((pelatih) => {
                const status = pelatih.status_akun ?? 'Menunggu Verifikasi';
                const nextStatus = NEXT_STATUS[status];
                return (
                  <tr key={pelatih.id ?? pelatih.email} className="transition-colors hover:bg-marine-50/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-marine-50 text-marine-500">
                          <UserRound size={15} />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold text-marine-900">{pelatih.nama_lengkap}</span>
                          <span className="mt-0.5 block text-[11px] text-marine-400">{pelatih.email}</span>
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-marine-600">{pelatih.kode_pendaftaran ?? '-'}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-marine-600">{pelatih.no_whatsapp}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold ${STATUS_STYLES[status]}`}>
                        {status === 'Aktif' ? <CheckCircle2 size={12} /> : <Clock3 size={12} />}
                        {status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedPelatih(pelatih)}
                        className="rounded-lg border border-marine-200 px-3 py-1.5 text-[11px] font-semibold text-marine-700 transition-colors hover:bg-marine-50"
                      >
                        Lihat detail
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {nextStatus ? (
                        <button
                          type="button"
                          onClick={() => onStatusChange(pelatih, nextStatus)}
                          disabled={!pelatih.id}
                          className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                            nextStatus === 'Nonaktif'
                              ? 'border border-slate-200 text-slate-600 hover:bg-slate-100'
                              : 'bg-marine-600 text-white hover:bg-marine-700'
                          }`}
                        >
                          {ACTION_LABEL[status]}
                        </button>
                      ) : (
                        <span className="text-[11px] text-slate-400">Status tidak dikenali</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-marine-300">
                    Tidak ada data pelatih untuk filter ini.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedPelatih && (() => {
        const status = selectedPelatih.status_akun ?? 'Menunggu Verifikasi';
        const certificateUrl = getSafeExternalUrl(selectedPelatih.url_berkas_sertifikat);
        return (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedPelatih(null);
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="pelatih-detail-title"
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <header className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-marine-50 text-marine-600">
                    <UserRound size={20} />
                  </span>
                  <div className="min-w-0">
                    <h2 id="pelatih-detail-title" className="truncate text-base font-bold text-marine-950">
                      {selectedPelatih.nama_lengkap}
                    </h2>
                    <p className="mt-0.5 truncate text-xs text-marine-400">
                      {selectedPelatih.nama_panggilan} · {selectedPelatih.kode_pelatih ?? selectedPelatih.kode_pendaftaran ?? 'Pelatih'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPelatih(null)}
                  aria-label="Tutup detail"
                  className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={18} />
                </button>
              </header>

              <div className="overflow-y-auto px-5 py-5 sm:px-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Status akun</p>
                    <span className={`mt-1 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${STATUS_STYLES[status]}`}>
                      {status === 'Aktif' ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}
                      {status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Diperbarui: {formatDate(selectedPelatih.diperbarui_pada)}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <section className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-marine-700">Informasi akun</h3>
                    <DetailField label="Nama lengkap" value={selectedPelatih.nama_lengkap} />
                    <DetailField label="Nama panggilan" value={selectedPelatih.nama_panggilan} />
                    <DetailField label="Email" value={selectedPelatih.email} icon={<Mail size={14} />} />
                    <DetailField label="Nomor WhatsApp" value={selectedPelatih.no_whatsapp} icon={<Phone size={14} />} />
                    <DetailField label="Jenis kelamin" value={selectedPelatih.jenis_kelamin} />
                    <DetailField label="Tanggal lahir" value={formatDate(selectedPelatih.tanggal_lahir)} icon={<CalendarDays size={14} />} />
                    <DetailField label="Kode pendaftaran" value={selectedPelatih.kode_pendaftaran} />
                    <DetailField label="Kode pelatih" value={selectedPelatih.kode_pelatih} />
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-marine-700">Profil dan sertifikasi</h3>
                    <DetailField label="Alamat domisili" value={selectedPelatih.alamat_domisili} icon={<MapPin size={14} />} />
                    <DetailField label="Pengalaman" value={selectedPelatih.pengalaman} />
                    <DetailField label="Sertifikasi" value={selectedPelatih.Sertifikasi} icon={<Award size={14} />} />
                    <div className="rounded-lg border border-slate-100 p-3">
                      <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        <FileText size={13} /> Berkas sertifikat
                      </p>
                      {certificateUrl ? (
                        <a
                          href={certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 break-all text-xs font-semibold text-cyan-700 hover:text-cyan-900 hover:underline"
                        >
                          Buka sertifikat <ExternalLink size={13} className="shrink-0" />
                        </a>
                      ) : selectedPelatih.url_berkas_sertifikat ? (
                        <p className="break-all text-xs text-amber-700">Link sertifikat tidak valid: {selectedPelatih.url_berkas_sertifikat}</p>
                      ) : (
                        <p className="text-xs text-slate-400">Belum ada tautan sertifikat.</p>
                      )}
                    </div>
                  </section>
                </div>

                <section className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-marine-700">Informasi rekening</h3>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <DetailField label="Bank" value={selectedPelatih.nama_bank} />
                    <DetailField label="Nomor rekening" value={selectedPelatih.nomor_rekening} />
                    <DetailField label="Nama pemilik rekening" value={selectedPelatih.nama_pemilik_rekening} />
                  </div>
                </section>
              </div>
            </section>
          </div>
        );
      })()}
    </>
  );
}

function DetailField({
  label,
  value,
  icon,
}: {
  label: string;
  value?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-slate-100 p-3">
      <p className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
        {icon}
        {label}
      </p>
      <p className="break-words text-xs font-medium text-marine-900">{value?.trim() || '-'}</p>
    </div>
  );
}
