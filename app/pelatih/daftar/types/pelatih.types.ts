export interface Pelatih {
  id?: number;
  kode_pendaftaran?: string;
  kode_pelatih?: string;
  nama_lengkap: string;
  nama_panggilan: string;
  email: string;
  no_whatsapp: string;
  password: string;
  jenis_kelamin: 'Laki-laki' | 'Perempuan';
  tanggal_lahir: string;
  alamat_domisili?: string;
  pengalaman?: string;
  Sertifikasi?: string;
  url_berkas_sertifikat?: string;
  nama_bank?: string;
  nomor_rekening?: string;
  nama_pemilik_rekening?: string;
  status_akun?: 'Menunggu Verifikasi' | 'Micro-Teaching' | 'Aktif' | 'Nonaktif';
  diperbarui_pada?: string;
}


export interface PelatihSertifikasi {
  id?: number;
  pelatih_id: number;
  nama_sertifikasi: string;
  lembaga_penerbit?: string;
  nomor_sertifikat?: string;
  url_berkas?: string;
  tanggal_terbit?: string;
  tanggal_kadaluarsa?: string;
  dibuat_pada?: string;
}

export interface PelatihPenugasanSiswa {
  id?: number;
  pelatih_id: number;
  kode_booking: string;
  kode_paket: string;
  nama_program: string;
  kategori_kelas: 'Privat Anak' | 'Privat Dewasa' | 'Semi Privat' | 'Grup' | 'Home Visit' | 'One Course';
  paket_bulanan?: string;
  kode_lokasi: string;
  nama_lokasi_kolam: string;
  nama_siswa: string;
  nama_panggilan_siswa?: string;
  nama_orang_tua?: string;
  no_whatsapp_siswa?: string;
  hari_kursus: string;
  jam_kursus: string;
  tanggal_mulai: string;
  frekuensi_mingguan?: string;
  total_pertemuan?: number;
  catatan_pendaftaran?: string;
  status_penugasan?: 'Aktif' | 'Selesai' | 'Dijeda' | 'Dibatalkan';
  ongkos_pelatih: number;
  dibuat_pada?: string;
  diperbarui_pada?: string;
}

export type HonorPelatih = {
  id: number;
  besaran_honor: number;
  dibuat_pada?: string;
};

export type PelatihPenugasanInput = Omit<
  PelatihPenugasanSiswa,
  'id' | 'dibuat_pada' | 'diperbarui_pada'
>;

export interface PelatihAbsensiLes {
  id?: number;
  kode_sesi: string;
  pelatih_id: number;
  penugasan_id: number;
  slip_gaji_id?: number;
  pertemuan_ke?: number;
  hari_sesi: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';
  tanggal_sesi: string;
  jam_sesi: string;
  jam_mulai_aktual?: string;
  jam_selesai_aktual?: string;
  status_kehadiran?: 'Terjadwal' | 'Hadir' | 'Reschedule' | 'Tidak Hadir';
  alasan_reschedule?: string;
  fokus_materi?: string;
  catatan_pelatih?: string;
  honor_per_sesi?: number;
  tunjangan_transport?: number;
  waktu_presensi?: string;
  dibuat_pada?: string;
  diperbarui_pada?: string;
}

export interface PelatihSlipGaji {
  id?: number;
  kode_slip: string;
  pelatih_id: number;
  periode_bulan: string;
  label_periode: string;
  total_sesi?: number;
  pendapatan_sesi?: number;
  total_transport?: number;
  jumlah_bonus?: number;
  total_diterima?: number;
  status_pencairan?: 'Menunggu Pencairan' | 'Sudah Ditransfer';
  info_rekening_tujuan?: string;
  tanggal_dibayar?: string;
  dibuat_pada?: string;
  diperbarui_pada?: string;
}