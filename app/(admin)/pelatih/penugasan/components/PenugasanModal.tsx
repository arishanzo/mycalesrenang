'use client';

import { useState } from 'react';
import {
  Pelatih,
  PelatihPenugasanInput,
  PelatihPenugasanSiswa,
} from '@/app/pelatih/daftar/types/pelatih.types';
import { createPenugasan, updatePenugasan } from '@/app/services/pelatih.service';
import { MYCA_LOCATIONS, MYCA_PACKAGES } from '@/app/libs/data';
import { BookingSubmission } from '@/app/types/types';
import Swal from 'sweetalert2';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  pelatihList: Pelatih[];
  bookingList?: BookingSubmission[];
  penugasanList?: PelatihPenugasanSiswa[];
  data?: PelatihPenugasanSiswa | null;
};

type KategoriKelas = PelatihPenugasanInput['kategori_kelas'];
type StatusPenugasan = NonNullable<PelatihPenugasanInput['status_penugasan']>;

const KATEGORI_KELAS: KategoriKelas[] = [
  'Privat Anak',
  'Privat Dewasa',
  'Semi Privat',
  'Grup',
  'Home Visit',
  'One Course',
];

const STATUS_PENUGASAN: StatusPenugasan[] = ['Aktif', 'Selesai', 'Dijeda', 'Dibatalkan'];

const TEXT_FIELDS = [
  'kode_booking',
  'kode_paket',
  'nama_program',
  'paket_bulanan',
  'kode_lokasi',
  'nama_lokasi_kolam',
  'nama_siswa',
  'nama_panggilan_siswa',
  'nama_orang_tua',
  'no_whatsapp_siswa',
  'hari_kursus',
  'jam_kursus',
  'tanggal_mulai',
  'catatan_pendaftaran',
  'ongkos_pelatih'
] as const;

const EMPTY: PelatihPenugasanInput = {
  pelatih_id: 0,
  kode_booking: '',
  kode_paket: '',
  nama_program: '',
  kategori_kelas: 'Privat Anak',
  paket_bulanan: '-',
  kode_lokasi: '',
  nama_lokasi_kolam: '',
  nama_siswa: '',
  nama_panggilan_siswa: '',
  nama_orang_tua: '',
  no_whatsapp_siswa: '',
  hari_kursus: '',
  jam_kursus: '',
  tanggal_mulai: '',
  total_pertemuan: 4,
  catatan_pendaftaran: '',
  ongkos_pelatih: 0,
  status_penugasan: 'Aktif',
};

export default function PenugasanModal({
  isOpen,
  onClose,
  onSuccess,
  pelatihList,
  bookingList = [],
  penugasanList = [],
  data,
}: Props) {
  const [form, setForm] = useState<PelatihPenugasanInput>(() => ({ ...EMPTY, ...data }));
  const [saving, setSaving] = useState(false);
  const [selectedBookingCode, setSelectedBookingCode] = useState(data?.kode_booking ?? '');
  const [previousData, setPreviousData] = useState(data);
  const [previousIsOpen, setPreviousIsOpen] = useState(isOpen);
  const isEdit = !!data?.id;

  if (data !== previousData || isOpen !== previousIsOpen) {
    setPreviousData(data);
    setPreviousIsOpen(isOpen);
    const packageId = data?.kode_paket ?? '';
    setForm({
      ...EMPTY,
      ...data,
      paket_bulanan: data?.paket_bulanan ?? getMonthlyPackage(packageId),
      total_pertemuan: data?.total_pertemuan ?? getPackageSessions(packageId),
    });
    setSelectedBookingCode(data?.kode_booking ?? '');
  }

  const toDateInput = (value?: string) => {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value).slice(0, 10) : date.toISOString().slice(0, 10);
  };

  const getCategory = (packageId: string): KategoriKelas => {
    const pkg = MYCA_PACKAGES.find((item) => item.id === packageId);
    if (pkg?.type === 'semiprivat') return 'Semi Privat';
    if (pkg?.type === 'grup') return 'Grup';
    if (pkg?.type === 'oncecourse') return 'One Course';
    if (pkg?.category === 'homevisit') return 'Home Visit';
    if (pkg?.category === 'dewasa') return 'Privat Dewasa';
    if (pkg?.category === 'asisten' || pkg?.category === 'missyenny') return 'Privat Anak';
    return 'Privat Anak';
  };

  const selectBooking = (bookingCode: string) => {
    setSelectedBookingCode(bookingCode);
    const booking = bookingList.find((item) => item.booking_code === bookingCode);
    if (!booking) return;

    const pkg = MYCA_PACKAGES.find((item) => item.id === booking.package_id);
    const location = MYCA_LOCATIONS.find((item) => item.id === booking.location_id);
    const totalPertemuan = getPackageSessions(booking.package_id);

    setForm((current: PelatihPenugasanInput) => ({
      ...current,
      kode_booking: booking.booking_code,
      kode_paket: booking.package_id,
      nama_program: pkg?.name ?? booking.package_id,
      kategori_kelas: getCategory(booking.package_id),
      paket_bulanan: getMonthlyPackage(booking.package_id),
      kode_lokasi: booking.location_id,
      nama_lokasi_kolam: location?.name ?? booking.location_id,
      nama_siswa: booking.student_name,
      nama_panggilan_siswa: booking.nama_panggilan ?? '',
      nama_orang_tua: booking.parent_name ?? '',
      no_whatsapp_siswa: booking.phone ?? '',
      hari_kursus: booking.course_day,
      jam_kursus: booking.course_time,
      tanggal_mulai: toDateInput(booking.start_date),
      total_pertemuan: totalPertemuan,
      catatan_pendaftaran: booking.notes ?? '',
      ongkos_pelatih:  form.ongkos_pelatih ?? 0,
      status_penugasan: 'Aktif',
    }));
  };

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'pelatih_id') {
      setForm((current: PelatihPenugasanInput) => ({ ...current, pelatih_id: Number(value) }));
    } else if (name === 'total_pertemuan') {
      setForm((current: PelatihPenugasanInput) => ({
        ...current,
        total_pertemuan: value === '' ? undefined : Number(value),
      }));
    } else if (name === 'kategori_kelas') {
      const kategori = KATEGORI_KELAS.find((item) => item === value);
      if (kategori) setForm((current: PelatihPenugasanInput) => ({ ...current, kategori_kelas: kategori }));
    } else if (name === 'status_penugasan') {
      const status = STATUS_PENUGASAN.find((item) => item === value);
      if (status) setForm((current: PelatihPenugasanInput) => ({ ...current, status_penugasan: status }));
    } else if ((TEXT_FIELDS as readonly string[]).includes(name)) {
      setForm((current: PelatihPenugasanInput) => ({
        ...current,
        [name as (typeof TEXT_FIELDS)[number]]: value,
      }));
    }
  };

  const handleSubmit = async () => {
    if (!isEdit && !selectedBookingCode) {
      Swal.fire({ icon: 'warning', title: 'Pilih transaksi', text: 'Pilih transaksi terbaru yang akan ditugaskan.' });
      return;
    }
    const requiredTextFields = [
      'kode_booking',
      'kode_paket',
      'nama_program',
      'kode_lokasi',
      'nama_lokasi_kolam',
      'nama_siswa',
      'hari_kursus',
      'jam_kursus',
      'tanggal_mulai',
      'ongkos_pelatih',
    ] as const;
    if (!form.pelatih_id || requiredTextFields.some((field) => !String(form[field] ?? '').trim())) {
      Swal.fire({
        icon: 'warning',
        title: 'Lengkapi data wajib',
        text: 'Pelatih, booking, data siswa, lokasi, program, dan jadwal harus diisi.',
      });
      return;
    }

    const payload: PelatihPenugasanInput = {
      pelatih_id: form.pelatih_id,
      kode_booking: form.kode_booking.trim(),
      kode_paket: form.kode_paket.trim(),
      nama_program: form.nama_program.trim(),
      kategori_kelas: form.kategori_kelas,
      paket_bulanan: form.paket_bulanan?.trim() || '-',
      kode_lokasi: form.kode_lokasi.trim(),
      nama_lokasi_kolam: form.nama_lokasi_kolam.trim(),
      nama_siswa: form.nama_siswa.trim(),
      nama_panggilan_siswa: form.nama_panggilan_siswa?.trim() || undefined,
      nama_orang_tua: form.nama_orang_tua?.trim() || undefined,
      no_whatsapp_siswa: form.no_whatsapp_siswa?.trim() || undefined,
      hari_kursus: form.hari_kursus.trim(),
      jam_kursus: form.jam_kursus.trim(),
      tanggal_mulai: toDateInput(form.tanggal_mulai),
      total_pertemuan: form.total_pertemuan,
      catatan_pendaftaran: form.catatan_pendaftaran?.trim() || undefined,
      status_penugasan: form.status_penugasan,
      ongkos_pelatih: form.ongkos_pelatih,
    };

    setSaving(true);
    try {
      if (isEdit) {
        if (!data?.id) throw new Error('ID penugasan tidak ditemukan.');
        await updatePenugasan(data.id, payload);
      } else {
        await createPenugasan(payload);
      }
      Swal.fire({ icon: 'success', title: 'Berhasil!', timer: 1500, showConfirmButton: false });
      onSuccess();
      onClose();
    } catch (e: unknown) {
      Swal.fire({ icon: 'error', title: 'Gagal!', text: e instanceof Error ? e.message : 'Terjadi kesalahan.' });
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-800">{isEdit ? 'Edit Penugasan' : 'Tambah Penugasan'}</h2>
            <p className="text-xs text-slate-500 mt-0.5">Isi data penugasan pelatih ke siswa</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">✕</button>
        </div>

        <div className="grid grid-cols-1 gap-4 px-6 py-5 md:grid-cols-2 xl:grid-cols-3">
          {!isEdit && (
            <Field label="Pilih Transaksi Terbaru" wide>
              <select
                value={selectedBookingCode}
                onChange={(event) => selectBooking(event.target.value)}
                className={inputCls}
              >
                <option value="">-- Pilih transaksi / booking --</option>
                {[...bookingList]
                  .filter((booking) =>
                    ['Terkonfirmasi', 'Perpanjangan - Terkonfirmasi'].includes(booking.status),
                  )
                  .sort((a, b) => {
                    const aTime = new Date(a.submitted_at ?? a.start_date).getTime();
                    const bTime = new Date(b.submitted_at ?? b.start_date).getTime();
                    return bTime - aTime;
                  })
                  .map((booking) => {
                    const assigned = penugasanList.some((item) => item.kode_booking === booking.booking_code);
                    const pkg = MYCA_PACKAGES.find((item) => item.id === booking.package_id);
                    return (
                      <option key={booking.id} value={booking.booking_code} disabled={assigned}>
                        {booking.booking_code} - {booking.student_name} - {pkg?.name ?? booking.package_id}
                        {assigned ? ' (Sudah ditugaskan)' : ''}
                      </option>
                    );
                  })}
              </select>
            </Field>
          )}

          <p className="text-xs font-bold uppercase tracking-wider text-marine-700 md:col-span-2 xl:col-span-3">
            Data penugasan dan siswa
          </p>

          <Field label="Pelatih *">
            <select name="pelatih_id" value={form.pelatih_id} onChange={set} className={inputCls}>
              <option value={0}>-- Pilih Pelatih --</option>
              {pelatihList
                .filter((pelatih) => pelatih.status_akun === 'Aktif' || pelatih.id === form.pelatih_id)
                .map((p) => (
                <option key={p.id} value={p.id}>{p.nama_lengkap}</option>
              ))}
            </select>
          </Field>

          <Field label="Kode booking *">
            <input
              name="kode_booking"
              value={form.kode_booking}
              onChange={set}
              readOnly={!isEdit}
              placeholder="Pilih transaksi terlebih dahulu"
              className={`${inputCls} read-only:bg-slate-50 read-only:text-slate-500`}
            />
          </Field>

          <Field label="Kode paket *">
            <input name="kode_paket" value={form.kode_paket} onChange={set} placeholder="Kode paket" className={inputCls} />
          </Field>

          <Field label="Nama program *">
            <input name="nama_program" value={form.nama_program} onChange={set} placeholder="Nama program renang" className={inputCls} />
          </Field>

          <Field label="Paket bulanan">
            <input name="paket_bulanan" value={form.paket_bulanan ?? ''} onChange={set} placeholder="-, 3 bulan, atau 6 bulan" className={inputCls} />
            <p className="mt-1 text-[11px] text-slate-500">Isi “-” jika paket tidak menggunakan durasi bulanan.</p>
          </Field>

          <Field label="Kategori kelas *">
            <select name="kategori_kelas" value={form.kategori_kelas} onChange={set} className={inputCls}>
              {KATEGORI_KELAS.map((kategori) => (
                <option key={kategori} value={kategori}>{kategori}</option>
              ))}
            </select>
          </Field>

          <Field label="Kode lokasi *">
            <input name="kode_lokasi" value={form.kode_lokasi} onChange={set} placeholder="Kode atau alamat lokasi" className={inputCls} />
          </Field>

          <Field label="Nama lokasi kolam *">
            <input name="nama_lokasi_kolam" value={form.nama_lokasi_kolam} onChange={set} placeholder="Nama lokasi kolam" className={inputCls} />
          </Field>

          <Field label="Nama siswa *">
            <input name="nama_siswa" value={form.nama_siswa} onChange={set} placeholder="Nama lengkap siswa" className={inputCls} />
          </Field>

          <Field label="Nama panggilan siswa">
            <input name="nama_panggilan_siswa" value={form.nama_panggilan_siswa ?? ''} onChange={set} placeholder="Nama panggilan" className={inputCls} />
          </Field>

          <Field label="Nama orang tua">
            <input name="nama_orang_tua" value={form.nama_orang_tua ?? ''} onChange={set} placeholder="Nama orang tua" className={inputCls} />
          </Field>

          <Field label="WhatsApp siswa">
            <input type="tel" name="no_whatsapp_siswa" value={form.no_whatsapp_siswa ?? ''} onChange={set} placeholder="08xxxxxxxxxx" className={inputCls} />
          </Field>

          <p className="pt-2 text-xs font-bold uppercase tracking-wider text-marine-700 md:col-span-2 xl:col-span-3">
            Jadwal dan status
          </p>

          <Field label="Hari kursus *">
            <input name="hari_kursus" value={form.hari_kursus} onChange={set} placeholder="Senin, Rabu" className={inputCls} />
          </Field>

          <Field label="Jam kursus *">
            <input type="time" name="jam_kursus" value={form.jam_kursus} onChange={set} className={inputCls} />
          </Field>

          <Field label="Tanggal mulai *">
            <input type="date" name="tanggal_mulai" value={toDateInput(form.tanggal_mulai)} onChange={set} className={inputCls} />
          </Field>


          <Field label="Total pertemuan">
            <input type="number" min={1} name="total_pertemuan" value={form.total_pertemuan ?? ''} onChange={set} placeholder="Jumlah pertemuan" className={inputCls} />
            <p className="mt-1 text-[11px] text-slate-500">
              Terisi dari package_id transaksi. Silakan sesuaikan jumlah pertemuan jika diperlukan.
            </p>
          </Field>

           <Field label="Ongkos Pelatih (Wajib diisi)" >
            <input type="number" min={0} name="ongkos_pelatih" value={form.ongkos_pelatih ?? ''} onChange={set} placeholder="Ongkos pelatih" className={inputCls} />
            {form.ongkos_pelatih === 0 && (
                 <p className="mt-1 text-[11px] text-red-500">
              Silakan isi ongkos pelatih sesuai kesepakatan. Jika tidak diisi, akan dianggap 0.
            </p>
            )}
           
          </Field>

          <Field label="Status Penugasan">
            <select name="status_penugasan" value={form.status_penugasan ?? 'Aktif'} onChange={set} className={inputCls}>
              {STATUS_PENUGASAN.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </Field>

          <Field label="Catatan pendaftaran" wide>
            <textarea
              name="catatan_pendaftaran"
              value={form.catatan_pendaftaran ?? ''}
              onChange={set}
              rows={3}
              placeholder="Catatan tambahan untuk penugasan"
              className={inputCls}
            />
          </Field>
        </div>

        <div className="flex justify-end gap-3 bg-slate-50 px-6 py-4 rounded-b-2xl">
          <button onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
            Batal
          </button>
          <button onClick={handleSubmit} disabled={saving}
            className="rounded-xl bg-marine-600 px-5 py-2 text-sm font-medium text-white hover:bg-marine-700 disabled:opacity-60">
            {saving ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Penugasan'}
          </button>
        </div>
      </div>
    </div>
  );
}

const inputCls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-marine-500 focus:outline-none focus:ring-2 focus:ring-marine-100';

function getPackageSessions(packageId: string): number {
  const packageDetails = MYCA_PACKAGES.find((item) => item.id === packageId);
  if (packageDetails) return packageDetails.sessions;

  const match = packageId.match(/(?:^|[-_])(\d+)(?:x|[-_]?pertemuan)/i);
  return match ? Number(match[1]) : 4;
}

function getMonthlyPackage(packageId: string): string {
  const packageDetails = MYCA_PACKAGES.find((item) => item.id === packageId);
  if (packageDetails?.category === '3 bulan' || packageDetails?.category === '6 bulan') {
    return packageDetails.category;
  }

  const match = packageId.match(/(?:^|[^0-9])(3|6)[\s_-]?bulan/i);
  return match ? `${match[1]} bulan` : '-';
}

function Field({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label className="mb-1 block text-xs font-medium text-slate-700">{label}</label>
      {children}
    </div>
  );
}
