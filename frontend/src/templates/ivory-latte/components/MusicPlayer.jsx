import { motion } from 'framer-motion';
import { VolumeX } from 'lucide-react';

export function MusicPlayer({ isPlaying, onToggleMusic, hasMusic = true, theme }) {
  if (!hasMusic) return null;
  const accent = theme?.palette?.accent || '#8B644B';
  const coverBg = theme?.palette?.coverBg || '#231A15';
  const champagne = theme?.palette?.champagne || '#E8D7C3';

  return (
    <div className="fixed bottom-5 left-4 z-40 sm:bottom-6 sm:left-6">
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={onToggleMusic}
        className="flex items-center gap-2.5 px-3.5 py-2 bg-[#FAF7F2]/95 backdrop-blur-md border border-[#B69378]/70 rounded-full shadow-[0_8px_24px_rgba(35,26,21,0.18)] text-[#231A15] hover:bg-white transition-all cursor-pointer"
        aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
        title={isPlaying ? 'Jeda Musik' : 'Putar Musik'}
      >
        {/* Mini Vinyl Record */}
        <div
          style={{ backgroundColor: coverBg, borderColor: accent }}
          className={`relative w-7 h-7 rounded-full border flex items-center justify-center shrink-0 shadow-xs ${
            isPlaying ? 'il-vinyl-spin' : ''
          }`}
        >
          <div className="w-5 h-5 rounded-full border border-[#B69378]/40" />
          <div
            style={{ backgroundColor: champagne, borderColor: accent }}
            className="absolute w-2.5 h-2.5 rounded-full border flex items-center justify-center"
          >
            <span style={{ backgroundColor: coverBg }} className="w-0.5 h-0.5 rounded-full" />
          </div>
        </div>

        {/* Track Title & Status */}
        <div className="flex flex-col text-left pr-0.5">
          <span className="text-[10px] font-sans-body tracking-[0.16em] font-semibold uppercase text-[#231A15] leading-tight">
            Wedding Sonata
          </span>
          <span className="text-[9.5px] font-sans-body text-[#736156] tracking-wide">
            {isPlaying ? 'Sedang Diputar' : 'Musik Dijeda'}
          </span>
        </div>

        {/* Dynamic Soundwave Equalizer Bars */}
        <div className="flex items-end gap-0.5 h-4 px-1">
          {isPlaying ? (
            <>
              <div style={{ backgroundColor: accent }} className="w-0.5 rounded-full il-soundwave-bar-1" />
              <div style={{ backgroundColor: accent }} className="w-0.5 rounded-full il-soundwave-bar-2" />
              <div style={{ backgroundColor: accent }} className="w-0.5 rounded-full il-soundwave-bar-3" />
              <div style={{ backgroundColor: accent }} className="w-0.5 rounded-full il-soundwave-bar-4" />
            </>
          ) : (
            <div className="flex items-center text-[#736156]">
              <VolumeX className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
      </motion.button>
    </div>
  );
}
