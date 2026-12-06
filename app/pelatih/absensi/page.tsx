'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, ShieldCheck, ShieldAlert, Clock4, X } from 'lucide-react';
import { PelatihShell } from '../components/PelatihShell';
import {
  AttendanceStatus,
  INITIAL_SESSIONS,
  PrivateSession,
} from '../data/mockPelatih';
import { AbsensiStats } from './components/AbsensiStats';
import { AbsensiFilters } from './components/AbsensiFilters';
import { AbsensiTable } from './components/AbsensiTable';
import { AbsensiDrawer } from './components/AbsensiDrawer';

const TODAY_DATE = '2026-12-06';

type AccountStatus = 'active' | 'pending' | 'suspended';
const ACCOUNT_STATUS: AccountStatus = 'active'; // ganti sesuai data akun

const ACCOUNT_BANNER = {
  active: {
    icon: <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />,
    text: 'Akun Anda aktif dan terverifikasi. Semua fitur absensi tersedia.',
    style: 'bg-emerald-50/80 border-emerald-200 text-emerald-800',
  },
  pending: {
    icon: <Clock4 className="w-4 h-4 shrink-0 text-amber-500" />,
    text: 'Akun Anda sedang menunggu verifikasi admin. Fitur pencatatan absensi terbatas.',
    style: 'bg-amber-50/80 border-amber-200 text-amber-800',
  },
  suspended: {
    icon: <ShieldAlert className="w-4 h-4 shrink-0 text-rose-500" />,
    text: 'Akun Anda ditangguhkan. Hubungi admin MYCA untuk mengaktifkan kembali.',
    style: 'bg-rose-50/80 border-rose-200 text-rose-800',
  },
} as const;

const formatAttendedNow = () =>
  new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta',
  }).format(new Date()) + ' WIB';

export default function PelatihAbsensiPage() {
  const [sessions, setSessions] = useState<PrivateSession[]>(INITIAL_SESSIONS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | AttendanceStatus>('Semua');
  const [scope, setScope] = useState<'today' | 'all'>('all');
  const [toastMessage, setToastMessage] = useState('');
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) ?? null,
    [sessions, activeSessionId]
  );

  const filteredSessions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sessions.filter((item) => {
      if (scope === 'today' && item.date !== TODAY_DATE) return false;
      if (statusFilter !== 'Semua' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.studentName.toLowerCase().includes(q) ||
        item.bookingCode.toLowerCase().includes(q) ||
        item.courseDays.toLowerCase().includes(q) ||
        item.locationName.toLowerCase().includes(q) ||
        item.programName.toLowerCase().includes(q)
      );
    });
  }, [sessions, search, statusFilter, scope]);

  const metrics = useMemo(() => {
    const todayTotal = sessions.filter((s) => s.date === TODAY_DATE).length;
    const todayDone = sessions.filter(
      (s) => s.date === TODAY_DATE && s.status === 'Hadir'
    ).length;
    const totalHadir = sessions.filter((s) => s.status === 'Hadir').length;
    const pendingCount = sessions.filter((s) => s.status === 'Terjadwal').length;
    return { todayTotal, todayDone, totalHadir, pendingCount };
  }, [sessions]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleQuickAttend = (session: PrivateSession) => {
    const nowLabel = formatAttendedNow();
    setSessions((prev) =>
      prev.map((item) =>
        item.id === session.id
          ? { ...item, status: 'Hadir', attendedAt: nowLabel }
          : item
      )
    );
    showToast(`Kehadiran ${session.studentName} berhasil dicatat.`);
  };

  const handleSaveDrawer = (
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
  ) => {
    const target = sessions.find((s) => s.id === sessionId);
    const attendedAt =
      payload.status === 'Hadir'
        ? target?.attendedAt || formatAttendedNow()
        : undefined;

    setSessions((prev) =>
      prev.map((item) =>
        item.id === sessionId ? { ...item, ...payload, attendedAt } : item
      )
    );
    if (target) {
      showToast(`Absensi & jadwal ${target.studentName} diperbarui.`);
    }
    setActiveSessionId(null);
  };

  return (
    <PelatihShell
      title="Absensi Les Private"
      subtitle="Sesuai hari, jam, dan tanggal mulai pilihan siswa saat pendaftaran"
    >
      <div className="space-y-6">
        {/* Banner status akun */}
        <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${ACCOUNT_BANNER[ACCOUNT_STATUS].style}`}>
          {ACCOUNT_BANNER[ACCOUNT_STATUS].icon}
          <span>{ACCOUNT_BANNER[ACCOUNT_STATUS].text}</span>
        </div>
        {toastMessage && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-xs font-medium text-emerald-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage('')}
              className="text-emerald-600 hover:text-emerald-900 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <AbsensiStats
          todayTotal={metrics.todayTotal}
          todayDone={metrics.todayDone}
          pendingCount={metrics.pendingCount}
          totalHadir={metrics.totalHadir}
        />

        <AbsensiFilters
          search={search}
          onSearchChange={setSearch}
          scope={scope}
          onScopeChange={setScope}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        <AbsensiTable
          sessions={filteredSessions}
          onQuickAttend={handleQuickAttend}
          onOpenDrawer={(session) => setActiveSessionId(session.id)}
        />
      </div>

      {activeSession && (
        <AbsensiDrawer
          key={activeSession.id}
          session={activeSession}
          onClose={() => setActiveSessionId(null)}
          onSave={handleSaveDrawer}
        />
      )}
    </PelatihShell>
  );
}
