import Image from 'next/image';

export function LoginVisualPanel() {
  return (
    <aside className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-[#061829] flex-col justify-between p-10 xl:p-12 select-none">
      <Image
        src="/images/hero_swimming_pool_1780638038914.png"
        alt="Kolam renang MYCA Center of Aquatic"
        fill
        priority
        sizes="45vw"
        className="object-cover object-left brightness-[0.52] contrast-[1.06] saturate-[0.8]"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(4, 19, 34, 0.72) 0%, rgba(4, 19, 34, 0.32) 48%, rgba(4, 19, 34, 0.92) 100%)',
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

      {/* Editorial Anchor */}
      <div className="relative z-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300/85">
          Portal Instruktur
        </p>
        <h2 className="mt-3 text-2xl xl:text-[1.75rem] font-semibold text-white leading-[1.3] tracking-[-0.02em] max-w-sm">
          Ruang kerja pelatih untuk setiap sesi di kolam.
        </h2>
        <p className="mt-3 text-sm text-white/65 leading-relaxed max-w-sm">
          Akses jadwal mengajar, pantau kehadiran siswa, dan catat perkembangan teknik renang secara terstruktur.
        </p>

        <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between text-xs text-white/50">
          <span>Semarang, Indonesia</span>
          <span>MYCA Aquatic</span>
        </div>
      </div>
    </aside>
  );
}
