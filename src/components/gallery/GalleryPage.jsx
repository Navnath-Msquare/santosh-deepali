import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Heart, Eye, ChevronDown, ChevronUp, Image as ImageIcon, Users } from 'lucide-react';
import { HALDI_IMAGES, WEDDING_IMAGES, SANTOSH_DEEPALI_IMAGES } from '@/data/albumData';
import LightboxModal from './LightboxModal';
import { OrnamentalBorder } from '@/components/effects/TraditionalMotifs';

export default function GalleryPage({ albumId, onBackToHome }) {
  const isHaldi = albumId === 'haldi';
  const isCouple = albumId === 'santosh-deepali';
  const isLagna = albumId === 'lagna';

  // Active images list based on selected album
  const images = useMemo(() => {
    if (albumId === 'haldi') return HALDI_IMAGES;
    if (albumId === 'santosh-deepali') return SANTOSH_DEEPALI_IMAGES;
    return WEDDING_IMAGES;
  }, [albumId]);

  const [showAll, setShowAll] = useState(false);
  const [rowsCount, setRowsCount] = useState(12);

  // Lightbox states
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Reset showAll when switching between albums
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

  // Album metadata for banner
  const albumMeta = useMemo(() => {
    if (isHaldi) {
      return {
        badge: 'हळदीची रंगत • मांगल्याचा उत्सव',
        badgeColor: 'text-amber-300',
        title: 'हळदी समारंभ',
        subtitle: 'हळद लागली आणि दोन जिवांची सुंदर गोष्ट सुरू झाली... हळद सोहळ्यातील प्रत्येक गोड आठवण खाली पाहा!',
      };
    }
    if (isCouple) {
      return {
        badge: 'नवरा-नवरी विशेष • राजेशाही जोडपे',
        badgeColor: 'text-[#fde047]',
        title: 'संतोष आणि दीपाली',
        subtitle: 'दोन जीवांचे पवित्र मिलन, अखंड प्रेमाचे बंधन आणि नव्या आयुष्याची सोनेरी सुरुवात! नवरा-नवरीचे खास मनमोहक फोटो.',
      };
    }
    return {
      badge: 'पवित्र विवाह सोहळा • साताजन्माचे बंधन',
      badgeColor: 'text-rose-300',
      title: 'शुभविवाह सोहळा',
      subtitle: 'अग्नीच्या साक्षीने आणि गुरुजनांच्या आशीर्वादाने संपन्न झालेला संतोष आणि दीपाली यांचा मंगल विवाह सोहळा!',
    };
  }, [isHaldi, isCouple]);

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
          <span className={`text-xs sm:text-sm font-semibold ${albumMeta.badgeColor} font-devanagari`}>
            {albumMeta.badge}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-royal gold-gradient-text tracking-tight">
          {albumMeta.title}
        </h1>

        <p className="mt-2 text-xs sm:text-base font-devanagari text-[#fceb92]/80 leading-relaxed px-2">
          {albumMeta.subtitle}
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

              {/* Gradient Vignette on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#24030b] via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Top Category Badge */}
              <div className="absolute top-2 left-2 z-10">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-devanagari bg-black/60 text-[#fde047] border border-[#d4af37]/40 backdrop-blur-sm">
                  {photo.tag || (isHaldi ? 'हळद' : isCouple ? 'संतोष-दीपाली' : 'शुभविवाह')}
                </span>
              </div>

              {/* Hover Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <span className="w-10 h-10 rounded-full bg-[#d4af37] text-[#24030b] flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-5 h-5" />
                </span>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-2 sm:p-3 text-left translate-y-1 group-hover:translate-y-0 opacity-90 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-[#180208]/90 to-transparent">
                <p className="text-[11px] sm:text-xs font-bold font-devanagari text-white truncate">
                  {photo.title}
                </p>
                <p className="text-[9px] sm:text-[10px] text-[#fceb92]/70 font-sans truncate">
                  {photo.caption}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Show More Photos Button (Only if more than 3 rows exist) */}
      {hasMore && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 sm:mt-14 text-center"
        >
          <button
            onClick={() => setShowAll(true)}
            className="group relative inline-flex items-center gap-2.5 px-8 sm:px-12 py-3.5 sm:py-4 rounded-full font-devanagari font-bold text-sm sm:text-base text-[#24030b] bg-gradient-to-r from-[#fef08a] via-[#d4af37] to-[#fde047] shadow-[0_0_25px_rgba(212,175,55,0.6)] hover:shadow-[0_0_35px_rgba(253,224,71,0.9)] hover:scale-103 active:scale-97 cursor-pointer transition-all duration-300 border border-[#fff7cc]"
          >
            <span>आणखी फोटो पहा (More Photos • {remainingCount} बाकी)</span>
            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </motion.div>
      )}

      {/* Collapse Back to 3 Rows Button (When all photos are shown and total > 3 rows) */}
      {showAll && images.length > rowsCount && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 sm:mt-14 text-center"
        >
          <button
            onClick={() => {
              setShowAll(false);
              window.scrollTo({ top: 300, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-devanagari font-semibold text-xs sm:text-sm text-[#fceb92] bg-[#3d0612]/90 hover:bg-[#5a0c1e] border border-[#d4af37]/40 hover:border-[#d4af37]/80 cursor-pointer transition-all"
          >
            <span>कमी फोटो दाखवा (फक्त ३ रो)</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* Fullscreen Photo Lightbox Modal with 3-Second Slideshow */}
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
