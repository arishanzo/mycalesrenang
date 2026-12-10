'use client';

import { useEffect, useState, useCallback } from 'react';
import { Pelatih, PelatihAbsensiLes, PelatihSlipGaji } from '@/app/pelatih/daftar/types/pelatih.types';
import { getAbsensiByPelatihId, getAllSlipGaji, getAllPelatih } from '@/app/services/pelatih.service';

export function useAdminGaji() {
  const [slipGaji, setSlipGaji] = useState<PelatihSlipGaji[]>([]);
  const [pelatihList, setPelatihList] = useState<Pelatih[]>([]);
  const [absensiList, setAbsensiList] = useState<PelatihAbsensiLes[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [s, pl] = await Promise.all([getAllSlipGaji(), getAllPelatih()]);
      const pelatihBelumDibayar = Array.from(new Set(
        s
          .filter((slip) => slip.status_pencairan !== 'Sudah Ditransfer')
          .map((slip) => slip.pelatih_id),
      ));
      const absensi = (await Promise.all(
        pelatihBelumDibayar.map((pelatihId) => getAbsensiByPelatihId(pelatihId)),
      )).flat();
      setSlipGaji(s);
      setPelatihList(pl);
      setAbsensiList(absensi);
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

  return { slipGaji, pelatihList, absensiList, loading, error, refetch: fetch };
}
