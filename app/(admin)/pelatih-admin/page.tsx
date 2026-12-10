'use client';

import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import Swal from 'sweetalert2';
import { AdminShell } from '../components/AdminShell';
import { UseGetBooking } from '../hook/useGetBooking';
import { useAdminPenugasan } from '../hook/useAdminPenugasan';
import { useAdminGaji } from '../hook/useAdminGaji';
import PenugasanModal from '../pelatih/penugasan/components/PenugasanModal';
import PenugasanTable from '../pelatih/penugasan/components/PenugasanTable';
import GajiPelatihTable from './components/GajiPelatihTable';
import HonorPelatihPanel from './components/HonorPelatihPanel';
import { deletePenugasan, konfirmasiGajiTerkirim } from '@/app/services/pelatih.service';
import { Pelatih, PelatihPenugasanSiswa, PelatihSlipGaji } from '@/app/pelatih/daftar/types/pelatih.types';
import StatusAkunPelatihTable from './components/StatusAkunPelatihTable';
import { updateStatusPelatih } from '@/app/services/pelatih.service';

type Tab = 'penugasan' | 'gaji' | 'honor' | 'akun';
type StatusAkun = NonNullable<Pelatih['status_akun']>;

export default function PelatihAdminPage() {
  const penugasanState = useAdminPenugasan();
  const gajiState = useAdminGaji();
  const { booking } = UseGetBooking();
  const [tab, setTab] = useState<Tab>('penugasan');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPenugasan, setSelectedPenugasan] = useState<PelatihPenugasanSiswa | null>(null);

  const filteredPenugasan = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return penugasanState.penugasan;
    return penugasanState.penugasan.filter((item) => {
      const pelatihName = penugasanState.pelatihList
        .find((pelatih) => pelatih.id === item.pelatih_id)?.nama_lengkap ?? '';
      return [pelatihName, item.nama_siswa, item.nama_lokasi_kolam, item.status_penugasan]
        .some((value) => value?.toLowerCase().includes(keyword));
    });
  }, [penugasanState.penugasan, penugasanState.pelatihList, search]);

  const filteredGaji = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return gajiState.slipGaji;
    return gajiState.slipGaji.filter((item) => {
      const pelatihName = gajiState.pelatihList
        .find((pelatih) => pelatih.id === item.pelatih_id)?.nama_lengkap ?? '';
      return [pelatihName, item.kode_slip, item.label_periode, item.status_pencairan]
        .some((value) => value?.toLowerCase().includes(keyword));
    });
  }, [gajiState.slipGaji, gajiState.pelatihList, search]);

  const filteredPelatih = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return penugasanState.pelatihList;
    return penugasanState.pelatihList.filter((item) =>
      [item.nama_lengkap, item.email, item.no_whatsapp, item.kode_pendaftaran, item.status_akun]
        .some((value) => value?.toLowerCase().includes(keyword)),
    );
  }, [penugasanState.pelatihList, search]);

  const canConfirmSlip = (item: PelatihSlipGaji) => {
    const activeAssignments = penugasanState.penugasan.filter(
      (penugasan) => penugasan.pelatih_id === item.pelatih_id && penugasan.status_penugasan !== 'Dibatalkan',
    );
    const sesiHadirByPenugasan = new Map<number, Set<number | string>>();
    gajiState.absensiList
      .filter((absensi) => absensi.pelatih_id === item.pelatih_id && absensi.status_kehadiran === 'Hadir')
      .forEach((absensi) => {
        const identity = absensi.pertemuan_ke ?? absensi.id ?? absensi.kode_sesi;
        const sesiHadir = sesiHadirByPenugasan.get(absensi.penugasan_id) ?? new Set<number | string>();
        sesiHadir.add(identity);
        sesiHadirByPenugasan.set(absensi.penugasan_id, sesiHadir);
      });

    return activeAssignments.length > 0 && activeAssignments.every((penugasan) => {
      const totalPertemuan = penugasan.total_pertemuan ?? 0;
      const totalHadir = sesiHadirByPenugasan.get(penugasan.id ?? -1)?.size ?? 0;
      return totalPertemuan > 0 && totalHadir >= totalPertemuan;
    });
  };

  const openAdd = () => {
    setSelectedPenugasan(null);
    setModalOpen(true);
  };

  const openEdit = (item: PelatihPenugasanSiswa) => {
    setSelectedPenugasan(item);
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      title: 'Hapus penugasan?',
      text: 'Data penugasan akan dihapus permanen.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Ya, hapus',
      cancelButtonText: 'Batal',
    });
    if (!result.isConfirmed) return;

    try {
      await deletePenugasan(id);
      await penugasanState.refetch();
      await Swal.fire({ icon: 'success', title: 'Penugasan berhasil dihapus', timer: 1500, showConfirmButton: false });
    } catch (error) {
      await Swal.fire({ icon: 'error', title: 'Gagal menghapus', text: error instanceof Error ? error.message : 'Terjadi kesalahan.' });
    }
  };

  const handleKonfirmasiGaji = async (item: PelatihSlipGaji) => {
    if (!canConfirmSlip(item)) {
      await Swal.fire({
        icon: 'warning',
        title: 'Sesi pelatih belum selesai',
        text: 'Slip gaji hanya dapat dikonfirmasi setelah semua sesi pada penugasan pelatih selesai.',
      });
      return;
    }

    const result = await Swal.fire({
      title: 'Konfirmasi gaji terkirim?',
      text: `${item.kode_slip} untuk pelatih akan ditandai sudah ditransfer.`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#059669',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Ya, sudah dikirim',
      cancelButtonText: 'Belum',
    });
    if (!result.isConfirmed) return;

    try {
      await konfirmasiGajiTerkirim(item.id!);
      await gajiState.refetch();
      await Swal.fire({ icon: 'success', title: 'Status gaji diperbarui', timer: 1500, showConfirmButton: false });
    } catch (error) {
      await Swal.fire({ icon: 'error', title: 'Gagal memperbarui status', text: error instanceof Error ? error.message : 'Terjadi kesalahan.' });
    }
  };

  const handleStatusAkun = async (pelatih: Pelatih, status: StatusAkun) => {
    if (!pelatih.id) return;

    const confirmationText: Record<StatusAkun, string> = {
      'Menunggu Verifikasi': 'Akun akan dikembalikan ke antrean verifikasi.',
      'Micro-Teaching': 'Akun akan dilanjutkan ke tahap Micro-Teaching.',
      Aktif: 'Pelatih akan dapat menggunakan akun dan menerima penugasan.',
      Nonaktif: 'Pelatih tidak dapat menggunakan akun sampai diaktifkan kembali.',
    };
    const result = await Swal.fire({
      title: `Ubah status menjadi ${status}?`,
      text: confirmationText[status],
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: status === 'Nonaktif' ? '#64748b' : '#059669',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Ya, ubah status',
      cancelButtonText: 'Batal',
    });
    if (!result.isConfirmed) return;

    try {
      await updateStatusPelatih(pelatih.id, { status_akun: status });
      await penugasanState.refetch();
      await Swal.fire({ icon: 'success', title: 'Status akun diperbarui', timer: 1500, showConfirmButton: false });
    } catch (error) {
      await Swal.fire({
        icon: 'error',
        title: 'Gagal memperbarui status',
        text: error instanceof Error ? error.message : 'Terjadi kesalahan.',
      });
    }
  };

  const loading = tab === 'gaji'
    ? gajiState.loading || penugasanState.loading
    : penugasanState.loading;
  const error = tab === 'gaji'
    ? gajiState.error ?? penugasanState.error
    : penugasanState.error;

  return (
    <AdminShell title="Pelatih" subtitle="Kelola status akun, penugasan, honor, dan pencairan gaji pelatih">
      <div className="space-y-3">
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex max-w-full overflow-x-auto rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => { setTab('penugasan'); setSearch(''); }}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${tab === 'penugasan' ? 'bg-white text-marine-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Penugasan Pelatih
            </button>
            <button
              type="button"
              onClick={() => { setTab('gaji'); setSearch(''); }}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${tab === 'gaji' ? 'bg-white text-marine-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Gaji Pelatih
            </button>
            <button
              type="button"
              onClick={() => { setTab('honor'); setSearch(''); }}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${tab === 'honor' ? 'bg-white text-marine-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Honor Pelatih
            </button>
            <button
              type="button"
              onClick={() => { setTab('akun'); setSearch(''); }}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${tab === 'akun' ? 'bg-white text-marine-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Status Akun
            </button>
          </div>

          {tab !== 'honor' && (
            <div className="flex gap-2">
              <div className="relative flex-1 sm:w-72">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-marine-300" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={tab === 'penugasan' ? 'Cari pelatih atau siswa...' : tab === 'gaji' ? 'Cari pelatih atau slip gaji...' : 'Cari nama, email, atau status...'}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-marine-900 outline-none focus:border-marine-400 focus:bg-white"
                />
              </div>
              {tab === 'penugasan' && (
                <button type="button" onClick={openAdd}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-marine-600 px-3 py-2 text-xs font-semibold text-white hover:bg-marine-700">
                  <Plus size={14} />
                  Tambah Penugasan
                </button>
              )}
            </div>
          )}
        </div>

        {tab !== 'honor' && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">{error}</div>
        )}

        {tab === 'honor' ? (
          <HonorPelatihPanel />
        ) : loading ? (
          <div className="rounded-xl border border-slate-200 bg-white py-16 text-center text-sm text-marine-300">Memuat data...</div>
        ) : tab === 'penugasan' ? (
          <PenugasanTable
            data={filteredPenugasan}
            pelatihList={penugasanState.pelatihList}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        ) : tab === 'gaji' ? (
          <GajiPelatihTable
            data={filteredGaji}
            pelatihList={gajiState.pelatihList}
            penugasanList={penugasanState.penugasan}
            canConfirmSlip={canConfirmSlip}
            onKonfirmasi={handleKonfirmasiGaji}
          />
        ) : (
          <StatusAkunPelatihTable data={filteredPelatih} onStatusChange={handleStatusAkun} />
        )}
      </div>

      <PenugasanModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={penugasanState.refetch}
        pelatihList={penugasanState.pelatihList}
        bookingList={booking}
        penugasanList={penugasanState.penugasan}
        data={selectedPenugasan}
      />
    </AdminShell>
  );
}
