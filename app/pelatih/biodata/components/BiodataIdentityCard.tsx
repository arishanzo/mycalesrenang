import { Award, MapPin, ShieldCheck, ShieldAlert, Clock4 } from 'lucide-react';
import { CoachProfile } from '../../data/mockPelatih';

type AccountStatus = 'active' | 'pending' | 'suspended';

const ACCOUNT_STATUS_CONFIG: Record<AccountStatus, {
  label: string;
  badge: string;
  bar: string;
  icon: React.ReactNode;
  desc: string;
}> = {
  active: {
    label: 'Instruktur Aktif',
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    bar: 'bg-emerald-400',
    icon: <ShieldCheck className="w-3.5 h-3.5" />,
    desc: 'Akun terverifikasi. Anda dapat menerima jadwal dan mencatat absensi.',
  },
  pending: {
    label: 'Menunggu Verifikasi',
    badge: 'bg-amber-50 text-amber-700 ring-amber-200/80',
    bar: 'bg-amber-400',
    icon: <Clock4 className="w-3.5 h-3.5" />,
    desc: 'Akun sedang ditinjau oleh admin MYCA. Fitur terbatas sementara.',
  },
  suspended: {
    label: 'Akun Ditangguhkan',
    badge: 'bg-rose-50 text-rose-700 ring-rose-200/80',
    bar: 'bg-rose-400',
    icon: <ShieldAlert className="w-3.5 h-3.5" />,
    desc: 'Akun tidak aktif. Hubungi admin MYCA untuk informasi lebih lanjut.',
  },
};

interface BiodataIdentityCardProps {
  profile: CoachProfile;
  initials: string;
  accountStatus?: AccountStatus;
}

export function BiodataIdentityCard({
  profile,
  initials,
  accountStatus = 'active',
}: BiodataIdentityCardProps) {
  const cfg = ACCOUNT_STATUS_CONFIG[accountStatus];

  return (
    <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200/80 p-6 space-y-6">
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <div className="w-14 h-14 rounded-full bg-[#072640] text-white text-lg font-semibold flex items-center justify-center">
            {initials}
          </div>
          <span className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white ${cfg.bar} text-white`}>
            <span className="scale-75">{cfg.icon}</span>
          </span>
        </div>
        <div className="min-w-0">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ring-1 ${cfg.badge}`}>
            {cfg.icon}
            {cfg.label}
          </span>
          <h2 className="text-base font-semibold text-slate-900 mt-1 truncate">
            {profile.fullName}
          </h2>
          <p className="text-xs text-slate-500 tabular-nums">
            {profile.coachCode} · {profile.experienceYears} thn pengalaman
          </p>
        </div>
      </div>

      {/* Status akun keterangan */}
      <div className={`rounded-xl border px-4 py-3 flex items-start gap-2.5 ${
        accountStatus === 'active' ? 'bg-emerald-50/60 border-emerald-200/80' :
        accountStatus === 'pending' ? 'bg-amber-50/60 border-amber-200/80' :
        'bg-rose-50/60 border-rose-200/80'
      }`}>
        <span className={`mt-0.5 shrink-0 ${
          accountStatus === 'active' ? 'text-emerald-600' :
          accountStatus === 'pending' ? 'text-amber-600' : 'text-rose-600'
        }`}>{cfg.icon}</span>
        <div>
          <p className={`text-xs font-semibold ${
            accountStatus === 'active' ? 'text-emerald-800' :
            accountStatus === 'pending' ? 'text-amber-800' : 'text-rose-800'
          }`}>{cfg.label}</p>
          <p className={`text-[11px] mt-0.5 leading-relaxed ${
            accountStatus === 'active' ? 'text-emerald-700' :
            accountStatus === 'pending' ? 'text-amber-700' : 'text-rose-700'
          }`}>{cfg.desc}</p>
        </div>
      </div>

      <div className="pt-5 border-t border-slate-100 space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          Sertifikasi
        </p>
        <ul className="space-y-2">
          {profile.certifications.map((cert) => (
            <li
              key={cert}
              className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
            >
              <Award className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" />
              <span>{cert}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-5 border-t border-slate-100 space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          Area Kolam Penugasan
        </p>
        <ul className="space-y-2">
          {profile.primaryLocations.map((loc) => (
            <li key={loc} className="flex items-start gap-2 text-xs text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span>{loc}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
