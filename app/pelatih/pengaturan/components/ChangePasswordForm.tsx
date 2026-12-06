'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { ubahPassword } from '@/app/services/auth.service';
import { PasswordInputField } from './PasswordInputField';

const getPasswordStrength = (pw: string) => {
  if (!pw) return { score: 0, label: '' };
  let score = 1;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 8 && /[A-Z]/.test(pw)) score += 1;
  if (pw.length >= 8 && /[0-9!@#$%^&*]/.test(pw)) score += 1;
  const labels = ['', 'Lemah', 'Cukup', 'Baik', 'Kuat'];
  return { score, label: labels[score] };
};

interface ChangePasswordFormProps {
  accountEmail: string;
}

export function ChangePasswordForm({ accountEmail }: ChangePasswordFormProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const strength = getPasswordStrength(newPassword);

  const clearFeedback = () => {
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError('Semua kolom kata sandi wajib diisi.');
      return;
    }

    if (newPassword.length < 8) {
      setError('Kata sandi baru minimal terdiri dari 8 karakter.');
      return;
    }

    if (newPassword === currentPassword) {
      setError('Kata sandi baru tidak boleh sama dengan kata sandi saat ini.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        email: accountEmail,
        passwordlama: currentPassword,
        passwordbaru: newPassword,
        komfirmpassword: confirmPassword,
      };

      const res = (await ubahPassword(
        payload as unknown as Parameters<typeof ubahPassword>[0]
      )) as { message?: string } | null;

      setSuccess(res?.message || 'Kata sandi akun pelatih berhasil diperbarui.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Gagal memperbarui kata sandi. Periksa kata sandi saat ini Anda.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200/80 p-6 sm:p-7">
      <div>
        <h2 className="text-sm font-semibold text-slate-900">Ubah Kata Sandi</h2>
        <p className="text-xs text-slate-500 mt-1">
          Gunakan kombinasi huruf besar, huruf kecil, dan angka minimal 8 karakter.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
        <PasswordInputField
          id="current-pw"
          label="Kata Sandi Saat Ini"
          autoComplete="current-password"
          placeholder="Masukkan kata sandi saat ini"
          value={currentPassword}
          onChange={(val) => {
            setCurrentPassword(val);
            clearFeedback();
          }}
        />

        <PasswordInputField
          id="new-pw"
          label="Kata Sandi Baru"
          autoComplete="new-password"
          placeholder="Minimal 8 karakter"
          value={newPassword}
          onChange={(val) => {
            setNewPassword(val);
            clearFeedback();
          }}
        >
          {newPassword && (
            <div className="mt-2.5">
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      strength.score >= step
                        ? strength.score <= 1
                          ? 'bg-rose-400'
                          : strength.score === 2
                          ? 'bg-amber-400'
                          : strength.score === 3
                          ? 'bg-[#0891B2]'
                          : 'bg-emerald-500'
                        : 'bg-slate-100'
                    }`}
                  />
                ))}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Kekuatan sandi: <span className="font-medium">{strength.label}</span>
              </p>
            </div>
          )}
        </PasswordInputField>

        <PasswordInputField
          id="confirm-pw"
          label="Konfirmasi Kata Sandi Baru"
          autoComplete="new-password"
          placeholder="Ulangi kata sandi baru"
          value={confirmPassword}
          onChange={(val) => {
            setConfirmPassword(val);
            clearFeedback();
          }}
        />

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50/75 px-3.5 py-2.5 text-xs text-red-700"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs text-emerald-800"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{success}</span>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-xs font-medium transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{loading ? 'Menyimpan...' : 'Perbarui Kata Sandi'}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
