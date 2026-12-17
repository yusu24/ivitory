import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { hexWithAlpha } from '../themeConfig';
import { AutoPlayVideo } from './AutoPlayVideo';

export function InvitationCover({ visible, guestName, onOpen, weddingData }) {
  const prefersReducedMotion = useReducedMotion();
  const palette = weddingData.theme?.palette || {
    coverBg: '#231A15',
    coverDeep: '#19120E',
    champagne: '#E8D7C3',
  };

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="invitation-cover"
          initial={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  y: -28,
                  scale: 1.02,
                  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                }
          }
          style={{ backgroundColor: palette.coverBg }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden text-white px-6 py-10 sm:py-14 text-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cover-couple-title"
        >
          {/* Full-bleed atmospheric background (1 video or custom cover photo) */}
          <div aria-hidden="true" className="absolute inset-0">
            {weddingData.assets.coverVideoUrl ? (
              <AutoPlayVideo
                src={weddingData.assets.coverVideoUrl}
                playTrigger={visible}
                style={weddingData.assets.coverPhotoStyle}
                className={`h-full w-full object-cover opacity-55 ${weddingData.assets.coverPhotoFilterClass || ''}`}
              />
            ) : (
              <motion.img
                src={weddingData.assets.coverPhoto || weddingData.assets.heroPhoto}
                alt=""
                referrerPolicy="no-referrer"
                initial={prefersReducedMotion ? undefined : { scale: 1.04 }}
                animate={prefersReducedMotion ? undefined : { scale: 1.1 }}
                transition={{ duration: 14, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                style={weddingData.assets.coverPhotoStyle}
                className={`h-full w-full object-cover opacity-50 will-change-transform ${weddingData.assets.coverPhotoFilterClass || ''}`}
              />
            )}
            <div
              style={{
                background: `linear-gradient(to bottom, ${hexWithAlpha(palette.coverDeep, 0.8)}, ${hexWithAlpha(palette.coverBg, 0.6)}, ${hexWithAlpha(palette.coverDeep, 0.92)})`,
              }}
              className="absolute inset-0"
            />
          </div>

          {/* Subtle editorial inner frame */}
          <div
            aria-hidden="true"
            style={{ borderColor: hexWithAlpha(palette.champagne, 0.2) }}
            className="pointer-events-none absolute inset-4 sm:inset-8 rounded-[28px] border"
          />

          {/* Top kicker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 pt-2"
          >
            <p
              style={{ color: hexWithAlpha(palette.champagne, 0.9) }}
              className="text-[11px] sm:text-xs tracking-[0.28em] uppercase"
            >
              {weddingData.heroKicker}
            </p>
          </motion.div>

          {/* Centerpiece Couple Title */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-md my-auto py-6"
          >
            <span
              style={{ color: hexWithAlpha(palette.champagne, 0.8) }}
              className="inline-block font-serif-display italic text-sm tracking-[0.2em] uppercase"
            >
              {weddingData.monogram}
            </span>

            <h1
              id="cover-couple-title"
              className="mt-3 font-script text-[54px] sm:text-[68px] leading-none text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]"
            >
              {weddingData.coupleShortName}
            </h1>

            <div
              aria-hidden="true"
              style={{
                background: `linear-gradient(to right, transparent, ${hexWithAlpha(palette.champagne, 0.6)}, transparent)`,
              }}
              className="mx-auto mt-5 h-px w-20"
            />

            {weddingData.visibility?.show_cover_date !== false && (
              <div className="mt-4">
                <p
                  style={{ color: palette.champagne }}
                  className="text-xs sm:text-[13px] tracking-[0.24em] uppercase font-medium"
                >
                  {weddingData.coverDateDisplay || weddingData.saveTheDateDisplay}
                </p>
                {weddingData.dateSecondaryDisplay && (
                  <p
                    style={{ color: hexWithAlpha(palette.champagne, 0.8) }}
                    className="mt-1 text-[10.5px] sm:text-[11px] tracking-[0.18em] uppercase"
                  >
                    {weddingData.dateSecondaryDisplay}
                  </p>
                )}
              </div>
            )}
          </motion.div>

          {/* Bottom Guest Greeting + Primary Open CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-sm pb-2"
          >
            <div
              style={{ borderColor: hexWithAlpha(palette.champagne, 0.25) }}
              className="mb-5 rounded-2xl border bg-white/10 backdrop-blur-sm px-5 py-3.5 shadow-inner"
            >
              <p
                style={{ color: hexWithAlpha(palette.champagne, 0.85) }}
                className="text-[10.5px] tracking-[0.2em] uppercase"
              >
                {weddingData.coverGuestLabel}
              </p>
              <p className="mt-1 font-serif-display text-lg sm:text-xl font-medium text-white leading-snug break-words">
                {guestName && String(guestName).trim()
                  ? guestName
                  : weddingData.coverDefaultGuestName || 'Bapak/Ibu Tamu Undangan'}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpen}
              style={{
                backgroundColor: palette.champagne,
                color: palette.coverBg,
              }}
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full hover:bg-white active:scale-[0.98] px-8 py-3 text-[11px] font-semibold tracking-[0.2em] uppercase shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MailOpen className="w-4 h-4 shrink-0" />
              <span>{weddingData.coverButtonText}</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
