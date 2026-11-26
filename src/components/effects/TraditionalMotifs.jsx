// Traditional Indian Wedding SVG Motifs & Ornaments

export function GaneshMotif({ className = 'w-16 h-16' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_0_10px_rgba(212,175,55,0.6)]">
        {/* Ornate halo */}
        <circle cx="50" cy="50" r="46" stroke="#d4af37" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
        <circle cx="50" cy="50" r="40" stroke="#f7d070" strokeWidth="1" opacity="0.9" />

        {/* Lord Ganesha Stylized Line Art */}
        {/* Crown/Mukut */}
        <path d="M42 22 L50 12 L58 22 L54 26 L46 26 Z" fill="#d4af37" stroke="#aa8620" strokeWidth="1" />
        <circle cx="50" cy="18" r="2" fill="#e11d48" />

        {/* Head and Trunk */}
        <path
          d="M38 34 C38 26, 62 26, 62 34 C62 44, 57 48, 55 58 C53 66, 56 70, 62 70 C65 70, 67 67, 65 64"
          stroke="#fde047"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Right Tusk */}
        <path d="M45 46 L40 48" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />

        {/* Left Ear */}
        <path d="M38 32 C28 32, 28 46, 40 44" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />

        {/* Right Ear */}
        <path d="M62 32 C72 32, 72 46, 60 44" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />

        {/* Tilak / Trishul */}
        <path d="M50 28 L50 36 M46 32 C48 35, 52 35, 54 32" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
        <circle cx="50" cy="38" r="1.5" fill="#e11d48" />

        {/* Modak */}
        <ellipse cx="37" cy="58" rx="4" ry="5" fill="#fde047" stroke="#d4af37" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function KalashMotif({ className = 'w-12 h-12' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]">
        {/* Mango Leaves */}
        <path d="M50 35 C40 20, 25 28, 38 42 Z" fill="#15803d" stroke="#166534" strokeWidth="1" />
        <path d="M50 35 C60 20, 75 28, 62 42 Z" fill="#15803d" stroke="#166534" strokeWidth="1" />
        <path d="M50 35 C45 15, 55 15, 50 35 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1" />

        {/* Coconut */}
        <circle cx="50" cy="32" r="14" fill="#854d0e" stroke="#a16207" strokeWidth="1.5" />
        {/* Sacred Thread on Coconut */}
        <path d="M42 28 Q50 35 58 28" stroke="#e11d48" strokeWidth="2" />

        {/* Kalash Pot (Gold) */}
        <path
          d="M36 44 L64 44 C68 44, 74 52, 70 72 C68 82, 60 84, 50 84 C40 84, 32 82, 30 72 C26 52, 32 44, 36 44 Z"
          fill="url(#kalashGold)"
          stroke="#aa8620"
          strokeWidth="2"
        />

        {/* Base */}
        <path d="M38 84 L62 84 L60 88 L40 88 Z" fill="#aa8620" />

        {/* Swastika on Pot */}
        <path
          d="M45 60 H55 M50 55 V65 M55 60 V56 M45 60 V64 M50 55 H54 M50 65 H46"
          stroke="#e11d48"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <defs>
          <linearGradient id="kalashGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function DiyaMotif({ className = 'w-10 h-10' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_0_12px_rgba(245,158,11,0.8)]">
        {/* Flame Glow */}
        <circle cx="50" cy="36" r="18" fill="rgba(245, 158, 11, 0.3)" />

        {/* Flame */}
        <path
          d="M50 16 C55 26, 62 36, 50 48 C38 36, 45 26, 50 16 Z"
          fill="url(#flameGrad)"
          className="animate-pulse"
        />
        <path d="M50 26 C53 32, 56 38, 50 44 C44 38, 47 32, 50 26 Z" fill="#fef08a" />

        {/* Diya Clay/Brass Lamp */}
        <path
          d="M20 54 C20 74, 80 74, 80 54 C74 58, 62 60, 50 60 C38 60, 26 58, 20 54 Z"
          fill="url(#diyaBrass)"
          stroke="#92400e"
          strokeWidth="2"
        />

        {/* Base */}
        <ellipse cx="50" cy="74" rx="16" ry="5" fill="#78350f" />

        <defs>
          <linearGradient id="flameGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <linearGradient id="diyaBrass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="50%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function WeddingRingsMotif({ className = 'w-8 h-8' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_0_8px_rgba(212,175,55,0.7)]">
        {/* Ring 1 */}
        <circle cx="42" cy="54" r="24" stroke="url(#goldRingGrad)" strokeWidth="6" />
        {/* Ring 2 */}
        <circle cx="62" cy="46" r="24" stroke="url(#goldRingGrad)" strokeWidth="6" />
        {/* Diamond on Ring 2 */}
        <path d="M62 14 L70 22 L62 30 L54 22 Z" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />
        <path d="M54 22 H70" stroke="#bae6fd" strokeWidth="1" />

        <defs>
          <linearGradient id="goldRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#aa8620" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function OrnamentalBorder() {
  return (
    <div className="flex items-center justify-center gap-3 my-4 opacity-85">
      <div className="h-[1px] w-16 sm:w-32 bg-gradient-to-r from-transparent via-[#d4af37] to-[#d4af37]" />
      <div className="flex items-center gap-1.5 text-[#d4af37]">
        <span className="text-xs">✦</span>
        <span className="text-base">❖</span>
        <span className="text-xs">✦</span>
      </div>
      <div className="h-[1px] w-16 sm:w-32 bg-gradient-to-l from-transparent via-[#d4af37] to-[#d4af37]" />
    </div>
  );
}
