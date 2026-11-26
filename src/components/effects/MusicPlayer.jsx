import { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX, Music, Disc3, SkipForward, SkipBack, ListMusic, Check } from 'lucide-react';

const TRACKS = [
  // 5 Marathi Love Songs
  {
    id: 'marathi-mitwaa',
    category: 'marathi',
    categoryLabel: 'मराठी',
    title: 'तू ही रे माझा मितवा (Mitwaa Title Song)',
    subtitle: 'स्वप्निल जोशी, सोनाली कुलकर्णी • रोमँटिक लव्ह साँग',
    src: '/audio/mitwaa-title-song.mp3',
  },
  {
    id: 'marathi-saavar-re-mana',
    category: 'marathi',
    categoryLabel: 'मराठी',
    title: 'सावर रे मना (Saavar Re Mana - Mitwaa)',
    subtitle: 'चित्रपट: मितवा • मनस्पर्शी रोमँटिक गीत',
    src: '/audio/saavar-re-mana.mp3',
  },
  {
    id: 'marathi-sairat-jhala-ji',
    category: 'marathi',
    categoryLabel: 'मराठी',
    title: 'सैराट झालं जी (Sairat Jhala Ji)',
    subtitle: 'अजय-अतुल • एव्हरग्रीन मराठी प्रेमकथा धून',
    src: '/audio/sairat-jhala-ji.mp3',
  },
  {
    id: 'marathi-sar-sukhachi-shravani',
    category: 'marathi',
    categoryLabel: 'मराठी',
    title: 'सर सुखाची श्रावणी (Sar Sukhachi Shravani)',
    subtitle: 'मंगलाष्टक वन्स मोअर • विवाह व प्रेमगीत',
    src: '/audio/sar-sukhachi-shravani.mp3',
  },
  {
    id: 'marathi-radha-hi-bawari',
    category: 'marathi',
    categoryLabel: 'मराठी',
    title: 'राधा ही बावरी (Radha Hi Bawari)',
    subtitle: 'स्वप्निल बांदोडकर • रोमँटिक क्लासिक',
    src: '/audio/radha-hi-bawari.mp3',
  },

  // 5 Hindi Love Songs (Instrumental)
  {
    id: 'hindi-lag-ja-gale',
    category: 'hindi',
    categoryLabel: 'हिंदी',
    title: 'लग जा गले (Lag Ja Gale Instrumental)',
    subtitle: 'हवाईयन गिटार व अ‍ॅकॉर्डियन लव्ह थीम',
    src: '/audio/love-song-instrumental.mp3',
  },
  {
    id: 'hindi-chura-liya',
    category: 'hindi',
    categoryLabel: 'हिंदी',
    title: 'चुरा लिया है तुमने (Chura Liya Hai Tumne)',
    subtitle: 'अकौस्टिक गिटार एव्हरग्रीन रोमँटिक इन्स्ट्रुमेंटल',
    src: '/audio/chura-liya-love-instrumental.mp3',
  },
  {
    id: 'hindi-pal-pal-dil-ke-paas',
    category: 'hindi',
    categoryLabel: 'हिंदी',
    title: 'पल पल दिल के पास (Pal Pal Dil Ke Paas)',
    subtitle: 'रोमँटिक मेलोडी इन्स्ट्रुमेंटल',
    src: '/audio/pal-pal-dil-ke-paas.mp3',
  },
  {
    id: 'hindi-aaja-sanam',
    category: 'hindi',
    categoryLabel: 'हिंदी',
    title: 'आजा सनम मधुर चांदनी (Aaja Sanam Instrumental)',
    subtitle: 'क्लासिक रोमँटिक मेलोडी',
    src: '/audio/aaja-sanam-love-instrumental.mp3',
  },
  {
    id: 'hindi-yeh-shaam-mastani',
    category: 'hindi',
    categoryLabel: 'हिंदी',
    title: 'ये शाम मस्तानी (Yeh Shaam Mastani Instrumental)',
    subtitle: 'किशोर कुमार सुपरहिट रोमँटिक इन्स्ट्रुमेंटल',
    src: '/audio/yeh-shaam-mastani.mp3',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all'); // 'all' | 'marathi' | 'hindi'
  const audioRef = useRef(null);

  const currentTrack = TRACKS[currentTrackIndex];

  // Play audio safely handling browser autoplay restrictions
  const playAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch((err) => {
          console.log('Autoplay waiting for user gesture:', err);
        });
    }
  }, []);

  const pauseAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMusic = () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  };

  const handleNextTrack = (e) => {
    if (e) e.stopPropagation();
    const nextIndex = (currentTrackIndex + 1) % TRACKS.length;
    setCurrentTrackIndex(nextIndex);
  };

  const handlePrevTrack = (e) => {
    if (e) e.stopPropagation();
    const prevIndex = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
    setCurrentTrackIndex(prevIndex);
  };

  const handleSelectTrack = (index) => {
    setCurrentTrackIndex(index);
    setShowPlaylist(false);
  };

  // When track changes, update src and play
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.src;
      audioRef.current.load();
      if (isPlaying || hasInteracted) {
        audioRef.current.play().catch(() => {});
      }
    }
  }, [currentTrackIndex, currentTrack.src, hasInteracted]);

  useEffect(() => {
    // Attempt auto-play on first user click/scroll anywhere on the page
    const handleFirstUserGesture = () => {
      if (!hasInteracted) {
        playAudio();
      }
    };

    // Listen for custom trigger from splash screen or buttons
    const handleCustomPlay = () => {
      playAudio();
    };

    window.addEventListener('click', handleFirstUserGesture, { once: true });
    window.addEventListener('touchstart', handleFirstUserGesture, { once: true });
    window.addEventListener('play-wedding-music', handleCustomPlay);

    return () => {
      window.removeEventListener('click', handleFirstUserGesture);
      window.removeEventListener('touchstart', handleFirstUserGesture);
      window.removeEventListener('play-wedding-music', handleCustomPlay);
    };
  }, [playAudio, hasInteracted]);

  const displayedTracks = TRACKS.filter((t) => {
    if (filterCategory === 'marathi') return t.category === 'marathi';
    if (filterCategory === 'hindi') return t.category === 'hindi';
    return true;
  });

  return (
    <>
      {/* Hidden Audio Element for Background Wedding Love Songs */}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Floating Ambient Wedding Music Control Button */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2">
        {/* Track Playlist Popup Menu */}
        {showPlaylist && (
          <div className="w-80 sm:w-96 rounded-2xl bg-[#24030b]/98 border border-[#d4af37]/60 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl p-3 mb-1 animate-in fade-in slide-in-from-bottom-2 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#d4af37]/30">
              <span className="text-xs font-bold font-devanagari text-[#fde047] flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-[#d4af37]" />
                विवाह संगीत प्लेलिस्ट (10 गाणी)
              </span>
              <span className="text-[10px] text-[#fceb92]/70 font-mono">
                {currentTrackIndex + 1} of {TRACKS.length}
              </span>
            </div>

            {/* Language Category Filter Tabs */}
            <div className="grid grid-cols-3 gap-1 p-1 bg-black/30 rounded-xl mb-2.5 border border-[#d4af37]/20">
              <button
                type="button"
                onClick={() => setFilterCategory('all')}
                className={`py-1 text-[11px] font-bold font-devanagari rounded-lg transition-all cursor-pointer ${
                  filterCategory === 'all'
                    ? 'bg-[#d4af37] text-[#24030b] shadow-sm'
                    : 'text-[#fceb92]/70 hover:text-white'
                }`}
              >
                सर्व (10)
              </button>
              <button
                type="button"
                onClick={() => setFilterCategory('marathi')}
                className={`py-1 text-[11px] font-bold font-devanagari rounded-lg transition-all cursor-pointer ${
                  filterCategory === 'marathi'
                    ? 'bg-[#d4af37] text-[#24030b] shadow-sm'
                    : 'text-[#fceb92]/70 hover:text-white'
                }`}
              >
                मराठी (5)
              </button>
              <button
                type="button"
                onClick={() => setFilterCategory('hindi')}
                className={`py-1 text-[11px] font-bold font-devanagari rounded-lg transition-all cursor-pointer ${
                  filterCategory === 'hindi'
                    ? 'bg-[#d4af37] text-[#24030b] shadow-sm'
                    : 'text-[#fceb92]/70 hover:text-white'
                }`}
              >
                हिंदी (5)
              </button>
            </div>

            {/* Tracks List */}
            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              {displayedTracks.map((t) => {
                const actualIndex = TRACKS.findIndex((item) => item.id === t.id);
                const isSelected = actualIndex === currentTrackIndex;

                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTrack(actualIndex)}
                    className={`w-full text-left p-2 rounded-xl flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#5a0c1e] border border-[#d4af37]/70 text-white shadow-md'
                        : 'hover:bg-white/5 text-[#fceb92]/80 hover:text-white border border-transparent'
                    }`}
                  >
                    <div className="overflow-hidden flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span
                          className={`text-[9px] px-1.5 py-0.2 rounded font-devanagari font-semibold shrink-0 ${
                            t.category === 'marathi'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          }`}
                        >
                          {t.categoryLabel}
                        </span>
                        <p className={`text-xs font-bold font-devanagari truncate ${isSelected ? 'text-[#fde047]' : ''}`}>
                          {t.title}
                        </p>
                      </div>
                      <p className="text-[10px] text-[#fceb92]/60 truncate font-sans">
                        {t.subtitle}
                      </p>
                    </div>

                    {isSelected && (
                      <span className="flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full bg-[#fde047] text-[#24030b] text-[9px] font-bold">
                        {isPlaying ? 'वाजतेय' : 'निवडले'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Floating Player Main Pill */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Main Play / Pause Button with Title */}
          <button
            onClick={toggleMusic}
            type="button"
            title={
              isPlaying
                ? `संगीत बंद करा (Pause ${currentTrack.title})`
                : `रोमँटिक गाणे सुरू करा (Play ${currentTrack.title})`
            }
            className={`group relative flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full transition-all duration-300 shadow-xl cursor-pointer backdrop-blur-md border ${
              isPlaying
                ? 'bg-gradient-to-r from-[#5a0c1e]/95 via-[#3d0612]/95 to-[#24030b]/95 border-[#fde047]/70 text-[#fde047] shadow-[0_0_25px_rgba(212,175,55,0.5)] scale-102 sm:scale-105'
                : 'bg-[#24030b]/90 hover:bg-[#3d0612] border-[#d4af37]/40 text-[#fceb92]/80 hover:text-[#fde047] shadow-[0_0_15px_rgba(0,0,0,0.5)]'
            }`}
          >
            {/* Spinning Disc or Muted Icon */}
            <span className="relative flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6">
              {isPlaying ? (
                <span className="relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#fde047] opacity-40" />
                  <Disc3 className="w-5 h-5 text-[#fde047] animate-spin text-sm" style={{ animationDuration: '3.5s' }} />
                </span>
              ) : (
                <VolumeX className="w-5 h-5 text-stone-400 group-hover:text-[#fde047] transition-colors" />
              )}
            </span>

            {/* Song Title Label */}
            <div className="flex flex-col text-left max-w-[140px] sm:max-w-[200px]">
              <span className="text-[11px] sm:text-xs font-bold font-devanagari tracking-wide truncate">
                {currentTrack.title}
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#fceb92]/60 hidden sm:inline-block font-devanagari truncate">
                {isPlaying ? `रोमँटिक लव्ह साँग (${currentTrack.categoryLabel})` : 'गाणे ऐकण्यासाठी क्लिक करा'}
              </span>
            </div>
          </button>

          {/* Previous Track Button */}
          <button
            onClick={handlePrevTrack}
            type="button"
            title="मागील रोमँटिक गाणे (Previous Song)"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#24030b]/90 hover:bg-[#5a0c1e] border border-[#d4af37]/50 text-[#fde047] flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          >
            <SkipBack className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Next Track Button */}
          <button
            onClick={handleNextTrack}
            type="button"
            title="पुढचे रोमँटिक गाणे (Next Song)"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#24030b]/90 hover:bg-[#5a0c1e] border border-[#d4af37]/50 text-[#fde047] flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          >
            <SkipForward className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Playlist Open/Close Toggle Button */}
          <button
            onClick={() => setShowPlaylist((prev) => !prev)}
            type="button"
            title="गाणी निवडा (Track List)"
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#d4af37]/50 text-[#fde047] flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95 ${
              showPlaylist ? 'bg-[#d4af37] text-[#24030b]' : 'bg-[#24030b]/90 hover:bg-[#5a0c1e]'
            }`}
          >
            <ListMusic className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </>
  );
}
