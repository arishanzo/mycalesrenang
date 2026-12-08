import { fetchAPI } from "../libs/api";
import { Pelatih, PelatihSertifikasi, PelatihPenugasanSiswa, PelatihAbsensiLes, PelatihSlipGaji } from "../pelatih/daftar/types/pelatih.types";

const BASE = "/pelatih";
const authHeaders = {};

// ─── Pelatih ──────────────────────────────────────────────────────────────────
export const getAllPelatih = async (): Promise<Pelatih[]> =>
  await fetchAPI<Pelatih[]>(`${BASE}/`);

export const getPelatihById = async (id: string | number): Promise<Pelatih> =>
  await fetchAPI<Pelatih>(`${BASE}/${id}`);

export const getPelatihByEmail = async (email: string): Promise<Pelatih> =>
  await fetchAPI<Pelatih>(`${BASE}/email/${email}`);

export const createPelatih = async (data: Partial<Pelatih>): Promise<Pelatih> =>
  await fetchAPI<Pelatih>(`${BASE}/create`, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const updatePelatih = async (id: string | number, data: Partial<Pelatih>): Promise<Pelatih> =>
  await fetchAPI<Pelatih>(`${BASE}/${id}`, {
    method: "PUT",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const updateStatusPelatih = async (id: string | number, data: Partial<Pelatih>): Promise<Pelatih> =>
  await fetchAPI<Pelatih>(`${BASE}/${id}/status`, {
    method: "PATCH",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const deletePelatih = async (id: string | number): Promise<void> =>
  await fetchAPI<void>(`${BASE}/${id}`, {
    method: "DELETE",
    headers: { ...authHeaders },
  });

// ─── Sertifikasi ──────────────────────────────────────────────────────────────
export const getSertifikasiByPelatihId = async (pelatih_id: string | number): Promise<PelatihSertifikasi[]> =>
  await fetchAPI<PelatihSertifikasi[]>(`${BASE}/sertifikasi/${pelatih_id}`);

export const createSertifikasi = async (data: Partial<PelatihSertifikasi>): Promise<PelatihSertifikasi> =>
  await fetchAPI<PelatihSertifikasi>(`${BASE}/sertifikasi`, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const deleteSertifikasi = async (id: string | number): Promise<void> =>
  await fetchAPI<void>(`${BASE}/sertifikasi/${id}`, {
    method: "DELETE",
    headers: { ...authHeaders },
  });

// ─── Penugasan Siswa ──────────────────────────────────────────────────────────
export const getAllPenugasan = async (): Promise<PelatihPenugasanSiswa[]> =>
  await fetchAPI<PelatihPenugasanSiswa[]>(`${BASE}/penugasan`);

export const getPenugasanByPelatihId = async (pelatih_id: string | number): Promise<PelatihPenugasanSiswa[]> =>
  await fetchAPI<PelatihPenugasanSiswa[]>(`${BASE}/penugasan/pelatih/${pelatih_id}`);

export const getPenugasanById = async (id: string | number): Promise<PelatihPenugasanSiswa> =>
  await fetchAPI<PelatihPenugasanSiswa>(`${BASE}/penugasan/${id}`);

export const getPenugasanByKodeBooking = async (kode_booking: string): Promise<PelatihPenugasanSiswa> =>
  await fetchAPI<PelatihPenugasanSiswa>(`${BASE}/penugasan/booking/${kode_booking}`);

export const createPenugasan = async (data: PelatihPenugasanSiswa): Promise<PelatihPenugasanSiswa> =>
  await fetchAPI<PelatihPenugasanSiswa>(`${BASE}/penugasan`, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const updatePenugasan = async (id: string | number, data: Partial<PelatihPenugasanSiswa>): Promise<PelatihPenugasanSiswa> =>
  await fetchAPI<PelatihPenugasanSiswa>(`${BASE}/penugasan/${id}`, {
    method: "PUT",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const deletePenugasan = async (id: string | number): Promise<void> =>
  await fetchAPI<void>(`${BASE}/penugasan/${id}`, {
    method: "DELETE",
    headers: { ...authHeaders },
  });

export const updateStatusPenugasan = async (id: string | number, data: Partial<PelatihPenugasanSiswa>): Promise<PelatihPenugasanSiswa> =>
  await fetchAPI<PelatihPenugasanSiswa>(`${BASE}/penugasan/${id}/status`, {
    method: "PATCH",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

// ─── Absensi Les ──────────────────────────────────────────────────────────────
export const getAbsensiByPelatihId = async (pelatih_id: string | number): Promise<PelatihAbsensiLes[]> =>
  await fetchAPI<PelatihAbsensiLes[]>(`${BASE}/absensi/pelatih/${pelatih_id}`);

export const getAbsensiByPenugasanId = async (penugasan_id: string | number): Promise<PelatihAbsensiLes[]> =>
  await fetchAPI<PelatihAbsensiLes[]>(`${BASE}/absensi/penugasan/${penugasan_id}`);

export const getAbsensiById = async (id: string | number): Promise<PelatihAbsensiLes> =>
  await fetchAPI<PelatihAbsensiLes>(`${BASE}/absensi/${id}`);

export const createAbsensi = async (data: Partial<PelatihAbsensiLes>): Promise<PelatihAbsensiLes> =>
  await fetchAPI<PelatihAbsensiLes>(`${BASE}/absensi`, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const updateKehadiranAbsensi = async (id: string | number, data: Partial<PelatihAbsensiLes>): Promise<PelatihAbsensiLes> =>
  await fetchAPI<PelatihAbsensiLes>(`${BASE}/absensi/${id}/kehadiran`, {
    method: "PATCH",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

// ─── Slip Gaji ────────────────────────────────────────────────────────────────
export const getAllSlipGaji = async (): Promise<PelatihSlipGaji[]> =>
  await fetchAPI<PelatihSlipGaji[]>(`${BASE}/slip-gaji`);

export const getSlipGajiByPelatihId = async (pelatih_id: string | number): Promise<PelatihSlipGaji[]> =>
  await fetchAPI<PelatihSlipGaji[]>(`${BASE}/slip-gaji/pelatih/${pelatih_id}`);

export const getSlipGajiById = async (id: string | number): Promise<PelatihSlipGaji> =>
  await fetchAPI<PelatihSlipGaji>(`${BASE}/slip-gaji/${id}`);

export const getSlipGajiByPeriode = async (pelatih_id: string | number, periode_bulan: string): Promise<PelatihSlipGaji[]> =>
  await fetchAPI<PelatihSlipGaji[]>(`${BASE}/slip-gaji/${pelatih_id}/periode/${periode_bulan}`);

export const createSlipGaji = async (data: Partial<PelatihSlipGaji>): Promise<PelatihSlipGaji> =>
  await fetchAPI<PelatihSlipGaji>(`${BASE}/slip-gaji`, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const updateStatusSlipGaji = async (id: string | number, data: Partial<PelatihSlipGaji>): Promise<PelatihSlipGaji> =>
  await fetchAPI<PelatihSlipGaji>(`${BASE}/slip-gaji/${id}/status`, {
    method: "PATCH",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const konfirmasiGajiTerkirim = async (id: string | number): Promise<PelatihSlipGaji> =>
  await updateStatusSlipGaji(id, {
    status_pencairan: "Sudah Ditransfer",
    tanggal_dibayar: new Date().toISOString(),
  });

export const updateNominalSlipGaji = async (id: string | number, data: Partial<PelatihSlipGaji>): Promise<PelatihSlipGaji> =>
  await fetchAPI<PelatihSlipGaji>(`${BASE}/slip-gaji/${id}/nominal`, {
    method: "PATCH",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
