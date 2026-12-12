'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';
import { loginPelatih } from '@/app/services/pelatihauth.service';
import { usePelatihSession } from '../../hook/usePelatihSession';

export function LoginForm() {
  const router = useRouter();
  const { session, loading: sessionLoading, refreshSession } = usePelatihSession();

  useEffect(() => {
    if (!sessionLoading && session?.loggedIn) {
      router.replace('/pelatih/absensi');
    }
  }, [sessionLoading, session, router]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showResetHint, setShowResetHint] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Mohon lengkapi email dan kata sandi Anda.');
      return;
    }

    setLoading(true);
    try {
      const res = await loginPelatih({ email: trimmedEmail, password });
      if (res?.token && res.role === 'pelatih') {
        const sessionReady = await refreshSession();
        if (!sessionReady) {
          setError('Login berhasil, tetapi sesi pelatih tidak dapat dimuat. Silakan coba lagi.');
          return;
        }
        router.replace('/pelatih/absensi');
        return;
      }
      if (res?.token && res.role === 'admin') {
        router.replace('/dashboard');
        return;
      }
      if (res?.token) {
        setError('Akun ini tidak memiliki akses ke panel pelatih.');
        return;
      }
      setError(res?.user?.message || 'Kredensial tidak valid. Silakan periksa kembali.');
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Tidak dapat terhubung ke server. Coba beberapa saat lagi.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full max-w-[380px] mx-auto my-auto py-10">
      <div className="flex items-center gap-2.5">
        <span className="w-5 h-[1.5px] bg-[#0891B2] rounded-full" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          Akses Pelatih
        </span>
      </div>

      <h1 className="mt-3 text-[1.75rem] sm:text-[2rem] font-semibold tracking-[-0.03em] text-slate-900 leading-tight">
        Masuk ke akun Anda
      </h1>
      <p className="mt-2 text-sm text-slate-500 leading-relaxed">
        Gunakan email dan kata sandi instruktur yang terdaftar di MYCA.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        <div>
          <label
            htmlFor="coach-email"
            className="block text-[13px] font-medium text-slate-700 mb-1.5"
          >
            Email
          </label>
          <input
            id="coach-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="pelatih@lesrenangmyca.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-150 hover:border-slate-300 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/8"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="coach-password"
              className="block text-[13px] font-medium text-slate-700"
            >
              Kata Sandi
            </label>
            <button
              type="button"
              onClick={() => setShowResetHint((prev) => !prev)}
              className="text-xs font-medium text-slate-500 hover:text-[#072640] transition-colors cursor-pointer"
            >
              Lupa kata sandi?
            </button>
          </div>

          <div className="relative">
            <input
              id="coach-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              className="w-full h-11 pl-3.5 pr-11 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-150 hover:border-slate-300 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/8"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {showResetHint && (
            <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 leading-relaxed">
              Untuk pengaturan ulang kata sandi, silakan hubungi koordinator atau Admin MYCA Center of Aquatic.
            </div>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-red-200/90 bg-red-50/70 px-3.5 py-2.5 text-xs text-red-700 leading-relaxed"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="group w-full h-11 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-sm font-medium tracking-[-0.01em] transition-all duration-150 flex items-center justify-center gap-2 shadow-sm hover:shadow active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Memverifikasi...</span>
            </>
          ) : (
            <>
              <span>Masuk</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        Ingin bergabung menjadi pelatih?{' '}
        <Link
          href="/pelatih/daftar"
          className="font-semibold text-[#072640] hover:text-[#0891B2] transition-colors"
        >
          Daftar di sini
        </Link>
      </p>
    </section>
  );
}
