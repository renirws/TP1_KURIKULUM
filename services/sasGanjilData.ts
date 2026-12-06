export interface SasClassScheduleEntry {
  kelas: string;
  mapelCode: string;
  pengawasCode: string;
}

export interface SasSessionSlot {
  jam: number;
  waktu: string;
  entries: SasClassScheduleEntry[];
}

export interface SasDaySchedule {
  id: string;
  hari: string;
  labelHari: string;
  tanggal: string;
  istirahat: string;
  slots: SasSessionSlot[];
}

export interface SasPengawasItem {
  code: string;
  name: string;
}

export interface SasMapelItem {
  code: string;
  name: string;
}

export interface SasAttachmentSlide {
  id: string;
  pageLabel: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  downloadName: string;
}

export interface SasPanduanSlide {
  id: string;
  page: number;
  pageLabel: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  downloadName: string;
}

export const SAS_PANDUAN_PDF_URL =
  '/assets/aistudio/PANDUAN_UJIAN_PAS_2026_UNTUK_SISWA_fd4c4a1a.pdf';

export const SAS_ANDROID_APK_DRIVE_URL =
  'https://drive.google.com/drive/folders/1vUnu-HVbKBp51z3VISD4EjbkyxNGcDzp';

export const sasPanduanSlides: SasPanduanSlide[] = [
  {
    id: 'panduan-hal-1',
    page: 1,
    pageLabel: 'Hal. 1 / 7',
    shortLabel: 'Sampul & Portal',
    title: 'Sampul Panduan Ujian PAS Berbasis Aplikasi (7–11 Des 2026)',
    subtitle: 'Tampilan awal Pemeriksaan Keamanan Perangkat & Persetujuan Tata Tertib',
    imageUrl: '/sas-panduan/page-1.jpg',
    downloadName: 'Panduan-Ujian-SAS-Ganjil-2026-Hal-1-Sampul.jpg',
  },
  {
    id: 'panduan-hal-2',
    page: 2,
    pageLabel: 'Hal. 2 / 7',
    shortLabel: 'Unduh APK / iOS',
    title: 'Cara Mendownload Aplikasi Ujian (Android & iPhone)',
    subtitle: 'Android via Google Drive (SMK TP1 Exambrowser) & iOS via App Store (SafeExamBrowser)',
    imageUrl: '/sas-panduan/page-2.jpg',
    downloadName: 'Panduan-Ujian-SAS-Ganjil-2026-Hal-2-Download-Aplikasi.jpg',
  },
  {
    id: 'panduan-hal-3',
    page: 3,
    pageLabel: 'Hal. 3 / 7',
    shortLabel: 'Peringatan & Bantuan',
    title: 'Peringatan Sebelum Membuka Aplikasi & Kontak Teknis',
    subtitle: 'Baterai >70%, matikan Mode Baca, penanganan Layar Merah & kontak teknisi',
    imageUrl: '/sas-panduan/page-3.jpg',
    downloadName: 'Panduan-Ujian-SAS-Ganjil-2026-Hal-3-Peringatan.jpg',
  },
  {
    id: 'panduan-hal-4',
    page: 4,
    pageLabel: 'Hal. 4 / 7',
    shortLabel: 'Mulai Ujian',
    title: 'Cara Memulai Ujian (Android Exambrowser & iPhone Barcode)',
    subtitle: 'Langkah klik Mulai Ujian di Android atau Scan Barcode di SafeExamBrowser iOS',
    imageUrl: '/sas-panduan/page-4.jpg',
    downloadName: 'Panduan-Ujian-SAS-Ganjil-2026-Hal-4-Mulai-Ujian.jpg',
  },
  {
    id: 'panduan-hal-5',
    page: 5,
    pageLabel: 'Hal. 5 / 7',
    shortLabel: 'Login & Kendala',
    title: 'Cara Login & Solusi Kendala (Akun Diblokir / Mode Lobby)',
    subtitle: 'Gunakan No. Ujian & Password pada Kartu Login Peserta + solusi 2 kendala umum',
    imageUrl: '/sas-panduan/page-5.jpg',
    downloadName: 'Panduan-Ujian-SAS-Ganjil-2026-Hal-5-Login-Kendala.jpg',
  },
  {
    id: 'panduan-hal-6',
    page: 6,
    pageLabel: 'Hal. 6 / 7',
    shortLabel: 'Tata Tertib (9 Poin)',
    title: 'Tata Tertib Pelaksanaan Ujian (Wajib Aplikasi + LJK • 90 Menit)',
    subtitle: '9 aturan resmi pengerjaan soal di aplikasi & LJK serta izin keluar pengawas',
    imageUrl: '/sas-panduan/page-6.jpg',
    downloadName: 'Panduan-Ujian-SAS-Ganjil-2026-Hal-6-Tata-Tertib.jpg',
  },
  {
    id: 'panduan-hal-7',
    page: 7,
    pageLabel: 'Hal. 7 / 7',
    shortLabel: 'Penutup',
    title: 'Penutup — Selamat Mengerjakan Ujian PAS/SAS Ganjil 2026',
    subtitle: 'Silakan ajukan pertanyaan kepada pengawas ruang atau panitia bila ada kendala',
    imageUrl: '/sas-panduan/page-7.jpg',
    downloadName: 'Panduan-Ujian-SAS-Ganjil-2026-Hal-7-Penutup.jpg',
  },
];

export const SAS_CLASSES = [
  'X-DKV-1',
  'X-MK-1',
  'X-MO-1',
  'X-MO-2',
  'X-TL-1',
  'XI-DKV-1',
  'XI-MK-1',
  'XI-MO-1',
  'XI-TL-1',
  'XII-DKV-1',
  'XII-MK-1',
  'XII-MO-1',
  'XII-TL-1',
] as const;

export const SAS_JADWAL_HAL1_PDF_URL =
  '/assets/aistudio/matpel_3a3f678b.pdf';

export const sasAttachments: SasAttachmentSlide[] = [
  {
    id: 'sas-hal-1',
    pageLabel: 'Halaman 1 dari 2',
    title: 'Jadwal Pengawas & Mata Pelajaran SAS Ganjil Kls X – XII (7 – 11 Des 2026)',
    subtitle: 'Jadwal Harian Senin 07/12/2026 s.d. Jumat 11/12/2026 • 13 Kelas (X–XII) • Jam 1–4 Lengkap',
    imageUrl: '/sas-panduan/jadwal-sas-hal-1-rev.jpg',
    downloadName: 'JADWAL_SAS_GANJIL_2026_2027_HAL_1_SMK_TANJUNG_PRIOK_1.jpg',
  },
  {
    id: 'sas-hal-2',
    pageLabel: 'Halaman 2 dari 2',
    title: 'Daftar Kode Pengawas (22 Guru) & Kode Mata Pelajaran (79 Mapel)',
    subtitle: 'Lampiran Resmi Asesmen SAS Kls X – XII SMK Tanjung Priok 1 • Semester Ganjil TP. 2026-2027',
    imageUrl: '/assets/aistudio/JADWAL_PENGAWAS_SAS_KLS_X_-_XII_SMK_TANJUNG_PRIOK_1_-_TP._2026_2027_page-0002_d71ebf5d.jpg',
    downloadName: 'DAFTAR_KODE_PENGAWAS_MAPEL_SAS_GANJIL_2026_2027_HAL_2_SMK_TANJUNG_PRIOK_1.jpg',
  },
];

export const sasPengawasList: SasPengawasItem[] = [
  { code: '01', name: 'ABAS BASUKI S.Pd' },
  { code: '02', name: 'Agus Bachtiar, S.Pd' },
  { code: '03', name: 'Anggi Arini Widiyastuti, S.Kom' },
  { code: '04', name: 'ANNIKE K ST' },
  { code: '05', name: 'Azrichan S.Si' },
  { code: '06', name: 'CHASHIELDA ULUM AL DHIEN, ST' },
  { code: '07', name: 'CITRA INDRAWATI, S.Pd' },
  { code: '08', name: 'Danang Wisudhana, ST' },
  { code: '09', name: 'DANIEL SAARANI S.Ds' },
  { code: '10', name: 'DEWI FITRIANI SE' },
  { code: '11', name: 'DIMAS ARIANTO SE' },
  { code: '12', name: 'EVRI SANDHA' },
  { code: '13', name: 'FEBY PURNAMA S.Pd' },
  { code: '14', name: 'HUSAIN' },
  { code: '15', name: 'Iman Suryana, SE' },
  { code: '16', name: 'ISTI NURFIDA, S.Pd' },
  { code: '17', name: 'KHAIRUDDIN ARIF, ST' },
  { code: '18', name: 'KHOLID AFIFUDIN S.Pd' },
  { code: '19', name: 'M. ARIF, S.Kom' },
  { code: '20', name: 'N. ERNI KUSTINI, S.Pdi' },
  { code: '21', name: 'Tias Hadaning, S.Pd' },
  { code: '22', name: 'TRIANA SUSANA S.Pd' },
];

export const sasMapelList: SasMapelItem[] = [
  { code: '01', name: 'All Lesson -Rayon' },
  { code: '02', name: 'KODING & AI' },
  { code: '03', name: 'PENDIDIKAN PANCASILA' },
  { code: '04', name: 'BAHASA INDONESIA' },
  { code: '05', name: 'PENJASORKES' },
  { code: '06', name: 'SEJARAH INDONESIA' },
  { code: '07', name: 'SENI(musik,rupa,teater,tari)' },
  { code: '08', name: 'Agama' },
  { code: '09', name: 'AGAMA' },
  { code: '10', name: 'PKN' },
  { code: '11', name: 'BAHASA INDONESIA' },
  { code: '12', name: 'PENJASORKES' },
  { code: '13', name: 'SEJARAH INDONESIA' },
  { code: '14', name: 'AGAMA' },
  { code: '15', name: 'PKN' },
  { code: '16', name: 'BAHASA INDONESIA' },
  { code: '17', name: 'MATEMATIKA' },
  { code: '18', name: 'BAHASA INGGRIS' },
  { code: '19', name: 'INFORMATIKA' },
  { code: '20', name: 'IPAS' },
  { code: '21', name: 'MATEMATIKA' },
  { code: '22', name: 'BAHASA INGGRIS' },
  { code: '23', name: 'MATEMATIKA' },
  { code: '24', name: 'BAHASA INGGRIS' },
  { code: '25', name: 'Dasar Desain Komunikasi Visual' },
  { code: '26', name: 'Sketsa Ilustrasi' },
  { code: '27', name: 'Typography' },
  { code: '28', name: 'Dasar Fotografi' },
  { code: '29', name: 'Komputer Grafis' },
  { code: '30', name: 'DESAIN GRAFIS PERCETAKAN' },
  { code: '31', name: 'ANIMASI' },
  { code: '32', name: 'AUDIO VIDEO' },
  { code: '33', name: 'DESAIN GRAFIS Publikasi' },
  { code: '34', name: 'Motion Grafik' },
  { code: '35', name: 'AUDIO VIDEO' },
  { code: '36', name: 'Gambar Teknik (TKRO)' },
  { code: '37', name: 'Pekerjaan Dasar Otomotif' },
  { code: '38', name: 'Dasar - Dasar Teknik Otomotif' },
  { code: '39', name: 'Bisnis & Wirausaha Otomotif' },
  { code: '40', name: 'SISTEM ENGINE TKRO' },
  { code: '41', name: 'SISTEM ELECTRICAL TKRO' },
  { code: '42', name: 'SISTEM CHASIS & PEMINDAHAN DAYA TKRO' },
  { code: '43', name: 'SISTEM ENGINE TKRO' },
  { code: '44', name: 'SISTEM ELECTRICAL TKRO' },
  { code: '45', name: 'SISTEM CHASIS & PEMINDAHAN DAYA TKRO' },
  { code: '46', name: 'Gambar Teknik (MK)' },
  { code: '47', name: 'Pengetahuan Dasar Perkapalan' },
  { code: '48', name: 'Pekerjaan dasar teknik' },
  { code: '49', name: 'PEKERJAAN PELAT DAN SISTIM PEMIPAAN KAPAL' },
  { code: '50', name: 'ELEMEN MESIN DAN PENGGERAK KAPAL' },
  { code: '51', name: 'PEKERJAAN MESIN PERKAKAS' },
  { code: '52', name: 'ELEMEN MESIN DAN PENGGERAK KAPAL' },
  { code: '53', name: 'PEKERJAAN MESIN PERKAKAS' },
  { code: '54', name: 'PEKERJAAN MESIN FLUIDA' },
  { code: '55', name: 'Dasar - dasar Logistik' },
  { code: '56', name: 'Material Handling Equipment' },
  { code: '57', name: 'Pengelolaan Gudang & K3LH' },
  { code: '58', name: 'Aktivitas Pergudangan' },
  { code: '59', name: 'Pengemasan Barang' },
  { code: '60', name: 'Perdagangan Internasional' },
  { code: '61', name: 'TEKNIK PENGIRIMAN BARANG' },
  { code: '62', name: 'Sistem Informasi Logistik' },
  { code: '63', name: 'Sistem Pengadaan' },
  { code: '64', name: 'KEJURUAN X DKV - Soal rayon' },
  { code: '65', name: 'KEJURUAN X TKRO- Soal rayon' },
  { code: '66', name: 'KEJURUAN X TL- Soal rayon' },
  { code: '67', name: 'KEJURUAN XI DKV - Soal rayon' },
  { code: '68', name: 'KEJURUAN XI TKRO- Soal rayon' },
  { code: '69', name: 'KEJURUAN XI TL- Soal rayon' },
  { code: '70', name: 'KEJURUAN XII DKV - Soal rayon' },
  { code: '71', name: 'KEJURUAN XII TKRO- Soal rayon' },
  { code: '72', name: 'KEJURUAN XII TL- Soal rayon' },
  { code: '73', name: 'MAPEL MULOK : seni kriya' },
  { code: '74', name: 'MUATAN LOKAL ( MULOK ) seni kriya' },
  { code: '75', name: 'Kreatifitas, Inovasi & KWH' },
  { code: '76', name: 'Kreatifitas , Inovasi dan KWH' },
  { code: '77', name: 'MAPEL MULOK : Pengembangan Produk Kreatif Budaya Lokal' },
  { code: '78', name: 'MAPEL PILIHAN' },
  { code: '79', name: 'MAPEL PILIHAN' },
];

const buildEntries = (mapels: string[], pengawas: string[]): SasClassScheduleEntry[] =>
  SAS_CLASSES.map((kelas, idx) => ({
    kelas,
    mapelCode: mapels[idx] || '-',
    pengawasCode: pengawas[idx] || '-',
  }));

export const sasDaySchedules: SasDaySchedule[] = [
  {
    id: 'senin',
    hari: 'SENIN',
    labelHari: 'Hari 1',
    tanggal: '07/12/2026',
    istirahat: '10:00 - 10:15 WIB',
    slots: [
      {
        jam: 1,
        waktu: '07:00 - 08:30',
        entries: buildEntries(
          ['08', '08', '08', '08', '08', '09', '09', '09', '09', '14', '14', '14', '14'],
          ['03', '13', '01', '07', '22', '16', '04', '12', '20', '09', '11', '18', '10']
        ),
      },
      {
        jam: 2,
        waktu: '08:30 - 10:00',
        entries: buildEntries(
          ['03', '03', '03', '03', '03', '10', '10', '10', '10', '15', '15', '15', '15'],
          ['03', '13', '01', '07', '22', '16', '04', '12', '20', '09', '11', '18', '10']
        ),
      },
      {
        jam: 3,
        waktu: '10:30 - 12:00',
        entries: buildEntries(
          ['04', '04', '04', '04', '04', '11', '11', '11', '11', '16', '16', '16', '16'],
          ['13', '01', '07', '22', '03', '04', '12', '20', '09', '11', '18', '10', '16']
        ),
      },
    ],
  },
  {
    id: 'selasa',
    hari: 'SELASA',
    labelHari: 'Hari 2',
    tanggal: '08/12/2026',
    istirahat: '10:00 - 10:15 WIB',
    slots: [
      {
        jam: 1,
        waktu: '07:00 - 08:30',
        entries: buildEntries(
          ['17', '17', '17', '17', '17', '21', '21', '21', '21', '23', '23', '23', '23'],
          ['14', '22', '17', '05', '21', '07', '18', '08', '09', '10', '11', '12', '20']
        ),
      },
      {
        jam: 2,
        waktu: '08:30 - 10:00',
        entries: buildEntries(
          ['06', '06', '06', '06', '06', '13', '13', '13', '13', '24', '24', '24', '24'],
          ['14', '22', '17', '05', '21', '07', '18', '08', '09', '10', '11', '12', '20']
        ),
      },
      {
        jam: 3,
        waktu: '10:30 - 12:00',
        entries: buildEntries(
          ['18', '18', '18', '18', '18', '22', '22', '22', '22', '74', '74', '74', '74'],
          ['22', '17', '05', '21', '14', '18', '08', '09', '07', '11', '10', '20', '12']
        ),
      },
    ],
  },
  {
    id: 'rabu',
    hari: 'RABU',
    labelHari: 'Hari 3',
    tanggal: '09/12/2026',
    istirahat: '10:00 - 10:15 WIB',
    slots: [
      {
        jam: 1,
        waktu: '07:00 - 08:30',
        entries: buildEntries(
          ['07', '07', '07', '07', '07', '12', '12', '12', '12', '79', '79', '79', '79'],
          ['13', '03', '19', '14', '22', '20', '16', '10', '18', '09', '04', '17', '07']
        ),
      },
      {
        jam: 2,
        waktu: '08:30 - 10:00',
        entries: buildEntries(
          ['05', '05', '05', '05', '05', '-', '-', '-', '-', '70', '52', '71', '72'],
          ['13', '03', '19', '14', '22', '-', '-', '-', '-', '09', '04', '17', '07']
        ),
      },
      {
        jam: 3,
        waktu: '10:30 - 12:00',
        entries: buildEntries(
          ['19', '19', '19', '19', '19', '73', '73', '73', '73', '76', '76', '76', '76'],
          ['03', '13', '14', '19', '20', '22', '18', '16', '10', '17', '07', '09', '04']
        ),
      },
    ],
  },
  {
    id: 'kamis',
    hari: 'KAMIS',
    labelHari: 'Hari 4',
    tanggal: '10/12/2026',
    istirahat: '10:00 - 10:15 WIB',
    slots: [
      {
        jam: 1,
        waktu: '07:00 - 08:30',
        entries: buildEntries(
          ['20', '20', '20', '20', '20', '78', '78', '78', '78', '-', '53', '-', '-'],
          ['02', '08', '04', '21', '11', '12', '16', '19', '01', '-', '17', '-', '-']
        ),
      },
      {
        jam: 2,
        waktu: '08:30 - 10:00',
        entries: buildEntries(
          ['64', '48', '65', '65', '66', '75', '75', '75', '75', '-', '54', '-', '-'],
          ['02', '08', '04', '21', '11', '12', '16', '19', '01', '-', '17', '-', '-']
        ),
      },
      {
        jam: 3,
        waktu: '10:30 - 12:00',
        entries: buildEntries(
          ['77', '77', '77', '77', '77', '67', '49', '68', '69', '-', '-', '-', '-'],
          ['08', '02', '21', '11', '12', '04', '19', '01', '16', '-', '-', '-', '-']
        ),
      },
    ],
  },
  {
    id: 'jumat',
    hari: 'JUMAT',
    labelHari: 'Hari 5',
    tanggal: '11/12/2026',
    istirahat: '10:00 - 10:15 WIB',
    slots: [
      {
        jam: 1,
        waktu: '07:00 - 08:30',
        entries: buildEntries(
          ['02', '02', '02', '02', '02', '-', '50', '-', '-', '-', '-', '-', '-'],
          ['19', '13', '17', '02', '03', '-', '01', '-', '-', '-', '-', '-', '-']
        ),
      },
      {
        jam: 2,
        waktu: '08:30 - 10:00',
        entries: buildEntries(
          ['-', '48', '-', '-', '-', '-', '51', '-', '-', '-', '-', '-', '-'],
          ['-', '13', '-', '-', '-', '-', '01', '-', '-', '-', '-', '-', '-']
        ),
      },
      {
        jam: 3,
        waktu: '10:30 - 12:00',
        entries: buildEntries(
          ['-', '46', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-'],
          ['-', '13', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-']
        ),
      },
    ],
  },
];

export const getSasMapelName = (code: string): string => {
  if (!code || code === '-') return '-';
  return sasMapelList.find((m) => m.code === code)?.name || `Kode ${code}`;
};

export const getSasPengawasName = (code: string): string => {
  if (!code || code === '-') return '-';
  return sasPengawasList.find((p) => p.code === code)?.name || `Pengawas ${code}`;
};
