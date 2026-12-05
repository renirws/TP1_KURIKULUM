import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { WsaTiktokSection } from '../components/WsaTiktokSection';
import { 
  Calendar, 
  Clock, 
  ZoomIn, 
  ExternalLink, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  Download, 
  Printer, 
  Search, 
  UserCheck, 
  X,
  BookOpen,
  BookMarked,
  Copy,
  Check,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Users,
  ClipboardList,
  Upload,
  Smartphone,
  AlertTriangle,
  KeyRound,
  PhoneCall,
  QrCode
} from 'lucide-react';
import {
  SAS_CLASSES,
  SAS_PANDUAN_PDF_URL,
  SAS_ANDROID_APK_DRIVE_URL,
  SAS_JADWAL_HAL1_PDF_URL,
  sasAttachments,
  sasPanduanSlides,
  sasDaySchedules,
  sasPengawasList,
  sasMapelList,
  getSasMapelName,
  getSasPengawasName,
  type SasPanduanSlide
} from '../services/sasGanjilData';

const News: React.FC = () => {
  const [zoomImageUrl, setZoomImageUrl] = useState<string | null>(null);
  const [zoomTitle, setZoomTitle] = useState<string>('Preview Dokumen Resolusi Tinggi');
  const [zoomGallery, setZoomGallery] = useState<{ imageUrl: string; title: string }[] | null>(null);
  const [zoomGalleryIndex, setZoomGalleryIndex] = useState<number>(0);
  const [zoomScale, setZoomScale] = useState(1);
  const [copiedKatalogLink, setCopiedKatalogLink] = useState(false);

  // Ujian Kelas Industri "TikTok Shop by Tokopedia" (Jumat, 4 Desember 2026) Tab State
  const [wsaActiveTab, setWsaActiveTab] = useState<'slider' | 'peserta'>('slider');

  // SAS Ganjil TA 2026/2027 (7 - 11 Desember 2026) State
  const [sasActiveTab, setSasActiveTab] = useState<'panduan' | 'dokumen' | 'jadwal' | 'kode'>('panduan');
  const [sasPanduanStep, setSasPanduanStep] = useState<'unduh' | 'peringatan' | 'login' | 'tatib'>('unduh');
  const [sasPanduanViewMode, setSasPanduanViewMode] = useState<'ringkasan' | 'slide'>('ringkasan');
  const [sasPanduanSlideIdx, setSasPanduanSlideIdx] = useState<number>(0);
  const [sasPanduanZoom, setSasPanduanZoom] = useState<number>(1);
  const [sasSelectedSlide, setSasSelectedSlide] = useState<number>(0);
  const [sasInSliderZoom, setSasInSliderZoom] = useState<number>(1);
  const [sasSelectedDay, setSasSelectedDay] = useState<string>('senin');
  const [sasSelectedClass, setSasSelectedClass] = useState<string>('X-DKV-1');
  const [sasKodeQuery, setSasKodeQuery] = useState<string>('');

  // Auto-synchronize tab with browser URL hash for instant deep linking
  React.useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#wsa-tiktok' || hash === '#wsa-slider' || hash === '#wsa-cari') {
        if (hash === '#wsa-cari') setWsaActiveTab('peserta');
        else setWsaActiveTab('slider');
        setTimeout(() => {
          document.getElementById('wsa-tiktok')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else if (hash === '#sas-ganjil' || hash === '#sas-jadwal' || hash === '#sas-panduan') {
        if (hash === '#sas-jadwal') setSasActiveTab('jadwal');
        else setSasActiveTab('panduan');
        setTimeout(() => {
          document.getElementById('sas-ganjil')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else if (hash === '#katalog-buku' || hash === '#ukk') {
        const targetId = hash.slice(1);
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleZoom = (
    url: string,
    title = 'Preview Dokumen Resolusi Tinggi',
    gallery?: { imageUrl: string; title: string }[],
    startIndex = 0
  ) => {
    setZoomImageUrl(url);
    setZoomTitle(title);
    setZoomGallery(gallery || null);
    setZoomGalleryIndex(startIndex);
    setZoomScale(1);
  };

  const handleZoomSlideStep = (direction: 'prev' | 'next') => {
    if (!zoomGallery || zoomGallery.length === 0) return;
    const nextIdx =
      direction === 'prev'
        ? (zoomGalleryIndex === 0 ? zoomGallery.length - 1 : zoomGalleryIndex - 1)
        : (zoomGalleryIndex === zoomGallery.length - 1 ? 0 : zoomGalleryIndex + 1);
    setZoomGalleryIndex(nextIdx);
    setZoomImageUrl(zoomGallery[nextIdx].imageUrl);
    setZoomTitle(zoomGallery[nextIdx].title);
    setZoomScale(1);
  };

  const handlePrintImage = (imageUrl: string, title: string) => {
    const printFrame = document.createElement('iframe');
    printFrame.style.position = 'fixed';
    printFrame.style.right = '0';
    printFrame.style.bottom = '0';
    printFrame.style.width = '0';
    printFrame.style.height = '0';
    printFrame.style.border = '0';
    document.body.appendChild(printFrame);

    const doc = printFrame.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${title} - SMK TANJUNG PRIOK 1</title>
            <style>
              @page { size: landscape; margin: 5mm; }
              body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: #fff; }
              img { width: 100%; height: auto; max-height: 98vh; object-contain: fit; }
            </style>
          </head>
          <body>
            <img src="${imageUrl}" alt="${title}" />
            <script>
              const img = document.querySelector('img');
              const doPrint = () => {
                window.focus();
                window.print();
                setTimeout(() => { if (window.frameElement) window.frameElement.remove(); }, 1000);
              };
              if (img.complete) doPrint(); else img.onload = doPrint;
            </script>
          </body>
        </html>
      `);
      doc.close();
    }
  };

  const filteredSasPengawas = useMemo(() => {
    const q = sasKodeQuery.toLowerCase().trim();
    if (!q) return sasPengawasList;
    return sasPengawasList.filter(
      (p) => p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q)
    );
  }, [sasKodeQuery]);

  const filteredSasMapel = useMemo(() => {
    const q = sasKodeQuery.toLowerCase().trim();
    if (!q) return sasMapelList;
    return sasMapelList.filter(
      (m) => m.code.toLowerCase().includes(q) || m.name.toLowerCase().includes(q)
    );
  }, [sasKodeQuery]);

  const activeSasDayData = useMemo(() => {
    return sasDaySchedules.find((d) => d.id === sasSelectedDay) || sasDaySchedules[0];
  }, [sasSelectedDay]);

  const sasPanduanGalleryItems = useMemo(
    () =>
      sasPanduanSlides.map((s: SasPanduanSlide) => ({
        imageUrl: s.imageUrl,
        title: `${s.pageLabel} • ${s.title}`,
      })),
    []
  );

  const sasAttachmentGalleryItems = useMemo(
    () =>
      sasAttachments.map((item) => ({
        imageUrl: item.imageUrl,
        title: `${item.pageLabel} • ${item.title}`,
      })),
    []
  );

  // Senior SEO JSON-LD Structured Data
  const newsSeoSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Event",
        "name": "Sumatif Akhir Semester (SAS) Ganjil Tahun Ajaran 2026/2027 & Panduan Ujian Online",
        "description": "Informasi, panduan ujian berbasis aplikasi (SMK TP1 Exambrowser Android & SafeExamBrowser iOS), tata tertib 90 menit + LJK, serta jadwal resmi pelaksanaan Sumatif Akhir Semester (SAS) Ganjil TA 2026/2027 SMK Tanjung Priok 1 tanggal 7 s.d 11 Desember 2026 untuk Kelas X, XI, dan XII.",
        "startDate": "2026-12-07T07:00:00+07:00",
        "endDate": "2026-12-11T11:30:00+07:00",
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "location": {
          "@type": "Place",
          "name": "Ruang Kelas X - XII SMK Tanjung Priok 1",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Jl. Mangga No.3, Lagoa, Koja",
            "addressLocality": "Jakarta Utara",
            "addressRegion": "DKI Jakarta",
            "postalCode": "14270",
            "addressCountry": "ID"
          }
        },
        "organizer": {
          "@type": "School",
          "name": "SMK TANJUNG PRIOK 1",
          "url": "https://tp1kurikulum.my.id"
        }
      },
      {
        "@type": "Event",
        "name": "Ujian Kelas Industri Start Academy (WSA) - TikTok Shop by Tokopedia",
        "description": "Jadwal resmi Ujian Berbasis Komputer Kelas Industri TikTok Shop by Tokopedia (Start Academy / WSA) SMK Tanjung Priok 1 Jakarta Utara hari Jumat, 4 Desember 2026 dalam 3 sesi (08.30–11.30 WIB) di Lab 1, 2, 3, dan 4 DKV untuk 100 peserta didik Kelas X & XI.",
        "startDate": "2026-12-04T08:30:00+07:00",
        "endDate": "2026-12-04T11:30:00+07:00",
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "location": {
          "@type": "Place",
          "name": "Lab 1 - Lab 4 DKV SMK Tanjung Priok 1",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Jl. Mangga No.3, Lagoa, Koja",
            "addressLocality": "Jakarta Utara",
            "addressRegion": "DKI Jakarta",
            "postalCode": "14270",
            "addressCountry": "ID"
          }
        },
        "organizer": {
          "@type": "School",
          "name": "SMK TANJUNG PRIOK 1",
          "url": "https://tp1kurikulum.my.id"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Beranda",
            "item": "https://tp1kurikulum.my.id/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Warta Kurikulum",
            "item": "https://tp1kurikulum.my.id/warta"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Panduan & Jadwal SAS Ganjil TA 2026/2027 (7–11 Des 2026)",
            "item": "https://tp1kurikulum.my.id/warta#sas-ganjil"
          }
        ]
      },
      {
        "@type": "WebApplication",
        "name": "APK Kurikulum, Panduan Ujian SAS Ganjil & Jadwal TikTok Shop SMK Tanjung Priok 1",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "All Mobile and Desktop",
        "url": "https://tp1kurikulum.my.id/warta",
        "description": "Aplikasi Web Mobile untuk panduan ujian online SAS Ganjil (SMK TP1 Exambrowser & SafeExamBrowser), jadwal SAS 7-11 Desember 2026, Ujian Kelas Industri TikTok Shop by Tokopedia 4 Desember 2026, dan katalog buku Kemendikdasmen."
      }
    ]
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 md:py-12 overflow-x-hidden">
      <SEO 
        title="Panduan Ujian Online & Jadwal SAS Ganjil TA 2026/2027 | SMK TANJUNG PRIOK 1"
        description="Panduan resmi ujian online berbasis aplikasi (SMK TP1 Exambrowser Android & SafeExamBrowser iOS) dan jadwal Sumatif Akhir Semester (SAS) Ganjil TA 2026/2027 tanggal 7–11 Desember 2026 serta Ujian Kelas Industri TikTok Shop by Tokopedia 4 Desember 2026 di SMK Tanjung Priok 1 Jakarta Utara."
        keywords="Panduan Ujian Online SAS Ganjil 2026, SMK TP1 Exambrowser, SafeExamBrowser SMK Tanjung Priok 1, Sumatif Akhir Semester Ganjil 2026, Jadwal SAS Ganjil SMK Tanjung Priok 1, Ujian Kelas Industri TikTok Shop by Tokopedia, Warta Berita SMK Tanjung Priok 1"
        canonical="https://tp1kurikulum.my.id/warta"
        schemaMarkup={newsSeoSchema}
      />
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto space-y-10 md:space-y-12"
        >
          {/* Breadcrumb Navigation & Fast Jump Pills */}
          <header className="space-y-3">
            <Link to="/" className="inline-flex items-center text-[#3b82f6] font-black hover:underline group text-xs md:text-sm uppercase tracking-widest">
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 mr-1 transform group-hover:-translate-x-1 transition" />
              Kembali ke Beranda
            </Link>

            {/* Quick In-Page Jump Anchor Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[11px] whitespace-nowrap flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Pilih Warta:</span>
              </span>
              <a 
                href="#sas-ganjil" 
                className="bg-gradient-to-r from-amber-500 to-orange-600 text-white font-extrabold px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-sm hover:from-amber-600 hover:to-orange-700 transition flex items-center gap-1.5 cursor-pointer touch-manipulation"
              >
                <span>📝 SAS Ganjil TA 2026/2027 (7–11 Des)</span>
              </a>
              <a 
                href="#wsa-tiktok" 
                className="bg-gradient-to-r from-rose-600 via-pink-600 to-fuchsia-600 text-white font-extrabold px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-sm hover:brightness-110 transition flex items-center gap-1.5 cursor-pointer touch-manipulation"
              >
                <span>🛍️ Ujian TikTok Shop (4 Des)</span>
              </a>
              <a 
                href="#katalog-buku" 
                className="bg-teal-600 text-white font-extrabold px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-sm hover:bg-teal-700 transition flex items-center gap-1.5 cursor-pointer touch-manipulation"
              >
                <span>📚 Akses Katalog Buku Kemendikdasmen</span>
              </a>
              <a 
                href="#ukk" 
                className="bg-white text-slate-700 border border-slate-200 font-bold px-3 py-1.5 rounded-full whitespace-nowrap hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 transition flex items-center gap-1.5 cursor-pointer touch-manipulation"
              >
                <span>⚙️ UKK Mandiri</span>
              </a>
            </div>
          </header>

          {/* =========================================================================
              FEATURED SECTION 1 (TOP): SUMATIF AKHIR SEMESTER (SAS) GANJIL TA 2026/2027 (7 - 11 DESEMBER 2026)
             ========================================================================= */}
          <article id="sas-ganjil" className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden border border-amber-200/80 scroll-mt-24">
            <header className="bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#9a3412] p-6 md:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none hidden sm:block">
                <ClipboardList className="w-80 h-80 text-white" />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-center gap-2 md:gap-3">
                  <span className="bg-amber-400 text-slate-950 font-black px-3.5 py-1 rounded-full text-[11px] md:text-xs uppercase tracking-widest shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 fill-current" />
                    <span>UPDATE PANDUAN UJIAN ONLINE • SAS GANJIL TA 2026/2027</span>
                  </span>
                  <span className="bg-emerald-500/20 backdrop-blur-md text-emerald-200 border border-emerald-400/30 px-3 py-1 rounded-full text-[11px] md:text-xs font-bold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-300" />
                    <span>7 – 11 DESEMBER 2026</span>
                  </span>
                  <span className="bg-white/15 backdrop-blur-md text-amber-100 border border-white/20 px-3 py-1 rounded-full text-[11px] md:text-xs font-bold flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-amber-300" />
                    <span>ANDROID EXAMBROWSER &amp; iOS SEB</span>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                  SUMATIF AKHIR SEMESTER (SAS) GANJIL TA 2026/2027
                </h1>

                <p className="text-amber-50/90 leading-relaxed text-sm md:text-base lg:text-lg max-w-3xl font-medium">
                  Pelaksanaan <strong>Sumatif Akhir Semester (SAS / PAS) Ganjil TA 2026/2027</strong> tanggal <strong>7 – 11 Desember 2026</strong> dilaksanakan <strong>berbasis aplikasi ujian online</strong> (<em>SMK TP1 Exambrowser</em> di Android &amp; <em>SafeExamBrowser</em> di iPhone) disertai pengisian <strong>LJK</strong>. Cek panduan lengkap aplikasi, jadwal 13 kelas, 22 Pengawas, dan 79 Mapel di bawah ini.
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSasActiveTab('panduan');
                      setTimeout(() => {
                        document.getElementById('sas-tab-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 60);
                    }}
                    className="inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black px-4 sm:px-5 py-3 rounded-2xl text-xs md:text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95 cursor-pointer touch-manipulation"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>PANDUAN UJIAN ONLINE</span>
                  </button>

                  <a
                    href={SAS_PANDUAN_PDF_URL}
                    download="PANDUAN-UJIAN-PAS-SAS-GANJIL-2026-SMK-TANJUNG-PRIOK-1.pdf"
                    className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-4 sm:px-5 py-3 rounded-2xl text-xs md:text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95 touch-manipulation"
                  >
                    <Download className="w-4 h-4" />
                    <span>UNDUH PDF PANDUAN</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSasActiveTab('dokumen');
                      setSasSelectedSlide(0);
                      handleZoom(
                        sasAttachments[0].imageUrl,
                        `${sasAttachments[0].pageLabel} • ${sasAttachments[0].title}`,
                        sasAttachmentGalleryItems,
                        0
                      );
                    }}
                    className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white font-black px-4 sm:px-5 py-3 rounded-2xl text-xs md:text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95 cursor-pointer touch-manipulation"
                  >
                    <ZoomIn className="w-4 h-4" />
                    <span>ZOOM JADWAL SAS</span>
                  </button>

                  <Link
                    to="/berkas#unggah-berkas"
                    className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold px-4 py-3 rounded-2xl text-xs md:text-sm uppercase tracking-wider backdrop-blur-md transition-all active:scale-95 touch-manipulation"
                  >
                    <Upload className="w-4 h-4 text-amber-300" />
                    <span>UNGGAH SOAL &amp; LEGER</span>
                  </Link>
                </div>
              </div>
            </header>

            <div className="p-4 sm:p-6 md:p-10 lg:p-12 space-y-8">
              {/* 4 Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="bg-emerald-50/80 border border-emerald-200/80 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3 shadow-md shadow-emerald-500/20">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 block">Sistem Ujian Online</span>
                    <h4 className="text-base font-black text-slate-900 mt-1">Exambrowser &amp; SEB</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Wajib pakai <strong>SMK TP1 Exambrowser</strong> (Android) atau <strong>SafeExamBrowser</strong> (iOS) + isi kertas LJK.
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-emerald-200/60 text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Baterai Wajib &gt; 70%</span>
                  </div>
                </div>

                <div className="bg-amber-50/80 border border-amber-200/80 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-3 shadow-md shadow-amber-500/20">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block">Tanggal &amp; Durasi</span>
                    <h4 className="text-base font-black text-slate-900 mt-1">7 – 11 Des 2026</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Durasi <strong>90 Menit</strong>/mapel dengan batas minimal pengerjaan <strong>60 Menit</strong> sebelum selesai.
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-amber-200/60 text-[11px] font-bold text-amber-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                    <span>Senin – Jumat (5 Hari)</span>
                  </div>
                </div>

                <div className="bg-indigo-50/80 border border-indigo-200/80 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-3 shadow-md shadow-indigo-500/20">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 block">Jam Ujian Harian</span>
                    <h4 className="text-base font-black text-slate-900 mt-1">07.00 – 12.00 WIB</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Jam 1 (07.00–08.30), Jam 2 (08.40–10.00), Istirahat 15 mnt, Jam 3 (10.15/10.30).
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-indigo-200/60 text-[11px] font-bold text-indigo-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span>13 Rombel (X, XI, XII)</span>
                  </div>
                </div>

                <div className="bg-blue-50/80 border border-blue-200/80 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3 shadow-md shadow-blue-500/20">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 block">Pengawas &amp; Bantuan</span>
                    <h4 className="text-base font-black text-slate-900 mt-1">22 Guru &amp; 79 Mapel</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Izin keluar aplikasi diberikan pengawas. Bantuan teknis: <strong>Rizal, Pak Elang, Bu Reni</strong>.
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-blue-200/60 text-[11px] font-bold text-blue-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>Panduan &amp; Jadwal Lengkap</span>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs inside SAS Ganjil */}
              <div id="sas-tab-content" className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar border-b border-slate-200 scroll-mt-24">
                <button
                  type="button"
                  onClick={() => setSasActiveTab('panduan')}
                  className={`px-4 py-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-4 transition-all whitespace-nowrap cursor-pointer touch-manipulation ${
                    sasActiveTab === 'panduan'
                      ? 'border-emerald-600 text-emerald-700 bg-emerald-50/70 rounded-t-xl'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  📱 Panduan Ujian Online (App)
                </button>
                <button
                  type="button"
                  onClick={() => setSasActiveTab('dokumen')}
                  className={`px-4 py-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-4 transition-all whitespace-nowrap cursor-pointer touch-manipulation ${
                    sasActiveTab === 'dokumen'
                      ? 'border-amber-500 text-amber-700 bg-amber-50/60 rounded-t-xl'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🖼️ Lampiran Jadwal Resmi (2 Hal.)
                </button>
                <button
                  type="button"
                  onClick={() => setSasActiveTab('jadwal')}
                  className={`px-4 py-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-4 transition-all whitespace-nowrap cursor-pointer touch-manipulation ${
                    sasActiveTab === 'jadwal'
                      ? 'border-indigo-600 text-indigo-700 bg-indigo-50/60 rounded-t-xl'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🗓️ Cek Jadwal Per Kelas (HP)
                </button>
                <button
                  type="button"
                  onClick={() => setSasActiveTab('kode')}
                  className={`px-4 py-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-4 transition-all whitespace-nowrap cursor-pointer touch-manipulation ${
                    sasActiveTab === 'kode'
                      ? 'border-blue-600 text-blue-700 bg-blue-50/60 rounded-t-xl'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🔎 Cari Kode Pengawas &amp; Mapel
                </button>
              </div>

              {/* TAB 0: PANDUAN UJIAN ONLINE BERBASIS APLIKASI (MOBILE-FIRST & ZOOMABLE SLIDE) */}
              {sasActiveTab === 'panduan' && (
                <div className="space-y-6">
                  {/* Top Quick Bar: Unduh APK Android, Unduh PDF & Toggle View Mode */}
                  <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-4 sm:p-5 rounded-2xl border border-emerald-700/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-lg">
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Dokumen Resmi Panitia PAS/SAS Ganjil 2026</span>
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                        Panduan Pengerjaan Ujian Berbasis Aplikasi (7–11 Des 2026)
                      </h3>
                      <p className="text-xs text-emerald-100/85 font-medium">
                        Ikuti 4 langkah mudah di bawah ini agar ujian di HP Android atau iPhone berjalan lancar tanpa kendala.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <a
                        href={SAS_ANDROID_APK_DRIVE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition active:scale-95 touch-manipulation"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Unduh APK Android</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>

                      <a
                        href={SAS_PANDUAN_PDF_URL}
                        download="PANDUAN-UJIAN-PAS-2026-UNTUK-SISWA.pdf"
                        className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition active:scale-95 touch-manipulation"
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-300" />
                        <span>PDF Panduan (7 Hal.)</span>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          handleZoom(
                            sasPanduanSlides[sasPanduanSlideIdx].imageUrl,
                            `${sasPanduanSlides[sasPanduanSlideIdx].pageLabel} • ${sasPanduanSlides[sasPanduanSlideIdx].title}`,
                            sasPanduanGalleryItems,
                            sasPanduanSlideIdx
                          )
                        }
                        className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Zoom Slide</span>
                      </button>
                    </div>
                  </div>

                  {/* Mode Switcher: Ringkasan Interaktif (Cepat di HP) vs Slide Panduan (7 Halaman Asli) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 p-2 rounded-2xl border border-slate-200">
                    <div className="grid grid-cols-2 gap-1.5 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => setSasPanduanViewMode('ringkasan')}
                        className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer touch-manipulation ${
                          sasPanduanViewMode === 'ringkasan'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-white text-slate-700 hover:bg-emerald-50'
                        }`}
                      >
                        📋 Panduan Ringkas (HP)
                      </button>
                      <button
                        type="button"
                        onClick={() => setSasPanduanViewMode('slide')}
                        className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer touch-manipulation ${
                          sasPanduanViewMode === 'slide'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-white text-slate-700 hover:bg-emerald-50'
                        }`}
                      >
                        🖼️ Slide Dokumen (7 Hal.)
                      </button>
                    </div>
                    <span className="text-[11px] text-slate-500 font-semibold px-2 hidden sm:inline">
                      💡 Pilih &quot;Panduan Ringkas&quot; untuk baca cepat atau &quot;Slide Dokumen&quot; untuk gambar asli PDF
                    </span>
                  </div>

                  {sasPanduanViewMode === 'ringkasan' ? (
                    <div className="space-y-5">
                      {/* 4 Step Pills (Mobile Horizontal Scrollable) */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                        {[
                          { id: 'unduh', num: '1', label: 'Unduh & Instal', sub: 'Android & iOS' },
                          { id: 'peringatan', num: '2', label: 'Persiapan & Peringatan', sub: 'Baterai & Alarm' },
                          { id: 'login', num: '3', label: 'Login & Kendala', sub: 'Diblokir / Lobby' },
                          { id: 'tatib', num: '4', label: 'Tata Tertib Ujian', sub: 'LJK • 90/60 Mnt' },
                        ].map((step) => (
                          <button
                            key={step.id}
                            type="button"
                            onClick={() => setSasPanduanStep(step.id as 'unduh' | 'peringatan' | 'login' | 'tatib')}
                            className={`p-3 sm:p-3.5 rounded-2xl border text-left transition-all cursor-pointer touch-manipulation flex items-center gap-3 ${
                              sasPanduanStep === step.id
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20'
                                : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40'
                            }`}
                          >
                            <span className={`w-8 h-8 rounded-xl font-black text-sm flex items-center justify-center shrink-0 ${
                              sasPanduanStep === step.id ? 'bg-white text-emerald-700' : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {step.num}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-black leading-tight truncate">{step.label}</div>
                              <div className={`text-[10px] font-semibold mt-0.5 truncate ${
                                sasPanduanStep === step.id ? 'text-emerald-100' : 'text-slate-500'
                              }`}>
                                {step.sub}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>

                      {/* STEP 1: UNDUH & INSTAL APLIKASI */}
                      {sasPanduanStep === 'unduh' && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Android Card */}
                            <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-5 space-y-4">
                              <div className="flex items-center justify-between gap-2">
                                <span className="bg-emerald-600 text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                                  Pengguna Android
                                </span>
                                <span className="text-xs font-bold text-emerald-800">SMK TP1 Exambrowser</span>
                              </div>
                              <ol className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                                <li className="flex items-start gap-2.5">
                                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                                  <span>Klik link Google Drive resmi yang dibagikan sekolah di bawah ini.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                                  <span>Buka file APK yang terunduh. Jika muncul peringatan <em>&quot;File ini mungkin berbahaya&quot;</em>, ketuk <strong>&quot;Buka file&quot;</strong>.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">3</span>
                                  <span>Izinkan instalasi aplikasi dari sumber ini pada pengaturan HP Anda.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">4</span>
                                  <span>Tekan <strong>Instal</strong> hingga aplikasi <em>SMK TP1 Exambrowser</em> terpasang.</span>
                                </li>
                              </ol>
                              <a
                                href={SAS_ANDROID_APK_DRIVE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black px-4 py-3 rounded-xl text-xs uppercase tracking-wider shadow-md transition active:scale-95 touch-manipulation"
                              >
                                <Download className="w-4 h-4" />
                                <span>Buka Google Drive APK Ujian</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>

                            {/* iPhone / iOS Card */}
                            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                              <div className="space-y-4">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="bg-slate-900 text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                                    Pengguna iPhone / iOS
                                  </span>
                                  <span className="text-xs font-bold text-slate-700">SafeExamBrowser</span>
                                </div>
                                <ol className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                                  <li className="flex items-start gap-2.5">
                                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                                    <span>Buka <strong>App Store</strong> di iPhone Anda.</span>
                                  </li>
                                  <li className="flex items-start gap-2.5">
                                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                                    <span>Cari aplikasi bernama <strong>SafeExamBrowser</strong>.</span>
                                  </li>
                                  <li className="flex items-start gap-2.5">
                                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">3</span>
                                    <span>Tekan <strong>Instal / Dapatkan</strong> dan tunggu hingga selesai terpasang.</span>
                                  </li>
                                </ol>
                              </div>
                              <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 font-medium leading-relaxed">
                                <strong className="block font-black text-blue-950 mb-0.5">Catatan Keamanan Aplikasi:</strong>
                                Aplikasi ujian 100% aman dan tidak membagikan data sensitif HP siswa. Peringatan keamanan pada Android hanya muncul karena file diinstal langsung di luar Google Play Store.
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 2: PERINGATAN SEBELUM MEMBUKA APLIKASI */}
                      {sasPanduanStep === 'peringatan' && (
                        <div className="space-y-4">
                          <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 space-y-3">
                            <h4 className="font-black text-slate-900 text-sm sm:text-base flex items-center gap-2">
                              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                              <span>4 Peringatan Wajib Sebelum Membuka Aplikasi Ujian</span>
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 font-medium">
                              <div className="bg-white p-3.5 rounded-xl border border-amber-200/70 flex items-start gap-2.5">
                                <span className="w-6 h-6 rounded-lg bg-amber-500 text-white font-black text-xs flex items-center justify-center shrink-0">1</span>
                                <span>Pastikan baterai HP <strong>&gt; 70%</strong> dan koneksi internet stabil serta aktif sebelum ujian dimulai.</span>
                              </div>
                              <div className="bg-white p-3.5 rounded-xl border border-amber-200/70 flex items-start gap-2.5">
                                <span className="w-6 h-6 rounded-lg bg-amber-500 text-white font-black text-xs flex items-center justify-center shrink-0">2</span>
                                <span>Matikan fitur <strong>Mode Baca (Reading Mode)</strong> pada HP jika sedang aktif agar soal tampil sempurna.</span>
                              </div>
                              <div className="bg-white p-3.5 rounded-xl border border-amber-200/70 flex items-start gap-2.5">
                                <span className="w-6 h-6 rounded-lg bg-amber-500 text-white font-black text-xs flex items-center justify-center shrink-0">3</span>
                                <span>Matikan semua izin <strong>&quot;Tampilkan di atas aplikasi lain&quot;</strong> (opsional, jika muncul kendala saat login).</span>
                              </div>
                              <div className="bg-white p-3.5 rounded-xl border border-amber-200/70 flex items-start gap-2.5">
                                <span className="w-6 h-6 rounded-lg bg-amber-500 text-white font-black text-xs flex items-center justify-center shrink-0">4</span>
                                <span><strong>Dilarang mematikan HP atau keluar layar</strong> (Home, Back, Recent Apps, Split-Screen, Screenshot) &amp; aktifkan mode Jangan Ganggu (DND).</span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 space-y-2">
                              <h5 className="font-black text-rose-900 text-sm flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                                <span>Jika Terdeteksi Pelanggaran (Layar Merah &amp; Berdering)</span>
                              </h5>
                              <p className="text-xs sm:text-sm text-rose-900/90 leading-relaxed font-medium">
                                Keluar aplikasi atau melepas sematan layar memicu sistem <strong>Lock Task (Layar Merah + Alarm volume maksimal)</strong> dan logout otomatis. Tetap tenang dan <strong>segera laporkan kepada Pengawas Ruangan</strong> untuk membuka kunci (<em>BUKA KUNCI PENGAWAS</em>).
                              </p>
                            </div>

                            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 space-y-2.5">
                              <h5 className="font-black text-blue-950 text-sm flex items-center gap-2">
                                <PhoneCall className="w-4 h-4 text-blue-600 shrink-0" />
                                <span>Kontak Bantuan Teknis Apabila Terkendala</span>
                              </h5>
                              <p className="text-xs text-blue-900 font-medium">
                                Jika aplikasi masih bermasalah saat persiapan atau di ruang ujian, segera hubungi tim teknis berikut:
                              </p>
                              <div className="flex flex-wrap gap-2">
                                <span className="bg-white border border-blue-200 text-blue-900 font-black text-xs px-3 py-1.5 rounded-xl">1. Rizal (Studio)</span>
                                <span className="bg-white border border-blue-200 text-blue-900 font-black text-xs px-3 py-1.5 rounded-xl">2. Pak Elang (Wakil)</span>
                                <span className="bg-white border border-blue-200 text-blue-900 font-black text-xs px-3 py-1.5 rounded-xl">3. Bu Reni (Wakil)</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 3: CARA MEMULAI, LOGIN & SOLUSI KENDALA */}
                      {sasPanduanStep === 'login' && (
                        <div className="space-y-4">
                          {/* Mulai Ujian Android vs iPhone */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
                              <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                                Cara Mulai Ujian • Android
                              </span>
                              <h5 className="font-black text-slate-900 text-sm">SMK TP1 Exambrowser</h5>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                                Buka aplikasi ujian &rarr; Pastikan status <em>Pemeriksaan Keamanan Perangkat</em> aman &rarr; Centang persetujuan tata tertib &rarr; Klik tombol <strong>Mulai Ujian</strong>.
                              </p>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
                              <span className="text-[10px] font-black uppercase tracking-wider bg-slate-900 text-white px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                                <QrCode className="w-3 h-3" />
                                Cara Mulai Ujian • iPhone / iOS
                              </span>
                              <h5 className="font-black text-slate-900 text-sm">SafeExamBrowser (SEB)</h5>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                                Buka aplikasi <strong>SafeExamBrowser</strong> &rarr; Pilih menu <strong>Scan Barcode / QR Code</strong> &rarr; Scan barcode ujian yang telah diberikan oleh pengawas/panitia.
                              </p>
                            </div>
                          </div>

                          {/* Cara Login */}
                          <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="space-y-1.5">
                              <h5 className="font-black text-indigo-950 text-sm sm:text-base flex items-center gap-2">
                                <KeyRound className="w-4 h-4 text-indigo-600 shrink-0" />
                                <span>Cara Login ke Portal Ujian</span>
                              </h5>
                              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                                Masukkan <strong>No. Ujian</strong> pada kolom <em>Nomor ujian</em> dan <strong>Password</strong> yang tertera pada <strong>Kartu Login Peserta PAS Ganjil 2026</strong>, lalu klik <strong>Masuk ke portal ujian</strong>.
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleZoom(
                                  sasPanduanSlides[4].imageUrl,
                                  `${sasPanduanSlides[4].pageLabel} • ${sasPanduanSlides[4].title}`,
                                  sasPanduanGalleryItems,
                                  4
                                )
                              }
                              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider shrink-0 cursor-pointer active:scale-95 touch-manipulation"
                            >
                              <ZoomIn className="w-3.5 h-3.5" />
                              <span>Lihat Contoh Kartu</span>
                            </button>
                          </div>

                          {/* Solusi 2 Kendala Login */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-rose-50/80 border border-rose-200 rounded-2xl p-5 space-y-2">
                              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider bg-rose-600 text-white px-2.5 py-0.5 rounded-full">
                                Kendala 1 • Akun Diblokir
                              </span>
                              <h5 className="font-black text-rose-950 text-sm">
                                Pesan: &quot;Akun Anda diblokir (Alasan: Administrasi belum selesai)&quot;
                              </h5>
                              <p className="text-xs sm:text-sm text-rose-900/90 leading-relaxed font-medium">
                                Peserta tidak dapat mengikuti ujian sebelum administrasi diselesaikan. <strong>Segera hubungi Tata Usaha (TU) dan Wali Kelas (Walas)</strong> untuk penyelesaian agar akun dapat dibuka kembali.
                              </p>
                            </div>

                            <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-5 space-y-2">
                              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider bg-amber-600 text-white px-2.5 py-0.5 rounded-full">
                                Kendala 2 • Terdeteksi Mode Lobby
                              </span>
                              <h5 className="font-black text-amber-950 text-sm">
                                Pesan: &quot;Mode Lobby Saja (Browser Tidak Diizinkan Ujian)&quot;
                              </h5>
                              <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed font-medium">
                                Terjadi jika membuka portal lewat browser biasa atau aplikasi versi lama. Peserta wajib <strong>menginstal versi terbaru</strong> aplikasi <em>SMK TP1 Exambrowser</em> / <em>SafeExamBrowser</em> dari tautan resmi sekolah.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 4: TATA TERTIB PELAKSANAAN UJIAN */}
                      {sasPanduanStep === 'tatib' && (
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-black text-slate-900 text-sm sm:text-base">
                              9 Poin Tata Tertib Pelaksanaan Ujian PAS / SAS Ganjil 2026
                            </h4>
                            <span className="text-xs font-black bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                              Durasi 90 Menit • Min. 60 Menit • Aplikasi + LJK
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {[
                              'Login ke dalam aplikasi ujian untuk membuka mata pelajaran yang sedang berlangsung.',
                              'Peserta ujian menerima kertas Lembar Jawaban Komputer (LJK) dari pengawas ruang.',
                              'Baca soal dengan saksama; jika ada kendala soal atau aplikasi, segera lapor kepada pengawas.',
                              'WAJIB mengisi jawaban di Aplikasi Ujian DAN menyalinnya di kertas LJK.',
                              'Waktu pengerjaan soal 90 menit. Batas minimal pengerjaan 60 menit (sebelum 60 menit tidak dapat keluar mapel).',
                              'Setelah selesai, temui pengawas/proktor untuk meminta akses keluar dari aplikasi ujian.',
                              'Hanya Pengawas / Proktor yang dapat memberikan akses keluar dari aplikasi ujian.',
                              'Setelah selesai, kumpulkan kembali kertas LJK kepada pengawas ruangan.',
                              'Peserta dilarang keluar ruangan sebelum Pengawas memberikan izin meninggalkan ruangan.',
                            ].map((rule, idx) => (
                              <div
                                key={idx}
                                className={`p-3.5 rounded-xl border flex items-start gap-3 text-xs sm:text-sm font-medium ${
                                  idx === 3 || idx === 4
                                    ? 'bg-amber-50 border-amber-300 text-slate-900 font-bold'
                                    : 'bg-white border-slate-200 text-slate-700'
                                }`}
                              >
                                <span className={`w-6 h-6 rounded-lg font-black text-xs flex items-center justify-center shrink-0 ${
                                  idx === 3 || idx === 4 ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'
                                }`}>
                                  {idx + 1}
                                </span>
                                <span className="leading-relaxed">{rule}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* SLIDE SLIDER VIEW FOR ALL 7 PANDUAN PDF PAGES */
                    <div className="space-y-4">
                      {/* Active Slide Metadata Bar */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 bg-slate-900 text-white rounded-2xl border border-slate-800">
                        <div className="space-y-1 min-w-0">
                          <span className="bg-emerald-500 text-slate-950 text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                            {sasPanduanSlides[sasPanduanSlideIdx].pageLabel}
                          </span>
                          <h4 className="text-base sm:text-lg font-black text-white leading-snug">
                            {sasPanduanSlides[sasPanduanSlideIdx].title}
                          </h4>
                          <p className="text-xs text-slate-300 font-medium">
                            {sasPanduanSlides[sasPanduanSlideIdx].subtitle}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              handleZoom(
                                sasPanduanSlides[sasPanduanSlideIdx].imageUrl,
                                `${sasPanduanSlides[sasPanduanSlideIdx].pageLabel} • ${sasPanduanSlides[sasPanduanSlideIdx].title}`,
                                sasPanduanGalleryItems,
                                sasPanduanSlideIdx
                              )
                            }
                            className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Zoom Penuh</span>
                          </button>
                          <a
                            href={sasPanduanSlides[sasPanduanSlideIdx].imageUrl}
                            download={sasPanduanSlides[sasPanduanSlideIdx].downloadName}
                            className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider transition active:scale-95 touch-manipulation"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Unduh Slide</span>
                          </a>
                        </div>
                      </div>

                      {/* Mobile Select & Slide Strip */}
                      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                        {sasPanduanSlides.map((slide, idx) => (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => {
                              setSasPanduanSlideIdx(idx);
                              setSasPanduanZoom(1);
                            }}
                            className={`px-3 py-2 rounded-xl border text-left transition-all shrink-0 cursor-pointer touch-manipulation ${
                              sasPanduanSlideIdx === idx
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300'
                            }`}
                          >
                            <div className="text-[10px] font-black uppercase opacity-85">{slide.pageLabel}</div>
                            <div className="text-xs font-black whitespace-nowrap">{slide.shortLabel}</div>
                          </button>
                        ))}
                      </div>

                      {/* Inline Zoom Controls */}
                      <div className="flex flex-wrap items-center justify-between text-xs bg-slate-100 p-2.5 rounded-xl border border-slate-200 text-slate-700 gap-2">
                        <div className="flex items-center gap-1.5 font-bold">
                          <span className="text-slate-500">Kontrol Zoom:</span>
                          <button
                            type="button"
                            onClick={() => setSasPanduanZoom((prev) => Math.max(0.8, Number((prev - 0.25).toFixed(2))))}
                            className="px-2.5 py-1.5 bg-white hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-black cursor-pointer active:scale-95 touch-manipulation"
                          >
                            - Zoom
                          </button>
                          <button
                            type="button"
                            onClick={() => setSasPanduanZoom(1)}
                            className="px-2.5 py-1.5 bg-white hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-black cursor-pointer active:scale-95 touch-manipulation"
                          >
                            {Math.round(sasPanduanZoom * 100)}% (Reset)
                          </button>
                          <button
                            type="button"
                            onClick={() => setSasPanduanZoom((prev) => Math.min(2.5, Number((prev + 0.25).toFixed(2))))}
                            className="px-2.5 py-1.5 bg-white hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-black cursor-pointer active:scale-95 touch-manipulation"
                          >
                            + Zoom
                          </button>
                        </div>
                        <span className="text-[11px] text-slate-500 font-medium">
                          💡 Ketuk 2x gambar untuk zoom atau geser slide kiri/kanan
                        </span>
                      </div>

                      {/* Interactive Slide Stage */}
                      <div
                        className="relative bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-800 select-none"
                        onDoubleClick={() => setSasPanduanZoom((prev) => (prev === 1 ? 1.8 : 1))}
                      >
                        <div className="min-h-[240px] sm:min-h-[380px] max-h-[80vh] overflow-auto flex items-center justify-center p-2 sm:p-4 bg-slate-900/95">
                          <img
                            src={sasPanduanSlides[sasPanduanSlideIdx].imageUrl}
                            alt={sasPanduanSlides[sasPanduanSlideIdx].title}
                            style={{ transform: `scale(${sasPanduanZoom})`, transformOrigin: 'top center' }}
                            className="w-full max-w-4xl h-auto object-contain transition-transform duration-200 shadow-2xl rounded-xl bg-white"
                            loading="eager"
                            decoding="async"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSasPanduanSlideIdx((prev) => (prev === 0 ? sasPanduanSlides.length - 1 : prev - 1));
                            setSasPanduanZoom(1);
                          }}
                          className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 bg-slate-950/85 hover:bg-emerald-600 text-white p-2.5 sm:p-3 rounded-2xl shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer touch-manipulation border border-white/15"
                          aria-label="Slide Panduan Sebelumnya"
                        >
                          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSasPanduanSlideIdx((prev) => (prev === sasPanduanSlides.length - 1 ? 0 : prev + 1));
                            setSasPanduanZoom(1);
                          }}
                          className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 bg-slate-950/85 hover:bg-emerald-600 text-white p-2.5 sm:p-3 rounded-2xl shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer touch-manipulation border border-white/15"
                          aria-label="Slide Panduan Selanjutnya"
                        >
                          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 1: OFFICIAL ATTACHED IMAGES (2 PAGES) */}
              {sasActiveTab === 'dokumen' && (
                <div className="space-y-6">
                  {/* Slide Selector + Actions */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 bg-slate-900 text-white rounded-2xl border border-slate-800">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-amber-400 text-slate-950 text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          {sasAttachments[sasSelectedSlide].pageLabel}
                        </span>
                        <span className="bg-indigo-500/20 text-indigo-200 text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-indigo-400/30">
                          Lampiran Resmi SAS Ganjil
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                        {sasAttachments[sasSelectedSlide].title}
                      </h3>
                      <p className="text-xs text-slate-300 font-medium">
                        {sasAttachments[sasSelectedSlide].subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          handleZoom(
                            sasAttachments[sasSelectedSlide].imageUrl,
                            `${sasAttachments[sasSelectedSlide].pageLabel} • ${sasAttachments[sasSelectedSlide].title}`,
                            sasAttachmentGalleryItems,
                            sasSelectedSlide
                          )
                        }
                        className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePrintImage(sasAttachments[sasSelectedSlide].imageUrl, sasAttachments[sasSelectedSlide].title)}
                        className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Cetak</span>
                      </button>

                      <a
                        href={sasAttachments[sasSelectedSlide].imageUrl}
                        download={sasAttachments[sasSelectedSlide].downloadName}
                        className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider transition active:scale-95 cursor-pointer touch-manipulation"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Unduh</span>
                      </a>

                      {sasSelectedSlide === 0 && (
                        <a
                          href={SAS_JADWAL_HAL1_PDF_URL}
                          download="JADWAL-SAS-GANJIL-2026-2027-HAL-1-SMK-TANJUNG-PRIOK-1.pdf"
                          className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider transition active:scale-95 cursor-pointer touch-manipulation"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>PDF Hal. 1</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Quick Switcher Buttons for Both Pages */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {sasAttachments.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSasSelectedSlide(idx);
                          setSasInSliderZoom(1);
                        }}
                        className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer touch-manipulation ${
                          sasSelectedSlide === idx
                            ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400/30 shadow-sm'
                            : 'bg-slate-50 border-slate-200 hover:border-amber-300 hover:bg-amber-50/40'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                            sasSelectedSlide === idx ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {item.pageLabel}
                          </span>
                          <p className="text-xs sm:text-sm font-black text-slate-900 mt-1.5 leading-snug">
                            {item.title}
                          </p>
                        </div>
                        <ChevronRight className={`w-5 h-5 shrink-0 ${sasSelectedSlide === idx ? 'text-amber-600' : 'text-slate-400'}`} />
                      </button>
                    ))}
                  </div>

                  {/* Inline Zoom Bar */}
                  <div className="flex flex-wrap items-center justify-between text-xs bg-slate-100 p-2.5 rounded-xl border border-slate-200 text-slate-700 gap-2">
                    <div className="flex items-center gap-1.5 font-bold">
                      <span className="text-slate-500">Kontrol Zoom:</span>
                      <button
                        type="button"
                        onClick={() => setSasInSliderZoom((prev) => Math.max(0.7, prev - 0.2))}
                        className="px-2.5 py-1.5 bg-white hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-black shadow-xs cursor-pointer active:scale-95 touch-manipulation"
                      >
                        - Zoom
                      </button>
                      <button
                        type="button"
                        onClick={() => setSasInSliderZoom(1)}
                        className="px-2.5 py-1.5 bg-white hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-black shadow-xs cursor-pointer active:scale-95 touch-manipulation"
                      >
                        {Math.round(sasInSliderZoom * 100)}% (Reset)
                      </button>
                      <button
                        type="button"
                        onClick={() => setSasInSliderZoom((prev) => Math.min(2.4, prev + 0.2))}
                        className="px-2.5 py-1.5 bg-white hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-black shadow-xs cursor-pointer active:scale-95 touch-manipulation"
                      >
                        + Zoom
                      </button>
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      💡 Ketuk 2x pada gambar atau klik tombol &quot;Zoom&quot; untuk melihat lebih jelas di HP
                    </div>
                  </div>

                  {/* Image Preview Stage */}
                  <div
                    className="relative bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-800 select-none"
                    onDoubleClick={() => setSasInSliderZoom((prev) => (prev === 1 ? 1.8 : 1))}
                  >
                    <div className="min-h-[220px] sm:min-h-[380px] max-h-[82vh] overflow-auto flex items-center justify-center p-1.5 sm:p-4 bg-slate-900/90 cursor-grab active:cursor-grabbing">
                      <img
                        src={sasAttachments[sasSelectedSlide].imageUrl}
                        alt={sasAttachments[sasSelectedSlide].title}
                        style={{ transform: `scale(${sasInSliderZoom})`, transformOrigin: 'top center' }}
                        className="w-full h-auto object-contain transition-transform duration-200 shadow-2xl rounded-lg bg-white"
                        loading="eager"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSasSelectedSlide((prev) => (prev === 0 ? sasAttachments.length - 1 : prev - 1));
                        setSasInSliderZoom(1);
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-slate-950/85 hover:bg-amber-500 text-white p-2.5 sm:p-3 rounded-2xl shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer touch-manipulation border border-white/10"
                      aria-label="Lampiran Sebelumnya"
                    >
                      <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSasSelectedSlide((prev) => (prev === sasAttachments.length - 1 ? 0 : prev + 1));
                        setSasInSliderZoom(1);
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-950/85 hover:bg-amber-500 text-white p-2.5 sm:p-3 rounded-2xl shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer touch-manipulation border border-white/10"
                      aria-label="Lampiran Selanjutnya"
                    >
                      <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: MOBILE-FIRST INTERACTIVE SCHEDULE BY CLASS & DAY */}
              {sasActiveTab === 'jadwal' && (
                <div className="space-y-6">
                  {/* Filter Day & Class */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
                    <div>
                      <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 block mb-2">
                        1. Pilih Hari Pelaksanaan (7 – 11 Desember 2026)
                      </span>
                      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                        {sasDaySchedules.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setSasSelectedDay(d.id)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all shrink-0 cursor-pointer touch-manipulation border ${
                              sasSelectedDay === d.id
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-50'
                            }`}
                          >
                            {d.hari} ({d.tanggal.slice(0, 5)})
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 block mb-2">
                        2. Pilih Kelas Peserta
                      </span>
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                        {SAS_CLASSES.map((kelas) => (
                          <button
                            key={kelas}
                            type="button"
                            onClick={() => setSasSelectedClass(kelas)}
                            className={`px-3 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all shrink-0 cursor-pointer touch-manipulation border ${
                              sasSelectedClass === kelas
                                ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/20'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                            }`}
                          >
                            {kelas}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Selected Class Daily Cards */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        Jadwal {sasSelectedClass} • {activeSasDayData.hari}, {activeSasDayData.tanggal}
                      </h3>
                      <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                        Istirahat: {activeSasDayData.istirahat}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {activeSasDayData.slots.map((slot) => {
                        const entry = slot.entries.find((e) => e.kelas === sasSelectedClass);
                        const hasExam = entry && entry.mapelCode !== '-';
                        const mapelName = entry ? getSasMapelName(entry.mapelCode) : '-';
                        const pengawasName = entry ? getSasPengawasName(entry.pengawasCode) : '-';

                        return (
                          <div
                            key={slot.jam}
                            className={`p-5 rounded-2xl border transition-all ${
                              hasExam
                                ? 'bg-white border-indigo-200 shadow-sm'
                                : 'bg-slate-50 border-slate-200 opacity-75'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className={`px-2.5 py-1 rounded-lg text-xs font-black uppercase ${
                                hasExam ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                              }`}>
                                Jam Ke-{slot.jam}
                              </span>
                              <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-indigo-500" />
                                {slot.waktu} WIB
                              </span>
                            </div>

                            {hasExam ? (
                              <div className="space-y-3">
                                <div>
                                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 block">
                                    Mata Pelajaran (Kode {entry.mapelCode})
                                  </span>
                                  <h4 className="text-sm sm:text-base font-black text-slate-900 mt-0.5 leading-snug">
                                    {mapelName}
                                  </h4>
                                </div>
                                <div className="pt-2.5 border-t border-slate-100">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                                    Pengawas Ruang (Kode {entry.pengawasCode})
                                  </span>
                                  <p className="text-xs sm:text-sm font-bold text-indigo-700 mt-0.5">
                                    {pengawasName}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <div className="py-4 text-center text-xs font-bold text-slate-400">
                                Tidak ada jadwal ujian pada jam ini
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: SEARCH 22 PENGAWAS & 79 MAPEL CODES */}
              {sasActiveTab === 'kode' && (
                <div className="space-y-6">
                  <div className="relative">
                    <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={sasKodeQuery}
                      onChange={(e) => setSasKodeQuery(e.target.value)}
                      placeholder="Cari nama guru pengawas, mata pelajaran, atau kode (mis: 03, Matematika, M. Arif)..."
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* 22 Pengawas */}
                    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-black text-slate-900 text-sm uppercase tracking-wider">
                          Daftar Pengawas Ruang ({filteredSasPengawas.length}/22)
                        </h4>
                        <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full">
                          Kode 01–22
                        </span>
                      </div>
                      <div className="max-h-80 overflow-y-auto space-y-1.5 pr-1">
                        {filteredSasPengawas.map((p) => (
                          <div key={p.code} className="bg-white px-3 py-2 rounded-xl border border-slate-100 flex items-center gap-3 text-xs">
                            <span className="font-mono font-black bg-indigo-600 text-white px-2 py-0.5 rounded-md shrink-0">
                              {p.code}
                            </span>
                            <span className="font-bold text-slate-800">{p.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 79 Mapel */}
                    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-black text-slate-900 text-sm uppercase tracking-wider">
                          Daftar Kode Mata Pelajaran ({filteredSasMapel.length}/79)
                        </h4>
                        <span className="text-[10px] font-black bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">
                          Kode 01–79
                        </span>
                      </div>
                      <div className="max-h-80 overflow-y-auto space-y-1.5 pr-1">
                        {filteredSasMapel.map((m) => (
                          <div key={m.code} className="bg-white px-3 py-2 rounded-xl border border-slate-100 flex items-center gap-3 text-xs">
                            <span className="font-mono font-black bg-amber-500 text-white px-2 py-0.5 rounded-md shrink-0">
                              {m.code}
                            </span>
                            <span className="font-bold text-slate-800">{m.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* =========================================================================
              FEATURED SECTION 2: UJIAN KELAS INDUSTRI TIKTOK SHOP BY TOKOPEDIA (4 DESEMBER 2026)
             ========================================================================= */}
          <WsaTiktokSection
            wsaActiveTab={wsaActiveTab}
            setWsaActiveTab={setWsaActiveTab}
            handleZoom={handleZoom}
            handlePrintImage={handlePrintImage}
          />

          {/* =========================================================================
              FEATURED SECTION 3: AKSES KATALOG BUKU KEMENDIKDASMEN RI
             ========================================================================= */}
          <article id="katalog-buku" className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden border border-teal-200/80 scroll-mt-24">
            {/* Header Banner with High-Contrast Emerald & Teal Theme */}
            <header className="bg-gradient-to-br from-[#022c22] via-[#064e3b] to-[#0f172a] p-6 md:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none hidden sm:block">
                <BookMarked className="w-80 h-80 text-white" />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-center gap-2 md:gap-3">
                  <span className="bg-amber-400 text-slate-950 font-black px-3.5 py-1 rounded-full text-[11px] md:text-xs uppercase tracking-widest shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 fill-current" />
                    <span>SUMBER BELAJAR RESMI</span>
                  </span>
                  <span className="text-white/40 hidden sm:inline">•</span>
                  <span className="bg-teal-500/20 backdrop-blur-md text-teal-200 border border-teal-400/30 px-3 py-1 rounded-full text-[11px] md:text-xs font-bold flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5 text-teal-300" />
                    <span>KEMENDIKDASMEN RI</span>
                  </span>
                  <span className="bg-emerald-500/20 backdrop-blur-md text-emerald-200 border border-emerald-400/30 px-3 py-1 rounded-full text-[11px] md:text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                    <span>100% GRATIS &amp; LEGAL</span>
                  </span>
                </div>

                <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                  Akses Katalog Buku Kurikulum Merdeka Kemendikdasmen RI
                </h2>

                <p className="text-teal-100/90 leading-relaxed text-sm md:text-base lg:text-lg max-w-3xl font-medium">
                  Portal resmi Sistem Informasi Perbukuan Kementerian Pendidikan Dasar dan Menengah RI. Akses dan unduh gratis ribuan <strong>Buku Teks Utama Siswa</strong>, <strong>Buku Panduan Guru</strong>, dan <strong>Buku Nonteks Pengayaan</strong> terverifikasi untuk jenjang SMK (Fase E &amp; F), SMA, SMP, dan SD.
                </p>

                {/* Primary Action Buttons in Header */}
                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <a
                    href="https://buku.kemendikdasmen.go.id/katalog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-teal-400 hover:bg-teal-300 text-slate-950 font-black px-6 py-3.5 rounded-2xl text-xs md:text-sm uppercase tracking-wider transition-all duration-200 shadow-lg shadow-teal-500/25 active:scale-95 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 md:w-5 md:h-5 text-slate-950" />
                    <span>AKSES KATALOG BUKU</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText("https://buku.kemendikdasmen.go.id/katalog").then(() => {
                        setCopiedKatalogLink(true);
                        setTimeout(() => setCopiedKatalogLink(false), 2500);
                      });
                    }}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-5 py-3.5 rounded-2xl text-xs md:text-sm uppercase tracking-wider backdrop-blur-md transition-all active:scale-95 cursor-pointer"
                  >
                    {copiedKatalogLink ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-300 font-black">Tautan Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-teal-300" />
                        <span>Salin Tautan Resmi</span>
                      </>
                    )}
                  </button>

                  <Link
                    to="/tautan"
                    className="inline-flex items-center gap-1.5 text-teal-300 hover:text-white font-bold text-xs md:text-sm px-3 py-2 transition"
                  >
                    <span>Lihat di Halaman Tautan</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </header>

            <div className="p-6 md:p-12 space-y-10">
              {/* Feature 3 Cards Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-teal-50/80 to-emerald-50/50 p-6 md:p-8 rounded-3xl border border-teal-100/80 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center mb-5 shadow-md shadow-teal-600/20">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-teal-100 text-teal-800 px-2.5 py-1 rounded-full mb-3 inline-block">
                      Untuk Siswa SMK
                    </span>
                    <h3 className="text-lg font-black text-slate-900 mb-2">Buku Teks Siswa (Fase E &amp; F)</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      Buku teks utama resmi untuk Kelas X (Fase E) dan Kelas XI-XII (Fase F) mencakup mata pelajaran umum serta konsentrasi kejuruan Pemesinan Kapal, Otomotif TKRO, DKV, dan Teknik Logistik.
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-teal-100 text-teal-700 font-bold text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-teal-600" />
                    <span>Format PDF Full Version</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50/80 to-indigo-50/50 p-6 md:p-8 rounded-3xl border border-blue-100/80 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-5 shadow-md shadow-blue-600/20">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full mb-3 inline-block">
                      Untuk Pendidik &amp; Guru
                    </span>
                    <h3 className="text-lg font-black text-slate-900 mb-2">Buku Panduan Guru</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      Pedoman mengajar resmi memuat strategi pembelajaran berdiferensiasi, Capaian Pembelajaran (CP), Alur Tujuan Pembelajaran (ATP), dan instrumen asesmen Kurikulum Merdeka.
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-blue-100 text-blue-700 font-bold text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span>Panduan Modul Ajar</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-amber-50/80 to-orange-50/50 p-6 md:p-8 rounded-3xl border border-amber-100/80 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center mb-5 shadow-md shadow-amber-600/20">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full mb-3 inline-block">
                      Literasi Vokasi
                    </span>
                    <h3 className="text-lg font-black text-slate-900 mb-2">Buku Nonteks &amp; Pengayaan</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      Buku bacaan interaktif penguat karakter Profil Pelajar Pancasila, wawasan keselamatan kerja K3, budaya industri, dan keterampilan teknologi abad ke-21.
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-amber-100 text-amber-700 font-bold text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-amber-600" />
                    <span>Bebas Akses Tanpa Registrasi</span>
                  </div>
                </div>
              </div>

              {/* Step by Step Guide Container */}
              <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl border border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-teal-400 font-mono text-xs uppercase tracking-widest block font-bold">
                      Panduan Praktis Smartphone &amp; Komputer
                    </span>
                    <h3 className="text-xl md:text-2xl font-black text-white mt-1">
                      Cara Akses &amp; Unduh Buku Kurikulum Merdeka
                    </h3>
                  </div>
                  <a
                    href="https://buku.kemendikdasmen.go.id/katalog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-black px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition self-start sm:self-auto shrink-0 cursor-pointer"
                  >
                    <span>Kunjungi Portal Resmi</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                    <div className="w-8 h-8 rounded-xl bg-teal-500 text-slate-950 font-black flex items-center justify-center text-sm mb-3">
                      1
                    </div>
                    <div className="font-bold text-white text-sm mb-1">Buka Katalog</div>
                    <div className="text-xs text-slate-300 leading-relaxed font-mono truncate">
                      buku.kemendikdasmen.go.id/katalog
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                    <div className="w-8 h-8 rounded-xl bg-teal-500 text-slate-950 font-black flex items-center justify-center text-sm mb-3">
                      2
                    </div>
                    <div className="font-bold text-white text-sm mb-1">Pilih Jenjang SMK</div>
                    <div className="text-xs text-slate-300 leading-relaxed">
                      Filter ke jenjang <strong>SMK</strong> dan tentukan fase belajar (Fase E atau Fase F).
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                    <div className="w-8 h-8 rounded-xl bg-teal-500 text-slate-950 font-black flex items-center justify-center text-sm mb-3">
                      3
                    </div>
                    <div className="font-bold text-white text-sm mb-1">Pilih Mata Pelajaran</div>
                    <div className="text-xs text-slate-300 leading-relaxed">
                      Cari buku mapel umum atau dasar kejuruan (DKV, TKRO, TPK, Logistik).
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                    <div className="w-8 h-8 rounded-xl bg-teal-500 text-slate-950 font-black flex items-center justify-center text-sm mb-3">
                      4
                    </div>
                    <div className="font-bold text-white text-sm mb-1">Unduh Dokumen PDF</div>
                    <div className="text-xs text-slate-300 leading-relaxed">
                      Klik <strong>&quot;Unduh PDF&quot;</strong> atau <strong>&quot;Baca Online&quot;</strong> langsung dari HP.
                    </div>
                  </div>
                </div>
              </div>

              {/* Kurikulum Team Notice */}
              <div className="p-4 md:p-5 bg-teal-50 rounded-2xl border border-teal-200/80 flex items-start gap-3.5 text-teal-900">
                <ShieldCheck className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                <div className="text-xs md:text-sm leading-relaxed">
                  <span className="font-black block uppercase tracking-wide text-teal-950 mb-0.5">
                    Himbauan Tim Kurikulum SMK Tanjung Priok 1:
                  </span>
                  Seluruh peserta didik dihimbau mengunduh buku teks digital sesuai jadwal KBM aktif untuk menunjang pembelajaran mandiri di rumah dan persiapan menghadapi asesmen berkala.
                </div>
              </div>
            </div>
          </article>

          {/* =========================================================================
              UKK ANNOUNCEMENT SECTION
             ========================================================================= */}
          <article id="ukk" className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-blue-100 scroll-mt-24">
            <header className="bg-gradient-to-r from-[#0f172a] to-[#3b82f6] p-8 text-white">
              <div className="flex items-center space-x-3 mb-4">
                <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-white/30">Info Kurikulum</span>
                <span className="text-white/60">•</span>
                <span className="text-blue-200 text-xs font-semibold">Tahun Ajaran 2026/2027</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white">Pelaksanaan Uji Kompetensi Keahlian (UKK) Mandiri</h2>
              <p className="text-blue-100 text-sm mt-2">Panduan persiapan teknis bagi peserta didik Kelas XII untuk 4 konsentrasi keahlian.</p>
            </header>
            <div className="p-8">
              <p className="text-gray-600 leading-relaxed mb-6 font-medium">
                Uji Kompetensi Keahlian (UKK) Mandiri SMK Tanjung Priok 1 merupakan indikator utama pencapaian standar kompetensi lulusan vokasi yang diselaraskan dengan kebutuhan dunia usaha dan dunia industri (DUDI).
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <h4 className="font-bold text-[#0f172a] text-sm mb-1">Standarisasi Penguji</h4>
                  <p className="text-xs text-gray-500">Dinilai langsung oleh asesor internal sekolah dan asesor eksternal perwakilan industri mitra resmi.</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <h4 className="font-bold text-[#0f172a] text-sm mb-1">Sertifikasi BNSP</h4>
                  <p className="text-xs text-gray-500">Peserta yang kompeten berhak mendapatkan sertifikat berlisensi Badan Nasional Sertifikasi Profesi (BNSP).</p>
                </div>
              </div>
            </div>
          </article>
        </motion.div>
      </div>

      {/* Global Image Zoom Lightbox Modal */}
      {zoomImageUrl && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex flex-col justify-between p-3 md:p-6 select-none"
          onClick={() => setZoomImageUrl(null)}
        >
          {/* Top Bar with Controls */}
          <div className="flex flex-wrap items-center justify-between text-white pb-3 border-b border-white/10 z-20 gap-2" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs md:text-sm font-bold bg-pink-600 px-3 py-1 rounded-lg truncate max-w-[210px] sm:max-w-md">
                {zoomTitle}
              </span>
              <span className="text-xs text-slate-400 hidden md:inline shrink-0">
                Skala: {Math.round(zoomScale * 100)}%
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {zoomGallery && zoomGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleZoomSlideStep('prev')}
                    className="p-2 rounded-xl bg-white/10 hover:bg-pink-600 text-white text-xs font-bold transition cursor-pointer active:scale-95 touch-manipulation flex items-center gap-1"
                    title="Slide Sebelumnya"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleZoomSlideStep('next')}
                    className="p-2 rounded-xl bg-white/10 hover:bg-pink-600 text-white text-xs font-bold transition cursor-pointer active:scale-95 touch-manipulation flex items-center gap-1"
                    title="Slide Selanjutnya"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setZoomScale((prev) => Math.max(0.5, prev - 0.25))}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition cursor-pointer active:scale-95 touch-manipulation"
                title="Perkecil"
              >
                - Zoom
              </button>
              <button
                type="button"
                onClick={() => setZoomScale(1)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition cursor-pointer active:scale-95 touch-manipulation"
                title="Reset Skala 100%"
              >
                100%
              </button>
              <button
                type="button"
                onClick={() => setZoomScale((prev) => Math.min(3, prev + 0.25))}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition cursor-pointer active:scale-95 touch-manipulation"
                title="Perbesar"
              >
                + Zoom
              </button>
              <button
                type="button"
                onClick={() => handlePrintImage(zoomImageUrl, zoomTitle)}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center gap-1 cursor-pointer active:scale-95 touch-manipulation"
                title="Cetak Dokumen"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Cetak</span>
              </button>
              <button
                type="button"
                onClick={() => setZoomImageUrl(null)}
                className="p-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white transition ml-1 sm:ml-2 cursor-pointer active:scale-95 touch-manipulation"
                title="Tutup Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Zoomable Image Container with Pan / Scroll */}
          <div 
            className="flex-1 flex items-center justify-center overflow-auto p-2 cursor-grab active:cursor-grabbing relative"
            onClick={(e) => e.stopPropagation()}
            onDoubleClick={() => setZoomScale(prev => prev === 1 ? 2 : 1)}
          >
            <img 
              src={zoomImageUrl} 
              alt={zoomTitle} 
              style={{ transform: `scale(${zoomScale})`, transformOrigin: 'center center' }}
              className="max-h-[85vh] max-w-full object-contain transition-transform duration-200 select-none shadow-2xl rounded-lg bg-white"
            />
          </div>

          {/* Bottom Hint */}
          <div className="text-center text-slate-400 text-xs py-2 border-t border-white/10 pointer-events-none flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4">
            <span>🔍 Ketuk 2x (double-tap) atau gunakan tombol zoom di atas untuk memperbesar.{zoomGallery && zoomGallery.length > 1 ? ` • Slide ${zoomGalleryIndex + 1} / ${zoomGallery.length}` : ''}</span>
          </div>
        </div>
      )}
    </main>
  );
};

export default News;
