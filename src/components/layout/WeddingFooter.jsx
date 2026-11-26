import { Heart } from 'lucide-react';
import { OrnamentalBorder, GaneshMotif } from '@/components/effects/TraditionalMotifs';

export default function WeddingFooter() {
  return (
    <footer className="relative mt-20 border-t border-[#d4af37]/30 bg-gradient-to-b from-[#24030b] via-[#1a0208] to-[#120105] text-[#fbf7ee] py-12 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#d4af37]/10 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-4 relative z-10">
        <GaneshMotif className="w-12 h-12 mx-auto opacity-80" />

        <h3 className="text-2xl sm:text-3xl font-bold font-royal gold-gradient-text tracking-wide">
          शुभविवाह | संतोष आणि दीपाली
        </h3>

        <p className="text-xs sm:text-sm font-devanagari text-[#fceb92]/80 max-w-md mx-auto">
          "दोन जीवांचे पवित्र मिलन, साताजन्माचे अतूट बंधन... आमच्या आनंदात सहभागी झाल्याबद्दल मनःपूर्वक धन्यवाद!"
        </p>

        <OrnamentalBorder />

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-[#fbcfe8]/70 font-devanagari">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-[#e11d48] fill-[#e11d48] animate-pulse" />
          <span>for Santosh & Deepali</span>
          <span className="hidden sm:inline-block">•</span>
          <span>अखंड सौभाग्य लाभो</span>
        </div>
      </div>
    </footer>
  );
}
