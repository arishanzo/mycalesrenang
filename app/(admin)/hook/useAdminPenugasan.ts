'use client';

import { useEffect, useState, useCallback } from 'react';
import { Pelatih, PelatihPenugasanSiswa } from '@/app/pelatih/daftar/types/pelatih.types';
import { getAllPelatih, getAllPenugasan } from '@/app/services/pelatih.service';

export function useAdminPenugasan() {
  const [penugasan, setPenugasan] = useState<PelatihPenugasanSiswa[]>([]);
  const [pelatihList, setPelatihList] = useState<Pelatih[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true);
    try {
      const [p, pl] = await Promise.all([getAllPenugasan(), getAllPelatih()]);
      setPenugasan(p);
      setPelatihList(pl);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Gagal memuat data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void fetch(false); }, 0);
    return () => window.clearTimeout(timer);
  }, [fetch]);

  return { penugasan, pelatihList, loading, error, refetch: fetch };
}
