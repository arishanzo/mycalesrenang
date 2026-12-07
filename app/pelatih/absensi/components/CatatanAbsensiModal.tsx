'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PelatihAbsensiLes, PelatihPenugasanSiswa } from '../../daftar/types/pelatih.types';

const WA_ICON = (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const STATUS_STYLE: Record<string, string> = {
  Hadir: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
  Terjadwal: 'bg-slate-100 text-slate-600 ring-slate-200/80',
  Reschedule: 'bg-amber-50 text-amber-700 ring-amber-200/80',
  'Tidak Hadir': 'bg-rose-50 text-rose-700 ring-rose-200/80',
};

function formatDate(dateStr: string) {
  if (!dateStr) return '-';
  // Koreksi ISO UTC ke WIB sebelum format
  let ymd = dateStr.slice(0, 10);
  if (dateStr.includes('T')) {
    const ms = Date.parse(dateStr);
    if (!isNaN(ms)) {
      const wib = new Date(ms + 7 * 60 * 60 * 1000);
      const y = wib.getUTCFullYear();
      const mo = String(wib.getUTCMonth() + 1).padStart(2, '0');
      const d = String(wib.getUTCDate()).padStart(2, '0');
      ymd = `${y}-${mo}-${d}`;
    }
  }
  const [y, mo, d] = ymd.split('-').map(Number);
  const date = new Date(y, mo - 1, d);
  if (isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

function buildWaMessage(absensi: PelatihAbsensiLes, penugasan: PelatihPenugasanSiswa): string {
  const lines = [
    `Assalamu'alaikum, Bapak/Ibu Wali Murid *${penugasan.nama_siswa}* 🏊`,
    ``,
    `Berikut laporan sesi les renang dari *MYCA Center of Aquatic*:`,
    ``,
    `📋 *Kode Booking:* ${penugasan.kode_booking}`,
    `📅 *Tanggal:* ${formatDate(absensi.tanggal_sesi)} · ${absensi.jam_sesi} WIB`,
    `📍 *Lokasi:* ${penugasan.nama_lokasi_kolam}`,
    `✅ *Status:* ${absensi.status_kehadiran}`,
    absensi.pertemuan_ke ? `🔢 *Pertemuan ke-:* ${absensi.pertemuan_ke}` : '',
    absensi.fokus_materi ? `🎯 *Fokus Materi:* ${absensi.fokus_materi}` : '',
    ``,
    absensi.catatan_pelatih ? `📝 *Catatan Pelatih:*\n${absensi.catatan_pelatih}` : '',
    ``,
    `Terima kasih atas kepercayaan Bapak/Ibu kepada kami. Sampai jumpa di sesi berikutnya! 💪`,
  ].filter((l) => l !== '');
  return encodeURIComponent(lines.join('\n'));
}

interface CatatanAbsensiModalProps {
  absensiList: PelatihAbsensiLes[];
  penugasan: PelatihPenugasanSiswa;
  onClose: () => void;
}

export function CatatanAbsensiModal({ absensiList, penugasan, onClose }: CatatanAbsensiModalProps) {
  // Urutkan terbaru dulu
  const sorted = [...absensiList].sort((a, b) => (b.tanggal_sesi > a.tanggal_sesi ? 1 : -1));
  const [idx, setIdx] = useState(0);
  const absensi = sorted[idx];
  const total = sorted.length;

  const waUrl = penugasan.no_whatsapp_siswa && absensi
    ? `https://wa.me/${penugasan.no_whatsapp_siswa.replace(/\D/g, '')}?text=${buildWaMessage(absensi, penugasan)}`
    : null;

  if (!absensi) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              Catatan Absensi
            </p>
            <h3 className="text-base font-semibold text-slate-900 mt-1">{penugasan.nama_siswa}</h3>
            <p className="text-xs text-slate-500">{penugasan.kategori_kelas} · {penugasan.kode_booking}</p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigasi sesi jika lebih dari 1 */}
        {total > 1 && (
          <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              disabled={idx === 0}
              className="p-1 rounded-lg text-slate-500 hover:bg-slate-200 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-slate-500 tabular-nums">
              Sesi <span className="font-semibold text-slate-800">{idx + 1}</span> dari <span className="font-semibold text-slate-800">{total}</span>
            </span>
            <button
              type="button"
              onClick={() => setIdx((i) => Math.min(total - 1, i + 1))}
              disabled={idx === total - 1}
              className="p-1 rounded-lg text-slate-500 hover:bg-slate-200 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="p-6 space-y-4 text-xs">
          {/* Info sesi */}
          <div className="grid grid-cols-2 gap-3 pb-4 border-b border-slate-100">
            <div>
              <p className="text-slate-400">Tanggal Sesi</p>
              <p className="font-semibold text-slate-900 mt-0.5">{formatDate(absensi.tanggal_sesi)}</p>
            </div>
            <div>
              <p className="text-slate-400">Jam Sesi</p>
              <p className="font-semibold text-slate-900 mt-0.5 tabular-nums">{absensi.jam_sesi} WIB</p>
            </div>
            <div>
              <p className="text-slate-400">Status Kehadiran</p>
              <span className={`mt-0.5 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ring-1 ${STATUS_STYLE[absensi.status_kehadiran ?? 'Terjadwal']}`}>
                {absensi.status_kehadiran}
              </span>
            </div>
            {absensi.pertemuan_ke && (
              <div>
                <p className="text-slate-400">Pertemuan ke-</p>
                <p className="font-semibold text-slate-900 mt-0.5 tabular-nums">{absensi.pertemuan_ke}</p>
              </div>
            )}
          </div>

          {/* Fokus materi */}
          {absensi.fokus_materi && (
            <div>
              <p className="text-slate-400 mb-1">Fokus Materi</p>
              <p className="font-medium text-slate-800 bg-slate-50 rounded-lg px-3 py-2">{absensi.fokus_materi}</p>
            </div>
          )}

          {/* Catatan pelatih */}
          <div>
            <p className="text-slate-400 mb-1">Catatan Perkembangan Siswa</p>
            {absensi.catatan_pelatih ? (
              <p className="text-slate-800 bg-slate-50 rounded-lg px-3 py-2.5 leading-relaxed whitespace-pre-wrap">
                {absensi.catatan_pelatih}
              </p>
            ) : (
              <p className="text-slate-400 italic">Tidak ada catatan.</p>
            )}
          </div>

          {/* Alasan reschedule */}
          {absensi.alasan_reschedule && (
            <div>
              <p className="text-slate-400 mb-1">Alasan Reschedule</p>
              <p className="text-amber-800 bg-amber-50 rounded-lg px-3 py-2">{absensi.alasan_reschedule}</p>
            </div>
          )}

          {absensi.waktu_presensi && (
            <p className="text-[11px] text-slate-400 tabular-nums">Dicatat: {absensi.waktu_presensi}</p>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-medium text-slate-600 transition-colors cursor-pointer"
          >
            Kembali
          </button>
          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              {WA_ICON}
              <span>Bagikan ke WA Wali Murid</span>
            </a>
          ) : (
            <span className="text-[11px] text-slate-400 italic">No. WA wali murid tidak tersedia</span>
          )}
        </div>
      </div>
    </div>
  );
}
