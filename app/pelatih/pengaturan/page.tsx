'use client';

import { PelatihShell } from '../components/PelatihShell';
import { INITIAL_COACH_PROFILE } from '../data/mockPelatih';
import { AccountOverviewCard } from './components/AccountOverviewCard';
import { ChangePasswordForm } from './components/ChangePasswordForm';
import { usePelatihSession } from '../hook/usePelatihSession';

export default function PelatihPengaturanPage() {
  const { session } = usePelatihSession();
  const accountEmail = session?.user?.email ?? INITIAL_COACH_PROFILE.email;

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
