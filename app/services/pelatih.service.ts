import { fetchAPI } from "../libs/api";
import { Pelatih, PelatihSertifikasi, PelatihPenugasanSiswa, PelatihAbsensiLes, PelatihSlipGaji, HonorPelatih } from "../pelatih/daftar/types/pelatih.types";

const BASE = "/pelatih";
const authHeaders = {};

export const logoutPelatih = async (): Promise<void> =>
  await fetchAPI<void>(`${BASE}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

type HonorMutationResponse = {
  success: boolean;
  message: string;
};

export const createHonorPelatih = async (besaran_honor: number): Promise<HonorMutationResponse> =>
  await fetchAPI<HonorMutationResponse>(`${BASE}/honor`, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify({ besaran_honor }),
  });

export const updateHonorPelatih = async (id: number, besaran_honor: number): Promise<HonorMutationResponse> =>
  await fetchAPI<HonorMutationResponse>(`${BASE}/honor/${id}`, {
    method: "PUT",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify({ besaran_honor }),
  });

export const getHonorPelatih = async (): Promise<HonorPelatih[]> =>
  await fetchAPI<HonorPelatih[]>(`${BASE}/honor`);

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

export const catatAbsensiDanHitungGaji = async (
  data: Partial<PelatihAbsensiLes>,
  penugasan: PelatihPenugasanSiswa,
): Promise<PelatihAbsensiLes> => {
  if (!penugasan.id) throw new Error("ID penugasan tidak ditemukan.");
  if (!data.pelatih_id || data.pelatih_id !== penugasan.pelatih_id) {
    throw new Error("Data pelatih tidak sesuai dengan penugasan.");
  }

  const [absensiPenugasan, daftarHonor] = await Promise.all([
    getAbsensiByPenugasanId(penugasan.id),
    getHonorPelatih(),
  ]);
  if (!daftarHonor[0]) {
    throw new Error("Nominal honor global belum ditetapkan. Minta admin mengatur honor pelatih terlebih dahulu.");
  }
  const sesiHadirSebelumnya = new Set(
    absensiPenugasan
      .filter((item) => item.status_kehadiran === "Hadir")
      .map((item) => item.pertemuan_ke ?? item.id ?? item.kode_sesi),
  );
  const hadirSebelumnya = sesiHadirSebelumnya.size;
  const totalPertemuan = penugasan.total_pertemuan ?? 0;
  if (data.status_kehadiran === "Hadir" && totalPertemuan > 0 && hadirSebelumnya >= totalPertemuan) {
    throw new Error("Jumlah pertemuan untuk penugasan ini sudah selesai.");
  }

  const honorGlobal = Number(daftarHonor[0]?.besaran_honor ?? 0);
  const ongkosPelatih = Number(penugasan.ongkos_pelatih ?? 0);
  if (!Number.isFinite(honorGlobal) || honorGlobal < 0 || !Number.isFinite(ongkosPelatih) || ongkosPelatih < 0) {
    throw new Error("Nominal honor atau ongkos pelatih tidak valid.");
  }
  const pertemuanKe = hadirSebelumnya + 1;
  const honorPerSesi = data.status_kehadiran === "Hadir" ? honorGlobal : 0;
  const ongkosPerSesi = data.status_kehadiran === "Hadir" ? ongkosPelatih : 0;
  const sesiBerikutnya = absensiPenugasan.find((item) => item.pertemuan_ke === pertemuanKe);
  const dataAbsensi = {
    ...data,
    pertemuan_ke: pertemuanKe,
    honor_per_sesi: honorPerSesi,
    tunjangan_transport: ongkosPerSesi,
  };
  const absensiBaru = sesiBerikutnya?.id
    ? await updateKehadiranAbsensi(sesiBerikutnya.id, dataAbsensi)
    : await createAbsensi(dataAbsensi);
  const statusBaru = absensiBaru.status_kehadiran ?? data.status_kehadiran;
  const tanggalSesi = absensiBaru.tanggal_sesi ?? data.tanggal_sesi;
  if (!tanggalSesi) {
    throw new Error("Absensi tersimpan, tetapi tanggal sesi tidak tersedia untuk rekap slip gaji.");
  }

  const periodeBulan = tanggalSesi.slice(0, 7);
  const [absensiPelatih, daftarSlip, penugasanPelatih] = await Promise.all([
    getAbsensiByPelatihId(data.pelatih_id),
    getSlipGajiByPelatihId(data.pelatih_id),
    getPenugasanByPelatihId(data.pelatih_id),
  ]);
  const ongkosByPenugasan = new Map(
    penugasanPelatih.map((item) => [item.id, Number(item.ongkos_pelatih ?? 0)]),
  );
  const absensiPeriode = absensiPelatih.filter(
    (item) => item.tanggal_sesi?.slice(0, 7) === periodeBulan && item.status_kehadiran === "Hadir",
  );
  if (statusBaru === "Hadir") {
    const savedAbsensiIndex = absensiPeriode.findIndex(
      (item) =>
        item.id === absensiBaru.id ||
        item.kode_sesi === absensiBaru.kode_sesi ||
        (item.penugasan_id === penugasan.id && item.pertemuan_ke === pertemuanKe),
    );
    if (savedAbsensiIndex === -1) {
      absensiPeriode.push({
        ...absensiBaru,
        status_kehadiran: "Hadir",
        honor_per_sesi: honorPerSesi,
        tunjangan_transport: ongkosPerSesi,
      });
    } else {
      absensiPeriode[savedAbsensiIndex] = {
        ...absensiPeriode[savedAbsensiIndex],
        honor_per_sesi: honorPerSesi,
        tunjangan_transport: ongkosPerSesi,
      };
    }
  }

  const sesiUnikPeriode = new Map<string, PelatihAbsensiLes>();
  absensiPeriode.forEach((item) => {
    const identity = item.pertemuan_ke ?? item.id ?? item.kode_sesi;
    sesiUnikPeriode.set(`${item.penugasan_id}:${identity}`, item);
  });

  const absensiDinormalisasi = await Promise.all(
    Array.from(sesiUnikPeriode.values()).map(async (item) => {
      const ongkosItem = ongkosByPenugasan.get(item.penugasan_id) ?? 0;
      const honorItem = honorGlobal;
      if (
        item.id &&
        (Number(item.honor_per_sesi ?? 0) !== honorItem ||
          Number(item.tunjangan_transport ?? 0) !== ongkosItem)
      ) {
        await updateKehadiranAbsensi(item.id, {
          honor_per_sesi: honorItem,
          tunjangan_transport: ongkosItem,
        });
      }
      return { ...item, honor_per_sesi: honorItem, tunjangan_transport: ongkosItem };
    }),
  );
  const totalSesi = absensiDinormalisasi.length;
  const pendapatanSesi = absensiDinormalisasi.reduce((sum, item) => sum + Number(item.honor_per_sesi ?? 0), 0);
  const totalTransport = absensiDinormalisasi.reduce((sum, item) => sum + Number(item.tunjangan_transport ?? 0), 0);
  const slipPeriode = daftarSlip.find((item) => item.periode_bulan === periodeBulan);
  const nominalSlip = {
    total_sesi: totalSesi,
    pendapatan_sesi: pendapatanSesi,
    total_transport: totalTransport,
    total_diterima: pendapatanSesi + totalTransport,
  };
  const slip = slipPeriode?.id
    ? await updateNominalSlipGaji(slipPeriode.id, nominalSlip)
    : await createSlipGaji({
        ...nominalSlip,
        kode_slip: `SLP-${data.pelatih_id}-${periodeBulan.replace("-", "")}`,
        pelatih_id: data.pelatih_id,
        periode_bulan: periodeBulan,
        label_periode: new Intl.DateTimeFormat("id-ID", {
          month: "long",
          year: "numeric",
          timeZone: "Asia/Jakarta",
        }).format(new Date(`${periodeBulan}-01T00:00:00+07:00`)),
        jumlah_bonus: 0,
        status_pencairan: "Menunggu Pencairan",
      });

  if (absensiBaru.id && slip.id) {
    await updateKehadiranAbsensi(absensiBaru.id, { slip_gaji_id: slip.id });
  }

  const jumlahHadirBaru = hadirSebelumnya + (statusBaru === "Hadir" ? 1 : 0);
  if (totalPertemuan > 0 && jumlahHadirBaru >= totalPertemuan && penugasan.status_penugasan !== "Selesai") {
    await updateStatusPenugasan(penugasan.id, { status_penugasan: "Selesai" });
  }

  return {
    ...absensiBaru,
    honor_per_sesi: honorPerSesi,
    tunjangan_transport: ongkosPerSesi,
    slip_gaji_id: slip.id,
  };
};
