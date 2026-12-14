import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  BookOpen, 
  Calendar, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  Compass, 
  ExternalLink, 
  GraduationCap, 
  Mail, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Sparkles, 
  Users, 
  Wrench, 
  Anchor, 
  Tv, 
  Truck,
  ArrowRight,
  CheckCircle2,
  FileText,
  CreditCard,
  MessageSquare,
  Search,
  Star,
  TrendingUp,
  Shield,
  Zap,
  Check,
  Globe,
  Database,
  Layers,
  Smartphone,
  Download,
  Share2
} from 'lucide-react';
import { SEO } from '../components/SEO';

const Home: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeMajorTab, setActiveMajorTab] = useState<'tpk' | 'tkro' | 'dkv' | 'mlog'>('tpk');
  const [quickSearch, setQuickSearch] = useState<string>('');

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // SEO-friendly Interactive Quick Navigation Shortcuts
  const quickShortcuts = [
    { 
      title: "Pasang APK Resmi Kurikulum TP1", 
      category: "Aplikasi Mobile APK", 
      icon: <Smartphone className="w-6 h-6 text-indigo-600" />, 
      link: "#unduh-apk", 
      desc: "Unduh dan pasang aplikasi mobile APK resmi di HP Android & iOS. Ringan (< 5MB), cepat, akses offline jadwal guru & siswa.", 
      keywords: "apk smk tanjung priok 1 download unduh pasang aplikasi android hp smartphone pwa web app resmi gratis" 
    },
    { title: "Unggah Format Nilai Rapot TA 2026/2027", category: "Unduh & Unggah Berkas", icon: <FileText className="w-6 h-6 text-emerald-600" />, link: "/berkas#unggah-format-nilai-rapot", desc: "Akses cepat portal kurikulum.smktanjungpriok1.sch.id untuk unggah format nilai rapot TA 2026/2027 langsung dari HP.", keywords: "unggah format nilai rapot rapor ta 2026 2027 kurikulum smktanjungpriok1 sch id berkas unduh guru wali kelas mobile" },
    { title: "Panduan Ujian & Jadwal SAS Ganjil (7–11 Des)", category: "Asesmen Semester Ganjil", icon: <FileText className="w-6 h-6 text-amber-600" />, link: "/warta#sas-ganjil", desc: "Panduan Ujian Online (SMK TP1 Exambrowser & SafeExamBrowser), tata tertib 90 menit + LJK, serta jadwal Kelas X–XII.", keywords: "sas sumatif akhir semester ganjil 7 11 desember 2026 panduan ujian online exambrowser safeexambrowser ljk jadwal pengawas mapel" },
    { title: "Ujian TikTok Shop by Tokopedia (4 Des)", category: "Kelas Industri WSA", icon: <FileText className="w-6 h-6 text-pink-600" />, link: "/warta#wsa-tiktok", desc: "Jadwal Ujian Kelas Industri Start Academy (WSA) Jumat, 4 Desember 2026: 3 Sesi, Lab 1–4 DKV (100 Siswa).", keywords: "tiktok shop tokopedia start academy wsa kelas industri ujian 4 desember 2026 lab dkv jadwal" },
    { title: "Formulir Ajuan SK Aktif Mengajar", category: "Layanan Guru", icon: <FileText className="w-6 h-6 text-emerald-600" />, link: "/guru#ajuan-sk", desc: "Formulir online resmi ajuan SK Aktif Mengajar TA 2026/2027 untuk sertifikasi & kedinasan. Kompatibel dibuka di smartphone.", keywords: "sk aktif mengajar formulir ajuan sk guru permohonan surat keputusan tunjangan sertifikasi nuptk mobile smartphone hp" },
    { title: "Katalog Buku Kemendikdasmen RI", category: "Buku & Kurikulum", icon: <BookOpen className="w-6 h-6 text-teal-600" />, link: "/warta#katalog-buku", desc: "Akses dan unduh gratis ribuan Buku Teks Utama Kurikulum Merdeka Kemendikdasmen RI resmi untuk siswa & guru SMK.", keywords: "katalog buku kemendikdasmen kurikulum merdeka buku teks siswa modul panduan guru unduh pdf resmi kemdikbud" },
    { title: "Portal Siswa & Jadwal KBM", category: "Layanan Siswa", icon: <Calendar className="w-6 h-6 text-emerald-600" />, link: "/siswa", desc: "Akses lembar jadwal pelajaran resmi Kelas X, XI, XII & agenda TKA serta direktori bimbingan & penempatan Prakerin.", keywords: "jadwal kbm pelajaran prakerin pkl bimbingan siswa kelas x xi xii kalender akademik dokumen" },
    { title: "Jadwal Pelajaran KOSP & JP", category: "Kurikulum Merdeka", icon: <BookOpen className="w-6 h-6 text-blue-600" />, link: "/kurikulum", desc: "Unduh struktur kurikulum, alokasi jam pelajaran (JP), dan jadwal pembelajaran aktif untuk semua kelas.", keywords: "jadwal pelajaran kosp kurikulum merdeka jam jp unduh dokumen guru jadwal aktif" },
    { title: "LSP-P1 Lisensi BNSP", category: "Sertifikasi Profesi", icon: <ShieldCheck className="w-6 h-6 text-amber-600" />, link: "https://lspsmktanjungpriok1.netlify.app/", desc: "Uji kompetensi keahlian bersertifikat Garuda Emas BNSP untuk jaminan daya saing tinggi di industri.", keywords: "lsp bnsp sertifikasi profesi kompetensi garuda emas ujian lisensi nasional" },
    { title: "Modul Generator PPM Guru", category: "Layanan Guru", icon: <FileText className="w-6 h-6 text-purple-600" />, link: "https://sites.google.com/view/modulgeneratesmktp1/moodul-generator", desc: "Akses dan generate modul ajar interaktif sesuai standar pemodelan pembelajaran bagi guru vokasi.", keywords: "modul generator ppm guru ajar mengajar administrasi perangkat mengajar rpp" },
    { title: "Bimbingan & Jurnal PKL Prakerin", category: "Kemitraan Industri", icon: <Compass className="w-6 h-6 text-cyan-600" />, link: "/prakerin", desc: "Panduan penyusunan laporan, jadwal bimbingan, dan info magang di PT Dok Kodja Bahari & Astra.", keywords: "pkl prakerin magang industri dok kodja bahari astra jurnal laporan lisan bimbingan" },
    { title: "Pendaftaran Siswa Baru (SPMB 2027/2028)", category: "SPMB Online", icon: <GraduationCap className="w-6 h-6 text-red-600" />, link: "https://smktanjungpriok1.sch.id", desc: "Gelombang 1: 1 Desember 2026 s/d 28 Februari 2028 secara online di smktanjungpriok1.sch.id dan ikuti tes minat bakat.", keywords: "ppdb spmb daftar baru siswa 2027 2028 gelombang 1 desember februari tes minat bakat online masuk pendaftaran seleksi" },
    { title: "Portfolio Teaching Factory (PriokArt)", category: "Unit Produksi", icon: <Tv className="w-6 h-6 text-pink-600" />, link: "https://www.priokart.my.id", desc: "Eksplorasi karya desain grafis, fotografi industri, dan videografi komersial karya siswa DKV.", keywords: "priokart tefa teaching factory dkv multimedia desain grafis foto video produksi" }
  ];

  const filteredShortcuts = quickShortcuts.filter(item => 
    quickSearch === '' || 
    item.title.toLowerCase().includes(quickSearch.toLowerCase()) || 
    item.desc.toLowerCase().includes(quickSearch.toLowerCase()) || 
    item.keywords.toLowerCase().includes(quickSearch.toLowerCase()) ||
    item.category.toLowerCase().includes(quickSearch.toLowerCase())
  );


  // SEO-friendly FAQ Data to capture target search queries
  const faqData = [
    {
      question: "Bagaimana cara mengakses jadwal pelajaran KBM dan direktori bimbingan Prakerin?",
      answer: "Siswa dan orang tua dapat mengakses jadwal pelajaran resmi Kelas X, XI, XII & Simulasi TKA serta direktori 14 halaman pembimbing dan lokasi Prakerin secara langsung melalui menu Siswa di website ini dengan fitur penampil interaktif, zoom, cetak, dan unduh dokumen resolusi tinggi."
    },
    {
      question: "Apa saja Program Keahlian / Jurusan unggulan di SMK Tanjung Priok 1?",
      answer: "Kami menyelenggarakan 4 konsentrasi keahlian berstandar industri nasional: Teknik Pemesinan Kapal (TPK), Teknik Kendaraan Ringan Otomotif (TKRO) yang bermitra dengan industri otomotif resmi, Desain Komunikasi Visual (DKV) dengan unit produksi PriokArt, serta Teknik Logistik (TL) untuk manajemen supply chain dan pergudangan modern."
    },
    {
      question: "Di mana lokasi kampus fisik SMK Tanjung Priok 1 Jakarta Utara?",
      answer: "Kampus kami berlokasi strategis di Jl. Mangga No.3, Lagoa, Koja, Jakarta Utara, DKI Jakarta (Kode Pos: 14270). Anda dapat melihat rute navigasi dan peta interaktif langsung di bagian bawah halaman beranda website ini."
    },
    {
      question: "Bagaimana sistem sertifikasi kompetensi keahlian bagi siswa?",
      answer: "Setiap siswa SMK Tanjung Priok 1 diuji langsung melalui Lembaga Sertifikasi Profesi Pihak Pertama (LSP-P1) berlisensi BNSP. Kelulusan siswa diakui secara nasional dengan diperolehnya Sertifikat Garuda Emas yang menjamin daya saing tinggi di pasar kerja internasional."
    },
    {
      question: "Bagaimana alur pendaftaran siswa baru (SPMB) tahun pelajaran 2027/2028?",
      answer: "Seleksi Penerimaan Murid Baru (SPMB) 2027/2028 Gelombang 1 dibuka mulai 1 Desember 2026 s/d 28 Februari 2028 secara online melalui portal resmi https://smktanjungpriok1.sch.id. Calon siswa juga diwajibkan mengikuti rangkaian Tes Minat Bakat online di tautan resmi kami untuk penyesuaian profil kompetensi jurusan pilihan."
    },
    {
      question: "Bagaimana cara Dewan Guru mengajukan permohonan SK Aktif Mengajar secara online lewat smartphone?",
      answer: "Bapak/Ibu Dewan Guru SMK Tanjung Priok 1 dapat mengajukan permohonan penerbitan SK Aktif Mengajar TA 2026/2027 secara langsung melalui ponsel pintar di tautan resmi https://forms.gle/3KAELyz4A8KMXsDR6 atau lewat menu Portal Guru. Cukup mengisi biodata nama lengkap, NIP/NUPTK/NPK, mata pelajaran diampu, jumlah jam mengajar, dan keperluan berkas (sertifikasi guru, rekening bank, pengurusan NUPTK, atau dinas). Berkas akan diproses dan diterbitkan tim kurikulum dalam 1-2 hari kerja."
    },
    {
      question: "Kapan jadwal Ujian Kelas Industri TikTok Shop by Tokopedia dan SAS Ganjil TA 2026/2027?",
      answer: "Ujian Berbasis Komputer Kelas Industri Start Academy (WSA) – TikTok Shop by Tokopedia dilaksanakan pada hari Jumat, 4 Desember 2026 dalam 3 Sesi (08.30–11.30 WIB) di Lab 1–4 DKV untuk 100 siswa Kelas X & XI. Selanjutnya, Sumatif Akhir Semester (SAS) Ganjil TA 2026/2027 berlangsung pada 7–11 Desember 2026 untuk Kelas X–XII. Seluruh jadwal slide slider zoomable, pencarian nama peserta, dan PDF resmi dapat diakses langsung di menu Warta."
    }
  ];

  // Majors Details for rich SEO content
  const majorsInfo = {
    tpk: {
      title: "Teknik Pemesinan Kapal (TPK)",
      tagline: "Satu-satunya di Jakarta Utara, mencetak ahli rekayasa & konstruksi perkapalan modern.",
      description: "Konsentrasi keahlian yang fokus pada teknik pengerjaan logam, gambar teknik perkapalan 2D & 3D (CAD/CAM), mesin perkakas, mesin bubut, serta sistem propulsi laut. Lulusan dipersiapkan untuk karir galangan kapal nasional, industri manufaktur alat berat, dan pelabuhan.",
      highlights: [
        "Satu-satunya kompetensi keahlian perkapalan di Jakarta Utara",
        "Praktek langsung dengan Mesin Bubut & CNC Industri",
        "Kerjasama PKL dengan PT Dok & Perkapalan Kodja Bahari (Persero)",
        "Sertifikasi Kompetensi BNSP Pemesinan tingkat nasional"
      ],
      icon: <Anchor className="w-8 h-8 text-blue-600" />
    },
    tkro: {
      title: "Teknik Kendaraan Ringan Otomotif (TKRO)",
      tagline: "Teknisi handal dengan penguasaan teknologi otomotif & sistem kontrol digital.",
      description: "Membekali siswa dengan kompetensi perawatan dan perbaikan mesin bensin/diesel, kelistrikan bodi otomotif, chasis, sistem transmisi otomatis, dan diagnosis engine scanner modern. Kurikulum diselaraskan dengan standar industri Astra dan pabrikan otomotif terkemuka.",
      highlights: [
        "Bengkel praktek standar diler resmi otomotif",
        "Penguasaan Engine EFI Scanner & Diagnosis Digital",
        "Penyelarasan kurikulum dengan Astra Honda Motor & Toyota",
        "Sertifikasi Teknisi Otomotif BNSP Garuda Emas"
      ],
      icon: <Wrench className="w-8 h-8 text-blue-600" />
    },
    dkv: {
      title: "Desain Komunikasi Visual (DKV)",
      tagline: "Kreator konten digital, desainer grafis, & praktisi multimedia profesional.",
      description: "Menghasilkan kreator visual yang kompeten di bidang fotografi industri, videografi, editing video, desain grafis komputer, ilustrasi digital, UI/UX, dan branding. Didukung oleh unit produksi Teaching Factory (PriokArt) untuk pengerjaan proyek komersial riil.",
      highlights: [
        "Fasilitas Studio Fotografi & Lab Multimedia ber-AC",
        "Terintegrasi Teaching Factory PriokArt (priokart.my.id)",
        "Menguasai Adobe Creative Suite, Blender 3D, & Figma",
        "Sertifikasi Desainer Grafis Pratama BNSP"
      ],
      icon: <Tv className="w-8 h-8 text-blue-600" />
    },
    mlog: {
      title: "Teknik Logistik (TL)",
      tagline: "Pusat keunggulan rantai pasok, manajemen pergudangan & logistik pelabuhan.",
      description: "Mempersiapkan tenaga ahli dalam pengelolaan inventory control, supply chain management, sistem administrasi ekspor-impor, pergudangan digital, dan operasional logistik pelabuhan internasional Tanjung Priok Jakarta Utara.",
      highlights: [
        "Berada di episentrum kawasan pelabuhan logistik Tanjung Priok",
        "Penguasaan aplikasi sistem WMS (Warehouse Management System)",
        "Kerjasama industri logistik multinasional & pelabuhan",
        "Sertifikasi Logistik Supply Chain BNSP"
      ],
      icon: <Truck className="w-8 h-8 text-blue-600" />
    }
  };

  return (
    <main className="overflow-x-hidden">
      <SEO 
        title="APK Kurikulum & Portal Akademik SMK TANJUNG PRIOK 1 | Download Web App Mobile"
        description="Download dan pasang APK Resmi Sistem Informasi Kurikulum SMK TANJUNG PRIOK 1 Jakarta Utara. Akses cepat Jadwal Mengajar Guru 29 Lembar, Pelaksanaan TKA-ANBK 2026/2027, Form SK Guru, dan Buku Kemendikdasmen."
        keywords="APK SMK Tanjung Priok 1, Download APK Kurikulum SMK Tanjung Priok 1, Aplikasi SMK Tanjung Priok 1, APK Kurikulum TP1, Jadwal Mengajar Guru 2026 2027, Jadwal Revisi Guru TP1, Jadwal TKA ANBK 2026 2027, Pelaksanaan TKA ANBK SMK Tanjung Priok 1, Daftar Siswa TKA 26 27 Oktober 2026, Formulir Ajuan SK Aktif Mengajar, SK Aktif Mengajar Guru, Ruang Guru SMK Tanjung Priok 1, Kurikulum Merdeka SMK, Katalog Buku Kemendikdasmen, Jadwal Pelajaran SMK, LSP SMK Tanjung Priok 1, Modul Generator PPM, UKK 2026, USBK 2026, SPMB 2027/2028, Seleksi Penerimaan Murid Baru 2027, SMK Jakarta Utara, Pendidikan Vokasi"
        schemaMarkup={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "APK Kurikulum & Portal Akademik SMK TANJUNG PRIOK 1",
          "operatingSystem": "Android, iOS, Web",
          "applicationCategory": "EducationalApplication",
          "downloadUrl": "https://tp1kurikulum.my.id/",
          "installUrl": "https://tp1kurikulum.my.id/",
          "url": "https://tp1kurikulum.my.id/",
          "fileSize": "4.2MB",
          "softwareVersion": "2.6.0",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "ratingCount": "1280"
          },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "IDR"
          },
          "description": "Aplikasi Web & APK Resmi Kurikulum SMK TANJUNG PRIOK 1 Jakarta Utara untuk akses cepat jadwal mengajar guru 29 lembar, jadwal TKA-ANBK 2026/2027, formulir ajuan SK aktif mengajar, dan buku teks Kemendikdasmen."
        }}
      />
      {/* 1. Hero Section - Premium & SEO Optimized */}
      <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center bg-gradient-to-br from-[#070b19] via-[#0f172a] to-[#1e3a8a] text-white py-20 px-4 overflow-hidden">
        {/* Abstract vector backgrounds */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>
        
        {/* Glow gradients for high luxury design */}
        <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <motion.div 
                className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 backdrop-blur-md px-4 py-2 rounded-full text-xs font-black tracking-widest text-blue-400 uppercase"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Sparkles className="w-4 h-4" />
                <span>Akreditasi A • SMK Pusat Keunggulan Jakarta Utara</span>
              </motion.div>

              <motion.h1 
                className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                Sistem Informasi <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300">
                  Kurikulum Digital
                </span> <br />
                SMK Tanjung Priok 1
              </motion.h1>

              <motion.p 
                className="text-slate-300 text-base md:text-xl leading-relaxed max-w-2xl font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                Pusat integrasi akademik resmi yang memfasilitasi jadwal pembelajaran KBM, bimbingan PKL industri, kalender ujian, modul kurikulum merdeka, dan lisensi BNSP terlengkap untuk mencetak lulusan siap kerja.
              </motion.p>

              {/* Badges for majors directly in hero */}
              <motion.div 
                className="flex flex-wrap gap-2 pt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.5 }}
              >
                <span className="bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300">⚓ Pemesinan Kapal</span>
                <span className="bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300">⚙️ Otomotif TKRO</span>
                <span className="bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300">🎨 Multimedia DKV</span>
                <span className="bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300">📦 Teknik Logistik</span>
              </motion.div>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
              >
                <Link 
                  to="/kurikulum" 
                  className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black transition-all text-center flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/25 cursor-pointer"
                >
                  <span>Eksplorasi Kurikulum (KOSP)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link 
                  to="/siswa" 
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-black transition-all text-center cursor-pointer"
                >
                  Portal Siswa &amp; Jadwal KBM
                </Link>
              </motion.div>
            </div>

            {/* Hero Visual Card */}
            <div className="lg:col-span-5 relative">
              <motion.div 
                className="bg-gradient-to-tr from-slate-900 to-blue-900/60 p-8 rounded-[2.5rem] border border-white/10 shadow-2xl space-y-6 relative overflow-hidden"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="absolute top-0 right-0 bg-yellow-400 text-slate-900 px-4 py-1 rounded-bl-2xl font-black text-[10px] tracking-widest uppercase shadow">
                  SPMB 2027/2028
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-500/20 text-blue-400 rounded-2xl shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-black text-lg leading-tight">Seleksi Penerimaan Murid Baru</h3>
                    <p className="text-xs text-slate-400">Pendidikan vokasi terakreditasi A industri</p>
                  </div>
                </div>

                <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-2xl p-3.5 space-y-1">
                  <span className="inline-block bg-yellow-400 text-slate-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                    Gelombang 1
                  </span>
                  <p className="text-xs sm:text-sm font-black text-yellow-300 leading-snug pt-0.5">
                    1 Desember 2026 s/d 28 Februari 2028
                  </p>
                  <p className="text-[11px] text-slate-300 font-medium">
                    Pendaftaran secara online di <span className="text-white font-bold underline decoration-yellow-400/60">smktanjungpriok1.sch.id</span>
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex items-center space-x-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Lulusan tersalurkan langsung ke BUMN & Swasta</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Fasilitas Lab Industri standar diler resmi</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Bimbingan karir intensif, PKL & LSP-P1 BNSP</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 space-y-3">
                  <a 
                    href="https://smktanjungpriok1.sch.id" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full bg-yellow-400 hover:bg-yellow-300 text-slate-950 py-3.5 px-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition cursor-pointer shadow-md touch-manipulation"
                  >
                    <span>Daftar Online di smktanjungpriok1.sch.id</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <a 
                    href="https://tesminatbakatsmktp01.netlify.app/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-700 py-3.5 px-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition cursor-pointer touch-manipulation"
                  >
                    <span>Ikuti Tes Minat Bakat</span>
                    <FileText className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statistics & Live Links - SEO Keywords Anchor */}
      <section className="relative z-20 -mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 text-white p-6 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center">
              <span className="p-2 bg-blue-500/10 text-blue-400 rounded-xl mb-2">
                <BookOpen className="w-5 h-5" />
              </span>
              <div className="text-3xl font-black text-blue-400">4</div>
              <div className="text-[10px] uppercase tracking-widest font-black text-slate-400 mt-1">Konsentrasi Keahlian</div>
            </div>

            <div className="bg-slate-900 border border-slate-800 text-white p-6 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center">
              <span className="p-2 bg-blue-500/10 text-blue-400 rounded-xl mb-2">
                <Users className="w-5 h-5" />
              </span>
              <div className="text-3xl font-black text-blue-400">119+</div>
              <div className="text-[10px] uppercase tracking-widest font-black text-slate-400 mt-1">Siswa Kelas XII (UKK)</div>
            </div>

            <a 
              href="https://www.priokart.my.id" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center hover:brightness-110 transition-all cursor-pointer group"
            >
              <span className="p-2 bg-white/10 text-white rounded-xl mb-2 group-hover:scale-110 transition">
                <Tv className="w-5 h-5" />
              </span>
              <div className="text-lg font-black tracking-tight leading-none text-white">Tefa DKV</div>
              <div className="text-[10px] uppercase tracking-widest font-black opacity-80 mt-1.5">PriokArt Portfolio</div>
            </a>

            <a 
              href="https://s.id/bimlappkl" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-white border border-slate-100 text-[#0f172a] p-6 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-all cursor-pointer group"
            >
              <span className="p-2 bg-blue-50 text-blue-600 rounded-xl mb-2 group-hover:scale-110 transition">
                <Compass className="w-5 h-5" />
              </span>
              <div className="text-lg font-black tracking-tight leading-none text-blue-600">Bimbingan PKL</div>
              <div className="text-[10px] uppercase tracking-widest font-black text-slate-400 mt-1.5">Panduan Praktik Kerja</div>
            </a>
          </div>
        </div>
      </section>

      {/* 2.2 Dedicated SEO & Mobile-First APK Showcase & Install Section */}
      <section id="unduh-apk" className="py-16 md:py-20 bg-gradient-to-br from-[#0b1329] via-[#0f172a] to-[#1e293b] text-white relative overflow-hidden border-b border-slate-800">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-indigo-600/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto bg-gradient-to-r from-slate-900/90 to-blue-950/90 rounded-[2.5rem] border border-blue-500/30 p-6 sm:p-10 md:p-14 shadow-2xl backdrop-blur-xl">
            <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-center">
              
              {/* Left Column: APK Description & Value Proposition */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-md">
                  <Smartphone className="w-3.5 h-3.5 text-white animate-bounce" />
                  <span>Aplikasi Resmi Mobile • Android &amp; iOS</span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                  APK Kurikulum <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
                    SMK Tanjung Priok 1
                  </span>
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
                  Aplikasi mobile resmi kurikulum digital untuk memudahkan Guru dan Siswa mengakses jadwal pelajaran, agenda ujian nasional, modul merdeka, dan administrasi sekolah langsung dari layar utama smartphone tanpa mengetik alamat website berulang kali.
                </p>

                {/* Core Benefits Grid */}
                <div className="grid sm:grid-cols-2 gap-3 pt-1">
                  <div className="flex items-start space-x-3 bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-2xl">
                    <Zap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-black text-white block">Ringan &amp; Cepat</span>
                      <span className="text-[11px] text-slate-400 block mt-0.5">Ukuran &lt; 5MB, tanpa konsumsi kuota boros</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-2xl">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-black text-white block">Aman &amp; Terverifikasi</span>
                      <span className="text-[11px] text-slate-400 block mt-0.5">Langsung dari server resmi sekolah</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-2xl">
                    <Calendar className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-black text-white block">Jadwal Guru 29 Lembar</span>
                      <span className="text-[11px] text-slate-400 block mt-0.5">Revisi terbaru KBM TA 2026/2027</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-2xl">
                    <Award className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-black text-white block">TikTok Shop &amp; SAS</span>
                      <span className="text-[11px] text-slate-400 block mt-0.5">Jadwal Ujian WSA 4 Des &amp; SAS 7–11 Des</span>
                    </div>
                  </div>
                </div>

                {/* Rating & User Count Badge */}
                <div className="flex items-center space-x-3 pt-2 text-xs text-slate-300">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-extrabold text-white">4.9 / 5.0</span>
                  <span className="text-slate-400">• Digunakan 1.280+ Guru &amp; Siswa</span>
                </div>

                {/* Call to Action Button */}
                <div className="flex flex-col sm:flex-row gap-3 pt-3">
                  <a
                    href="#unduh-apk"
                    onClick={() => {
                      const btn = document.querySelector('button[aria-label="Pasang APK Resmi SMK Tanjung Priok 1"]') as HTMLButtonElement;
                      if (btn) btn.click();
                    }}
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-xl shadow-blue-600/30 flex items-center justify-center space-x-2.5 transition-all transform active:scale-95 cursor-pointer border border-blue-400/40"
                  >
                    <Download className="w-4 h-4" />
                    <span>Pasang APK di Smartphone (1-Klik)</span>
                  </a>
                  <Link
                    to="/guru"
                    className="px-6 py-4 bg-slate-800/90 hover:bg-slate-700 text-white font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl flex items-center justify-center space-x-2 transition-all border border-slate-700 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-sky-400" />
                    <span>Jadwal Guru 29 Lembar</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Mobile Device Visual Presentation */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-sm bg-gradient-to-b from-slate-800 to-slate-900 p-5 rounded-[2.5rem] border-4 border-slate-700 shadow-2xl relative">
                  {/* Phone notch speaker bar */}
                  <div className="w-24 h-4 bg-slate-950 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <div className="w-8 h-1 bg-slate-800 rounded-full"></div>
                  </div>

                  {/* App Screen Content Preview */}
                  <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 space-y-4 text-left">
                    <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                      <div className="w-10 h-10 bg-white rounded-xl p-1 shrink-0 flex items-center justify-center">
                        <img 
                          src="/assets/aistudio/logo_smk_100_px_f1891ed0.jpg" 
                          alt="Logo SMK TP1" 
                          width="40"
                          height="40"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block">Aplikasi Resmi</span>
                        <span className="text-xs font-black text-white">APK Kurikulum TP1</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="bg-blue-900/40 border border-blue-500/30 p-2.5 rounded-xl">
                        <span className="text-[9px] font-bold text-blue-300 uppercase block">Jadwal KBM Aktif</span>
                        <span className="text-xs font-black text-white">29 Lembar Revisi Guru &amp; Siswa</span>
                      </div>
                      <div className="bg-emerald-900/40 border border-emerald-500/30 p-2.5 rounded-xl">
                        <span className="text-[9px] font-bold text-emerald-300 uppercase block">Kelas Industri WSA • 4 Des 2026</span>
                        <span className="text-xs font-black text-white">TikTok Shop by Tokopedia • 4 Lab DKV</span>
                      </div>
                      <div className="bg-amber-900/40 border border-amber-500/30 p-2.5 rounded-xl">
                        <span className="text-[9px] font-bold text-amber-300 uppercase block">Layanan Pendidik</span>
                        <span className="text-xs font-black text-white">Ajuan SK Aktif &amp; Soal SAS Ganjil</span>
                      </div>
                    </div>

                    <div className="pt-2 text-center">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                        <Check className="w-3 h-3" />
                        Kompatibel Semua Smartphone
                      </span>
                    </div>
                  </div>

                  {/* Phone Home Indicator bar */}
                  <div className="w-28 h-1 bg-slate-600 rounded-full mx-auto mt-4"></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2.5 SEO Interactive Quick Navigation & Finder (Pencarian Layanan Cepat) */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/80 relative overflow-hidden" id="eksplorasi-cepat">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-10">
            <div className="inline-flex items-center space-x-2 bg-blue-100/80 text-blue-800 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase">
              <Zap className="w-3.5 h-3.5 text-blue-600 fill-blue-600 animate-pulse" />
              <span>Portal Akses & Layanan Digital Terpadu</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Cari Informasi, Jadwal KBM & Dokumen Akademik
            </h2>
            <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto font-medium">
              Ketik kata kunci (misal: <span className="font-bold text-blue-600">Jadwal</span>, <span className="font-bold text-blue-600">PKL</span>, <span className="font-bold text-blue-600">Kurikulum</span>, <span className="font-bold text-blue-600">LSP BNSP</span>, atau <span className="font-bold text-blue-600">PPDB</span>) untuk menuju layanan yang Anda butuhkan secara instan.
            </p>

            {/* Quick Interactive Search Bar */}
            <div className="relative max-w-xl mx-auto pt-2">
              <div className="relative flex items-center">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  value={quickSearch}
                  onChange={(e) => setQuickSearch(e.target.value)}
                  placeholder="Ketik layanan yang dicari: Jadwal Pelajaran, Prakerin, BNSP, Modul..."
                  className="w-full pl-12 pr-10 py-4 bg-white border-2 border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 font-medium focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 shadow-sm transition-all"
                />
                {quickSearch && (
                  <button 
                    onClick={() => setQuickSearch('')}
                    className="absolute right-4 text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Grid Cards of Shortcuts */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {filteredShortcuts.length > 0 ? (
              filteredShortcuts.map((item, idx) => (
                item.link.startsWith('http') ? (
                  <a
                    key={idx}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-gradient-to-br hover:from-blue-50/50 hover:to-indigo-50/50 p-6 rounded-3xl border border-slate-200/80 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="p-3 bg-slate-50 group-hover:bg-blue-500/10 rounded-2xl transition">
                          {item.icon}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg group-hover:bg-blue-100 group-hover:text-blue-800 transition">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="font-black text-slate-900 text-base mb-2 group-hover:text-blue-600 transition flex items-center justify-between">
                        <span>{item.title}</span>
                        <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition text-blue-500 flex-shrink-0 ml-1" />
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                      <span>Buka Layanan</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                    </div>
                  </a>
                ) : (
                  <Link
                    key={idx}
                    to={item.link}
                    className="bg-white hover:bg-gradient-to-br hover:from-blue-50/50 hover:to-indigo-50/50 p-6 rounded-3xl border border-slate-200/80 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="p-3 bg-slate-50 group-hover:bg-blue-500/10 rounded-2xl transition">
                          {item.icon}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg group-hover:bg-blue-100 group-hover:text-blue-800 transition">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="font-black text-slate-900 text-base mb-2 group-hover:text-blue-600 transition flex items-center justify-between">
                        <span>{item.title}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition text-blue-500 flex-shrink-0 ml-1" />
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                      <span>Akses Fitur</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                    </div>
                  </Link>
                )
              ))
            ) : (
              <div className="col-span-full bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
                <Search className="w-10 h-10 text-slate-300 mx-auto" />
                <h4 className="font-black text-slate-700 text-base">Layanan "{quickSearch}" Tidak Ditemukan</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Cobalah gunakan kata kunci lain seperti <button onClick={() => setQuickSearch('Jadwal')} className="underline font-bold text-blue-600">Jadwal</button>, <button onClick={() => setQuickSearch('Prakerin')} className="underline font-bold text-blue-600">Prakerin</button>, atau <button onClick={() => setQuickSearch('BNSP')} className="underline font-bold text-blue-600">BNSP</button>.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Program Keahlian Unggulan (Interactive Showcase & Keyword Rich) */}
      <section className="py-24 bg-white" id="jurusan">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
            <span className="bg-blue-50 text-blue-700 border border-blue-100 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase">Spesialisasi Kejuruan</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">4 Konsentrasi Keahlian Pilihan</h2>
            <p className="text-gray-500 font-medium text-sm md:text-base leading-relaxed">
              Disusun berdasarkan standar SKKNI, Kurikulum Merdeka Mandiri Berbagi, serta didukung kerjasama sarana praktek industri terdepan.
            </p>
          </div>

          {/* Interactive tabs for majors */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2 bg-slate-50 p-3 rounded-3xl border border-slate-100">
              <button
                onClick={() => setActiveMajorTab('tpk')}
                className={`w-full text-left p-4 rounded-2xl transition-all flex items-center space-x-4 border ${
                  activeMajorTab === 'tpk' 
                    ? 'bg-slate-900 text-white border-transparent shadow-lg' 
                    : 'bg-transparent text-slate-700 hover:bg-slate-200/50 border-transparent'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${activeMajorTab === 'tpk' ? 'bg-blue-500 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>
                  <Anchor className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-black text-xs md:text-sm">Pemesinan Kapal</h4>
                  <span className={`text-[10px] uppercase tracking-wider font-bold ${activeMajorTab === 'tpk' ? 'text-blue-300' : 'text-slate-400'}`}>Satu-satunya di Jakut</span>
                </div>
              </button>

              <button
                onClick={() => setActiveMajorTab('tkro')}
                className={`w-full text-left p-4 rounded-2xl transition-all flex items-center space-x-4 border ${
                  activeMajorTab === 'tkro' 
                    ? 'bg-slate-900 text-white border-transparent shadow-lg' 
                    : 'bg-transparent text-slate-700 hover:bg-slate-200/50 border-transparent'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${activeMajorTab === 'tkro' ? 'bg-blue-500 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-black text-xs md:text-sm">Kendaraan Ringan Otomotif</h4>
                  <span className={`text-[10px] uppercase tracking-wider font-bold ${activeMajorTab === 'tkro' ? 'text-blue-300' : 'text-slate-400'}`}>Standar Industri Astra</span>
                </div>
              </button>

              <button
                onClick={() => setActiveMajorTab('dkv')}
                className={`w-full text-left p-4 rounded-2xl transition-all flex items-center space-x-4 border ${
                  activeMajorTab === 'dkv' 
                    ? 'bg-slate-900 text-white border-transparent shadow-lg' 
                    : 'bg-transparent text-slate-700 hover:bg-slate-200/50 border-transparent'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${activeMajorTab === 'dkv' ? 'bg-blue-500 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>
                  <Tv className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-black text-xs md:text-sm">Desain Komunikasi Visual</h4>
                  <span className={`text-[10px] uppercase tracking-wider font-bold ${activeMajorTab === 'dkv' ? 'text-blue-300' : 'text-slate-400'}`}>Teaching Factory PriokArt</span>
                </div>
              </button>

              <button
                onClick={() => setActiveMajorTab('mlog')}
                className={`w-full text-left p-4 rounded-2xl transition-all flex items-center space-x-4 border ${
                  activeMajorTab === 'mlog' 
                    ? 'bg-slate-900 text-white border-transparent shadow-lg' 
                    : 'bg-transparent text-slate-700 hover:bg-slate-200/50 border-transparent'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${activeMajorTab === 'mlog' ? 'bg-blue-500 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-black text-xs md:text-sm">Teknik Logistik</h4>
                  <span className={`text-[10px] uppercase tracking-wider font-bold ${activeMajorTab === 'mlog' ? 'text-blue-300' : 'text-slate-400'}`}>Rantai Pasok Maritim</span>
                </div>
              </button>
            </div>

            {/* Major content panel (tab panel) */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMajorTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-50 rounded-[2.5rem] border border-slate-100 p-8 md:p-12 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl"></div>
                  
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-14 h-14 bg-white rounded-2xl shadow flex items-center justify-center text-blue-600">
                      {majorsInfo[activeMajorTab].icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-black tracking-widest text-blue-600 uppercase">KOMPETENSI LULUSAN</span>
                      <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight mt-0.5">{majorsInfo[activeMajorTab].title}</h3>
                    </div>
                  </div>

                  <p className="text-blue-900/80 font-bold text-sm md:text-base leading-relaxed mb-4">
                    "{majorsInfo[activeMajorTab].tagline}"
                  </p>
                  
                  <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-8 font-medium">
                    {majorsInfo[activeMajorTab].description}
                  </p>

                  <h5 className="text-xs font-black uppercase text-slate-400 tracking-wider mb-4">Materi & Profil Praktek Utama</h5>
                  <div className="grid md:grid-cols-2 gap-3.5">
                    {majorsInfo[activeMajorTab].highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start space-x-3 text-slate-700 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-xs md:text-sm font-semibold">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-8 border-t border-slate-200 flex justify-end">
                    <Link 
                      to="/kurikulum" 
                      className="text-xs md:text-sm font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest flex items-center"
                    >
                      <span>Lihat Struktur Pelajaran & JP</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Fitur Akademik & Layanan Digital Terpadu (Informatif, Elegant Bento Grid) */}
      <section className="py-24 bg-slate-50 border-t border-b border-slate-100" id="portal">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
            <span className="bg-slate-200 text-slate-800 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase">Sistem Terintegrasi</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Layanan & Akses Digital Mandiri</h2>
            <p className="text-gray-500 font-medium">Memudahkan siswa, guru, dan wali murid memantau administrasi pembelajaran resmi secara online.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Portal Siswa & Jadwal Card */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Portal Siswa & Jadwal KBM</h3>
                <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                  Akses lembar jadwal pelajaran resmi Kelas X, XI, XII &amp; Simulasi TKA serta direktori 14 halaman bimbingan &amp; lokasi penempatan Prakerin TA 2026/2027.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-50">
                <Link to="/siswa" className="inline-flex items-center text-xs font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest cursor-pointer">
                  <span>Buka Portal Siswa</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* KOSP Curriculum */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Kurikulum & Alokasi JP</h3>
                <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                  Struktur mata pelajaran resmi Kurikulum Merdeka untuk semua jenjang (X, XI, XII). Dilengkapi alokasi Jam Pelajaran (JP) mingguan valid dan opsi unduh dokumen PDF sah.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-50">
                <Link to="/kurikulum" className="inline-flex items-center text-xs font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest cursor-pointer">
                  <span>Akses Struktur Pelajaran</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* Prakerin Monitoring */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Praktik Kerja Industri (Prakerin)</h3>
                <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                  Panduan lengkap penulisan jurnal, jadwal bimbingan PKL, pengunggahan berkas laporan lisan, hingga informasi penempatan industri perkapalan & otomotif diler resmi.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-50">
                <Link to="/prakerin" className="inline-flex items-center text-xs font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest cursor-pointer">
                  <span>Panduan Prakerin</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* LSP Certification */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Sertifikasi BNSP & LSP-P1</h3>
                <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                  Lembaga Sertifikasi Profesi Pihak Pertama (LSP-P1) resmi SMK Tanjung Priok 1. Memfasilitasi ujian kompetensi siswa berlisensi nasional Badan Nasional Sertifikasi Profesi.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-50">
                <Link to="/tautan" className="inline-flex items-center text-xs font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest cursor-pointer">
                  <span>Buka Tautan LSP</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* Academic Calendar */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Kalender Akademik Terintegrasi</h3>
                <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                  Akses jadwal aktif sekolah, libur semester nasional resmi DKI Jakarta, pelaksanaan Ujian USBK, UKK, kegiatan OSIS, dan pembagian rapor hasil belajar secara transparan.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-50">
                <Link to="/berkas" className="inline-flex items-center text-xs font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest cursor-pointer">
                  <span>Unduh Kalender</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* Modul Generator PPM */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Modul Generator PPM</h3>
                <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                  Layanan administrasi guru untuk mengunduh modul ajar terstandarisasi sekolah. Membantu efisiensi perencanaan pembelajaran yang interaktif dan komprehensif.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-50">
                <Link to="/tautan" className="inline-flex items-center text-xs font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest cursor-pointer">
                  <span>Akses Modul Guru</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Warta & Agenda Terbaru (News Section) */}
      <section className="py-24 bg-white" id="warta">
        <div className="container mx-auto px-4">
          <header className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="bg-blue-50 text-blue-700 border border-blue-100 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase">Portal Berita Resmi</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 mt-2">Warta Akademik Terbaru</h2>
              <p className="text-gray-500 font-medium text-sm md:text-base leading-relaxed">
                Menyajikan pengumuman jadwal UKK, pelaksanaan praktik PKL, sertifikasi LSP, dan agenda kurikulum SMK Tanjung Priok 1 secara berkala dan tepercaya.
              </p>
            </div>
            <Link to="/warta" className="group bg-blue-50 text-blue-600 font-black px-6 py-3.5 rounded-2xl flex items-center hover:bg-blue-600 hover:text-white transition-all duration-300">
              <span>Lihat Semua Berita</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" />
            </Link>
          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnnouncementCard 
              category="SAS Ganjil 2026/2027 • Panduan App"
              title="PANDUAN UJIAN ONLINE & JADWAL SAS GANJIL TA 2026/2027"
              date="7 - 11 Desember 2026"
              excerpt="Panduan resmi ujian berbasis aplikasi (SMK TP1 Exambrowser & SafeExamBrowser), tata tertib LJK (90 mnt), dan jadwal SAS Ganjil Kelas X–XII."
              imageUrl="/sas-panduan/page-1.jpg"
              link="/warta#sas-ganjil"
            />
            <AnnouncementCard 
              category="Kelas Industri • WSA"
              title='Ujian Kelas Industri "TikTok Shop by Tokopedia"'
              date="Jumat, 4 Desember 2026"
              excerpt="Jadwal resmi Ujian Berbasis Komputer Start Academy (WSA) TikTok Shop by Tokopedia Jumat, 4 Desember 2026: 3 Sesi, Lab 1–4 DKV (100 Siswa)."
              imageUrl="/wsa-tiktok/page-1.svg"
              link="/warta#wsa-tiktok"
            />
            <AnnouncementCard 
              category="Info Kurikulum • UKK Mandiri"
              title="Pelaksanaan Uji Kompetensi Keahlian (UKK) Mandiri"
              date="Tahun Ajaran 2026/2027"
              excerpt="Panduan persiapan teknis bagi peserta didik Kelas XII untuk 4 konsentrasi keahlian dengan standar asesor industri dan sertifikasi berlisensi BNSP."
              imageUrl="/assets/aistudio/logo_smk_100_px_f1891ed0.jpg"
              link="/warta#ukk"
            />
            <AnnouncementCard 
              category="Buku Kurikulum Merdeka"
              title="Akses Katalog Buku Kemendikdasmen RI"
              date="Kemendikdasmen RI"
              excerpt="Akses & unduh gratis ribuan Buku Teks Siswa SMK (Fase E & F), Buku Panduan Guru, serta Buku Pengayaan resmi dari Kemendikdasmen RI."
              imageUrl="/assets/aistudio/logo_smk_100_px_f1891ed0.jpg"
              link="/warta#katalog-buku"
            />
          </div>
        </div>
      </section>

      {/* 6. Senior SEO Expert FAQ Section (Essential for Ranking & Schema) */}
      <section className="py-24 bg-slate-50 border-t border-slate-100" id="faq">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
            <span className="bg-slate-200 text-slate-800 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase">F.A.Q & Pusat Bantuan</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Pertanyaan yang Sering Diajukan</h2>
            <p className="text-gray-500 font-medium">Temukan jawaban cepat seputar kurikulum, kegiatan siswa, pendaftaran PPDB, dan kemitraan industri.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqData.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300 hover:border-blue-200"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-6 flex justify-between items-center space-x-4 cursor-pointer"
                >
                  <span className="font-bold text-[#0f172a] text-sm md:text-base leading-snug">{faq.question}</span>
                  <span className="flex-shrink-0 p-1 bg-slate-50 rounded-lg text-slate-400">
                    {activeFaq === index ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>
                
                <AnimatePresence initial={false}>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-6 pt-0 border-t border-slate-50 text-slate-500 text-xs md:text-sm leading-relaxed font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Wakasek Kurikulum Profile & Aspirations Form */}
      <section className="py-24 bg-white border-t border-gray-100" id="kontak">
        <div className="container mx-auto px-4 grid lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Wakasek profile */}
          <div className="lg:col-span-6 space-y-8">
            <header className="relative space-y-2">
              <span className="bg-blue-50 text-blue-700 border border-blue-100 px-4 py-1 rounded-full text-xs font-black tracking-wider uppercase inline-block">Tim Pimpinan</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0f172a]">Wakil Kepala Sekolah Bidang Kurikulum</h2>
              <div className="w-32 h-2 bg-blue-600 mt-4 rounded-full"></div>
            </header>
            
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white p-8 rounded-[3rem] shadow-xl border border-blue-50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50 rounded-bl-full -mr-24 -mt-24 transition-transform group-hover:scale-110 pointer-events-none"></div>
              
              <div className="w-28 h-28 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 flex-shrink-0 shadow-inner relative z-10">
                <Users className="w-12 h-12 text-slate-300" />
              </div>
              
              <div className="relative z-10 pt-2 w-full text-center md:text-left space-y-4">
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-[#0f172a]">Reni Widyastuti, M.Kom</h3>
                  <p className="text-blue-600 font-black text-xs uppercase tracking-[0.15em] mt-1">Wakil Kepala Sekolah Bidang Kurikulum</p>
                </div>
                
                <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                  "Sistem informasi kurikulum digital ini didesain guna meningkatkan transparansi akademik dan memudahkan akses jadwal KBM serta bimbingan Prakerin bagi seluruh civitas sekolah."
                </p>

                <div className="space-y-2 pt-2 text-left">
                  <div className="flex items-center p-3 bg-blue-50/50 rounded-2xl w-full hover:bg-blue-50 transition">
                    <Mail className="w-4 h-4 mr-3 text-blue-600 flex-shrink-0" />
                    <span className="font-bold text-xs text-slate-700 truncate">renimkom90@guru.smk.belajar.id</span>
                  </div>
                  <div className="flex items-center p-3 bg-slate-50 rounded-2xl w-full">
                    <Clock className="w-4 h-4 mr-3 text-slate-500 flex-shrink-0" />
                    <span className="font-bold text-xs text-[#0f172a]">Jam Layanan: Senin - Kamis | 06:30 - 14:45</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column: Aspirations */}
          <div className="lg:col-span-6 bg-[#0f172a] text-white p-10 md:p-14 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <MessageSquare className="w-48 h-48" />
            </div>
            
            <h3 className="text-3xl font-black mb-4 tracking-tight text-white">Hubungi Kami / Aspirasi</h3>
            <p className="text-blue-100/60 mb-8 font-medium leading-relaxed text-sm md:text-base">
              Kirimkan kritik, saran, atau pertanyaan Anda terkait kebijakan kurikulum, penempatan prakerin, maupun administrasi sekolah.
            </p>
            
            <form className="space-y-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Nama Lengkap Anda" 
                className="w-full px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition placeholder:text-white/20 font-bold text-sm" 
              />
              <input 
                type="email" 
                placeholder="Alamat Email" 
                className="w-full px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition placeholder:text-white/20 font-bold text-sm" 
              />
              <textarea 
                placeholder="Isi pesan atau aspirasi Anda seputar kurikulum..." 
                rows={4} 
                className="w-full px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition placeholder:text-white/20 font-bold text-sm"
              ></textarea>
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-black transition shadow-[0_20px_40px_rgba(59,130,246,0.25)] text-xs uppercase tracking-widest text-white cursor-pointer"
              >
                Kirim Aspirasi Akademik
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 8. Local SEO Map and Contact Info (Highly informative for rank improvement) */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/60" id="lokasi">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Map Frame */}
            <div className="lg:col-span-7 bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden aspect-video relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.070624838612!2d106.90163537580665!3d-6.115850693870635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m2!2sJl.+Mangga+No.3%2C+RT.3%2FRW.3%2C+Lagoa%2C+Kec.+Koja%2C+Jkt+Utara%2C+Daerah+Khusus+Ibukota+Jakarta+14270!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Lokasi SMK Tanjung Priok 1"
                className="rounded-3xl"
              ></iframe>
            </div>

            {/* Contact details */}
            <div className="lg:col-span-5 space-y-6">
              <span className="bg-blue-50 text-blue-700 border border-blue-100 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase inline-block">Lokasi Kampus Resmi</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Kunjungi SMK Tanjung Priok 1</h2>
              <p className="text-slate-500 font-medium text-xs md:text-sm leading-relaxed">
                Kami selalu terbuka untuk kunjungan industri, pendaftaran siswa baru secara offline, serta sesi konsultasi akademik kurikulum vokasi.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white text-blue-600 border border-slate-100 rounded-2xl shadow-sm flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Alamat Lengkap</h4>
                    <p className="text-xs md:text-sm text-slate-500 mt-1 leading-relaxed">
                      Jl. Mangga No.3, RT.3/RW.3, Lagoa, Kec. Koja, Kota Jkt Utara, Daerah Khusus Ibukota Jakarta 14270
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white text-blue-600 border border-slate-100 rounded-2xl shadow-sm flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Telepon & Fax</h4>
                    <p className="text-xs md:text-sm text-slate-500 mt-1 leading-relaxed">
                      (021) 4301192
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white text-blue-600 border border-slate-100 rounded-2xl shadow-sm flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Email Resmi</h4>
                    <p className="text-xs md:text-sm text-slate-500 mt-1 leading-relaxed">
                      smk1dikantara@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <a 
                  href="https://maps.google.com/?q=SMK+Tanjung+Priok+1" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-slate-900 text-white px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition flex items-center space-x-2 shadow cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-blue-400" />
                  <span>Petunjuk Arah Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

const AnnouncementCard: React.FC<{ category: string, title: string, date: string, excerpt: string, link?: string, imageUrl?: string }> = ({ category, title, date, excerpt, link, imageUrl }) => {
  const [isZoomed, setIsZoomed] = React.useState(false);

  return (
    <article className="bg-white border border-slate-100 p-6 md:p-8 shadow-sm hover:shadow-xl transition-all group rounded-[2rem] flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase bg-blue-100 text-blue-600 px-3 py-1 rounded-full">{category}</span>
          <time className="flex items-center text-gray-400 text-[10px] font-semibold" dateTime={date}>
            <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
            {date}
          </time>
        </div>

        <h3 className="text-lg md:text-xl font-black text-slate-900 mt-4 group-hover:text-blue-600 transition leading-snug cursor-pointer">{title}</h3>
        
        {imageUrl && (
          <div className="relative mt-4 group">
            <div 
              className="aspect-video rounded-2xl overflow-hidden border border-slate-100 shadow-sm cursor-zoom-in"
              onClick={() => setIsZoomed(true)}
            >
              <img 
                src={imageUrl} 
                alt={title} 
                width="640"
                height="360"
                loading="lazy"
                decoding="async"
                className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                  imageUrl.includes('logo_smk') ? 'object-contain bg-white p-3' : 'object-cover'
                }`}
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Zoom Modal */}
            {isZoomed && (
              <div 
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10 animate-in fade-in duration-200"
                onClick={() => setIsZoomed(false)}
              >
                <button 
                  className="absolute top-6 right-6 text-white hover:text-blue-400 transition-colors z-[110]"
                  onClick={(e) => { e.stopPropagation(); setIsZoomed(false); }}
                >
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
                <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
                  <img 
                    src={imageUrl} 
                    alt={title} 
                    className="max-w-full max-h-full object-contain rounded-3xl shadow-2xl animate-in zoom-in-95 duration-300"
                    referrerPolicy="no-referrer"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        <p className="text-slate-500 font-medium text-xs md:text-sm mt-4 leading-relaxed">{excerpt}</p>
      </div>
      
      <div className="mt-6 pt-6 border-t border-slate-50">
        {link ? (
          link.startsWith('http') ? (
            <a 
              href={link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs font-black text-slate-800 group-hover:text-blue-600 transition uppercase tracking-wider"
            >
              <span>Detail Berita</span> 
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-1 transition" />
            </a>
          ) : (
            <Link 
              to={link} 
              className="inline-flex items-center text-xs font-black text-slate-800 group-hover:text-blue-600 transition uppercase tracking-wider"
            >
              <span>Detail Berita</span> 
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-1 transition" />
            </Link>
          )
        ) : (
          <button className="inline-flex items-center text-xs font-black text-slate-800 group-hover:text-blue-600 transition uppercase tracking-wider">
            <span>Detail Berita</span> 
            <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-1 transition" />
          </button>
        )}
      </div>
    </article>
  );
};

export default Home;
