
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Home from './pages/Home';
import News from './pages/News';
import Prakerin from './pages/Prakerin';
import Curriculum from './pages/Curriculum';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import AcademicCalendar from './pages/AcademicCalendar';
import Gallery from './pages/Gallery';
import ExternalLinks from './pages/ExternalLinks';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BottomNav } from './components/BottomNav';
import { PageWrapper } from './components/PageWrapper';
import { InstallApkModal } from './components/InstallApkModal';

const App: React.FC = () => {
  // Menggunakan thumbnail Google Drive dengan lebar maksimal untuk kualitas lebih baik
  const topBannerUrl = "https://drive.google.com/thumbnail?id=1MtVR3nnr0g8nkLo2kZQc_afBTspy8qOG&sz=w1600";

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <header className="z-50 shadow-sm">
          {/* Scrolling SPMB Announcement */}
          <div className="bg-yellow-400 text-[#0f172a] py-2 overflow-hidden whitespace-nowrap border-b border-yellow-500">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 48, ease: "linear" }}
              className="flex w-max shrink-0 items-center"
            >
              {[...Array(4)].map((_, i) => (
                <React.Fragment key={i}>
                  <a 
                    href="https://smktanjungpriok1.sch.id" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-black text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.12em] sm:tracking-[0.15em] px-6 sm:px-12 hover:text-blue-700 transition-colors flex items-center touch-manipulation"
                  >
                    <span className="mr-2 sm:mr-3">🚩</span>
                    SELEKSI PENERIMAAN MURID BARU (SPMB) 2027/2028 GELOMBANG 1 : 1 DESEMBER 2026 s/d 28 FEBRUARI 2028 SECARA ONLINE DI: https://smktanjungpriok1.sch.id
                    <span className="ml-2 sm:ml-3">🔥</span>
                  </a>
                  <a 
                    href="https://tesminatbakatsmktp01.netlify.app/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-black text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.12em] sm:tracking-[0.15em] px-6 sm:px-12 text-[#2563eb] hover:text-blue-800 transition-colors flex items-center touch-manipulation"
                  >
                    <span className="mr-2 sm:mr-3">📝</span>
                    IKUTI TES MINAT BAKAT CALON SISWA DI: tesminatbakatsmktp01.netlify.app (Bagian dari SPMB)
                    <span className="ml-2 sm:ml-3">✨</span>
                  </a>
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* Top Image Banner - Improved responsiveness */}
          <div className="w-full bg-white overflow-hidden flex justify-center border-b border-gray-100">
            <div className="container mx-auto">
              <img 
                src={topBannerUrl} 
                alt="Banner Utama SMK Tanjung Priok 1" 
                width="1600"
                height="300"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto max-h-[150px] md:max-h-[300px] object-contain transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>
          
          <div className="bg-[#0f172a] text-white py-2 px-4 text-sm hidden md:block border-t border-white/10">
            <div className="container mx-auto flex justify-between">
              <span className="font-semibold tracking-wide">SMK TANJUNG PRIOK 1 - Unggul dalam Prestasi, Santun dalam Perilaku</span>
              <div className="flex space-x-6">
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  (021) 4301192
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  smk1dikantara@gmail.com
                </span>
              </div>
            </div>
          </div>
          <Navbar />
        </header>

        <main className="flex-grow pb-16 md:pb-0">
          <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/warta" element={<PageWrapper><News /></PageWrapper>} />
            <Route path="/prakerin" element={<PageWrapper><Prakerin /></PageWrapper>} />
            <Route path="/kurikulum/*" element={<PageWrapper><Curriculum /></PageWrapper>} />
            <Route path="/siswa" element={<PageWrapper><Students /></PageWrapper>} />
            <Route path="/guru" element={<PageWrapper><Teachers /></PageWrapper>} />
            <Route path="/galeri" element={<PageWrapper><Gallery /></PageWrapper>} />
            <Route path="/tautan" element={<PageWrapper><ExternalLinks /></PageWrapper>} />
            <Route path="/berkas" element={<PageWrapper><AcademicCalendar /></PageWrapper>} />
          </Routes>
        </main>

        <Footer />
        <BottomNav />
        <InstallApkModal />
      </div>
    </Router>
  );
};

export default App;
