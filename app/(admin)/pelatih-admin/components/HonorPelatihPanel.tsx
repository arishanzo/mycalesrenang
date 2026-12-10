'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BadgeDollarSign,
  CalendarDays,
  Clock3,
  Loader2,
  Pencil,
  Plus,
  Search,
  X,
} from 'lucide-react';
import {
  createHonorPelatih,
  getHonorPelatih,
  updateHonorPelatih,
} from '@/app/services/pelatih.service';
import { HonorPelatih } from '@/app/pelatih/daftar/types/pelatih.types';

type HonorDialog =
  | { mode: 'create' }
  | { mode: 'edit'; honor: HonorPelatih };

const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);

function formatTanggal(value?: string) {
  if (!value) return 'Tanggal tidak tersedia';
  const normalizedValue = value.trim().replace(' ', 'T');
  const hasTimezone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(normalizedValue);
  const timestamp = /^\d{4}-\d{2}-\d{2}$/.test(normalizedValue)
    ? `${normalizedValue}T00:00:00+07:00`
    : hasTimezone
      ? normalizedValue
      : `${normalizedValue}+07:00`;
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

export default function HonorPelatihPanel() {
  const [honors, setHonors] = useState<HonorPelatih[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [search, setSearch] = useState('');
  const [dialog, setDialog] = useState<HonorDialog | null>(null);
  const [amount, setAmount] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');

  const loadHonors = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true);
    setLoadError('');
    try {
      const data = await getHonorPelatih();
      setHonors(data);
    } catch (error: unknown) {
      setLoadError(error instanceof Error ? error.message : 'Gagal memuat data honor.');
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(() => loadHonors());
  }, [loadHonors]);

  useEffect(() => {
    if (!dialog) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !saving) setDialog(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [dialog, saving]);

  const latestHonor = honors[0];
  const filteredHonors = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return honors;
    return honors.filter((honor) =>
      [
        String(honor.id),
        String(honor.besaran_honor),
        formatRupiah(honor.besaran_honor),
        formatTanggal(honor.dibuat_pada),
      ].some((value) => value.toLowerCase().includes(keyword)),
    );
  }, [honors, search]);

  const openCreate = () => {
    if (loading || honors.length > 0) return;
    setNotice('');
    setFormError('');
    setAmount('');
    setDialog({ mode: 'create' });
  };

  const openEdit = (honor: HonorPelatih) => {
    setNotice('');
    setFormError('');
    setAmount(String(honor.besaran_honor));
    setDialog({ mode: 'edit', honor });
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!dialog) return;
    if (dialog.mode === 'create' && (loading || honors.length > 0)) {
      setFormError('Honor pelatih sudah tersedia. Ubah nominal pada riwayat honor yang tercatat.');
      return;
    }

    const value = Number(amount);
    if (!Number.isSafeInteger(value) || value <= 0) {
      setFormError('Masukkan nominal honor berupa angka bulat lebih dari Rp0.');
      return;
    }

    setSaving(true);
    setFormError('');
    try {
      if (dialog.mode === 'edit') {
        await updateHonorPelatih(dialog.honor.id, value);
        setNotice('Nominal honor berhasil diperbarui.');
      } else {
        const existingHonors = await getHonorPelatih();
        if (existingHonors.length > 0) {
          setHonors(existingHonors);
          setFormError('Honor pelatih sudah tersedia. Ubah nominal pada riwayat honor yang tercatat.');
          return;
        }
        await createHonorPelatih(value);
        setNotice('Penetapan honor berhasil ditambahkan.');
      }
      setDialog(null);
      await loadHonors(false);
    } catch (error: unknown) {
      setFormError(error instanceof Error ? error.message : 'Honor gagal disimpan. Silakan coba lagi.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <section className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(240px,0.8fr)]">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-marine-950 via-marine-800 to-cyan-800 p-5 text-white shadow-sm sm:p-6">
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-100">
                  Pengaturan honor
                </span>
                <h2 className="mt-3 text-lg font-bold tracking-tight sm:text-xl">Penetapan honor pelatih</h2>
                <p className="mt-1 max-w-lg text-xs leading-relaxed text-white/70">
                  {honors.length > 0
                    ? 'Nominal honor sudah ditetapkan. Perbarui nominal melalui riwayat yang tercatat.'
                    : 'Tetapkan nominal honor pelatih. Setelah tersimpan, nominal dapat diperbarui melalui riwayat.'}
                </p>
              </div>
              {honors.length === 0 && (
                <button
                  type="button"
                  onClick={openCreate}
                  disabled={loading || Boolean(loadError)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-marine-900 shadow-sm transition hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-white/25 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Plus size={15} />
                  Tetapkan honor
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
              <BadgeDollarSign size={23} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Penetapan terakhir</p>
              {latestHonor ? (
                <>
                  <p className="mt-1 truncate text-xl font-bold tracking-tight text-marine-950 tabular-nums">
                    {formatRupiah(latestHonor.besaran_honor)}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">{formatTanggal(latestHonor.dibuat_pada)}</p>
                </>
              ) : (
                <p className="mt-1 text-sm font-semibold text-slate-500">Belum ada nominal</p>
              )}
            </div>
          </div>
        </div>

        {notice && (
          <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
            {notice}
          </div>
        )}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div>
              <h3 className="text-sm font-bold text-marine-950">Riwayat penetapan</h3>
              <p className="mt-0.5 text-xs text-slate-500">{honors.length} nominal honor tercatat</p>
            </div>
            <label className="relative block w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <span className="sr-only">Cari nominal honor</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari nominal atau tanggal..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-xs text-marine-950 outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
              />
            </label>
          </div>

          {loadError ? (
            <div className="px-5 py-12 text-center">
              <p role="alert" className="text-sm font-semibold text-rose-700">Data honor belum dapat dimuat</p>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-500">{loadError}</p>
              <button
                type="button"
                onClick={() => void loadHonors()}
                className="mt-4 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-marine-700 transition hover:bg-slate-50"
              >
                Coba lagi
              </button>
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center gap-2 px-5 py-14 text-xs font-medium text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin" />
              Memuat riwayat honor...
            </div>
          ) : honors.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <BadgeDollarSign size={22} />
              </span>
              <p className="mt-3 text-sm font-semibold text-marine-900">Belum ada penetapan honor</p>
              <p className="mt-1 text-xs text-slate-500">Tambahkan nominal pertama agar tercatat di halaman ini.</p>
              <button
                type="button"
                onClick={openCreate}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-marine-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-marine-700"
              >
                <Plus size={14} />
                Tambah penetapan
              </button>
            </div>
          ) : filteredHonors.length === 0 ? (
            <div className="px-5 py-12 text-center text-xs text-slate-500">
              Tidak ada penetapan yang cocok dengan pencarian.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead>
                  <tr className="bg-slate-50/80">
                    <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Penetapan</th>
                    <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Nominal honor</th>
                    <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Tanggal dibuat</th>
                    <th className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-400">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredHonors.map((honor, index) => (
                    <tr key={honor.id} className="transition-colors hover:bg-cyan-50/30">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            index === 0 ? 'bg-cyan-50 text-cyan-700' : 'bg-slate-100 text-slate-500'
                          }`}>
                            <Clock3 size={15} />
                          </span>
                          <span>
                            <span className="block font-semibold text-marine-900">
                              {index === 0 ? 'Terbaru' : 'Riwayat honor'}
                            </span>
                            <span className="mt-0.5 block font-mono text-[10px] text-slate-400">ID #{honor.id}</span>
                          </span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 font-bold text-marine-900 tabular-nums">
                        {formatRupiah(honor.besaran_honor)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={13} className="text-slate-400" />
                          {formatTanggal(honor.dibuat_pada)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => openEdit(honor)}
                          aria-label={`Ubah honor ${formatRupiah(honor.besaran_honor)}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold text-marine-700 transition hover:border-cyan-200 hover:bg-cyan-50 hover:text-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-500/10"
                        >
                          <Pencil size={13} />
                          Ubah
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>

      {dialog && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) setDialog(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="honor-dialog-title"
            className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <header className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <BadgeDollarSign size={18} />
                </span>
                <h2 id="honor-dialog-title" className="mt-3 text-base font-bold text-marine-950">
                  {dialog.mode === 'edit' ? 'Ubah nominal honor' : 'Tetapkan honor baru'}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {dialog.mode === 'edit'
                    ? 'Perbarui nominal pada catatan penetapan ini.'
                    : 'Masukkan nominal honor yang ingin dicatat.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDialog(null)}
                disabled={saving}
                aria-label="Tutup dialog"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
              >
                <X size={17} />
              </button>
            </header>

            <form onSubmit={handleSave} className="space-y-5 px-5 py-5 sm:px-6">
              <div>
                <label htmlFor="honor-amount" className="mb-1.5 block text-xs font-semibold text-marine-900">
                  Besaran honor
                </label>
                <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white transition focus-within:border-cyan-500 focus-within:ring-4 focus-within:ring-cyan-500/10">
                  <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-500">Rp</span>
                  <input
                    id="honor-amount"
                    type="number"
                    min="1"
                    step="1"
                    inputMode="numeric"
                    required
                    autoFocus
                    value={amount}
                    onChange={(event) => {
                      setAmount(event.target.value);
                      setFormError('');
                    }}
                    placeholder="Contoh: 150000"
                    className="min-w-0 flex-1 px-3 py-3 text-sm font-semibold text-marine-950 outline-none placeholder:font-normal placeholder:text-slate-400"
                  />
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                  Masukkan angka rupiah tanpa titik atau simbol. Nilai harus lebih dari Rp0.
                </p>
              </div>

              {formError && (
                <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-700">
                  {formError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setDialog(null)}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-marine-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-marine-800 focus:outline-none focus:ring-4 focus:ring-marine-700/15 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving && <Loader2 size={14} className="animate-spin" />}
                  {saving ? 'Menyimpan...' : dialog.mode === 'edit' ? 'Simpan perubahan' : 'Simpan penetapan'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
