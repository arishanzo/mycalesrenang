import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { RegisterVisualPanel } from './components/RegisterVisualPanel';
import { RegisterForm } from './components/RegisterForm';

export default function PelatihDaftarPage() {
  return (
    <div
      className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-white text-slate-900"
      style={{ fontFamily: '"Plus Jakarta Sans", var(--font-sans), sans-serif' }}
    >
      <RegisterVisualPanel />

      <main className="lg:col-span-7 flex flex-col justify-between min-h-screen px-6 py-6 sm:px-10 lg:px-16 bg-white">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 lg:invisible">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-200 bg-white p-0.5 shrink-0">
              <Image
                src="/logo.png"
                alt="Logo MYCA"
                width={32}
                height={32}
                className="w-full h-full object-contain rounded-md"
              />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-900">MYCA</p>
              <p className="text-[11px] text-slate-500">Portal Pelatih</p>
            </div>
          </div>

          <Link
            href="/pelatih/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#072640] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke login</span>
          </Link>
        </header>

        <RegisterForm />

        <footer className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>© 2026 MYCA Center of Aquatic</span>
          <span>Rekrutmen Pelatih</span>
        </footer>
      </main>
    </div>
  );
}
