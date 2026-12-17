import { motion } from 'framer-motion';

/**
 * Renders the celebration venue visual: custom uploaded image, built-in architectural
 * SVG presets (mosque, pendopo, arch), default venue sketch, or nothing when hidden.
 */
export function VenueIllustration({
  weddingData,
  prefersReducedMotion,
  venueParallaxY,
  venueScale,
}) {
  const preset = weddingData.celebration?.venueIllustrationPreset || 'default';
  if (preset === 'none' || !weddingData.visibility?.show_venue_illustration) {
    return null;
  }

  const theme = weddingData.theme;
  const isDark = Boolean(theme.sections.celebration.isDark);
  const strokeMain = theme.sections.celebration.heading;
  const strokeAccent = theme.sections.celebration.accent;
  const styleCfg = weddingData.assets.venueIllustrationStyle || {};
  const filterClass = weddingData.assets.venueIllustrationFilterClass || '';
  const hasCustom = Boolean(weddingData.assets.hasCustomVenueBuilding);
  const motionStyle = prefersReducedMotion
    ? styleCfg
    : { ...styleCfg, y: venueParallaxY, scale: venueScale };

  const renderPresetSvg = () => {
    if (preset === 'mosque') {
      return (
        <svg
          viewBox="0 0 360 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label={`Ilustrasi masjid ${weddingData.celebration.venueName}`}
          className="w-full max-w-[320px] h-auto mx-auto"
        >
          <path
            d="M36 168H324"
            stroke={strokeMain}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Left & Right Minarets */}
          <path
            d="M66 168V94M84 168V94M64 94H86M68 94C68 82 75 74 75 74C75 74 82 82 82 94M75 74V62"
            stroke={strokeMain}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M276 168V94M294 168V94M274 94H296M278 94C278 82 285 74 285 74C285 74 292 82 292 94M285 74V62"
            stroke={strokeMain}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Main Mosque Body */}
          <path
            d="M104 168V110H256V168"
            stroke={strokeMain}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Side Domes */}
          <path
            d="M112 110C112 92 124 82 132 82C140 82 152 92 152 110"
            stroke={strokeMain}
            strokeWidth="1.4"
          />
          <path
            d="M208 110C208 92 220 82 228 82C236 82 248 92 248 110"
            stroke={strokeMain}
            strokeWidth="1.4"
          />
          {/* Grand Center Dome */}
          <path
            d="M138 110C138 72 162 46 180 38C198 46 222 72 222 110"
            stroke={strokeMain}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M154 110C154 80 168 58 180 48C192 58 206 80 206 110"
            stroke={strokeAccent}
            strokeWidth="1.1"
            opacity="0.65"
          />
          {/* Crescent Finial */}
          <path
            d="M180 38V22"
            stroke={strokeAccent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M184 15C180 15 177 18 177 21C177 24 180 27 184 27C181 26 180 23.5 180 21C180 18.5 181 16 184 15Z"
            fill={strokeAccent}
          />
          {/* Mihrab / Entrance Arch */}
          <path
            d="M162 168V134C162 122 172 114 180 110C188 114 198 122 198 134V168"
            stroke={strokeMain}
            strokeWidth="1.5"
          />
          <path
            d="M120 168V138C120 130 126 125 132 125C138 125 144 130 144 138V168"
            stroke={strokeMain}
            strokeWidth="1.2"
            opacity="0.75"
          />
          <path
            d="M216 168V138C216 130 222 125 228 125C234 125 240 130 240 138V168"
            stroke={strokeMain}
            strokeWidth="1.2"
            opacity="0.75"
          />
        </svg>
      );
    }

    if (preset === 'pendopo') {
      return (
        <svg
          viewBox="0 0 360 185"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label={`Ilustrasi pendopo ${weddingData.celebration.venueName}`}
          className="w-full max-w-[320px] h-auto mx-auto"
        >
          <path
            d="M34 162H326"
            stroke={strokeMain}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Joglo / Pendopo Tiered Roof */}
          <path
            d="M180 28L136 68H224L180 28Z"
            stroke={strokeMain}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M136 68L52 104H308L224 68"
            stroke={strokeMain}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M180 28V18M174 22H186"
            stroke={strokeAccent}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Pillars */}
          <path
            d="M84 104V154M126 104V154M234 104V154M276 104V154"
            stroke={strokeMain}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Center Doorway */}
          <path
            d="M156 154V116C156 110 162 106 180 106C198 106 204 110 204 116V154"
            stroke={strokeAccent}
            strokeWidth="1.4"
          />
          {/* Raised Floor Steps */}
          <path
            d="M66 154H294V162H66V154Z"
            stroke={strokeMain}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    if (preset === 'arch') {
      return (
        <svg
          viewBox="0 0 320 185"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label={`Ilustrasi gerbang ${weddingData.celebration.venueName}`}
          className="w-full max-w-[280px] h-auto mx-auto"
        >
          <path
            d="M50 164H270"
            stroke={strokeMain}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M92 164V88C92 48 122 24 160 24C198 24 228 48 228 88V164"
            stroke={strokeMain}
            strokeWidth="1.6"
          />
          <path
            d="M106 164V90C106 58 130 38 160 38C190 38 214 58 214 90V164"
            stroke={strokeAccent}
            strokeWidth="1.2"
            opacity="0.75"
          />
          {/* Hanging Lantern / Floral Crest */}
          <path
            d="M160 38V62"
            stroke={strokeAccent}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="160" cy="68" r="6" stroke={strokeAccent} strokeWidth="1.3" />
          {/* Side Botanical Leaves */}
          <path
            d="M92 124C76 118 68 106 72 94C82 98 90 108 92 124Z"
            stroke={strokeAccent}
            strokeWidth="1.2"
          />
          <path
            d="M228 124C244 118 252 106 248 94C238 98 230 108 228 124Z"
            stroke={strokeAccent}
            strokeWidth="1.2"
          />
        </svg>
      );
    }

    return null;
  };

  const useSvgPreset = !hasCustom && (preset === 'mosque' || preset === 'pendopo' || preset === 'arch');
  const forceSvgPreset = preset === 'mosque' || preset === 'pendopo' || preset === 'arch';

  if (useSvgPreset || (forceSvgPreset && preset !== 'custom')) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-5 px-4 flex justify-center"
      >
        <motion.div
          style={motionStyle}
          className={`w-full flex justify-center will-change-transform ${filterClass}`}
        >
          {renderPresetSvg()}
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 mt-5 px-2 flex justify-center"
    >
      <motion.img
        style={motionStyle}
        src={weddingData.assets.venueBuilding}
        alt={`Ilustrasi lokasi ${weddingData.celebration.venueName}`}
        referrerPolicy="no-referrer"
        className={`w-full h-auto object-contain mx-auto [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] will-change-transform ${
          isDark
            ? 'drop-shadow-[0_12px_28px_rgba(0,0,0,0.4)]'
            : 'mix-blend-multiply'
        } ${filterClass}`}
      />
    </motion.div>
  );
}
