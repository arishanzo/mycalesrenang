'use client';

import { useEffect, useState } from 'react';
import { PelatihAbsensiLes } from '@/app/pelatih/daftar/types/pelatih.types';
import { getAbsensiByPelatihId } from '@/app/services/pelatih.service';

export function usePelatihAbsensi(pelatih_id: number | undefined) {
  const [absensi, setAbsensi] = useState<PelatihAbsensiLes[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pelatih_id) return;
    let cancelled = false;

    getAbsensiByPelatihId(pelatih_id)
      .then((data) => { if (!cancelled) setAbsensi(data as PelatihAbsensiLes[]); })
      .catch((e) => { if (!cancelled) setError(e.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [pelatih_id]);

  return { absensi, loading, error };
}
