'use client';

import { CheckCircle2, Save } from 'lucide-react';
import { CoachProfile } from '../../data/mockPelatih';

const INPUT_CLASS =
  'w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/5';

interface BiodataFormProps {
  profile: CoachProfile;
  savedNotice: boolean;
  onChange: <K extends keyof CoachProfile>(field: K, value: CoachProfile[K]) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function BiodataForm({
  profile,
  savedNotice,
  onChange,
  onSubmit,
}: BiodataFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="lg:col-span-8 bg-white rounded-xl border border-slate-200/80 p-6 sm:p-7 space-y-7"
    >
      {savedNotice && (
        <div className="flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Biodata pelatih berhasil diperbarui.</span>
        </div>
      )}

      {/* Data Pribadi */}
      <div>
        <h3 className="text-sm font-semibold text-slate-900">Data Pribadi</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Pastikan nomor WhatsApp aktif untuk koordinasi jadwal dengan admin dan siswa.
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              value={profile.fullName}
              onChange={(e) => onChange('fullName', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Nama Panggilan (Coach)
            </label>
            <input
              type="text"
              required
              value={profile.nickname}
              onChange={(e) => onChange('nickname', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Email Terdaftar
            </label>
            <input
              type="email"
              required
              value={profile.email}
              onChange={(e) => onChange('email', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Nomor WhatsApp
            </label>
            <input
              type="tel"
              required
              value={profile.phone}
              onChange={(e) => onChange('phone', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Jenis Kelamin
            </label>
            <select
              value={profile.gender}
              onChange={(e) =>
                onChange('gender', e.target.value as CoachProfile['gender'])
              }
              className={INPUT_CLASS}
            >
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Tanggal Lahir
            </label>
            <input
              type="date"
              value={profile.birthDate}
              onChange={(e) => onChange('birthDate', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Alamat Domisili
            </label>
            <input
              type="text"
              value={profile.address}
              onChange={(e) => onChange('address', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Fokus & Spesialisasi Mengajar
            </label>
            <input
              type="text"
              value={profile.specialization}
              onChange={(e) => onChange('specialization', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      {/* Rekening Pencairan */}
      <div className="pt-6 border-t border-slate-100">
        <h3 className="text-sm font-semibold text-slate-900">
          Rekening Pencairan Honor
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Digunakan untuk transfer gaji bulanan setiap tanggal 5.
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Nama Bank
            </label>
            <input
              type="text"
              value={profile.bankName}
              onChange={(e) => onChange('bankName', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Nomor Rekening
            </label>
            <input
              type="text"
              value={profile.accountNumber}
              onChange={(e) => onChange('accountNumber', e.target.value)}
              className={`${INPUT_CLASS} tabular-nums`}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Atas Nama
            </label>
            <input
              type="text"
              value={profile.accountHolder}
              onChange={(e) => onChange('accountHolder', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-xs font-medium transition-colors cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Simpan Perubahan</span>
        </button>
      </div>
    </form>
  );
}
