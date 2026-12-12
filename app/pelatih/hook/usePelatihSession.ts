'use client';

import { createContext, createElement, useCallback, useContext, useEffect, useState, ReactNode } from 'react';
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

interface PelatihSessionState {
  session: PelatihSessionResponse;
  pelatih: Pelatih | null;
}

const loadPelatihSession = async (): Promise<PelatihSessionState> => {
  const session = await fetchAPI<PelatihSessionResponse>('/pelatih/auth/session', {
    credentials: 'include',
  });

  if (!session.loggedIn || resolveAccountType(session) !== 'pelatih') {
    return { session: { ...session, loggedIn: false }, pelatih: null };
  }

  const pelatih = session.user?.email
    ? await getPelatihByEmail(session.user.email) as Pelatih
    : null;

  return { session, pelatih };
};

interface PelatihSessionContextValue {
  session: PelatihSessionResponse | null;
  pelatih: Pelatih | null;
  loading: boolean;
  clearSession: () => void;
  refreshSession: () => Promise<boolean>;
}

const PelatihSessionContext = createContext<PelatihSessionContextValue>({
  session: null,
  pelatih: null,
  loading: true,
  clearSession: () => {},
  refreshSession: async () => false,
});

export function PelatihSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<PelatihSessionResponse | null>(null);
  const [pelatih, setPelatih] = useState<Pelatih | null>(null);
  const [loading, setLoading] = useState(true);
  const clearSession = useCallback(() => {
    setSession({ loggedIn: false });
    setPelatih(null);
    setLoading(false);
  }, []);
  const refreshSession = useCallback(async () => {
    setLoading(true);
    try {
      const state = await loadPelatihSession();
      setSession(state.session);
      setPelatih(state.pelatih);
      return state.session.loggedIn;
    } catch (error) {
      setSession({ loggedIn: false });
      setPelatih(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      try {
        const state = await loadPelatihSession();
        if (cancelled) return;
        setSession(state.session);
        setPelatih(state.pelatih);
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
    { value: { session, pelatih, loading, clearSession, refreshSession } },
    children,
  );
}

export function usePelatihSession() {
  return useContext(PelatihSessionContext);
}
