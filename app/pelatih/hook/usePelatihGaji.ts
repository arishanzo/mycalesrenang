'use client';

import { useEffect, useState } from 'react';
import { PelatihSlipGaji } from '@/app/pelatih/daftar/types/pelatih.types';
import { getSlipGajiByPelatihId } from '@/app/services/pelatih.service';

export function usePelatihGaji(pelatih_id: number | undefined) {
  const [slipGaji, setSlipGaji] = useState<PelatihSlipGaji[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pelatih_id) return;
    let cancelled = false;

    getSlipGajiByPelatihId(pelatih_id)
      .then((data) => { if (!cancelled) setSlipGaji(data as PelatihSlipGaji[]); })
      .catch((e) => { if (!cancelled) setError(e.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [pelatih_id]);

  return { slipGaji, loading, error };
}
