'use client';

import { useState } from 'react';
import { PelatihShell } from '../components/PelatihShell';
import { CoachProfile, INITIAL_COACH_PROFILE } from '../data/mockPelatih';
import { BiodataIdentityCard } from './components/BiodataIdentityCard';
import { BiodataForm } from './components/BiodataForm';

export default function PelatihBiodataPage() {
  const [profile, setProfile] = useState<CoachProfile>(INITIAL_COACH_PROFILE);
  const [savedNotice, setSavedNotice] = useState(false);

  const initials = profile.fullName
    .split(' ')
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');

  const handleChange = <K extends keyof CoachProfile>(
    field: K,
    value: CoachProfile[K]
  ) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
    if (savedNotice) setSavedNotice(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  return (
    <PelatihShell
      title="Biodata Pelatih"
      subtitle="Informasi pribadi, spesialisasi melatih, dan rekening pencairan honor"
      coachName={profile.fullName}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <BiodataIdentityCard profile={profile} initials={initials} />
        <BiodataForm
          profile={profile}
          savedNotice={savedNotice}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      </div>
    </PelatihShell>
  );
}
