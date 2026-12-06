import Image from 'next/image';

const ONBOARDING_STEPS = [
  { num: '01', title: 'Registrasi Profil', desc: 'Lengkapi data diri, keahlian renang, dan area kolam.' },
  { num: '02', title: 'Sesi Micro-Teaching', desc: 'Evaluasi teknik dasar dan standar keselamatan air MYCA.' },
  { num: '03', title: 'Aktivasi Akun', desc: 'Akses jadwal privat, absensi siswa, dan rekap honor.' },
];

export function RegisterVisualPanel() {
  return (
    <aside className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-[#061829] flex-col justify-between p-10 xl:p-12 select-none">
      <Image
        src="/images/private_coach_1780638055912.png"
        alt="Pelatih renang MYCA mendampingi siswa"
        fill
        priority
        sizes="45vw"
        className="object-cover object-center brightness-[0.42] contrast-[1.06] saturate-[0.75]"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(4, 19, 34, 0.78) 0%, rgba(4, 19, 34, 0.45) 42%, rgba(4, 19, 34, 0.95) 100%)',
        }}
      />

      {/* Brand Header */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg overflow-hidden bg-white/95 p-0.5 ring-1 ring-white/25 shrink-0">
          <Image
            src="/logo.png"
            alt="Logo MYCA"
            width={36}
            height={36}
            className="w-full h-full object-contain rounded-md"
          />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold tracking-tight text-white">MYCA</p>
          <p className="text-[11px] text-white/60 tracking-wide">Center of Aquatic</p>
        </div>
      </div>

      {/* Editorial Recruitment Flow */}
      <div className="relative z-10 space-y-6">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300/85">
            Rekrutmen Instruktur
          </p>
          <h2 className="mt-3 text-2xl xl:text-[1.75rem] font-semibold text-white leading-[1.3] tracking-[-0.02em] max-w-sm">
            Bergabung membangun perenang yang percaya diri dan aman di air.
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {ONBOARDING_STEPS.map((step) => (
            <div key={step.num} className="py-3.5 flex items-start gap-3.5">
              <span className="text-[11px] font-mono text-cyan-300/80 pt-0.5 shrink-0">
                {step.num}
              </span>
              <div>
                <p className="text-xs font-semibold text-white">{step.title}</p>
                <p className="text-xs text-white/60 mt-0.5 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-white/45">
          <span>Semarang & Sekitarnya</span>
          <span>Standar Water Safety</span>
        </div>
      </div>
    </aside>
  );
}
