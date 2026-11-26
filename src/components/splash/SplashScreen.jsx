import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, ChevronDown } from 'lucide-react';
import { COUPLE_INFO } from '@/data/albumData';
import { GaneshMotif, OrnamentalBorder, KalashMotif, DiyaMotif } from '@/components/effects/TraditionalMotifs';
import {
  DholTashaAnimated,
  TutariAnimated,
  RoyalDoliAnimated,
  RoyalChhatraAnimated,
  HangingWeddingToran,
  RotatingSunburstMandala,
} from '@/components/effects/WeddingIllustrations';
import AnimatedMotifsStrip from '@/components/effects/AnimatedMotifsStrip';

// Continuous Running / Floating Love Hearts Component
function RunningLoveHeartsBackground() {
  // Generate randomized floating hearts with fixed seeds for SSR/render stability
  const hearts = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      left: (i * 4.1 + (i % 3) * 2.5) % 96 + 2, // 2% to 98%
      size: 14 + (i % 5) * 5, // 14px to 34px
      duration: 6 + (i % 4) * 1.8, // 6s to 11.4s
      delay: (i * 0.45) % 5, // 0s to 5s
      sway: (i % 2 === 0 ? 1 : -1) * (15 + (i % 4) * 8), // -39px to +39px
      opacity: 0.35 + (i % 4) * 0.15, // 0.35 to 0.8
      color:
        i % 4 === 0
          ? '#e11d48' // Rose Red
          : i % 4 === 1
          ? '#f43f5e' // Vibrant Crimson
          : i % 4 === 2
          ? '#be123c' // Deep Maroon Red
          : '#fb7185', // Soft Rose Pink
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute bottom-[-40px]"
          style={{
            left: `${h.left}%`,
          }}
          initial={{ y: 0, x: 0, opacity: 0, scale: 0.6 }}
          animate={{
            y: '-115vh',
            x: [0, h.sway, -h.sway, 0],
            opacity: [0, h.opacity, h.opacity * 0.9, 0],
            scale: [0.6, 1.05, 0.95, 0.7],
            rotate: [0, h.sway > 0 ? 25 : -25, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill={h.color}
            stroke="#fde047"
            strokeWidth="0.8"
            className="filter drop-shadow-[0_2px_8px_rgba(225,29,72,0.6)]"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// Split Marathi text by grapheme cluster for accurate Devanagari typewriter
function getGraphemes(text) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter('mr', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return text.split('');
}

export default function SplashScreen({ onEnter }) {
  const scrollContainerRef = useRef(null);

  // Typewriter state for couple names
  const [typedGroom, setTypedGroom] = useState('');
  const [showCenterHeart, setShowCenterHeart] = useState(false);
  const [typedBride, setTypedBride] = useState('');
  const [typedEnglish, setTypedEnglish] = useState('');
  const [isTypewriterComplete, setIsTypewriterComplete] = useState(false);

  // Typewriter logic for "संतोष आणि दीपाली" & "Santosh & Deepali"
  useEffect(() => {
    const groomGraphemes = getGraphemes(COUPLE_INFO.groom); // ['सं', 'तो', 'ष']
    const brideGraphemes = getGraphemes(COUPLE_INFO.bride); // ['दी', 'पा', 'ली']
    const englishChars = 'Santosh & Deepali'.split('');

    let gIdx = 0;
    let bIdx = 0;
    let eIdx = 0;

    // Step 1: Type Groom name character by character
    const groomTimer = setInterval(() => {
      if (gIdx < groomGraphemes.length) {
        setTypedGroom(groomGraphemes.slice(0, gIdx + 1).join(''));
        gIdx++;
      } else {
        clearInterval(groomTimer);
        // Step 2: Reveal center glowing love heart
        setShowCenterHeart(true);

        // Step 3: Type Bride name character by character
        setTimeout(() => {
          const brideTimer = setInterval(() => {
            if (bIdx < brideGraphemes.length) {
              setTypedBride(brideGraphemes.slice(0, bIdx + 1).join(''));
              bIdx++;
            } else {
              clearInterval(brideTimer);
              setIsTypewriterComplete(true);

              // Step 4: Type English subtitle
              setTimeout(() => {
                const engTimer = setInterval(() => {
                  if (eIdx < englishChars.length) {
                    setTypedEnglish(englishChars.slice(0, eIdx + 1).join(''));
                    eIdx++;
                  } else {
                    clearInterval(engTimer);
                  }
                }, 75);
              }, 300);
            }
          }, 160);
        }, 350);
      }
    }, 170);

    return () => {
      clearInterval(groomTimer);
    };
  }, []);

  const handleEnterClick = () => {
    // Trigger authentic wedding music playback
    try {
      window.dispatchEvent(new CustomEvent('play-wedding-music'));
    } catch {
      // ignore
    }

    // Festive royal golden & rose petal confetti shower
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#d4af37', '#e11d48', '#fde047', '#be123c', '#ffffff'],
    });
    setTimeout(() => {
      onEnter();
    }, 350);
  };

  return (
    <motion.div
      ref={scrollContainerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#24030b] via-[#3d0612] to-[#180208] text-[#fbf7ee] scroll-smooth overscroll-contain"
    >
      {/* Running / Floating Love Hearts Across Background */}
      <RunningLoveHeartsBackground />

      <div className="min-h-full w-full flex flex-col items-center justify-between p-3 sm:p-6 py-6 sm:py-8 relative z-10">
        {/* Top Auspicious Hanging Marigold & Mango Leaves Wedding Toran */}
        <HangingWeddingToran />

        {/* Decorative Traditional Corner Frames */}
        <div className="absolute top-2 left-2 sm:top-4 sm:left-4 w-10 h-10 sm:w-20 sm:h-20 border-t-2 border-l-2 border-[#d4af37]/50 pointer-events-none" />
        <div className="absolute top-2 right-2 sm:top-4 sm:right-4 w-10 h-10 sm:w-20 sm:h-20 border-t-2 border-r-2 border-[#d4af37]/50 pointer-events-none" />
        <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 w-10 h-10 sm:w-20 sm:h-20 border-b-2 border-l-2 border-[#d4af37]/50 pointer-events-none" />
        <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 w-10 h-10 sm:w-20 sm:h-20 border-b-2 border-r-2 border-[#d4af37]/50 pointer-events-none" />

        {/* Top Header / Shloka */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="w-full max-w-xl text-center pt-4 sm:pt-6"
        >
          <GaneshMotif className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-1.5" />
          <p className="text-[11px] sm:text-xs md:text-sm font-devanagari text-[#fceb92] tracking-wider font-semibold opacity-90 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)] px-2">
            {COUPLE_INFO.shloka}
          </p>
        </motion.div>

        {/* Main Center Invitation & Couple Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="py-4 sm:py-6 flex flex-col items-center text-center max-w-5xl w-full px-2"
        >
          {/* Shubh Vivah Tag */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#5a0c1e]/70 border border-[#d4af37]/50 shadow-[0_0_20px_rgba(212,175,55,0.3)] mb-2 sm:mb-3">
            <span className="text-xs sm:text-sm font-semibold tracking-widest text-[#fde047]">
              मंगल परिणय सोहळा
            </span>
          </div>

          {/* Grand Heading: शुभ विवाह */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-royal tracking-tight gold-gradient-text drop-shadow-[0_4px_25px_rgba(212,175,55,0.5)]">
            शुभ विवाह
          </h1>

          <OrnamentalBorder />

          {/* Real Couple Image Surrounded by Animated Dhol-Tasha, Tutari, Palkhi & Chhatra Stickers */}
          <div className="relative w-full flex items-center justify-center my-3 sm:my-5">
            {/* Left Side: Animated Dhol-Tasha & Royal Tutari (Desktop) */}
            <div className="hidden lg:flex flex-col items-center gap-4 xl:gap-6 absolute left-2 xl:left-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
              <motion.div
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                <DholTashaAnimated className="w-24 h-24 xl:w-28 xl:h-28 drop-shadow-[0_8px_20px_rgba(212,175,55,0.7)]" />
              </motion.div>

              <motion.div
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                <TutariAnimated className="w-20 h-20 xl:w-24 xl:h-24 drop-shadow-[0_8px_20px_rgba(212,175,55,0.7)]" />
              </motion.div>
            </div>

            {/* Center Medallion with Concentric Rotating Sunburst Mandala */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="relative my-2 sm:my-4 group mx-auto z-10"
            >
              {/* Concentric Rotating Gold Sunburst Mandala */}
              <RotatingSunburstMandala />

              {/* Glowing Aura Ring */}
              <div className="absolute -inset-2 sm:-inset-3 rounded-full bg-gradient-to-tr from-[#d4af37] via-[#e11d48] to-[#fde047] opacity-60 blur-md group-hover:opacity-90 transition-opacity duration-700 animate-pulse" />

              {/* Ornate Circular Border */}
              <div className="relative w-36 h-36 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full p-1.5 sm:p-2 bg-gradient-to-b from-[#fde047] via-[#d4af37] to-[#aa8620] shadow-[0_0_35px_rgba(212,175,55,0.6)]">
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#fff7cc] bg-[#3d0612]">
                  <img
                    src={COUPLE_INFO.heroImage}
                    alt={`${COUPLE_INFO.groom} & ${COUPLE_INFO.bride}`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.src = COUPLE_INFO.fallbackHeroImage;
                    }}
                  />
                </div>
              </div>

              {/* Traditional Kalash & Diya on Medallion Sides */}
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 hidden sm:block">
                <KalashMotif className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
              <div className="absolute -right-6 top-1/2 -translate-y-1/2 hidden sm:block">
                <DiyaMotif className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
            </motion.div>

            {/* Right Side: Royal Bridal Palkhi & Royal Chhatra (Desktop) */}
            <div className="hidden lg:flex flex-col items-center gap-4 xl:gap-6 absolute right-2 xl:right-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
              <motion.div
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                <RoyalDoliAnimated className="w-24 h-24 xl:w-28 xl:h-28 drop-shadow-[0_8px_20px_rgba(212,175,55,0.7)]" />
              </motion.div>

              <motion.div
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                <RoyalChhatraAnimated className="w-20 h-20 xl:w-24 xl:h-24 drop-shadow-[0_8px_20px_rgba(212,175,55,0.7)]" />
              </motion.div>
            </div>
          </div>

          {/* DYNAMIC TYPEWRITER: Couple Names with Glowing Beating Heart */}
          <div className="flex items-center justify-center gap-2 sm:gap-5 mt-2 flex-wrap min-h-[50px] sm:min-h-[70px]">
            {/* Groom Name (Typewriter) */}
            <span className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-yatra text-[#fdfbf7] drop-shadow-[0_2px_15px_rgba(0,0,0,0.8)] inline-flex items-center">
              {typedGroom}
              {!showCenterHeart && (
                <span className="inline-block w-0.5 sm:w-1 h-6 sm:h-10 bg-[#fde047] ml-1 animate-pulse" />
              )}
            </span>

            {/* Continuously Beating Glowing Love Heart between Names */}
            {showCenterHeart && (
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: [1, 1.25, 1], rotate: 0 }}
                transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
                className="relative inline-flex items-center justify-center px-1"
              >
                <Heart className="w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#e11d48] fill-[#e11d48] drop-shadow-[0_0_20px_rgba(225,29,72,0.9)] animate-heartbeat" />
              </motion.div>
            )}

            {/* Bride Name (Typewriter) */}
            <span className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-yatra text-[#fdfbf7] drop-shadow-[0_2px_15px_rgba(0,0,0,0.8)] inline-flex items-center">
              {typedBride}
              {showCenterHeart && !isTypewriterComplete && (
                <span className="inline-block w-0.5 sm:w-1 h-6 sm:h-10 bg-[#fde047] ml-1 animate-pulse" />
              )}
            </span>
          </div>

          {/* Typewritten English Subtitle Badge */}
          {typedEnglish && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#24030b]/80 border border-[#d4af37]/40 shadow-sm"
            >
              <span className="text-xs sm:text-sm font-cinzel tracking-widest text-[#fde047]">
                {typedEnglish}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48] animate-ping" />
            </motion.div>
          )}

          {/* Subtitle */}
          <p className="mt-2 text-xs sm:text-base md:text-lg font-devanagari text-[#fceb92] tracking-wide font-medium">
            {COUPLE_INFO.tagline}
          </p>

          <p className="mt-1.5 text-[11px] sm:text-xs md:text-sm text-[#fbcfe8]/80 max-w-lg mx-auto leading-relaxed px-2">
            {COUPLE_INFO.story}
          </p>

          {/* Horizontally Scrollable Animated Motifs & Wedding Data Strip */}
          <div className="w-full mt-4 sm:mt-6">
            <AnimatedMotifsStrip
              title="पारंपरिक विवाह संस्कार व वाद्ये (स्क्रोल करा)"
              subtitle="डावीकडे किंवा उजवीकडे स्क्रोल करून सर्व ॲनिमेटेड मंगल संस्कार अनुभवा"
              compact={true}
            />
          </div>

          {/* Call to Action Button: "Gallery" */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-4 sm:mt-6"
          >
            <button
              onClick={handleEnterClick}
              className="group relative inline-flex items-center justify-center px-8 sm:px-12 py-3 sm:py-3.5 rounded-full font-bold text-sm sm:text-lg text-[#24030b] bg-gradient-to-r from-[#fef08a] via-[#d4af37] to-[#fde047] shadow-[0_0_25px_rgba(212,175,55,0.7)] hover:shadow-[0_0_40px_rgba(253,224,71,0.9)] cursor-pointer transition-all duration-300"
            >
              <span className="tracking-wider uppercase font-cinzel text-sm sm:text-lg">गॅलरी उघडा • Gallery</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom Scroll / Click Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="pb-2 pt-3 text-center"
        >
          <button
            type="button"
            onClick={handleEnterClick}
            className="inline-flex items-center gap-1.5 text-xs text-[#d4af37] hover:text-[#fde047] transition-colors cursor-pointer group px-4 py-1.5 rounded-full bg-[#3d0612]/60 hover:bg-[#5a0c1e] border border-[#d4af37]/30"
          >
            <span className="font-devanagari font-medium">
              खाली स्क्रोल करा किंवा क्लिक करा • संपूर्ण गॅलरी पहा
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce group-hover:translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
