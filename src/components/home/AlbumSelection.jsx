import { motion } from 'framer-motion';
import { Sparkles, Heart, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { ALBUM_CARDS } from '@/data/albumData';
import { OrnamentalBorder } from '@/components/effects/TraditionalMotifs';

export default function AlbumSelection({ onSelectAlbum }) {
  return (
    <section id="albums-section" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Title */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center px-4 py-1 rounded-full bg-[#5a0c1e]/60 border border-[#d4af37]/40 mb-3">
          <span className="text-xs font-semibold text-[#fde047] uppercase tracking-wider">
            स्मरणिका दालन
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold font-royal gold-gradient-text tracking-tight">
          सोनेरी आठवणींचे अल्बम्स
        </h2>

        <p className="mt-2 text-sm sm:text-base font-devanagari text-[#fceb92]/80 leading-relaxed">
          हळदीच्या रंगांपासून ते विवाह बंधनापर्यंतचे सर्व सुंदर क्षण खालील अल्बम्समधून अनुभवा.
        </p>

        <OrnamentalBorder />
      </div>

      {/* Two Large Premium Album Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
        {ALBUM_CARDS.map((album, index) => {
          const isHaldi = album.id === 'haldi';
          return (
            <motion.div
              key={album.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              onClick={() => onSelectAlbum(album.id)}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer border-2 ${
                isHaldi ? 'border-amber-400/50' : 'border-rose-400/50'
              } bg-[#3d0612] shadow-2xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]`}
            >
              {/* Outer Golden Glow Border on Hover */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr ${
                  isHaldi
                    ? 'from-amber-500/20 via-yellow-400/10 to-transparent'
                    : 'from-rose-500/20 via-red-400/10 to-transparent'
                } pointer-events-none`}
              />

              {/* Cover Image Container */}
              <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden bg-[#24030b]">
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 filter group-hover:brightness-105"
                  onError={(e) => {
                    // Fallback to santoshdeeepali
                    e.currentTarget.src = '/santoshdeeepali.JPG';
                  }}
                />

                {/* Gradient Overlay for Readability */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${album.gradient} via-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500`}
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg backdrop-blur-md border ${
                      isHaldi
                        ? 'bg-amber-950/80 text-amber-200 border-amber-400/50'
                        : 'bg-rose-950/80 text-rose-200 border-rose-400/50'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>{album.badge}</span>
                  </span>
                </div>

                {/* Top Right Ceremony Icon */}
                <div className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#24030b]/80 border border-[#d4af37]/60 flex items-center justify-center text-[#fde047] shadow-lg backdrop-blur-md">
                  {isHaldi ? <Sparkles className="w-5 h-5 text-amber-400" /> : <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />}
                </div>

                {/* Bottom Overlay Title on Image */}
                <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-6 z-10 bg-gradient-to-t from-[#24030b] via-[#24030b]/80 to-transparent">
                  <div className="flex items-end justify-between gap-2 sm:gap-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-yatra text-white drop-shadow-md">
                        {album.marathiTitle}
                      </h3>
                      <p className="text-[11px] sm:text-sm font-devanagari text-[#fceb92] mt-0.5 sm:mt-1 line-clamp-1">
                        {album.subtitle}
                      </p>
                    </div>

                    {/* Explore Pill Button */}
                    <div
                      className={`shrink-0 flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-devanagari text-[11px] sm:text-sm font-bold shadow-md transition-all duration-300 ${
                        isHaldi
                          ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-[#24030b] group-hover:shadow-[0_0_20px_rgba(245,158,11,0.8)]'
                          : 'bg-gradient-to-r from-rose-500 to-red-600 text-white group-hover:shadow-[0_0_20px_rgba(225,29,72,0.8)]'
                      }`}
                    >
                      <span>अल्बम उघडा</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
