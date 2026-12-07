'use client';

import { useEffect, useState } from 'react';
import { PelatihPenugasanSiswa } from '@/app/pelatih/daftar/types/pelatih.types';
import { getPenugasanByPelatihId } from '@/app/services/pelatih.service';

export function usePelatihPenugasan(pelatih_id: number | undefined) {
  const [penugasan, setPenugasan] = useState<PelatihPenugasanSiswa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pelatih_id) return;
    let cancelled = false;

    getPenugasanByPelatihId(pelatih_id)
      .then((data) => { if (!cancelled) setPenugasan(data as PelatihPenugasanSiswa[]); })
      .catch((e) => { if (!cancelled) setError(e.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [pelatih_id]);

  return { penugasan, loading, error };
}
