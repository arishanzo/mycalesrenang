'use client';

import { useEffect, useState } from 'react';
import { fetchAPI } from '@/app/libs/api';
import { PelatihShell } from '../components/PelatihShell';
import { INITIAL_COACH_PROFILE } from '../data/mockPelatih';
import { AccountOverviewCard } from './components/AccountOverviewCard';
import { ChangePasswordForm } from './components/ChangePasswordForm';

type SessionResponse = {
  loggedIn: boolean;
  user?: { iduser: string; email: string };
};

export default function PelatihPengaturanPage() {
  const [accountEmail, setAccountEmail] = useState(INITIAL_COACH_PROFILE.email);

  useEffect(() => {
    let active = true;
    const loadSession = async () => {
      try {
        const res = await fetchAPI<SessionResponse>('/auth/session', {
          credentials: 'include',
        });
        if (active && res?.user?.email) {
          setAccountEmail(res.user.email);
        }
      } catch {
        // Gunakan email profil lokal jika endpoint session belum aktif
      }
    };
    loadSession();
    return () => {
      active = false;
    };
  }, []);

  return (
    <PelatihShell
      title="Pengaturan Akun"
      subtitle="Kelola keamanan akun dan pembaruan kata sandi pelatih"
    >
      <div className="max-w-2xl space-y-6">
        <AccountOverviewCard email={accountEmail} />
        <ChangePasswordForm accountEmail={accountEmail} />
      </div>
    </PelatihShell>
  );
}
