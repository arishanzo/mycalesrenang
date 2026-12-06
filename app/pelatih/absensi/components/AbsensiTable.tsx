'use client';

import { useState } from 'react';
import { CalendarDays, Check, Clock, FileText, MapPin } from 'lucide-react';
import { AttendanceStatus, PrivateSession } from '../../data/mockPelatih';
import { Pagination } from '../../components/Pagination';

const PAGE_SIZE = 10;
const PAGE_SIZE_MOBILE = 5;

const WA_ICON = (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const STATUS_STYLE: Record<AttendanceStatus, string> = {
  Hadir: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
  Terjadwal: 'bg-slate-100 text-slate-700 ring-slate-200/80',
  Reschedule: 'bg-amber-50 text-amber-700 ring-amber-200/80',
  'Tidak Hadir': 'bg-rose-50 text-rose-700 ring-rose-200/80',
};

const STATUS_BAR: Record<AttendanceStatus, string> = {
  Hadir: 'bg-emerald-400',
  Terjadwal: 'bg-[#0891B2]',
  Reschedule: 'bg-amber-400',
  'Tidak Hadir': 'bg-rose-400',
};

function buildWaMessage(session: PrivateSession): string {
  const progress = `${session.meetingNumber}/${session.totalMeetings}`;
  const lines = [
    `Assalamu'alaikum, Bapak/Ibu Wali Murid *${session.studentName}* 🏊`,
    ``,
    `Berikut laporan sesi les renang hari ini dari *MYCA Center of Aquatic*:`,
    ``,
    `📋 *Kode Booking:* ${session.bookingCode}`,
    `📅 *Tanggal:* ${session.date} · ${session.time}`,
    `📍 *Lokasi:* ${session.locationName}`,
    `🔢 *Pertemuan:* Ke-${progress} (${Math.round((session.meetingNumber / session.totalMeetings) * 100)}%)`,
    `🎯 *Fokus Materi:* ${session.skillFocus}`,
    ``,
    `📝 *Catatan Pelatih:*`,
    session.coachNotes,
    ``,
    `Terima kasih atas kepercayaan Bapak/Ibu kepada kami. Sampai jumpa di sesi berikutnya! 💪`,
  ];
  return encodeURIComponent(lines.join('\n'));
}

const formatShortDate = (dateStr: string) =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  }).format(new Date(`${dateStr}T00:00:00`));

const formatCompactDate = (dateStr: string) =>
  new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
  }).format(new Date(`${dateStr}T00:00:00`));

interface AbsensiTableProps {
  sessions: PrivateSession[];
  onQuickAttend: (session: PrivateSession) => void;
  onOpenDrawer: (session: PrivateSession) => void;
}

export function AbsensiTable({ sessions, onQuickAttend, onOpenDrawer }: AbsensiTableProps) {
  const [pageDesktop, setPageDesktop] = useState(1);
  const [pageMobile, setPageMobile] = useState(1);

  const totalPagesDesktop = Math.ceil(sessions.length / PAGE_SIZE);
  const totalPagesMobile = Math.ceil(sessions.length / PAGE_SIZE_MOBILE);

  const paginatedDesktop = sessions.slice((pageDesktop - 1) * PAGE_SIZE, pageDesktop * PAGE_SIZE);
  const paginatedMobile = sessions.slice((pageMobile - 1) * PAGE_SIZE_MOBILE, pageMobile * PAGE_SIZE_MOBILE);

  const empty = (
    <div className="py-14 px-6 text-center">
      <p className="text-sm font-medium text-slate-700">Tidak ada sesi yang sesuai filter</p>
      <p className="text-xs text-slate-400 mt-1">Coba ubah kata kunci pencarian atau pilih rentang semua jadwal.</p>
    </div>
  );

  return (
    <section className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">Daftar Sesi Les Private</h2>
        <span className="text-xs text-slate-400 tabular-nums">{sessions.length} sesi ditampilkan</span>
      </div>

      {sessions.length === 0 ? empty : (
        <>
          {/* ── MOBILE CARD VIEW ── */}
          <div className="md:hidden divide-y divide-slate-100">
            {paginatedMobile.map((session) => {
              const progressPercent = Math.round((session.meetingNumber / session.totalMeetings) * 100);
              return (
                <div key={session.id} className="p-4 flex flex-col gap-3">
                  {/* Top row: name + status */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <p className="font-semibold text-slate-900 text-sm leading-tight">{session.studentName}</p>
                        <span className="text-[10px] font-mono text-slate-400">{session.bookingCode}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{session.category} · {session.programName}</p>
                    </div>
                    <span className={`shrink-0 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium ring-1 ${STATUS_STYLE[session.status]}`}>
                      {session.status}
                    </span>
                  </div>

                  {/* Info rows */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{formatShortDate(session.date)} · {session.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{session.locationName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <CalendarDays className="w-3.5 h-3.5 text-[#0891B2] shrink-0" />
                      <span>Mulai {formatCompactDate(session.startDate)} · {session.courseTime} WIB</span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-500">Pertemuan ke-{session.meetingNumber} dari {session.totalMeetings}</span>
                      <span className="font-medium text-slate-700 tabular-nums">{progressPercent}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${STATUS_BAR[session.status]}`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Coach notes */}
                  {session.coachNotes && (
                    <p className="text-[11px] text-slate-400 bg-slate-50 rounded-lg px-3 py-2 leading-relaxed line-clamp-2">
                      📝 {session.coachNotes}
                    </p>
                  )}

                  {/* Action buttons */}
                  <div className="flex items-center gap-2 pt-0.5">
                    {session.coachNotes && (
                      <a
                        href={`https://wa.me/${session.parentPhone}?text=${buildWaMessage(session)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-medium transition-colors"
                      >
                        {WA_ICON}
                        <span>Kirim ke WA</span>
                      </a>
                    )}
                    {session.status === 'Terjadwal' && (
                      <button
                        type="button"
                        onClick={() => onQuickAttend(session)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-[#072640] hover:bg-[#0e3a60] text-white text-xs font-medium transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Hadir</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenDrawer(session)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      <span>Catat</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="md:hidden">
            <Pagination currentPage={pageMobile} totalPages={totalPagesMobile} onPageChange={setPageMobile} />
          </div>

          {/* ── DESKTOP TABLE VIEW ── */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">Siswa & Program</th>
                  <th className="py-3 px-4">Jadwal Pilihan Siswa</th>
                  <th className="py-3 px-4">Sesi & Lokasi Kolam</th>
                  <th className="py-3 px-4">Progres</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {paginatedDesktop.map((session) => {
                  const progressPercent = Math.round((session.meetingNumber / session.totalMeetings) * 100);
                  return (
                    <tr key={session.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 px-5 align-top">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-slate-900">{session.studentName}</p>
                          <span className="text-[10px] font-mono text-slate-400">{session.bookingCode}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{session.category} · {session.programName}</p>
                        {session.coachNotes && (
                          <p className="text-[11px] text-slate-400 mt-1.5 line-clamp-1 max-w-xs">
                            Catatan: {session.coachNotes}
                          </p>
                        )}
                      </td>

                      <td className="py-4 px-4 align-top whitespace-nowrap">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-800">
                          <CalendarDays className="w-3.5 h-3.5 text-[#0891B2] shrink-0" />
                          <span>Hari: {session.courseDays}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1 tabular-nums">
                          Mulai: {formatCompactDate(session.startDate)} · {session.courseTime} WIB
                        </p>
                      </td>

                      <td className="py-4 px-4 align-top whitespace-nowrap">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-800">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{formatShortDate(session.date)} · {session.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{session.locationName}</span>
                        </div>
                      </td>

                      <td className="py-4 px-4 align-top min-w-[130px]">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-medium text-slate-700 tabular-nums">
                            Ke-{session.meetingNumber}/{session.totalMeetings}
                          </span>
                          <span className="text-slate-400 tabular-nums">{progressPercent}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#0891B2] transition-all"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </td>

                      <td className="py-4 px-4 align-top whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium ring-1 ${STATUS_STYLE[session.status]}`}>
                          {session.status}
                        </span>
                        {session.attendedAt && session.status === 'Hadir' && (
                          <p className="text-[10px] text-slate-400 mt-1 tabular-nums">{session.attendedAt}</p>
                        )}
                      </td>

                      <td className="py-4 px-5 align-top text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {session.coachNotes && (
                            <a
                              href={`https://wa.me/${session.parentPhone}?text=${buildWaMessage(session)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Kirim catatan ke WA wali murid"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-medium transition-colors cursor-pointer"
                            >
                              {WA_ICON}
                              <span>WA</span>
                            </a>
                          )}
                          {session.status === 'Terjadwal' && (
                            <button
                              type="button"
                              onClick={() => onQuickAttend(session)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-xs font-medium transition-colors cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Hadir</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenDrawer(session)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5 text-slate-400" />
                            <span>Catat</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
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
