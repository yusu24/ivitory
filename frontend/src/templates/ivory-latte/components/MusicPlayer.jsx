import { motion } from 'framer-motion';
import { Disc3, VolumeX } from 'lucide-react';
import { hexWithAlpha } from '../themeConfig';

export function MusicPlayer({ isPlaying, onToggleMusic, hasMusic = true, theme }) {
  if (!hasMusic) return null;

  const coverBg = theme?.palette?.coverBg || '#231A15';
  const champagne = theme?.palette?.champagne || '#E8D7C3';
  const accent = theme?.palette?.accent || '#8B644B';

  return (
    <div className="fixed bottom-4 left-4 z-[55] sm:bottom-5 sm:left-5">
      <motion.button
        type="button"
        data-music-toggle="true"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={(e) => {
          e.stopPropagation();
          onToggleMusic();
        }}
        style={{
          backgroundColor: isPlaying ? hexWithAlpha(coverBg, 0.88) : 'rgba(250, 247, 242, 0.9)',
          borderColor: isPlaying ? hexWithAlpha(champagne, 0.5) : hexWithAlpha(accent, 0.45),
          color: isPlaying ? champagne : coverBg,
        }}
        className="w-11 h-11 rounded-full backdrop-blur-md border flex items-center justify-center shadow-[0_6px_18px_rgba(25,18,14,0.22)] transition-colors cursor-pointer"
        aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
        title={isPlaying ? 'Jeda Musik' : 'Putar Musik'}
      >
        {isPlaying ? (
          <Disc3 className="w-[18px] h-[18px] il-vinyl-spin" strokeWidth={1.75} />
        ) : (
          <VolumeX className="w-[17px] h-[17px] opacity-75" strokeWidth={1.75} />
        )}
      </motion.button>
    </div>
  );
}
