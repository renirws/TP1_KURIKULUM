export interface WsaSlide {
  id: number;
  page: number;
  pageLabel: string;
  sesi: string;
  waktu: string;
  lab: string;
  title: string;
  subtitle: string;
  totalSiswa: number;
  kelasSummary: string;
  imageUrl: string;
  downloadName: string;
}

export interface WsaStudent {
  no: number;
  name: string;
  kelas: string;
  sesi: 'Sesi 1' | 'Sesi 2' | 'Sesi 3';
  waktu: string;
  lab: string;
  page: number;
}

export const WSA_PDF_URL = '/assets/aistudio/JADWAL_UJIAN_KELAS_INDUSTRI_cdb51bcd.pdf';

export const wsaSlides: WsaSlide[] = [
  {
    id: 1,
    page: 1,
    pageLabel: 'Halaman 1 / 7',
    sesi: 'Sesi 1',
    waktu: '08.30 – 09.30 WIB',
    lab: 'LAB 1 DKV',
    title: 'Sesi 1 (08.30–09.30 WIB) • LAB 1 DKV',
    subtitle: '15 Peserta Kelas XI.MK • Ujian Kelas Industri Start Academy (WSA) TikTok Shop by Tokopedia',
    totalSiswa: 15,
    kelasSummary: 'XI.MK (15 Siswa)',
    imageUrl: '/wsa-tiktok/page-1.svg',
    downloadName: 'Jadwal-Ujian-TikTok-Shop-Hal-1-Sesi-1-Lab-1-DKV.svg',
  },
  {
    id: 2,
    page: 2,
    pageLabel: 'Halaman 2 / 7',
    sesi: 'Sesi 1',
    waktu: '08.30 – 09.30 WIB',
    lab: 'Lab 2 DKV',
    title: 'Sesi 1 (08.30–09.30 WIB) • Lab 2 DKV',
    subtitle: '15 Peserta (12 XI.MK & 3 XI.MO) • Ujian Kelas Industri Start Academy (WSA) TikTok Shop by Tokopedia',
    totalSiswa: 15,
    kelasSummary: 'XI.MK (12) & XI.MO (3)',
    imageUrl: '/wsa-tiktok/page-2.svg',
    downloadName: 'Jadwal-Ujian-TikTok-Shop-Hal-2-Sesi-1-Lab-2-DKV.svg',
  },
  {
    id: 3,
    page: 3,
    pageLabel: 'Halaman 3 / 7',
    sesi: 'Sesi 1',
    waktu: '08.30 – 09.30 WIB',
    lab: 'Lab 4 DKV',
    title: 'Sesi 1 (08.30–09.30 WIB) • Lab 4 DKV',
    subtitle: '15 Peserta Kelas XI.MO • Ujian Kelas Industri Start Academy (WSA) TikTok Shop by Tokopedia',
    totalSiswa: 15,
    kelasSummary: 'XI.MO (15 Siswa)',
    imageUrl: '/wsa-tiktok/page-3.svg',
    downloadName: 'Jadwal-Ujian-TikTok-Shop-Hal-3-Sesi-1-Lab-4-DKV.svg',
  },
  {
    id: 4,
    page: 4,
    pageLabel: 'Halaman 4 / 7',
    sesi: 'Sesi 2',
    waktu: '09.30 – 10.30 WIB',
    lab: 'Lab 1 DKV',
    title: 'Sesi 2 (09.30–10.30 WIB) • Lab 1 DKV',
    subtitle: '15 Peserta Kelas XI.MO • Ujian Kelas Industri Start Academy (WSA) TikTok Shop by Tokopedia',
    totalSiswa: 15,
    kelasSummary: 'XI.MO (15 Siswa)',
    imageUrl: '/wsa-tiktok/page-4.svg',
    downloadName: 'Jadwal-Ujian-TikTok-Shop-Hal-4-Sesi-2-Lab-1-DKV.svg',
  },
  {
    id: 5,
    page: 5,
    pageLabel: 'Halaman 5 / 7',
    sesi: 'Sesi 2',
    waktu: '09.30 – 10.30 WIB',
    lab: 'Lab 2 DKV',
    title: 'Sesi 2 (09.30–10.30 WIB) • Lab 2 DKV',
    subtitle: '15 Peserta (11 XI.TL, 3 X.DKV, 1 X.TL) • Ujian Kelas Industri Start Academy (WSA) TikTok Shop by Tokopedia',
    totalSiswa: 15,
    kelasSummary: 'XI.TL (11), X.DKV (3), X.TL (1)',
    imageUrl: '/wsa-tiktok/page-5.svg',
    downloadName: 'Jadwal-Ujian-TikTok-Shop-Hal-5-Sesi-2-Lab-2-DKV.svg',
  },
  {
    id: 6,
    page: 6,
    pageLabel: 'Halaman 6 / 7',
    sesi: 'Sesi 2',
    waktu: '09.30 – 10.30 WIB',
    lab: 'Lab 3 DKV',
    title: 'Sesi 2 (09.30–10.30 WIB) • Lab 3 DKV',
    subtitle: '15 Peserta Kelas XI.DKV • Ujian Kelas Industri Start Academy (WSA) TikTok Shop by Tokopedia',
    totalSiswa: 15,
    kelasSummary: 'XI.DKV (15 Siswa)',
    imageUrl: '/wsa-tiktok/page-6.svg',
    downloadName: 'Jadwal-Ujian-TikTok-Shop-Hal-6-Sesi-2-Lab-3-DKV.svg',
  },
  {
    id: 7,
    page: 7,
    pageLabel: 'Halaman 7 / 7',
    sesi: 'Sesi 3',
    waktu: '10.30 – 11.30 WIB',
    lab: 'Lab 1 DKV',
    title: 'Sesi 3 (10.30–11.30 WIB) • Lab 1 DKV',
    subtitle: '10 Peserta (XI.TL, X.TL, XI.DKV, XI.MO) • Ujian Kelas Industri Start Academy (WSA) TikTok Shop by Tokopedia',
    totalSiswa: 10,
    kelasSummary: 'XI.TL (3), X.TL (2), XI.DKV (4), XI.MO (1)',
    imageUrl: '/wsa-tiktok/page-7.svg',
    downloadName: 'Jadwal-Ujian-TikTok-Shop-Hal-7-Sesi-3-Lab-1-DKV.svg',
  },
];

export const wsaStudents: WsaStudent[] = [
  // Halaman 1 - Sesi 1 (08.30 - 09.30 WIB) - LAB 1 DKV
  { no: 1, name: 'Ahmad Firdiyan', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 2, name: 'Ahmad Rohman', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 3, name: 'Anggara', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 4, name: 'Athaya Ikhsan', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 5, name: 'Bayu Rizky Prasetyo', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 6, name: 'Christian Markus Johari Simangunsong', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 7, name: 'Fathir', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 8, name: 'Ferdiansyah Putra Susilo', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 9, name: 'Kanya Artha Moly', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 10, name: 'Marvel Hamonongan', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 11, name: 'Mochammad Reyvan Fachri Gunawan', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 12, name: 'Muhamad Aditya Harahap', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 13, name: 'Muhamad Davin', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 14, name: 'Muhamad Fauzaan Ramadhan', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },
  { no: 15, name: 'Muhamad Pasha', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'LAB 1 DKV', page: 1 },

  // Halaman 2 - Sesi 1 (08.30 - 09.30 WIB) - Lab 2 DKV
  { no: 1, name: 'Muhammad Aulya Dhuhan Fazhri', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 2, name: 'Muhammad Syawaluddin Nurfadillah', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 3, name: 'Naufal Daffa Tanrysau', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 4, name: 'Naufal Rafif Akmal', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 5, name: 'Neville Oktavianus Pollo', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 6, name: 'Rafa Bintang Pratama', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 7, name: 'Rafka Fabriansyah Putra', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 8, name: 'Ramadan Akbar', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 9, name: 'Reyhan Virgiansyah', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 10, name: 'Setiawan', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 11, name: 'Vicky Putra Al Fauji', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 12, name: 'Yudhi Ocktavian', kelas: 'XI.MK', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 13, name: 'Achmad Galih Al Maghzumy', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 14, name: 'Ahmad Al-Fajri', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },
  { no: 15, name: 'Ahmad Saputra Pratama Priyono', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 2 DKV', page: 2 },

  // Halaman 3 - Sesi 1 (08.30 - 09.30 WIB) - Lab 4 DKV
  { no: 1, name: 'Alfian Akbaruddin', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 2, name: 'Arif Rahman Hakim', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 3, name: 'Arifin Ilham', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 4, name: 'Azka Ardiansyah', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 5, name: 'Balkan Hardiyansyach', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 6, name: 'Bayu Tirta Maulana', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 7, name: 'Dalvin Oktavian Zulisman', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 8, name: 'Darrell Akmal Zahwan', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 9, name: 'Fachrel Hardiansyah', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 10, name: 'Fahri Eka Gunawan', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 11, name: 'Farhan Putra Ramadhan', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 12, name: 'Fathan Nugroho', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 13, name: 'Galang Ramadhan', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 14, name: 'Jatmiko Dwi Hestian', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },
  { no: 15, name: 'Junico Bintang', kelas: 'XI.MO', sesi: 'Sesi 1', waktu: '08.30 - 09.30 WIB', lab: 'Lab 4 DKV', page: 3 },

  // Halaman 4 - Sesi 2 (09.30 - 10.30 WIB) - Lab 1 DKV
  { no: 1, name: 'Lingga Mahardika', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 2, name: 'Mugiono Putra Hartanto', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 3, name: 'Muhamad Adrian Al Basri', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 4, name: 'Muhammad Farrel Mahardika', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 5, name: 'Muhammad Khaerul Azzam', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 6, name: 'Muhammad Raehan Adhidtio', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 7, name: 'Muhammad Rifael Herdyansyah', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 8, name: 'Muhammad Rizky Apriansyah', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 9, name: 'Raka Mairino Liantara', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 10, name: 'Rivai Ramdhani', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 11, name: 'Suhro Ardi', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 12, name: 'Tio Aditya Soraya', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 13, name: 'Wahyu Trisnawan', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 14, name: 'Muhamad Raka Al Hakim', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },
  { no: 15, name: 'Yansen Albert Janico', kelas: 'XI.MO', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 1 DKV', page: 4 },

  // Halaman 5 - Sesi 2 (09.30 - 10.30 WIB) - Lab 2 DKV
  { no: 1, name: 'Adli Novendri Pratama', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 2, name: 'Adly Faizi', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 3, name: 'Dhafa Radhityansyah', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 4, name: 'Fachri Aulia Azra', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 5, name: 'Firjatullah Pratama', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 6, name: 'Hekmayar Syah Masood', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 7, name: 'Mohammad Bilal Subiakto', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 8, name: 'Muhammad Ichwan Raditiya', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 9, name: 'Muhammad Raihan', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 10, name: 'Rafly Sutrista', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 11, name: 'Yudika Ramadhan', kelas: 'XI.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 12, name: 'Odiravama Purnamada', kelas: 'X.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 13, name: 'Fadli Maulana', kelas: 'X.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 14, name: 'Gilang Adriansyah', kelas: 'X.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },
  { no: 15, name: 'M. Diego Raphael Milito', kelas: 'X.TL', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 2 DKV', page: 5 },

  // Halaman 6 - Sesi 2 (09.30 - 10.30 WIB) - Lab 3 DKV
  { no: 1, name: 'Aditya Bintang Fadillah', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 2, name: 'Alif Hidayah Tullah', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 3, name: 'Alif Naufal Setiadi', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 4, name: 'Andri Simbolon', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 5, name: 'Andrian Pratama', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 6, name: 'Bryan Pratama Maafi', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 7, name: 'Fattan Rizqi Sondakh', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 8, name: 'Kevin Aprilio', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 9, name: 'Latandre', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 10, name: 'Muh Akbar Sumadi', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 11, name: 'Muhamad Revan Ramadhan', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 12, name: 'Muhammad Raffan Adliansyah', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 13, name: 'Mustari Ahmad', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 14, name: 'Yigal Nadzir Hamid', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },
  { no: 15, name: 'Mukti Andika Hamzah', kelas: 'XI.DKV', sesi: 'Sesi 2', waktu: '09.30 - 10.30 WIB', lab: 'Lab 3 DKV', page: 6 },

  // Halaman 7 - Sesi 3 (10.30 - 11.30 WIB) - Lab 1 DKV
  { no: 1, name: 'SYIFA AULIA AZ ZAHRA', kelas: 'XI.TL', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
  { no: 2, name: 'NAZWA PEBRIYANTI', kelas: 'XI.TL', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
  { no: 3, name: 'NIKITA RIANA', kelas: 'XI.TL', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
  { no: 4, name: 'Siti Nur Aisyah', kelas: 'X.TL', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
  { no: 5, name: 'Adinda Melani Putri', kelas: 'X.TL', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
  { no: 6, name: 'Aira Putri', kelas: 'XI.DKV', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
  { no: 7, name: 'Aurel Cahya Diningrum', kelas: 'XI.DKV', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
  { no: 8, name: 'Difah Usdiansyah', kelas: 'XI.DKV', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
  { no: 9, name: 'Mersi', kelas: 'XI.DKV', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
  { no: 10, name: 'Kevin Putra Pratama Jumastan', kelas: 'XI.MO', sesi: 'Sesi 3', waktu: '10.30 - 11.30 WIB', lab: 'Lab 1 DKV', page: 7 },
];
