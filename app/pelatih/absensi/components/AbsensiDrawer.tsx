'use client';

import { useState } from 'react';
import { CalendarDays, X } from 'lucide-react';
import {
  AttendanceStatus,
  PrivateSession,
  SKILL_TOPICS,
} from '../../data/mockPelatih';

const ATTENDANCE_OPTIONS: AttendanceStatus[] = [
  'Hadir',
  'Terjadwal',
  'Reschedule',
  'Tidak Hadir',
];

const getIndonesianDay = (dateStr: string) =>
  new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(
    new Date(`${dateStr}T00:00:00`)
  );

interface AbsensiDrawerProps {
  session: PrivateSession;
  onClose: () => void;
  onSave: (
    sessionId: string,
    payload: {
      status: AttendanceStatus;
      date: string;
      sessionDay: string;
      courseTime: string;
      time: string;
      skillFocus: string;
      coachNotes: string;
    }
  ) => void;
}

export function AbsensiDrawer({ session, onClose, onSave }: AbsensiDrawerProps) {
  const [status, setStatus] = useState<AttendanceStatus>(session.status);
  const [date, setDate] = useState(session.date);
  const [courseTime, setCourseTime] = useState(session.courseTime);
  const [skillFocus, setSkillFocus] = useState(session.skillFocus);
  const [coachNotes, setCoachNotes] = useState(session.coachNotes);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(session.id, {
      status,
      date,
      sessionDay: getIndonesianDay(date),
      courseTime,
      time: `${courseTime} WIB`,
      skillFocus,
      coachNotes: coachNotes.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
        <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0891B2]">
              {session.bookingCode} · {session.id}
            </p>
            <h3 className="text-lg font-semibold text-slate-900 mt-1">
              {session.studentName}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {session.programName} · Pertemuan ke-{session.meetingNumber} dari{' '}
              {session.totalMeetings}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto p-6 space-y-5"
        >
          {/* Reference from Student Registration */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <CalendarDays className="w-3.5 h-3.5 text-[#0891B2]" />
              <span>Jadwal Pilihan Pendaftaran Siswa</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-slate-600">
              <div>
                <p className="text-[11px] text-slate-400">Hari Pilihan</p>
                <p className="font-medium text-slate-800">{session.courseDays}</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Tanggal Mulai</p>
                <p className="font-medium text-slate-800 tabular-nums">
                  {session.startDate}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Jam Pilihan</p>
                <p className="font-medium text-slate-800 tabular-nums">
                  {session.courseTime} WIB
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Kolam</p>
                <p className="font-medium text-slate-800">{session.locationName}</p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Status Kehadiran
            </label>
            <div className="grid grid-cols-2 gap-2">
              {ATTENDANCE_OPTIONS.map((opt) => {
                const selected = status === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setStatus(opt)}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-medium text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-[#072640] bg-[#072640]/5 text-[#072640] ring-1 ring-[#072640]'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Session Date & Time (editable for Reschedule / actual start time) */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="session-date"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Tanggal Sesi
              </label>
              <input
                id="session-date"
                type="date"
                value={date}
                min={session.startDate}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 tabular-nums focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5"
              />
            </div>

            <div>
              <label
                htmlFor="session-time"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Jam Mulai Sesi
              </label>
              <input
                id="session-time"
                type="time"
                value={courseTime}
                onChange={(e) => setCourseTime(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 tabular-nums focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="skill-topic"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Fokus Materi Latihan
            </label>
            <select
              id="skill-topic"
              value={skillFocus}
              onChange={(e) => setSkillFocus(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5"
            >
              {SKILL_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="coach-notes"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Catatan Perkembangan Siswa
            </label>
            <textarea
              id="coach-notes"
              rows={4}
              value={coachNotes}
              onChange={(e) => setCoachNotes(e.target.value)}
              placeholder="Contoh: Teknik pernapasan sudah membaik, pertemuan berikutnya fokus koordinasi lengan..."
              className="w-full p-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5 resize-none"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Simpan Absensi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
