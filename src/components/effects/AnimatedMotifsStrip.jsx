import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  DholTashaAnimated,
  TutariAnimated,
  RoyalDoliAnimated,
  RoyalChhatraAnimated,
} from './WeddingIllustrations';
import {
  GaneshMotif,
  KalashMotif,
  DiyaMotif,
  WeddingRingsMotif,
} from './TraditionalMotifs';

const MOTIFS = [
  {
    id: 'ganesh',
    title: 'श्री गणेश वंदना',
    subtitle: 'विघ्नहर्ता व कार्यसिद्धी',
    component: GaneshMotif,
    badge: 'मांगल्य',
    color: '#fde047',
  },
  {
    id: 'dhol',
    title: 'नाद ढोल-ताशांचा',
    subtitle: 'पारंपरिक उत्साही वाद्य',
    component: DholTashaAnimated,
    badge: 'उत्सव',
    color: '#f59e0b',
  },
  {
    id: 'tutari',
    title: 'ललकारी तुतारीची',
    subtitle: 'महाराष्ट्राचा राजेशाही थाट',
    component: TutariAnimated,
    badge: 'शाही नाद',
    color: '#e11d48',
  },
  {
    id: 'palkhi',
    title: 'वधू आगमन पालखी',
    subtitle: 'गोड स्वप्नांची राजेशाही डोली',
    component: RoyalDoliAnimated,
    badge: 'शुभ आगमन',
    color: '#ec4899',
  },
  {
    id: 'chhatra',
    title: 'राजेशाही छत्र',
    subtitle: 'सन्मान आणि सौभाग्याचे लेणे',
    component: RoyalChhatraAnimated,
    badge: 'प्रतिष्ठा',
    color: '#eab308',
  },
  {
    id: 'kalash',
    title: 'मंगल कलश',
    subtitle: 'समृद्धी व पवित्र आशीर्वाद',
    component: KalashMotif,
    badge: 'पवित्रता',
    color: '#10b981',
  },
  {
    id: 'diya',
    title: 'शुभ मंगल दीप',
    subtitle: 'नव्या आयुष्यातील सोनेरी प्रकाश',
    component: DiyaMotif,
    badge: 'सौभाग्य',
    color: '#f97316',
  },
  {
    id: 'rings',
    title: 'पवित्र विवाह बंध',
    subtitle: 'साताजन्माची अतूट प्रीत',
    component: WeddingRingsMotif,
    badge: 'अतूट नाते',
    color: '#fde047',
  },
];

export default function AnimatedMotifsStrip({
  title = 'पारंपरिक विवाह मंगल संस्कार व वाद्ये',
  subtitle = 'स्क्रोल करून सर्व ॲनिमेटेड मंगल संस्कार अनुभवा',
  compact = false,
}) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full my-4 sm:my-6 relative">
      {/* Title & Scroll Controls */}
      <div className="flex items-center justify-between gap-2 px-3 sm:px-6 mb-2 sm:mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-bold font-devanagari text-[#fceb92] tracking-wide">
            {title}
          </span>
        </div>

        {/* Scroll Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scroll('left')}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#3d0612]/90 hover:bg-[#5a0c1e] border border-[#d4af37]/50 text-[#fde047] flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#3d0612]/90 hover:bg-[#5a0c1e] border border-[#d4af37]/50 text-[#fde047] flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {subtitle && (
        <p className="text-[11px] sm:text-xs text-[#fceb92]/70 font-devanagari px-3 sm:px-6 mb-2 text-left sm:text-center">
          {subtitle}
        </p>
      )}

      {/* Horizontally Scrollable Animated Motifs Container */}
      <div
        ref={scrollRef}
        className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto py-2 px-3 sm:px-6 scroll-smooth scrollbar-thin select-none snap-x snap-mandatory"
        style={{
          WebkitOverflowScrolling: 'touch',
          scrollbarColor: '#d4af37 #24030b',
        }}
      >
        {MOTIFS.map((item) => {
          const MotifComp = item.component;
          return (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className={`shrink-0 snap-start rounded-2xl bg-gradient-to-b from-[#3d0612]/90 via-[#2d050f]/95 to-[#1a0208] border border-[#d4af37]/40 p-3 sm:p-4 flex flex-col items-center justify-between text-center transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:border-[#d4af37] ${
                compact ? 'w-36 sm:w-44' : 'w-40 sm:w-48'
              }`}
            >
              {/* Badge */}
              <div className="w-full flex justify-between items-center mb-1">
                <span className="text-[9px] sm:text-[10px] font-semibold tracking-wider font-devanagari px-2 py-0.5 rounded-full bg-[#5a0c1e]/80 border border-[#d4af37]/30 text-[#fde047]">
                  {item.badge}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#fde047] animate-ping" />
              </div>

              {/* Animated SVG Graphic */}
              <div className="my-1.5 sm:my-2 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                <MotifComp className="w-full h-full drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]" />
              </div>

              {/* Title & Subtitle */}
              <div className="w-full mt-1">
                <h4 className="text-xs sm:text-sm font-bold font-devanagari text-[#fdfbf7] tracking-tight line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-[10px] sm:text-[11px] text-[#fceb92]/75 font-devanagari mt-0.5 line-clamp-1 leading-tight">
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
