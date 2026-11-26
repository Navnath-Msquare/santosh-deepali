import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Download, Play, Pause } from 'lucide-react';

export default function LightboxModal({
  isOpen,
  images = [],
  currentIndex = 0,
  onClose,
  onNext,
  onPrev,
  onSelectIndex,
}) {
  const currentImage = images[currentIndex];
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // 3-second automatic slideshow state (enabled by default when modal opens)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Reset auto-play to true whenever modal is opened
  useEffect(() => {
    if (isOpen) {
      setIsAutoPlaying(true);
    }
  }, [isOpen]);

  // 3-second automatic slideshow timer
  useEffect(() => {
    if (!isOpen || !isAutoPlaying || images.length <= 1) return;

    const interval = setInterval(() => {
      onNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [isOpen, isAutoPlaying, currentIndex, images.length, onNext]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === ' ') {
        e.preventDefault();
        setIsAutoPlaying((prev) => !prev);
      }
    },
    [isOpen, onClose, onNext, onPrev]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Touch Swipe for Mobile & Tablet
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      // Swiped Left -> Next Photo
      onNext();
    } else if (diff < -50) {
      // Swiped Right -> Prev Photo
      onPrev();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  if (!isOpen || !currentImage) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-md select-none touch-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* 3-Second Slideshow Animated Progress Bar */}
        {isAutoPlaying && (
          <motion.div
            key={currentIndex}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 3, ease: 'linear' }}
            className="absolute top-0 left-0 h-1 bg-gradient-to-r from-[#d4af37] via-[#fde047] to-[#e11d48] z-30 pointer-events-none"
          />
        )}

        {/* Top Controls Bar */}
        <div className="flex items-center justify-between p-3 sm:p-6 z-20 bg-gradient-to-b from-black/90 to-transparent">
          {/* Photo Counter, Title & Slideshow Status */}
          <div className="text-left max-w-[60%] sm:max-w-[70%]">
            <h4 className="text-white font-devanagari font-bold text-xs sm:text-base truncate">
              {currentImage.title || 'शुभ सोहळा'}
            </h4>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] sm:text-xs text-[#d4af37] font-mono font-semibold">
                {currentIndex + 1} / {images.length}
              </span>
              <span className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full bg-black/60 border border-[#d4af37]/30 text-[#fceb92]/80 font-devanagari">
                {isAutoPlaying ? '३ सेकंद ऑटो प्ले सुरू' : 'स्लाइडशो थांबवला'}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Play / Pause 3-Second Slideshow Toggle Button */}
            <button
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              type="button"
              className={`p-2 sm:p-2.5 rounded-full transition-colors cursor-pointer border ${
                isAutoPlaying
                  ? 'bg-[#d4af37] text-black border-[#fde047] hover:bg-[#fde047]'
                  : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
              }`}
              title={
                isAutoPlaying
                  ? 'स्लाइडशो थांबवा (Pause Slideshow)'
                  : '३ सेकंद ऑटो स्लाइडशो सुरू करा (Play Slideshow)'
              }
            >
              {isAutoPlaying ? (
                <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              ) : (
                <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
              )}
            </button>

            {/* Download Link */}
            <a
              href={currentImage.src}
              download={`Santosh-Deepali-${currentIndex + 1}.jpeg`}
              target="_blank"
              rel="noreferrer"
              className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="फोटो डाउनलोड करा"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-[#e11d48] text-white transition-colors cursor-pointer"
              title="बंद करा (Escape)"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Main Center Image Display with Side Arrows */}
        <div className="relative flex-1 flex items-center justify-center p-2 sm:p-6 md:p-8 overflow-hidden">
          {/* Previous Arrow Button (Always Present) */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              className="absolute left-1 sm:left-4 z-20 p-2 sm:p-3.5 rounded-full bg-black/70 hover:bg-[#d4af37] text-white hover:text-black border border-white/20 shadow-2xl transition-all duration-200 cursor-pointer"
              title="मागील फोटो (Left Arrow / Swipe Right)"
            >
              <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7" />
            </button>
          )}

          {/* Image with Slide Transition */}
          <motion.div
            key={currentImage.id || currentIndex}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="max-w-5xl max-h-[68dvh] sm:max-h-[76dvh] md:max-h-[80dvh] flex items-center justify-center relative rounded-xl sm:rounded-2xl overflow-hidden border border-[#d4af37]/40 shadow-[0_0_50px_rgba(0,0,0,0.9)]"
          >
            <img
              src={currentImage.src}
              alt={currentImage.title || 'Wedding Photo'}
              className="max-w-full max-h-[68dvh] sm:max-h-[76dvh] md:max-h-[80dvh] object-contain rounded-lg"
            />
          </motion.div>

          {/* Next Arrow Button (Always Present) */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="absolute right-1 sm:right-4 z-20 p-2 sm:p-3.5 rounded-full bg-black/70 hover:bg-[#d4af37] text-white hover:text-black border border-white/20 shadow-2xl transition-all duration-200 cursor-pointer"
              title="पुढील फोटो (Right Arrow / Swipe Left)"
            >
              <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7" />
            </button>
          )}
        </div>

        {/* Bottom Thumbnail Strip for Fast Navigation */}
        <div className="p-2 sm:p-4 bg-gradient-to-t from-black/95 to-transparent z-20">
          <div className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto py-1.5 px-2 sm:px-4 max-w-4xl mx-auto scrollbar-thin">
            {images.map((img, idx) => (
              <button
                key={img.id || idx}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectIndex(idx);
                }}
                className={`relative shrink-0 w-10 h-10 sm:w-14 sm:h-14 rounded-md sm:rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                  idx === currentIndex
                    ? 'border-[#fde047] scale-110 shadow-[0_0_10px_#fde047]'
                    : 'border-white/20 opacity-50 hover:opacity-100'
                }`}
              >
                <img src={img.src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}
