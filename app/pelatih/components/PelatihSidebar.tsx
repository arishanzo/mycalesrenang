'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ClipboardCheck,
  KeyRound,
  LogOut,
  UserRound,
  Wallet,
  X,
} from 'lucide-react';
import { INITIAL_COACH_PROFILE } from '../data/mockPelatih';

export const PELATIH_NAV = [
  {
    id: 'absensi',
    label: 'Absensi Les Private',
    href: '/pelatih/absensi',
    icon: ClipboardCheck,
  },
  {
    id: 'pendapatan',
    label: 'Pendapatan Gaji',
    href: '/pelatih/pendapatan',
    icon: Wallet,
  },
  {
    id: 'biodata',
    label: 'Biodata Pelatih',
    href: '/pelatih/biodata',
    icon: UserRound,
  },
  {
    id: 'pengaturan',
    label: 'Pengaturan Akun',
    href: '/pelatih/pengaturan',
    icon: KeyRound,
  },
] as const;

interface PelatihSidebarProps {
  coachName: string;
  initials: string;
  isOpen: boolean;
  loggingOut: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export function PelatihSidebar({
  coachName,
  initials,
  isOpen,
  loggingOut,
  onClose,
  onLogout,
}: PelatihSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#061829] text-white flex flex-col shrink-0 border-r border-white/10 transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-white/10 shrink-0">
        <Link href="/pelatih/absensi" className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/95 p-0.5 ring-1 ring-white/20 shrink-0">
            <Image
              src="/logo.png"
              alt="Logo MYCA"
              width={32}
              height={32}
              className="w-full h-full object-contain rounded-md"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="text-sm font-semibold tracking-tight text-white truncate">
              MYCA Aquatic
            </p>
            <p className="text-[11px] text-white/50 truncate">Portal Pelatih</p>
          </div>
        </Link>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup menu"
          className="lg:hidden p-1.5 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
          Menu Utama
        </p>
        {PELATIH_NAV.map(({ id, label, href, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={id}
              href={href}
              onClick={onClose}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/65 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-2 bottom-2 w-[2.5px] rounded-r bg-[#22d3ee]" />
              )}
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-[#22d3ee]' : 'text-white/45'
                }`}
              />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Coach Identity & Logout */}
      <div className="p-3 border-t border-white/10 space-y-1.5 shrink-0">
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          <div className="w-8 h-8 rounded-full bg-[#0e3a60] border border-white/15 flex items-center justify-center text-xs font-semibold text-white shrink-0">
            {initials}
          </div>
          <div className="min-w-0 leading-tight">
            <p className="text-xs font-medium text-white truncate">{coachName}</p>
            <p className="text-[11px] text-white/45 truncate">
              {INITIAL_COACH_PROFILE.coachCode}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-white/60 hover:text-rose-300 hover:bg-rose-500/10 transition-colors disabled:opacity-50 cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>{loggingOut ? 'Keluar...' : 'Keluar Akun'}</span>
        </button>
      </div>
    </aside>
  );
}
