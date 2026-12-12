'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertCircle } from 'lucide-react';
import {
  PersonalStepData,
  RegisterStepPersonal,
} from './RegisterStepPersonal';
import {
  ExperienceStepData,
  RegisterStepExperience,
} from './RegisterStepExperience';
import { RegisterSuccessCard } from './RegisterSuccessCard';
import { Pelatih } from '../types/pelatih.types';
import Swal from 'sweetalert2';
import { daftarPelatih } from '../../../services/pelatihauth.service';



const INITIAL_PERSONAL: PersonalStepData = {
  fullName: '',
  nickname: '',
  email: '',
  phone: '',
  gender: 'Laki-laki',
  birthDate: '',
  password: '',
  confirmPassword: '',
};

const INITIAL_EXPERIENCE: ExperienceStepData = {
  alamat_domisili: '',
  pengalaman: '1–2 tahun',
  sertifikasi: [],
  url_berkas_sertifikat: '',
  agreed: false,
};

export function RegisterForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [personal, setPersonal] = useState<PersonalStepData>(INITIAL_PERSONAL);
  const [experience, setExperience] = useState<ExperienceStepData>(INITIAL_EXPERIENCE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState('');

  const handlePersonalChange = <K extends keyof PersonalStepData>(
    field: K,
    value: PersonalStepData[K]
  ) => {
    setPersonal((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleExperienceChange = <K extends keyof ExperienceStepData>(
    field: K,
    value: ExperienceStepData[K]
  ) => {
    setExperience((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleToggleItem = (
    field: 'sertifikasi',
    item: string
  ) => {
    setExperience((prev) => {
      const exists = prev[field].includes(item);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((v) => v !== item)
          : [...prev[field], item],
      };
    });
    if (error) setError('');
  };

  const handleNextStep = () => {
    setError('');
    if (
      !personal.fullName.trim() ||
      !personal.nickname.trim() ||
      !personal.email.trim() ||
      !personal.phone.trim() ||
      !personal.birthDate
    ) {
      setError('Mohon lengkapi seluruh data diri sebelum melanjutkan.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email.trim())) {
      setError('Format email tidak valid.');
      return;
    }

    if (personal.password.length < 8) {
      setError('Kata sandi minimal harus terdiri dari 8 karakter.');
      return;
    }

    if (personal.password !== personal.confirmPassword) {
      setError('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!experience.alamat_domisili.trim()) {
      setError('Mohon isi domisili Anda saat ini.');
      return;
    }

    if (personal.password.length < 8) {
      setError('Kata sandi minimal harus terdiri dari 8 karakter.');
      setStep(1);
      return;
    }

    if (personal.password !== personal.confirmPassword) {
      setError('Konfirmasi kata sandi tidak cocok.');
      setStep(1);
      return;
    }

    if (!experience.agreed) {
      setError('Mohon centang persetujuan standar keselamatan air MYCA.');
      return;
    }

    setLoading(true);
    try {

      const kodePendaftaran = 'REG-MYCA-' + Math.floor(1000 + Math.random() * 9000);
      const kodePelatih = 'MYCA-' + Math.floor(1000 + Math.random() * 9000);

      const pelatih: Pelatih = {
        kode_pendaftaran: kodePendaftaran,
        kode_pelatih: kodePelatih,
        nama_lengkap: personal.fullName,
        nama_panggilan: personal.nickname,
        email: personal.email,
        no_whatsapp: personal.phone,
        password: personal.password,
        jenis_kelamin: personal.gender,
        tanggal_lahir: personal.birthDate,
        alamat_domisili: experience.alamat_domisili,
        pengalaman: experience.pengalaman,
        Sertifikasi: experience.sertifikasi.join(', '),
        url_berkas_sertifikat: experience.url_berkas_sertifikat,
      };

       console.log(pelatih)
       
      const res = await daftarPelatih(pelatih);

      if (res) {
        setSubmittedCode(kodePendaftaran);
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Pendaftaran gagal',
        text: err instanceof Error ? err.message : 'Terjadi kesalahan server.',
      });
    } finally {
      setLoading(false);
    }
  };

  if (submittedCode) {
    return (
      <RegisterSuccessCard
        registrationCode={submittedCode}
        fullName={personal.fullName}
        email={personal.email}
      />
    );
  }

  return (
    <section className="w-full max-w-[460px] mx-auto my-auto py-8">
      <div className="flex items-center gap-2.5">
        <span className="w-5 h-[1.5px] bg-[#0891B2] rounded-full" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          Registrasi Pelatih
        </span>
      </div>

      <h1 className="mt-3 text-[1.75rem] sm:text-[1.9rem] font-semibold tracking-[-0.03em] text-slate-900 leading-tight">
        Daftar sebagai instruktur
      </h1>
      <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
        Lengkapi informasi dasar dan keahlian melatih Anda dalam dua langkah singkat.
      </p>

      {/* Clean 2-Step Indicator */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        {[
          { num: 1 as const, label: '01. Data Diri & Akun' },
          { num: 2 as const, label: '02. Keahlian & Kolam' },
        ].map((item) => {
          const isCurrent = step === item.num;
          const isPassed = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              disabled={item.num === 2 && step === 1}
              onClick={() => {
                if (item.num === 1) setStep(1);
              }}
              className={`pb-2.5 text-left border-b-2 text-xs font-medium transition-colors ${
                isCurrent
                  ? 'border-[#072640] text-slate-900'
                  : isPassed
                  ? 'border-[#0891B2] text-[#0891B2] cursor-pointer'
                  : 'border-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="mt-6" noValidate>
        {error && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-lg border border-red-200/90 bg-red-50/70 px-3.5 py-2.5 text-xs text-red-700 leading-relaxed"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {step === 1 ? (
          <RegisterStepPersonal
            data={personal}
            onChange={handlePersonalChange}
            onNext={handleNextStep}
          />
        ) : (
          <RegisterStepExperience
            data={experience}
            loading={loading}
            onChange={handleExperienceChange}
            onToggleItem={handleToggleItem}
            onBack={() => {
              setError('');
              setStep(1);
            }}
          />
        )}
      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        Sudah memiliki akun pelatih?{' '}
        <Link
          href="/pelatih/login"
          className="font-semibold text-[#072640] hover:text-[#0891B2] transition-colors"
        >
          Masuk di sini
        </Link>
      </p>
    </section>
  );
}

