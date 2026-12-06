import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface RegisterSuccessCardProps {
  registrationCode: string;
  fullName: string;
  email: string;
}

export function RegisterSuccessCard({
  registrationCode,
  fullName,
  email,
}: RegisterSuccessCardProps) {
  return (
    <section className="w-full max-w-[440px] mx-auto my-auto py-10">
      <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600">
        <CheckCircle2 className="w-5 h-5" />
      </div>

      <h1 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-slate-900">
        Pendaftaran Pelatih Terkirim
      </h1>
      <p className="mt-2 text-sm text-slate-500 leading-relaxed">
        Terima kasih, <span className="font-medium text-slate-800">{fullName}</span>. Berkas Anda telah kami terima untuk proses verifikasi koordinator MYCA.
      </p>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3 text-xs">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
          <span className="text-slate-500">Nomor Registrasi</span>
          <span className="font-mono font-semibold text-[#072640]">
            {registrationCode}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Email Akun</span>
          <span className="font-medium text-slate-800">{email}</span>
        </div>
      </div>

      <p className="mt-5 text-xs text-slate-500 leading-relaxed">
        Tim koordinator kami akan menghubungi Anda melalui WhatsApp dalam 1–2 hari kerja untuk penjadwalan sesi <span className="italic">micro-teaching</span> di kolam.
      </p>

      <div className="mt-7 flex flex-col sm:flex-row gap-3">
        <Link
          href="/pelatih/login"
          className="flex-1 h-11 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
        >
          <span>Ke Halaman Login</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/"
          className="h-11 px-5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium inline-flex items-center justify-center transition-colors"
        >
          Beranda
        </Link>
      </div>
    </section>
  );
}
