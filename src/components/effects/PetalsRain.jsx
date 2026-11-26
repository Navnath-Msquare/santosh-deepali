import { useState } from 'react';
import { motion } from 'framer-motion';

function generatePetals(count = 20) {
  const colors = ['#e11d48', '#be123c', '#f43f5e', '#fbbf24'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: (i * 17) % 96 + 2, // deterministic distributed start
    size: 14 + (i % 7) * 2,
    delay: (i * 0.4) % 6,
    duration: 8 + (i % 5) * 1.5,
    rotateStart: (i * 45) % 360,
    sway: ((i % 4) - 2) * 12,
    color: colors[i % colors.length],
    opacity: 0.6 + (i % 3) * 0.15,
  }));
}

function generateSparkles(count = 16) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: (i * 23) % 95 + 2,
    left: (i * 37) % 95 + 2,
    size: 2.5 + (i % 3),
    duration: 2.5 + (i % 3) * 0.8,
    delay: (i * 0.3) % 3,
  }));
}

export default function PetalsRain() {
  const [petals] = useState(() => generatePetals(20));
  const [sparkles] = useState(() => generateSparkles(16));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {/* Golden Twinkling Sparkles */}
      {sparkles.map((s) => (
        <motion.div
          key={`sparkle-${s.id}`}
          className="absolute rounded-full bg-amber-300 shadow-[0_0_8px_#fde047]"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
          }}
          animate={{
            opacity: [0.1, 0.9, 0.1],
            scale: [0.8, 1.4, 0.8],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Falling Rose & Marigold Petals */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute top-[-40px]"
          style={{
            left: `${petal.x}%`,
            width: petal.size,
            height: petal.size * 1.3,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [`${petal.x}%`, `${petal.x + petal.sway}%`],
            rotate: [petal.rotateStart, petal.rotateStart + 360],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
          }}
        >
          {/* Petal SVG */}
          <svg
            viewBox="0 0 30 40"
            className="w-full h-full drop-shadow-md"
            style={{ opacity: petal.opacity }}
          >
            <path
              d="M15 0 C25 8, 30 22, 15 40 C0 22, 5 8, 15 0 Z"
              fill={petal.color}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
