import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Heart, Eye, ChevronDown, ChevronUp, Image as ImageIcon } from 'lucide-react';
import { HALDI_IMAGES, WEDDING_IMAGES } from '@/data/albumData';
import LightboxModal from './LightboxModal';
import { OrnamentalBorder } from '@/components/effects/TraditionalMotifs';

export default function GalleryPage({ albumId, onBackToHome }) {
  const isHaldi = albumId === 'haldi';

  // Active images list
  const images = useMemo(() => {
    return isHaldi ? HALDI_IMAGES : WEDDING_IMAGES;
  }, [isHaldi]);

  const [showAll, setShowAll] = useState(false);
  const [rowsCount, setRowsCount] = useState(12);

  // Lightbox states
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Reset showAll when switching between Haldi & Lagna
  useEffect(() => {
    setShowAll(false);
  }, [albumId]);

  // Determine exact 3 rows based on responsive grid columns:
  // Desktop (lg): 4 columns -> 3 rows = 12 photos
  // Tablet (sm):  3 columns -> 3 rows = 9 photos
  // Mobile:       2 columns -> 3 rows = 6 photos
  useEffect(() => {
    const calc3Rows = () => {
      if (typeof window === 'undefined') return 12;
      if (window.innerWidth >= 1024) return 12;
      if (window.innerWidth >= 640) return 9;
      return 6;
    };

    setRowsCount(calc3Rows());

    const handleResize = () => {
      setRowsCount(calc3Rows());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const displayedImages = showAll ? images : images.slice(0, rowsCount);
  const hasMore = images.length > rowsCount && !showAll;
  const remainingCount = Math.max(0, images.length - rowsCount);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const nextPhoto = () => {
    setLightboxIndex((prev) => (prev + 1) % images.length);
  };

  const prevPhoto = () => {
    setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen pt-2 sm:pt-4 pb-20 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Top Navigation & Back Button */}
      <div className="flex items-center justify-between gap-3 mb-6 sm:mb-8">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-full font-devanagari font-bold text-xs sm:text-sm text-[#fdfbf7] bg-[#3d0612]/90 hover:bg-[#5a0c1e] border border-[#d4af37]/60 shadow-[0_0_15px_rgba(212,175,55,0.25)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] cursor-pointer transition-all duration-300"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#fde047]" />
          <span>मुख्य पानावर परत जा</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#5a0c1e]/70 border border-[#d4af37]/40 text-[11px] sm:text-xs font-semibold text-[#fde047] font-devanagari">
            {showAll
              ? `सर्व ${images.length} फोटो दाखवत आहे`
              : `${displayedImages.length} / ${images.length} फोटो (३ रो)`}
          </span>
        </div>
      </div>

      {/* Album Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-8 sm:mb-12"
      >
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#3d0612] border border-[#d4af37]/50 shadow-md mb-2 sm:mb-3">
          {isHaldi ? (
            <span className="text-xs sm:text-sm font-semibold text-amber-300 font-devanagari">
              हळदीची रंगत • मांगल्याचा उत्सव
            </span>
          ) : (
            <span className="text-xs sm:text-sm font-semibold text-rose-300 font-devanagari">
              पवित्र विवाह सोहळा • साताजन्माचे बंधन
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-royal gold-gradient-text tracking-tight">
          {isHaldi ? 'हळदी समारंभ' : 'शुभविवाह सोहळा'}
        </h1>

        <p className="mt-2 text-xs sm:text-base font-devanagari text-[#fceb92]/80 leading-relaxed px-2">
          {isHaldi
            ? 'हळद लागली आणि दोन जिवांची सुंदर गोष्ट सुरू झाली... हळद सोहळ्यातील प्रत्येक गोड आठवण खाली पाहा!'
            : 'अग्नीच्या साक्षीने आणि गुरुजनांच्या आशीर्वादाने संपन्न झालेला संतोष आणि दीपाली यांचा मंगल विवाह!'}
        </p>

        <OrnamentalBorder />
      </motion.div>

      {/* Main Gallery Grid - Optimized for Mobile (2 cols), Tablet (3 cols), Laptop/Desktop (4 cols) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5 lg:gap-6">
        {displayedImages.map((photo, index) => (
          <motion.div
            key={photo.id || index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: Math.min((index % 8) * 0.04, 0.3) }}
            whileHover={{ y: -5 }}
            onClick={() => openLightbox(index)}
            className="group relative rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer bg-[#3d0612] border border-[#d4af37]/40 shadow-md hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-all duration-300"
          >
            {/* Image Aspect Box */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#24030b]">
              <img
                src={photo.src}
                alt={photo.title || 'Wedding moment'}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 filter group-hover:brightness-105"
                onError={(e) => {
                  e.currentTarget.src = '/santoshdeeepali.JPG';
                }}
              />

              {/* Hover Dark/Golden Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-4">
                <span className="text-[11px] sm:text-xs font-semibold text-[#fde047] font-devanagari line-clamp-1">
                  {photo.title || 'शुभ सोहळा'}
                </span>
                <span className="text-[10px] sm:text-[11px] text-white/80 hidden sm:flex items-center gap-1 mt-0.5">
                  <Eye className="w-3 h-3 text-[#d4af37]" />
                  <span>पाहण्यासाठी क्लिक करा</span>
                </span>
              </div>

              {/* Photo Index Tag */}
              <div className="absolute top-2 left-2 sm:top-3 sm:left-3 px-1.5 sm:px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-[9px] sm:text-[10px] font-mono text-[#fde047] border border-[#d4af37]/40">
                #{index + 1}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* "More / लोड करा" Button after 3 Rows */}
      {hasMore && (
        <div className="mt-10 sm:mt-12 text-center flex flex-col items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => setShowAll(true)}
            className="group relative inline-flex items-center justify-center px-8 sm:px-12 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base text-[#24030b] bg-gradient-to-r from-[#fef08a] via-[#d4af37] to-[#fde047] shadow-[0_0_25px_rgba(212,175,55,0.6)] hover:shadow-[0_0_40px_rgba(253,224,71,0.9)] cursor-pointer transition-all duration-300"
          >
            <span className="font-devanagari font-bold tracking-wide">
              आणखी फोटो पहा (More Photos • {remainingCount} बाकी)
            </span>
          </motion.button>
          <p className="mt-2.5 text-xs text-[#fceb92]/70 font-devanagari">
            सर्व {images.length} फोटो पाहण्यासाठी वर क्लिक करा
          </p>
        </div>
      )}

      {/* "कमी फोटो दाखवा / Show Less" Button when all photos are expanded */}
      {showAll && images.length > rowsCount && (
        <div className="mt-10 sm:mt-12 text-center">
          <button
            type="button"
            onClick={() => {
              setShowAll(false);
              window.scrollTo({ top: 250, behavior: 'smooth' });
            }}
            className="inline-flex items-center px-6 py-2.5 rounded-full text-xs sm:text-sm font-devanagari font-semibold text-[#fceb92] bg-[#3d0612]/85 hover:bg-[#5a0c1e] border border-[#d4af37]/40 shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <span>कमी फोटो दाखवा (Show Less • ३ रो)</span>
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={images}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNext={nextPhoto}
        onPrev={prevPhoto}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
