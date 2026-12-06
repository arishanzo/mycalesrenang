'use client';

import { useState } from 'react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';

export interface PersonalStepData {
  fullName: string;
  nickname: string;
  email: string;
  phone: string;
  gender: 'Laki-laki' | 'Perempuan';
  birthDate: string;
  password: string;
  confirmPassword: string;
}

const INPUT_CLASS =
  'w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-150 hover:border-slate-300 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/8';

interface RegisterStepPersonalProps {
  data: PersonalStepData;
  onChange: <K extends keyof PersonalStepData>(
    field: K,
    value: PersonalStepData[K]
  ) => void;
  onNext: () => void;
}

export function RegisterStepPersonal({
  data,
  onChange,
  onNext,
}: RegisterStepPersonalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="reg-fullname"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Nama Lengkap
          </label>
          <input
            id="reg-fullname"
            type="text"
            required
            placeholder="Contoh: Raka Pratama"
            value={data.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="reg-nickname"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Nama Panggilan
          </label>
          <input
            id="reg-nickname"
            type="text"
            required
            placeholder="Contoh: Coach Raka"
            value={data.nickname}
            onChange={(e) => onChange('nickname', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="reg-email"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Email Aktif
          </label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            required
            placeholder="nama@email.com"
            value={data.email}
            onChange={(e) => onChange('email', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="reg-phone"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Nomor WhatsApp
          </label>
          <input
            id="reg-phone"
            type="tel"
            required
            placeholder="0812-xxxx-xxxx"
            value={data.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="reg-gender"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Jenis Kelamin
          </label>
          <select
            id="reg-gender"
            value={data.gender}
            onChange={(e) =>
              onChange('gender', e.target.value as PersonalStepData['gender'])
            }
            className={INPUT_CLASS}
          >
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="reg-birthdate"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Tanggal Lahir
          </label>
          <input
            id="reg-birthdate"
            type="date"
            required
            value={data.birthDate}
            onChange={(e) => onChange('birthDate', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="reg-pw"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Kata Sandi Akun
          </label>
          <div className="relative">
            <input
              id="reg-pw"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required
              placeholder="Minimal 8 karakter"
              value={data.password}
              onChange={(e) => onChange('password', e.target.value)}
              className={`${INPUT_CLASS} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="reg-confirm-pw"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Konfirmasi Kata Sandi
          </label>
          <div className="relative">
            <input
              id="reg-confirm-pw"
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              required
              placeholder="Ulangi kata sandi"
              value={data.confirmPassword}
              onChange={(e) => onChange('confirmPassword', e.target.value)}
              className={`${INPUT_CLASS} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              aria-label={showConfirm ? 'Sembunyikan konfirmasi' : 'Lihat konfirmasi'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
                <span className="text-[11px] text-red-800 mt-1 block">
            {data.confirmPassword.length >= data.password.length &&
            data.password !== data.confirmPassword
              ? "Kata sandi tidak cocok"
              : ""}
            </span>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onNext}
          className="group w-full h-11 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-sm font-medium transition-all duration-150 flex items-center justify-center gap-2 shadow-sm hover:shadow active:scale-[0.99] cursor-pointer"
        >
          <span>Lanjut ke Profil Mengajar</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}
