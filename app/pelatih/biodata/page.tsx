'use client';

import { useState } from 'react';
import { PelatihShell } from '../components/PelatihShell';
import { usePelatihSession } from '../hook/usePelatihSession';
import { updatePelatih } from '@/app/services/pelatih.service';
import { Pelatih } from '../daftar/types/pelatih.types';
import { BiodataIdentityCard } from './components/BiodataIdentityCard';
import { BiodataForm } from './components/BiodataForm';
import { CoachProfile } from '../data/mockPelatih';

function mapPelatihToProfile(p: Pelatih): CoachProfile {
  return {
    coachCode: p.kode_pelatih ?? '',
    fullName: p.nama_lengkap,
    nickname: p.nama_panggilan,
    email: p.email,
    phone: p.no_whatsapp,
    gender: p.jenis_kelamin,
    birthDate: p.tanggal_lahir,
    address: p.alamat_domisili ?? '',
    specialization: p.pengalaman ?? '',
    certifications: p.Sertifikasi ? [p.Sertifikasi] : [],
    experienceYears: 0,
    primaryLocations: [],
    bankName: p.nama_bank ?? '',
    accountNumber: p.nomor_rekening ?? '',
    accountHolder: p.nama_pemilik_rekening ?? '',
  };
}

export default function PelatihBiodataPage() {
  const { pelatih } = usePelatihSession();
  if (!pelatih) return null;

  return <PelatihBiodataContent pelatih={pelatih} />;
}

function PelatihBiodataContent({ pelatih }: { pelatih: Pelatih }) {
  const [profile, setProfile] = useState<CoachProfile>(() => mapPelatihToProfile(pelatih));
  const [savedNotice, setSavedNotice] = useState(false);

  const initials = profile.fullName
    .split(' ')
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');

  const handleChange = <K extends keyof CoachProfile>(field: K, value: CoachProfile[K]) => {
    setProfile((prev) => prev ? { ...prev, [field]: value } : prev);
    if (savedNotice) setSavedNotice(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pelatih.id) return;
    await updatePelatih(pelatih.id, {
      nama_lengkap: profile.fullName,
      nama_panggilan: profile.nickname,
      no_whatsapp: profile.phone,
      jenis_kelamin: profile.gender,
      tanggal_lahir: profile.birthDate,
      alamat_domisili: profile.address,
      pengalaman: profile.specialization,
      nama_bank: profile.bankName,
      nomor_rekening: profile.accountNumber,
      nama_pemilik_rekening: profile.accountHolder,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  return (
    <PelatihShell
      title="Biodata Pelatih"
      subtitle="Informasi pribadi, spesialisasi melatih, dan rekening pencairan honor"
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
