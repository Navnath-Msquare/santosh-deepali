import { motion } from 'framer-motion';

/**
 * Traditional Indian Wedding Dhol & Tasha with animated drumsticks & beat waves
 */
export function DholTashaAnimated({ className = 'w-24 h-24' }) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Sound Beat Rings (Pulsing behind dhol) */}
      <span className="absolute -left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#d4af37]/30 animate-ping pointer-events-none" />

      <svg viewBox="0 0 120 100" fill="none" className="w-full h-full drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]">
        {/* Main Dhol Barrel */}
        <ellipse cx="60" cy="50" rx="35" ry="24" fill="url(#dholBody)" stroke="#d4af37" strokeWidth="2" />

        {/* Left Drum Head */}
        <ellipse cx="28" cy="50" rx="9" ry="22" fill="#fff7cc" stroke="#aa8620" strokeWidth="2" />
        <ellipse cx="28" cy="50" rx="4" ry="12" fill="#854d0e" opacity="0.6" />

        {/* Right Drum Head */}
        <ellipse cx="92" cy="50" rx="9" ry="22" fill="#fff7cc" stroke="#aa8620" strokeWidth="2" />
        <ellipse cx="92" cy="50" rx="4" ry="12" fill="#854d0e" opacity="0.6" />

        {/* Diagonal Tension Ropes (Traditional Indian Dhol string pattern) */}
        <path d="M28 30 L60 26 L92 30" stroke="#fef08a" strokeWidth="1.5" />
        <path d="M28 50 L60 26 L92 50" stroke="#fef08a" strokeWidth="1.5" />
        <path d="M28 70 L60 74 L92 70" stroke="#fef08a" strokeWidth="1.5" />
        <path d="M28 50 L60 74 L92 50" stroke="#fef08a" strokeWidth="1.5" />
        <path d="M36 34 L60 50 L84 34" stroke="#d4af37" strokeWidth="1.5" />
        <path d="M36 66 L60 50 L84 66" stroke="#d4af37" strokeWidth="1.5" />

        {/* Traditional Hanging Red & Gold Tassels */}
        <circle cx="60" cy="74" r="3" fill="#e11d48" />
        <path d="M60 77 L57 90 M60 77 L60 92 M60 77 L63 90" stroke="#e11d48" strokeWidth="1.5" />

        {/* Animated Left Drumstick */}
        <motion.g
          animate={{ rotate: [-20, 15, -20] }}
          transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '15px', originY: '45px' }}
        >
          <line x1="10" y1="40" x2="26" y2="48" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="48" r="3" fill="#aa8620" />
        </motion.g>

        {/* Animated Right Drumstick */}
        <motion.g
          animate={{ rotate: [20, -15, 20] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0.3, ease: 'easeInOut' }}
          style={{ originX: '105px', originY: '45px' }}
        >
          <line x1="110" y1="40" x2="94" y2="48" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
          <circle cx="94" cy="48" r="3" fill="#aa8620" />
        </motion.g>

        <defs>
          <linearGradient id="dholBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7f1d1d" />
            <stop offset="50%" stopColor="#b91c1c" />
            <stop offset="100%" stopColor="#450a0a" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Royal Maharashtrian Tutari (तुतारी) with saffron flag & animated musical notes
 */
export function TutariAnimated({ className = 'w-24 h-24' }) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Floating Animated Musical Notes */}
      <motion.span
        animate={{ y: [-5, -25], opacity: [0, 1, 0], x: [0, -10] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        className="absolute top-2 left-2 pointer-events-none"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="#fde047">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
      </motion.span>
      <motion.span
        animate={{ y: [-5, -28], opacity: [0, 1, 0], x: [0, 8] }}
        transition={{ duration: 2.2, delay: 0.8, repeat: Infinity, ease: 'easeOut' }}
        className="absolute top-0 right-4 pointer-events-none"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="#fde047">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
      </motion.span>

      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_0_12px_rgba(212,175,55,0.7)]">
        {/* Tutari Curved Horn (Iconic Maharashtrian Wind Horn) */}
        <path
          d="M75 22 C60 12, 30 18, 25 45 C20 70, 48 85, 68 80 C82 76, 85 58, 70 52 C58 48, 48 56, 52 64"
          stroke="url(#tutariGold)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Tutari Bell / Mouth Opening */}
        <ellipse cx="76" cy="22" rx="9" ry="5" transform="rotate(-30 76 22)" fill="#fef08a" stroke="#aa8620" strokeWidth="2" />
        <ellipse cx="76" cy="22" rx="5" ry="2.5" transform="rotate(-30 76 22)" fill="#78350f" />

        {/* Mouthpiece */}
        <circle cx="52" cy="64" r="3" fill="#d4af37" />

        {/* Traditional Saffron Dhwaja / Ribbon Flag waving */}
        <motion.path
          d="M32 30 Q20 35 15 28 Q20 40 30 38 Z"
          fill="#f97316"
          stroke="#c2410c"
          strokeWidth="1"
          animate={{ scaleX: [1, 1.15, 1], skewX: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Golden Tassels on Tutari curve */}
        <circle cx="28" cy="34" r="2.5" fill="#fde047" />
        <line x1="28" y1="36" x2="26" y2="44" stroke="#d4af37" strokeWidth="1.5" />

        <defs>
          <linearGradient id="tutariGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff7cc" />
            <stop offset="40%" stopColor="#fde047" />
            <stop offset="70%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Royal Bridal Palkhi / Doli (वधू आगमन पालखी) with golden canopy and floral hangings
 */
export function RoyalDoliAnimated({ className = 'w-24 h-24' }) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      <svg viewBox="0 0 110 90" fill="none" className="w-full h-full drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]">
        {/* Carrying Poles (दांडे) */}
        <path d="M5 50 L105 50" stroke="#aa8620" strokeWidth="3" strokeLinecap="round" />
        <circle cx="5" cy="50" r="3" fill="#fde047" />
        <circle cx="105" cy="50" r="3" fill="#fde047" />

        {/* Ornate Palkhi Roof / Dome (पालखीचा कळस व घुमट) */}
        <path
          d="M32 40 C32 24, 78 24, 78 40 Z"
          fill="url(#palkhiDome)"
          stroke="#d4af37"
          strokeWidth="1.5"
        />
        {/* Dome Kalash / Finial */}
        <circle cx="55" cy="22" r="3.5" fill="#fde047" stroke="#aa8620" strokeWidth="1" />
        <path d="M55 18 L55 22" stroke="#fde047" strokeWidth="2" />

        {/* Body of Doli / Curtain Drape */}
        <rect x="36" y="40" width="38" height="24" rx="3" fill="#881337" stroke="#d4af37" strokeWidth="1.5" />

        {/* Window with royal red curtains */}
        <path d="M42 45 Q55 52 42 60 Z" fill="#fbcfe8" opacity="0.7" />
        <path d="M68 45 Q55 52 68 60 Z" fill="#fbcfe8" opacity="0.7" />
        <circle cx="55" cy="52" r="4" fill="#fde047" opacity="0.9" />

        {/* Base Platform */}
        <rect x="30" y="64" width="50" height="5" rx="2" fill="#aa8620" stroke="#fde047" strokeWidth="1" />

        {/* Hanging Floral Garlands below */}
        <path d="M38 69 Q44 76 50 69 Q56 76 62 69 Q68 76 74 69" stroke="#f59e0b" strokeWidth="2" fill="none" />
        <circle cx="44" cy="74" r="2" fill="#e11d48" />
        <circle cx="56" cy="74" r="2" fill="#e11d48" />
        <circle cx="68" cy="74" r="2" fill="#e11d48" />

        <defs>
          <linearGradient id="palkhiDome" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#991b1b" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

/**
 * Royal Varaat Chhatra (राजेशाही छत्र / वरात आगमन) with golden tassels
 */
export function RoyalChhatraAnimated({ className = 'w-24 h-24' }) {
  return (
    <motion.div
      animate={{ rotate: [-2, 2, -2] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">
        {/* Umbrella Dome (राजेशाही छत्र) */}
        <path
          d="M20 48 C20 22, 80 22, 80 48 Q50 44 20 48 Z"
          fill="url(#chhatraGrad)"
          stroke="#fde047"
          strokeWidth="2"
        />

        {/* Kalash atop Chhatra */}
        <path d="M50 14 L50 24 M46 20 L54 20" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="50" cy="14" r="3" fill="#fde047" />

        {/* Decorative Scallops / Gold Frills */}
        <path
          d="M20 48 Q26 55 32 48 Q38 55 44 48 Q50 55 56 48 Q62 55 68 48 Q74 55 80 48"
          stroke="#d4af37"
          strokeWidth="2"
          fill="#fef08a"
        />

        {/* Hanging Golden Pearls / Tassels */}
        <line x1="26" y1="52" x2="26" y2="60" stroke="#fde047" strokeWidth="1.5" />
        <circle cx="26" cy="61" r="2" fill="#e11d48" />

        <line x1="38" y1="52" x2="38" y2="62" stroke="#fde047" strokeWidth="1.5" />
        <circle cx="38" cy="63" r="2" fill="#fde047" />

        <line x1="50" y1="52" x2="50" y2="64" stroke="#fde047" strokeWidth="1.5" />
        <circle cx="50" cy="65" r="2" fill="#e11d48" />

        <line x1="62" y1="52" x2="62" y2="62" stroke="#fde047" strokeWidth="1.5" />
        <circle cx="62" cy="63" r="2" fill="#fde047" />

        <line x1="74" y1="52" x2="74" y2="60" stroke="#fde047" strokeWidth="1.5" />
        <circle cx="74" cy="61" r="2" fill="#e11d48" />

        {/* Shaft / Pole */}
        <line x1="50" y1="48" x2="50" y2="90" stroke="#aa8620" strokeWidth="3" strokeLinecap="round" />

        <defs>
          <linearGradient id="chhatraGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="50%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#450a0a" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

/**
 * Auspicious Wedding Floral Toran (झेंडूची फुले आणि आंब्याची पाने) across the top
 */
export function HangingWeddingToran() {
  return (
    <div className="absolute top-0 inset-x-0 z-30 pointer-events-none select-none overflow-hidden h-12 sm:h-16 flex items-start justify-between px-2 sm:px-6 opacity-90">
      <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 70" fill="none">
        {/* Main Golden Garland Rope */}
        <path
          d="M0 10 Q125 50 250 15 Q375 50 500 15 Q625 50 750 15 Q875 50 1000 10"
          stroke="#f59e0b"
          strokeWidth="3.5"
          fill="none"
        />

        {/* Mango Leaves & Marigold Flower Drops */}
        {[125, 375, 625, 875].map((x, idx) => (
          <g key={idx}>
            {/* Mango Leaf */}
            <path
              d={`M${x - 8} 30 C${x - 14} 45, ${x} 55, ${x} 62 C${x} 55, ${x + 14} 45, ${x + 8} 30 Z`}
              fill="#15803d"
              stroke="#166534"
              strokeWidth="1"
            />
            {/* Orange Marigold Flower */}
            <circle cx={x} cy="32" r="7" fill="#f97316" stroke="#c2410c" strokeWidth="1" />
            <circle cx={x} cy="32" r="3.5" fill="#fde047" />
          </g>
        ))}

        {/* Secondary Yellow Marigold Flowers */}
        {[50, 200, 300, 450, 550, 700, 800, 950].map((x, idx) => (
          <g key={`flower-${idx}`}>
            <circle cx={x} cy="22" r="5" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
            <circle cx={x} cy="22" r="2" fill="#dc2626" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Concentric Rotating Gold Sunburst Mandala behind the center medallion
 */
export function RotatingSunburstMandala() {
  return (
    <div className="absolute inset-0 -m-8 sm:-m-12 flex items-center justify-center pointer-events-none select-none">
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full animate-rotate-slow opacity-35"
        fill="none"
      >
        {/* Outer dotted ring */}
        <circle cx="150" cy="150" r="140" stroke="#d4af37" strokeWidth="1.5" strokeDasharray="4 6" />
        <circle cx="150" cy="150" r="130" stroke="#fde047" strokeWidth="1" opacity="0.6" />

        {/* 16 Golden Sun Rays / Lotus Petals */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          return (
            <g key={i} transform={`rotate(${angle} 150 150)`}>
              <path d="M150 8 C144 24, 144 32, 150 42 C156 32, 156 24, 150 8 Z" fill="#d4af37" opacity="0.8" />
              <circle cx="150" cy="6" r="2" fill="#fde047" />
            </g>
          );
        })}

        {/* Inner Floral Layer */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24;
          return (
            <g key={`inner-${i}`} transform={`rotate(${angle} 150 150)`}>
              <line x1="150" y1="20" x2="150" y2="35" stroke="#fef08a" strokeWidth="1" strokeDasharray="2 2" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
