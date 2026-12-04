import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Download,
  Printer,
  Search,
  Users,
  ShoppingBag,
  MapPin,
  Filter
} from 'lucide-react';
import {
  WSA_PDF_URL,
  wsaSlides,
  wsaStudents,
  type WsaSlide
} from '../services/wsaTiktokData';

interface WsaTiktokSectionProps {
  wsaActiveTab: 'slider' | 'peserta';
  setWsaActiveTab: React.Dispatch<React.SetStateAction<'slider' | 'peserta'>>;
  handleZoom: (
    url: string,
    title?: string,
    gallery?: { imageUrl: string; title: string }[],
    startIndex?: number
  ) => void;
  handlePrintImage: (imageUrl: string, title: string) => void;
}

export const WsaTiktokSection: React.FC<WsaTiktokSectionProps> = ({
  wsaActiveTab,
  setWsaActiveTab,
  handleZoom,
  handlePrintImage
}) => {
  const [wsaSelectedSlide, setWsaSelectedSlide] = useState<number>(0);
  const [wsaInSliderZoom, setWsaInSliderZoom] = useState<number>(1);
  const [wsaSearchQuery, setWsaSearchQuery] = useState<string>('');
  const [wsaSessionFilter, setWsaSessionFilter] = useState<'Semua' | 'Sesi 1' | 'Sesi 2' | 'Sesi 3'>('Semua');
  const [wsaLabFilter, setWsaLabFilter] = useState<string>('Semua');

  const filteredWsaStudents = useMemo(() => {
    const q = wsaSearchQuery.toLowerCase().trim();
    return wsaStudents.filter((s) => {
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.kelas.toLowerCase().includes(q) ||
        s.lab.toLowerCase().includes(q);
      const matchSession = wsaSessionFilter === 'Semua' || s.sesi === wsaSessionFilter;
      const matchLab =
        wsaLabFilter === 'Semua' || s.lab.toLowerCase() === wsaLabFilter.toLowerCase();
      return matchQuery && matchSession && matchLab;
    });
  }, [wsaSearchQuery, wsaSessionFilter, wsaLabFilter]);

  const wsaGalleryItems = useMemo(
    () =>
      wsaSlides.map((s: WsaSlide) => ({
        imageUrl: s.imageUrl,
        title: `${s.pageLabel} • ${s.title}`,
      })),
    []
  );

  return (
    <article id="wsa-tiktok" className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden border border-pink-200/80 scroll-mt-24">
      <header className="bg-gradient-to-br from-[#09090b] via-[#831843] to-[#0f172a] p-6 md:p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none hidden sm:block">
          <ShoppingBag className="w-80 h-80 text-white" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black px-3.5 py-1 rounded-full text-[11px] md:text-xs uppercase tracking-widest shadow-md flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>KELAS INDUSTRI • START ACADEMY (WSA)</span>
            </span>
            <span className="bg-emerald-500/20 backdrop-blur-md text-emerald-200 border border-emerald-400/30 px-3 py-1 rounded-full text-[11px] md:text-xs font-bold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-300" />
              <span>JUMAT, 4 DESEMBER 2026</span>
            </span>
            <span className="bg-white/15 backdrop-blur-md text-pink-100 border border-white/20 px-3 py-1 rounded-full text-[11px] md:text-xs font-bold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-pink-300" />
              <span>100 PESERTA • 3 SESI • 4 LAB DKV</span>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
            UJIAN KELAS INDUSTRI &ldquo;TIKTOK SHOP BY TOKOPEDIA&rdquo;
          </h2>

          <p className="text-pink-50/90 leading-relaxed text-sm md:text-base lg:text-lg max-w-3xl font-medium">
            Pelaksanaan <strong>Ujian Berbasis Komputer Kelas Industri Start Academy (WSA) – TikTok Shop by Tokopedia</strong> SMK Tanjung Priok 1 Jakarta Utara dilaksanakan pada hari <strong>Jumat, tanggal 4 Desember 2026</strong> dalam <strong>3 Sesi (08.30 – 11.30 WIB)</strong> di <strong>Lab 1, Lab 2, Lab 3, dan Lab 4 DKV</strong>.
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setWsaActiveTab('slider');
                handleZoom(
                  wsaSlides[wsaSelectedSlide].imageUrl,
                  `${wsaSlides[wsaSelectedSlide].pageLabel} • ${wsaSlides[wsaSelectedSlide].title}`,
                  wsaGalleryItems,
                  wsaSelectedSlide
                );
              }}
              className="inline-flex items-center gap-2 bg-pink-500 hover:bg-pink-400 text-white font-black px-4 sm:px-5 py-3 rounded-2xl text-xs md:text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95 cursor-pointer touch-manipulation"
            >
              <ZoomIn className="w-4 h-4" />
              <span>ZOOM SLIDE JADWAL ({wsaSlides[wsaSelectedSlide].pageLabel})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setWsaActiveTab('peserta');
                setTimeout(() => {
                  document.getElementById('wsa-tab-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 60);
              }}
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/25 font-black px-4 sm:px-5 py-3 rounded-2xl text-xs md:text-sm uppercase tracking-wider backdrop-blur-md transition-all active:scale-95 cursor-pointer touch-manipulation"
            >
              <Search className="w-4 h-4 text-pink-300" />
              <span>CARI NAMA &amp; RUANG LAB</span>
            </button>

            <a
              href={WSA_PDF_URL}
              download="Jadwal-Ujian-Kelas-Industri-TikTok-Shop-by-Tokopedia-4-Des-2026.pdf"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-4 py-3 rounded-2xl text-xs md:text-sm uppercase tracking-wider shadow-lg transition-all active:scale-95 touch-manipulation"
            >
              <Download className="w-4 h-4" />
              <span>UNDUH PDF RESMI</span>
            </a>
          </div>
        </div>
      </header>

      <div className="p-4 sm:p-6 md:p-10 lg:p-12 space-y-8">
        {/* 4 Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-pink-50/80 border border-pink-200/80 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-pink-600 text-white flex items-center justify-center mb-3 shadow-md shadow-pink-500/20">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-pink-700 block">Hari &amp; Tanggal Ujian</span>
              <h4 className="text-base font-black text-slate-900 mt-1">Jumat, 4 Des 2026</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Peserta wajib hadir 15 menit sebelum sesi dimulai mengenakan seragam rapi.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-pink-200/60 text-[11px] font-bold text-pink-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-pink-600" />
              <span>Berbasis Komputer</span>
            </div>
          </div>

          <div className="bg-blue-50/80 border border-blue-200/80 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3 shadow-md shadow-blue-500/20">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 block">Pembagian 3 Sesi</span>
              <h4 className="text-base font-black text-slate-900 mt-1">08.30 – 11.30 WIB</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Sesi 1 (08.30–09.30), Sesi 2 (09.30–10.30), dan Sesi 3 (10.30–11.30 WIB).
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-blue-200/60 text-[11px] font-bold text-blue-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
              <span>Durasi 60 Menit / Sesi</span>
            </div>
          </div>

          <div className="bg-indigo-50/80 border border-indigo-200/80 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-3 shadow-md shadow-indigo-500/20">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 block">Lokasi Ruangan Ujian</span>
              <h4 className="text-base font-black text-slate-900 mt-1">Lab 1 – Lab 4 DKV</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Menggunakan fasilitas komputer di Lab 1 DKV, Lab 2 DKV, Lab 3 DKV &amp; Lab 4 DKV.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-indigo-200/60 text-[11px] font-bold text-indigo-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>Kapasitas 15 Siswa/Lab</span>
            </div>
          </div>

          <div className="bg-emerald-50/80 border border-emerald-200/80 p-4 sm:p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3 shadow-md shadow-emerald-500/20">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 block">Total Peserta Resmi</span>
              <h4 className="text-base font-black text-slate-900 mt-1">100 Siswa (7 Hal.)</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Peserta dari kelas XI.MK, XI.MO, XI.TL, XI.DKV, X.DKV, dan X.TL.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-emerald-200/60 text-[11px] font-bold text-emerald-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>7 Lembar Jadwal Slider</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs inside TikTok Shop by Tokopedia Section */}
        <div id="wsa-tab-content" className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar border-b border-slate-200 scroll-mt-24">
          <button
            type="button"
            onClick={() => setWsaActiveTab('slider')}
            className={`px-4 py-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-4 transition-all whitespace-nowrap cursor-pointer touch-manipulation ${
              wsaActiveTab === 'slider'
                ? 'border-pink-600 text-pink-700 bg-pink-50/60 rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            🖼️ Slide Slider Jadwal (7 Lembar • Bisa Zoom)
          </button>
          <button
            type="button"
            onClick={() => setWsaActiveTab('peserta')}
            className={`px-4 py-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-4 transition-all whitespace-nowrap cursor-pointer touch-manipulation ${
              wsaActiveTab === 'peserta'
                ? 'border-blue-600 text-blue-700 bg-blue-50/60 rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            🔎 Cari Nama 100 Peserta &amp; Ruang Lab (HP)
          </button>
        </div>

        {/* TAB 1: ZOOMABLE 7-PAGE SLIDE SLIDER */}
        {wsaActiveTab === 'slider' && (
          <div className="space-y-5">
            {/* Slide Header & Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 bg-slate-900 text-white rounded-2xl border border-slate-800">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-pink-500 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {wsaSlides[wsaSelectedSlide].pageLabel}
                  </span>
                  <span className="bg-blue-500/20 text-blue-200 text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-blue-400/30">
                    {wsaSlides[wsaSelectedSlide].sesi} • {wsaSlides[wsaSelectedSlide].waktu}
                  </span>
                  <span className="bg-emerald-500/20 text-emerald-200 text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-emerald-400/30">
                    {wsaSlides[wsaSelectedSlide].lab} ({wsaSlides[wsaSelectedSlide].totalSiswa} Siswa)
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                  {wsaSlides[wsaSelectedSlide].title}
                </h3>
                <p className="text-xs text-slate-300 font-medium">
                  {wsaSlides[wsaSelectedSlide].subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    handleZoom(
                      wsaSlides[wsaSelectedSlide].imageUrl,
                      `${wsaSlides[wsaSelectedSlide].pageLabel} • ${wsaSlides[wsaSelectedSlide].title}`,
                      wsaGalleryItems,
                      wsaSelectedSlide
                    )
                  }
                  className="inline-flex items-center gap-1.5 bg-pink-500 hover:bg-pink-400 text-white font-black px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Zoom</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handlePrintImage(
                      wsaSlides[wsaSelectedSlide].imageUrl,
                      wsaSlides[wsaSelectedSlide].title
                    )
                  }
                  className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak</span>
                </button>

                <a
                  href={wsaSlides[wsaSelectedSlide].imageUrl}
                  download={wsaSlides[wsaSelectedSlide].downloadName}
                  className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider transition active:scale-95 cursor-pointer touch-manipulation"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh</span>
                </a>
              </div>
            </div>

            {/* Mobile Select Dropdown + Slide Strip Pills */}
            <div className="space-y-2.5">
              <div className="sm:hidden">
                <label htmlFor="wsa-mobile-slide" className="text-[11px] font-black uppercase tracking-wider text-slate-500 block mb-1">
                  Pilih Halaman Slide Jadwal (1–7):
                </label>
                <select
                  id="wsa-mobile-slide"
                  value={wsaSelectedSlide}
                  onChange={(e) => {
                    setWsaSelectedSlide(Number(e.target.value));
                    setWsaInSliderZoom(1);
                  }}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-300 bg-slate-50 text-xs font-black text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  {wsaSlides.map((slide, idx) => (
                    <option key={slide.id} value={idx}>
                      {slide.pageLabel} — {slide.sesi} ({slide.lab} • {slide.totalSiswa} Siswa)
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {wsaSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setWsaSelectedSlide(idx);
                      setWsaInSliderZoom(1);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl border text-left transition-all shrink-0 cursor-pointer touch-manipulation ${
                      wsaSelectedSlide === idx
                        ? 'bg-pink-600 text-white border-pink-600 shadow-md shadow-pink-500/20'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-pink-300 hover:bg-pink-50/40'
                    }`}
                  >
                    <div className="text-[10px] font-black uppercase tracking-wider opacity-90">
                      Hal. {slide.page} • {slide.sesi}
                    </div>
                    <div className="text-xs font-black mt-0.5 whitespace-nowrap">
                      {slide.lab} ({slide.totalSiswa})
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Inline Zoom Controls */}
            <div className="flex flex-wrap items-center justify-between text-xs bg-slate-100 p-2.5 rounded-xl border border-slate-200 text-slate-700 gap-2">
              <div className="flex items-center gap-1.5 font-bold flex-wrap">
                <span className="text-slate-500">Kontrol Zoom:</span>
                <button
                  type="button"
                  onClick={() => setWsaInSliderZoom((prev) => Math.max(0.8, Number((prev - 0.25).toFixed(2))))}
                  className="px-2.5 py-1.5 bg-white hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-black shadow-xs cursor-pointer active:scale-95 touch-manipulation"
                >
                  - Zoom
                </button>
                <button
                  type="button"
                  onClick={() => setWsaInSliderZoom(1)}
                  className="px-2.5 py-1.5 bg-white hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-black shadow-xs cursor-pointer active:scale-95 touch-manipulation"
                >
                  {Math.round(wsaInSliderZoom * 100)}% (Reset)
                </button>
                <button
                  type="button"
                  onClick={() => setWsaInSliderZoom((prev) => Math.min(2.6, Number((prev + 0.25).toFixed(2))))}
                  className="px-2.5 py-1.5 bg-white hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-black shadow-xs cursor-pointer active:scale-95 touch-manipulation"
                >
                  + Zoom
                </button>
              </div>
              <div className="text-[11px] text-slate-500 font-medium">
                💡 Ketuk 2x gambar untuk zoom cepat di HP atau geser slide dengan tombol kiri/kanan
              </div>
            </div>

            {/* Interactive Slide Slider Stage */}
            <div
              className="relative bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-800 select-none"
              onDoubleClick={() => setWsaInSliderZoom((prev) => (prev === 1 ? 1.8 : 1))}
            >
              <div className="min-h-[280px] sm:min-h-[420px] max-h-[82vh] overflow-auto flex items-start justify-center p-2 sm:p-5 bg-slate-900/95 cursor-grab active:cursor-grabbing">
                <img
                  src={wsaSlides[wsaSelectedSlide].imageUrl}
                  alt={`Jadwal Ujian TikTok Shop by Tokopedia ${wsaSlides[wsaSelectedSlide].pageLabel} ${wsaSlides[wsaSelectedSlide].title}`}
                  style={{
                    transform: `scale(${wsaInSliderZoom})`,
                    transformOrigin: 'top center',
                  }}
                  className="w-full max-w-3xl h-auto object-contain transition-transform duration-200 shadow-2xl rounded-xl bg-white"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setWsaSelectedSlide((prev) => (prev === 0 ? wsaSlides.length - 1 : prev - 1));
                  setWsaInSliderZoom(1);
                }}
                className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 bg-slate-950/85 hover:bg-pink-600 text-white p-2.5 sm:p-3 rounded-2xl shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer touch-manipulation border border-white/15"
                aria-label="Slide Jadwal Sebelumnya"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setWsaSelectedSlide((prev) => (prev === wsaSlides.length - 1 ? 0 : prev + 1));
                  setWsaInSliderZoom(1);
                }}
                className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 bg-slate-950/85 hover:bg-pink-600 text-white p-2.5 sm:p-3 rounded-2xl shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer touch-manipulation border border-white/15"
                aria-label="Slide Jadwal Selanjutnya"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Bottom Slider Footer: Prev / Dots / Next */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setWsaSelectedSlide((prev) => (prev === 0 ? wsaSlides.length - 1 : prev - 1));
                  setWsaInSliderZoom(1);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black uppercase tracking-wider transition cursor-pointer active:scale-95 touch-manipulation"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Navigasi Slide Halaman">
                {wsaSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setWsaSelectedSlide(idx);
                      setWsaInSliderZoom(1);
                    }}
                    aria-label={`Buka ${slide.pageLabel}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer touch-manipulation ${
                      wsaSelectedSlide === idx
                        ? 'w-7 bg-pink-600'
                        : 'w-2.5 bg-slate-300 hover:bg-pink-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setWsaSelectedSlide((prev) => (prev === wsaSlides.length - 1 ? 0 : prev + 1));
                  setWsaInSliderZoom(1);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black uppercase tracking-wider transition cursor-pointer active:scale-95 touch-manipulation"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: SMARTPHONE-FRIENDLY SEARCHABLE PARTICIPANT DIRECTORY */}
        {wsaActiveTab === 'peserta' && (
          <div className="space-y-5">
            <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={wsaSearchQuery}
                  onChange={(e) => setWsaSearchQuery(e.target.value)}
                  placeholder="Ketik nama siswa atau kelas (mis: Ahmad, XI.DKV, XI.MO, XI.TL)..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm font-medium"
                />
              </div>

              {/* Session & Lab Filters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1 mb-2">
                    <Filter className="w-3.5 h-3.5 text-pink-600" />
                    Filter Sesi Ujian
                  </span>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                    {(['Semua', 'Sesi 1', 'Sesi 2', 'Sesi 3'] as const).map((sesiOpt) => (
                      <button
                        key={sesiOpt}
                        type="button"
                        onClick={() => setWsaSessionFilter(sesiOpt)}
                        className={`px-3 py-2 rounded-xl text-xs font-black whitespace-nowrap shrink-0 cursor-pointer touch-manipulation border transition ${
                          wsaSessionFilter === sesiOpt
                            ? 'bg-pink-600 text-white border-pink-600 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-pink-50'
                        }`}
                      >
                        {sesiOpt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    Filter Ruangan Lab
                  </span>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                    {['Semua', 'LAB 1 DKV', 'Lab 2 DKV', 'Lab 3 DKV', 'Lab 4 DKV'].map((labOpt) => (
                      <button
                        key={labOpt}
                        type="button"
                        onClick={() => setWsaLabFilter(labOpt)}
                        className={`px-3 py-2 rounded-xl text-xs font-black whitespace-nowrap shrink-0 cursor-pointer touch-manipulation border transition ${
                          wsaLabFilter === labOpt
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50'
                        }`}
                      >
                        {labOpt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Result Count */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-xs sm:text-sm font-black text-slate-800">
                Menampilkan {filteredWsaStudents.length} dari {wsaStudents.length} Peserta
              </span>
              {(wsaSearchQuery || wsaSessionFilter !== 'Semua' || wsaLabFilter !== 'Semua') && (
                <button
                  type="button"
                  onClick={() => {
                    setWsaSearchQuery('');
                    setWsaSessionFilter('Semua');
                    setWsaLabFilter('Semua');
                  }}
                  className="text-xs font-bold text-pink-600 hover:underline cursor-pointer"
                >
                  Reset Filter
                </button>
              )}
            </div>

            {/* Responsive Student Cards Grid */}
            {filteredWsaStudents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[540px] overflow-y-auto pr-1">
                {filteredWsaStudents.map((student, idx) => (
                  <div
                    key={`${student.page}-${student.no}-${idx}`}
                    className="bg-slate-50 hover:bg-white p-4 rounded-2xl border border-slate-200 hover:border-pink-300 shadow-xs transition flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase tracking-wider bg-slate-900 text-white px-2 py-0.5 rounded-md">
                          Hal. {student.page} • No. {student.no}
                        </span>
                        <span className="text-[11px] font-black bg-pink-100 text-pink-800 px-2.5 py-0.5 rounded-full">
                          {student.kelas}
                        </span>
                      </div>
                      <h4 className="font-black text-sm text-slate-900 leading-snug">
                        {student.name}
                      </h4>
                      <p className="text-xs text-slate-600 font-semibold">
                        {student.sesi} ({student.waktu}) • <span className="text-blue-700 font-black">{student.lab}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-200/80">
                      <button
                        type="button"
                        onClick={() => {
                          setWsaSelectedSlide(student.page - 1);
                          setWsaInSliderZoom(1);
                          setWsaActiveTab('slider');
                        }}
                        className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-pink-50 border border-slate-200 text-slate-800 text-[11px] font-black uppercase tracking-wider cursor-pointer touch-manipulation transition"
                      >
                        Lihat Slide Hal. {student.page}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const slideIdx = student.page - 1;
                          handleZoom(
                            wsaSlides[slideIdx].imageUrl,
                            `${wsaSlides[slideIdx].pageLabel} • ${wsaSlides[slideIdx].title}`,
                            wsaGalleryItems,
                            slideIdx
                          );
                        }}
                        className="py-2 px-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer touch-manipulation transition"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center space-y-2">
                <Search className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-sm font-black text-slate-700">Peserta tidak ditemukan</p>
                <p className="text-xs text-slate-500">Coba ubah kata kunci pencarian atau reset filter sesi &amp; lab.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
