'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import { logoutPelatih } from '@/app/services/pelatih.service';
import { usePelatihSession } from '../hook/usePelatihSession';
import { PelatihSidebar } from './PelatihSidebar';
import { PelatihTopbar } from './PelatihTopbar';

interface PelatihShellProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export function PelatihShell({
  children,
  title,
  subtitle,
}: PelatihShellProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const { session, pelatih, loading, clearSession } = usePelatihSession();

  useEffect(() => {
    if (!loading && !session?.loggedIn) {
      router.replace('/pelatih/login');
    }
  }, [loading, session, router]);

  if (loading || !session?.loggedIn) return null;

  const coachName = pelatih?.nama_lengkap ?? session.user?.nama_lengkap ?? '';
  const initials = coachName
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logoutPelatih();
    } catch (error) {
      await Swal.fire({
        icon: 'warning',
        title: 'Sesi server belum terputus',
        text: error instanceof Error
          ? error.message
          : 'Tidak dapat menghubungi server untuk mengakhiri sesi.',
      });
    } finally {
      clearSession();
      setLoggingOut(false);
      router.replace('/pelatih/login');
    }
  };

  return (
    <div
      className="min-h-screen w-full flex bg-[#F8FAFC] text-slate-900"
      style={{ fontFamily: '"Plus Jakarta Sans", var(--font-sans), sans-serif' }}
    >
      <PelatihSidebar
        coachName={coachName}
        initials={initials}
        isOpen={sidebarOpen}
        loggingOut={loggingOut}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <PelatihTopbar
          title={title}
          subtitle={subtitle}
          coachName={coachName}
          initials={initials}
          onOpenMenu={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
