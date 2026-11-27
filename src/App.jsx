import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SplashScreen from '@/components/splash/SplashScreen';
import PetalsRain from '@/components/effects/PetalsRain';
import MusicPlayer from '@/components/effects/MusicPlayer';
import HeroSection from '@/components/home/HeroSection';
import AlbumSelection from '@/components/home/AlbumSelection';
import GalleryPage from '@/components/gallery/GalleryPage';
import WeddingFooter from '@/components/layout/WeddingFooter';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'haldi' | 'lagna' | 'santosh-deepali'

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, showSplash]);

  const handleExploreClick = () => {
    const el = document.getElementById('albums-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#24030b] text-[#fbf7ee] relative overflow-x-hidden">
      {/* Floating Rose Petals & Golden Twinkling Sparkles */}
      <PetalsRain count={20} />

      {/* Floating Ambient Wedding Music Player */}
      <MusicPlayer />

      {/* Cinematic Splash Screen */}
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen onEnter={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {/* Main Wedding Website */}
      {!showSplash && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* Top Sticky Mini Navbar to Switch or Replay Intro */}
          <header className="sticky top-0 z-30 bg-[#24030b]/95 backdrop-blur-md border-b border-[#d4af37]/30 py-2 sm:py-3 px-3 sm:px-8">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
              <button
                onClick={() => setCurrentView('home')}
                className="flex items-center gap-1.5 text-left cursor-pointer group shrink-0"
              >
                <span className="text-base sm:text-xl font-bold font-royal gold-gradient-text tracking-tight">
                  संतोष आणि दीपाली
                </span>
                <span className="text-xs text-[#fceb92]/70 font-devanagari hidden md:inline-block">
                  | शुभविवाह
                </span>
              </button>

              <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                <button
                  onClick={() => setCurrentView('home')}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-devanagari font-semibold transition-all cursor-pointer ${
                    currentView === 'home'
                      ? 'bg-[#d4af37] text-[#24030b] shadow-[0_0_12px_rgba(212,175,55,0.6)]'
                      : 'text-[#fceb92] hover:bg-[#3d0612]'
                  }`}
                >
                  मुख्य पान
                </button>

                <button
                  onClick={() => setCurrentView('haldi')}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-devanagari font-semibold transition-all cursor-pointer ${
                    currentView === 'haldi'
                      ? 'bg-[#d4af37] text-[#24030b] shadow-[0_0_12px_rgba(212,175,55,0.6)]'
                      : 'text-[#fceb92] hover:bg-[#3d0612]'
                  }`}
                >
                  हळद
                </button>

                <button
                  onClick={() => setCurrentView('lagna')}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-devanagari font-semibold transition-all cursor-pointer ${
                    currentView === 'lagna'
                      ? 'bg-[#d4af37] text-[#24030b] shadow-[0_0_12px_rgba(212,175,55,0.6)]'
                      : 'text-[#fceb92] hover:bg-[#3d0612]'
                  }`}
                >
                  लग्न
                </button>

                <button
                  onClick={() => setCurrentView('santosh-deepali')}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-devanagari font-semibold transition-all cursor-pointer ${
                    currentView === 'santosh-deepali'
                      ? 'bg-gradient-to-r from-[#fef08a] via-[#d4af37] to-[#fde047] text-[#24030b] shadow-[0_0_15px_rgba(212,175,55,0.8)] font-bold'
                      : 'text-[#fceb92] hover:bg-[#3d0612]'
                  }`}
                >
                  संतोष-दीपाली
                </button>

                <button
                  onClick={() => setShowSplash(true)}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-devanagari text-[#fbcfe8]/80 hover:text-white hover:bg-white/10 transition-colors border border-white/20 cursor-pointer hidden lg:inline-block"
                >
                  पुन्हा Intro पहा
                </button>
              </div>
            </div>
          </header>

          {/* Conditional Views */}
          <main>
            <AnimatePresence mode="wait">
              {currentView === 'home' && (
                <motion.div
                  key="home-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                >
                  <HeroSection onExploreClick={handleExploreClick} />
                  <AlbumSelection onSelectAlbum={(id) => setCurrentView(id)} />
                </motion.div>
              )}

              {currentView === 'haldi' && (
                <motion.div
                  key="haldi-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                >
                  <GalleryPage
                    albumId="haldi"
                    onBackToHome={() => setCurrentView('home')}
                  />
                </motion.div>
              )}

              {currentView === 'lagna' && (
                <motion.div
                  key="lagna-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                >
                  <GalleryPage
                    albumId="lagna"
                    onBackToHome={() => setCurrentView('home')}
                  />
                </motion.div>
              )}

              {currentView === 'santosh-deepali' && (
                <motion.div
                  key="santosh-deepali-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                >
                  <GalleryPage
                    albumId="santosh-deepali"
                    onBackToHome={() => setCurrentView('home')}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <WeddingFooter />
        </motion.div>
      )}
    </div>
  );
}
