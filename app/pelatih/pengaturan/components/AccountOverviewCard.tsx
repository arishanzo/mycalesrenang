import { ShieldCheck } from 'lucide-react';

interface AccountOverviewCardProps {
  email: string;
}

export function AccountOverviewCard({ email }: AccountOverviewCardProps) {
  return (
    <section className="bg-white rounded-xl border border-slate-200/80 p-5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-lg bg-[#072640]/5 border border-[#072640]/10 flex items-center justify-center text-[#072640] shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">Email Akun Login</p>
          <p className="text-sm font-semibold text-slate-900 truncate mt-0.5">
            {email}
          </p>
        </div>
      </div>

      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 shrink-0">
        Pelatih
      </span>
    </section>
  );
}
