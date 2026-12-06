'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { logout } from '@/app/services/auth.service';
import { INITIAL_COACH_PROFILE } from '../data/mockPelatih';
import { PelatihSidebar } from './PelatihSidebar';
import { PelatihTopbar } from './PelatihTopbar';

interface PelatihShellProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  coachName?: string;
}

export function PelatihShell({
  children,
  title,
  subtitle,
  coachName = INITIAL_COACH_PROFILE.fullName,
}: PelatihShellProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const initials = coachName
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } catch {
      // Tetap arahkan ke halaman login pelatih meski sesi sudah berakhir
    } finally {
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
