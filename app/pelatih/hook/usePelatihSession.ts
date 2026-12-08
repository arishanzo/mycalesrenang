'use client';

import { createContext, createElement, useContext, useEffect, useState, ReactNode } from 'react';
import { fetchAPI } from '@/app/libs/api';
import { Pelatih } from '@/app/pelatih/daftar/types/pelatih.types';
import { getPelatihByEmail } from '@/app/services/pelatih.service';
import { AuthIdentity, AuthSession, resolveAccountType } from '@/app/types/auth';

interface PelatihSessionUser extends AuthIdentity {
  kode_pelatih: string;
  nama_lengkap: string;
  nama_panggilan: string;
  email: string;
  status_akun: string;
}

interface PelatihSessionResponse extends AuthSession {
  user?: PelatihSessionUser;
}

interface PelatihSessionContextValue {
  session: PelatihSessionResponse | null;
  pelatih: Pelatih | null;
  loading: boolean;
}

const PelatihSessionContext = createContext<PelatihSessionContextValue>({
  session: null,
  pelatih: null,
  loading: true,
});

export function PelatihSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<PelatihSessionResponse | null>(null);
  const [pelatih, setPelatih] = useState<Pelatih | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      try {
        const s = await fetchAPI<PelatihSessionResponse>('/pelatih/auth/session', {
          credentials: 'include',
        });
        if (cancelled) return;

        if (!s.loggedIn || resolveAccountType(s) !== 'pelatih') {
          setSession({ ...s, loggedIn: false });
          setPelatih(null);
          return;
        }

        setSession(s);
        if (s.user?.email) {
          const data = await getPelatihByEmail(s.user.email) as Pelatih;
          if (!cancelled) setPelatih(data);
        }
      } catch {
        if (!cancelled) setSession({ loggedIn: false });
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    init();
    return () => { cancelled = true; };
  }, []);

  return createElement(
    PelatihSessionContext.Provider,
    { value: { session, pelatih, loading } },
    children,
  );
}

export function usePelatihSession() {
  return useContext(PelatihSessionContext);
}
