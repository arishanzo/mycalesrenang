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
