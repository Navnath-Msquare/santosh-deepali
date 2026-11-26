import { motion } from 'framer-motion';
import { Heart, Calendar, ChevronDown } from 'lucide-react';
import { COUPLE_INFO } from '@/data/albumData';
import { GaneshMotif, OrnamentalBorder, KalashMotif, DiyaMotif, WeddingRingsMotif } from '@/components/effects/TraditionalMotifs';
import AnimatedMotifsStrip from '@/components/effects/AnimatedMotifsStrip';

export default function HeroSection({ onExploreClick }) {
  return (
    <section className="relative pt-6 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#5a0c1e]/40 via-[#d4af37]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Ganesh Motif & Auspicious Shloka */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto mb-6"
      >
        <GaneshMotif className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-2" />
        <p className="text-xs sm:text-sm font-devanagari text-[#fceb92] tracking-wider font-semibold opacity-95 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]">
          {COUPLE_INFO.shloka}
        </p>
      </motion.div>

      {/* Main Wedding Heading */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-3xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#3d0612]/80 border border-[#d4af37]/40 shadow-sm">
          <WeddingRingsMotif className="w-5 h-5" />
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#fde047] uppercase">
            शुभविवाह विशेष डिजिटल अल्बम
          </span>
          <WeddingRingsMotif className="w-5 h-5" />
        </div>

        {/* Couple Names */}
        <div className="flex items-center justify-center gap-2 sm:gap-6 flex-wrap py-1 sm:py-2">
          <span className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-yatra text-[#fdfbf7] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            {COUPLE_INFO.groom}
          </span>

          {/* Beating Glowing Heart */}
          <div className="relative inline-flex items-center justify-center px-1">
            <Heart className="w-7 h-7 sm:w-11 sm:h-11 md:w-14 md:h-14 text-[#e11d48] fill-[#e11d48] animate-heartbeat" />
          </div>

          <span className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-yatra text-[#fdfbf7] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            {COUPLE_INFO.bride}
          </span>
        </div>

        {/* Subtitle */}
        <h2 className="text-sm sm:text-xl md:text-2xl font-devanagari text-[#fceb92] font-semibold tracking-wide">
          "{COUPLE_INFO.tagline}"
        </h2>

        <OrnamentalBorder />
      </motion.div>

      {/* Royal Arched Photo Frame */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="max-w-[280px] sm:max-w-sm md:max-w-md mx-auto my-6 sm:my-8 relative"
      >
        {/* Glow */}
        <div className="absolute -inset-4 bg-gradient-to-b from-[#d4af37]/30 via-[#e11d48]/20 to-transparent rounded-3xl blur-xl" />

        {/* Frame Structure */}
        <div className="relative p-3 sm:p-4 rounded-3xl bg-gradient-to-b from-[#d4af37] via-[#aa8620] to-[#5a0c1e] shadow-[0_15px_40px_rgba(0,0,0,0.7)] border border-[#fff7cc]/60">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#3d0612] border-2 border-[#fff7cc]/80 group">
            <img
              src={COUPLE_INFO.heroImage}
              alt="Santosh & Deepali Wedding"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              onError={(e) => {
                e.currentTarget.src = COUPLE_INFO.fallbackHeroImage;
              }}
            />
            {/* Dark bottom gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#24030b] via-transparent to-transparent opacity-60" />

            {/* Bottom Caption inside frame */}
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#24030b]/85 border border-[#d4af37]/60 text-xs sm:text-sm font-semibold text-[#fde047] backdrop-blur-xs">
                संतोष आणि दीपाली
              </span>
            </div>
          </div>

          {/* Corner traditional ornaments */}
          <div className="absolute -top-3 -left-3">
            <KalashMotif className="w-9 h-9" />
          </div>
          <div className="absolute -top-3 -right-3">
            <DiyaMotif className="w-9 h-9" />
          </div>
        </div>
      </motion.div>

      {/* Date & Location Badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap text-xs sm:text-sm text-[#fceb92]"
      >
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3d0612]/70 border border-[#d4af37]/30">
          <Calendar className="w-4 h-4 text-[#d4af37]" />
          <span>शुभ सोहळा: {COUPLE_INFO.date}</span>
        </div>
      </motion.div>

      {/* Scrollable Animated Wedding Motifs & Data Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="max-w-5xl mx-auto mt-6 sm:mt-10"
      >
        <AnimatedMotifsStrip
          title="पारंपरिक विवाह संस्कार व वाद्ये (स्क्रोल करा)"
          subtitle="डावीकडे किंवा उजवीकडे स्क्रोल करून सर्व ॲनिमेटेड मंगल संस्कार अनुभवा"
        />
      </motion.div>

      {/* Scroll Down Button */}
      <div className="mt-8 sm:mt-10">
        <button
          onClick={onExploreClick}
          className="inline-flex flex-col items-center gap-1.5 text-xs text-[#d4af37] hover:text-[#fde047] transition-colors cursor-pointer group"
        >
          <span className="font-semibold tracking-wider font-devanagari">फोटो अल्बम्स पहा</span>
          <ChevronDown className="w-5 h-5 animate-bounce group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
