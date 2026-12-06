export type AttendanceStatus = 'Terjadwal' | 'Hadir' | 'Reschedule' | 'Tidak Hadir';

export interface PrivateSession {
  id: string;
  bookingCode: string;
  studentName: string;
  nickname: string;
  programName: string;
  category: 'Privat Anak' | 'Privat Dewasa' | 'Semi Privat' | 'Home Visit';
  locationName: string;
  courseDays: string; // Hari pilihan siswa saat daftar, mis: 'Selasa, Minggu'
  startDate: string; // Tanggal mulai les pilihan siswa (YYYY-MM-DD)
  courseTime: string; // Jam les pilihan siswa, mis: '08:00'
  sessionDay: string; // Hari sesi pertemuan ini, mis: 'Minggu'
  date: string; // Tanggal sesi pertemuan ini (YYYY-MM-DD)
  time: string; // Format tampilan jam, mis: '08:00 WIB'
  meetingNumber: number;
  totalMeetings: number;
  status: AttendanceStatus;
  skillFocus: string;
  coachNotes: string;
  attendedAt?: string;
  feePerSession: number;
  transportAllowance: number;
  parentPhone: string;
}

export interface SalarySlip {
  id: string;
  period: string;
  monthKey: string; // YYYY-MM
  totalSessions: number;
  sessionEarnings: number;
  transportTotal: number;
  bonus: number;
  totalAmount: number;
  status: 'Sudah Ditransfer' | 'Menunggu Pencairan';
  paidAt: string;
  bankInfo: string;
}

export interface CoachProfile {
  coachCode: string;
  fullName: string;
  nickname: string;
  email: string;
  phone: string;
  gender: 'Laki-laki' | 'Perempuan';
  birthDate: string;
  address: string;
  specialization: string;
  certifications: string[];
  experienceYears: number;
  primaryLocations: string[];
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export const INITIAL_COACH_PROFILE: CoachProfile = {
  coachCode: 'MYCA-INS-014',
  fullName: 'Raka Pratama Wijaya',
  nickname: 'Coach Raka',
  email: 'raka.pratama@lesrenangmyca.com',
  phone: '0812-3489-2210',
  gender: 'Laki-laki',
  birthDate: '1997-05-14',
  address: 'Jl. Karangrejo Selatan No. 18, Banyumanik, Semarang',
  specialization: 'Privat Anak (1-on-1), Privat Dewasa, & Water Safety',
  certifications: ['Lisensi Pelatih PRSI Tingkat Dasar', 'Sertifikat Lifeguard & P3K Air'],
  experienceYears: 5,
  primaryLocations: ['Mijen Lakers BSB City', 'Hotel Serata Tembalang', 'Metro Sebelah Java Mall'],
  bankName: 'BCA',
  accountNumber: '8035-1142-90',
  accountHolder: 'Raka Pratama Wijaya',
};

export interface CoachSpecializationOption {
  name: string;
  tag: string;
  description: string;
}

export const MYCA_COACH_SPECIALIZATIONS: CoachSpecializationOption[] = [
  {
    name: 'Privat Anak (1-on-1)',
    tag: 'Program Asisten',
    description: 'Pendampingan penuh satu murid usia anak dari pengenalan air hingga mahir.',
  },
  {
    name: 'Privat Dewasa (1-on-1)',
    tag: 'Program Dewasa',
    description: 'Bimbingan intensif pemula dewasa, pengaturan napas, dan koreksi teknik.',
  },
  {
    name: 'Semi Privat (1-on-2)',
    tag: '2 Murid / Sesi',
    description: 'Kelas bersama untuk kakak-adik, pasangan, atau sahabat dengan fokus terjaga.',
  },
  {
    name: 'Grup (1-on-3/4)',
    tag: 'Kurikulum Bertingkat',
    description: 'Kelas kelompok 3–4 murid dengan games air dan evaluasi level sertifikat.',
  },
  {
    name: 'Home Visit',
    tag: 'Kolam Pribadi',
    description: 'Pelatih datang langsung ke kolam rumah, apartemen, atau klaster siswa.',
  },
  {
    name: 'Baby Swimmer & Balita',
    tag: 'Mulai 6 Bulan',
    description: 'Adaptasi air hangat, motorik bayi/balita, dan keamanan dasar di air.',
  },
  {
    name: 'Terapi & Trauma Air',
    tag: 'Water Safety',
    description: 'Pendekatan bertahap tanpa pemaksaan untuk murid takut air & pemulihan.',
  },
  {
    name: 'One Course & Kompetisi',
    tag: 'Intensif & Lomba',
    description: 'Paket kilat ujian renang, 4 gaya, dan persiapan Swimming Fun tahunan.',
  },
];

export const SKILL_TOPICS = [
  'Pengenalan Air & Pernapasan (Bubble)',
  'Meluncur & Keseimbangan Tubuh',
  'Gerakan Kaki Gaya Bebas (Flutter Kick)',
  'Koordinasi Tangan & Napas Gaya Bebas',
  'Teknik Dasar Gaya Dada',
  'Water Safety & Mengapung Mandiri',
];

export const INITIAL_SESSIONS: PrivateSession[] = [
  {
    id: 'SES-20261206-01',
    bookingCode: 'MYCA-4102',
    studentName: 'Kenzo Alvaro',
    nickname: 'Kenzo',
    programName: 'Privat – 8x pertemuan',
    category: 'Privat Anak',
    locationName: 'Mijen Lakers BSB City',
    courseDays: 'Selasa, Minggu',
    startDate: '2026-11-24',
    courseTime: '08:00',
    sessionDay: 'Minggu',
    date: '2026-12-06',
    time: '08:00 WIB',
    meetingNumber: 4,
    totalMeetings: 8,
    status: 'Hadir',
    skillFocus: 'Gerakan Kaki Gaya Bebas (Flutter Kick)',
    coachNotes: 'Tendangan kaki sudah lebih stabil, perlu penguatan teknik pengambilan napas samping.',
    attendedAt: '06 Des 2026, 08:04 WIB',
    feePerSession: 85000,
    transportAllowance: 0,
    parentPhone: '6281234567890',
  },
  {
    id: 'SES-20261206-02',
    bookingCode: 'MYCA-4218',
    studentName: 'Nadia Kusuma Putri',
    nickname: 'Nadia',
    programName: 'Privat – 4x pertemuan',
    category: 'Privat Dewasa',
    locationName: 'Metro Sebelah Java Mall',
    courseDays: 'Minggu',
    startDate: '2026-11-29',
    courseTime: '10:00',
    sessionDay: 'Minggu',
    date: '2026-12-06',
    time: '10:00 WIB',
    meetingNumber: 2,
    totalMeetings: 4,
    status: 'Terjadwal',
    skillFocus: 'Meluncur & Keseimbangan Tubuh',
    coachNotes: '',
    feePerSession: 100000,
    transportAllowance: 0,
    parentPhone: '6281298765432',
  },
  {
    id: 'SES-20261206-03',
    bookingCode: 'MYCA-3984',
    studentName: 'Rafandra & Kira',
    nickname: 'Rafa & Kira',
    programName: 'Semi Privat – 8x pertemuan',
    category: 'Semi Privat',
    locationName: 'Hotel Serata Tembalang',
    courseDays: 'Rabu, Minggu',
    startDate: '2026-11-18',
    courseTime: '14:30',
    sessionDay: 'Minggu',
    date: '2026-12-06',
    time: '14:30 WIB',
    meetingNumber: 6,
    totalMeetings: 8,
    status: 'Terjadwal',
    skillFocus: 'Koordinasi Tangan & Napas Gaya Bebas',
    coachNotes: '',
    feePerSession: 110000,
    transportAllowance: 0,
    parentPhone: '6281311223344',
  },
  {
    id: 'SES-20261206-04',
    bookingCode: 'MYCA-4309',
    studentName: 'Arkananta Pratama',
    nickname: 'Arka',
    programName: 'Home Visit Privat – 8x pertemuan',
    category: 'Home Visit',
    locationName: 'Perum Graha Wahid Kedungmundu',
    courseDays: 'Kamis, Minggu',
    startDate: '2026-11-26',
    courseTime: '16:00',
    sessionDay: 'Minggu',
    date: '2026-12-06',
    time: '16:00 WIB',
    meetingNumber: 3,
    totalMeetings: 8,
    status: 'Terjadwal',
    skillFocus: 'Pengenalan Air & Pernapasan (Bubble)',
    coachNotes: '',
    feePerSession: 115000,
    transportAllowance: 25000,
    parentPhone: '6281355667788',
  },
  {
    id: 'SES-20261205-01',
    bookingCode: 'MYCA-3890',
    studentName: 'Clarissa Wijaya',
    nickname: 'Claris',
    programName: 'Privat – 8x pertemuan',
    category: 'Privat Anak',
    locationName: 'Royal Dome Marina',
    courseDays: 'Selasa, Sabtu',
    startDate: '2026-11-21',
    courseTime: '09:00',
    sessionDay: 'Sabtu',
    date: '2026-12-05',
    time: '09:00 WIB',
    meetingNumber: 5,
    totalMeetings: 8,
    status: 'Hadir',
    skillFocus: 'Teknik Dasar Gaya Dada',
    coachNotes: 'Koordinasi tarikan tangan dan tendangan katak sudah sinkron sejauh 15 meter.',
    attendedAt: '05 Des 2026, 09:02 WIB',
    feePerSession: 85000,
    transportAllowance: 0,
    parentPhone: '6281377889900',
  },
  {
    id: 'SES-20261204-01',
    bookingCode: 'MYCA-4051',
    studentName: 'Bima Satria Nugraha',
    nickname: 'Bima',
    programName: 'Privat – 4x pertemuan',
    category: 'Privat Dewasa',
    locationName: 'Hotel Gets MT Haryono',
    courseDays: 'Jumat',
    startDate: '2026-11-20',
    courseTime: '16:30',
    sessionDay: 'Jumat',
    date: '2026-12-04',
    time: '16:30 WIB',
    meetingNumber: 3,
    totalMeetings: 4,
    status: 'Hadir',
    skillFocus: 'Water Safety & Mengapung Mandiri',
    coachNotes: 'Sudah percaya diri mengapung di kedalaman 1,5m tanpa alat bantu.',
    attendedAt: '04 Des 2026, 16:31 WIB',
    feePerSession: 100000,
    transportAllowance: 0,
    parentPhone: '6281399001122',
  },
  {
    id: 'SES-20261203-01',
    bookingCode: 'MYCA-4277',
    studentName: 'Alya Zahra',
    nickname: 'Alya',
    programName: 'Home Visit Privat – 4x pertemuan',
    category: 'Home Visit',
    locationName: 'Kedaton BSB',
    courseDays: 'Kamis',
    startDate: '2026-11-26',
    courseTime: '15:30',
    sessionDay: 'Kamis',
    date: '2026-12-03',
    time: '15:30 WIB',
    meetingNumber: 2,
    totalMeetings: 4,
    status: 'Reschedule',
    skillFocus: 'Meluncur & Keseimbangan Tubuh',
    coachNotes: 'Orang tua mengajukan jadwal ulang karena hujan lebat di area BSB.',
    feePerSession: 115000,
    transportAllowance: 25000,
    parentPhone: '6281322334455',
  },
  {
    id: 'SES-20261201-01',
    bookingCode: 'MYCA-4102',
    studentName: 'Kenzo Alvaro',
    nickname: 'Kenzo',
    programName: 'Privat – 8x pertemuan',
    category: 'Privat Anak',
    locationName: 'Mijen Lakers BSB City',
    courseDays: 'Selasa, Minggu',
    startDate: '2026-11-24',
    courseTime: '08:00',
    sessionDay: 'Selasa',
    date: '2026-12-01',
    time: '08:00 WIB',
    meetingNumber: 3,
    totalMeetings: 8,
    status: 'Hadir',
    skillFocus: 'Meluncur & Keseimbangan Tubuh',
    coachNotes: 'Meluncur lurus 8 meter dengan posisi kepala netral.',
    attendedAt: '01 Des 2026, 08:02 WIB',
    feePerSession: 85000,
    transportAllowance: 0,
    parentPhone: '6281234567890',
  },
];

export const SALARY_SLIPS: SalarySlip[] = [
  {
    id: 'SLP-2026-12',
    period: 'Desember 2026 (Berjalan)',
    monthKey: '2026-12',
    totalSessions: 4,
    sessionEarnings: 355000,
    transportTotal: 0,
    bonus: 0,
    totalAmount: 355000,
    status: 'Menunggu Pencairan',
    paidAt: 'Estimasi 05 Jan 2027',
    bankInfo: 'BCA •••• 4290',
  },
  {
    id: 'SLP-2026-11',
    period: 'November 2026',
    monthKey: '2026-11',
    totalSessions: 26,
    sessionEarnings: 2490000,
    transportTotal: 150000,
    bonus: 200000,
    totalAmount: 2840000,
    status: 'Sudah Ditransfer',
    paidAt: '05 Des 2026',
    bankInfo: 'BCA •••• 4290',
  },
  {
    id: 'SLP-2026-10',
    period: 'Oktober 2026',
    monthKey: '2026-10',
    totalSessions: 24,
    sessionEarnings: 2280000,
    transportTotal: 125000,
    bonus: 150000,
    totalAmount: 2555000,
    status: 'Sudah Ditransfer',
    paidAt: '05 Nov 2026',
    bankInfo: 'BCA •••• 4290',
  },
];

export const formatRupiah = (amount: number): string =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
