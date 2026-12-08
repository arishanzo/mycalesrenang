'use client';

import { useEffect, useState, useCallback } from 'react';
import { Pelatih, PelatihSlipGaji } from '@/app/pelatih/daftar/types/pelatih.types';
import { getAllSlipGaji, getAllPelatih } from '@/app/services/pelatih.service';

export function useAdminGaji() {
  const [slipGaji, setSlipGaji] = useState<PelatihSlipGaji[]>([]);
  const [pelatihList, setPelatihList] = useState<Pelatih[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const [s, pl] = await Promise.all([getAllSlipGaji(), getAllPelatih()]);
      setSlipGaji(s);
      setPelatihList(pl);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Gagal memuat data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) void fetch();
    });
    return () => { active = false; };
  }, [fetch]);

  return { slipGaji, pelatihList, loading, error, refetch: fetch };
}
