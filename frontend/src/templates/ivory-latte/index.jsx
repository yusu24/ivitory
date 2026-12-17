import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  CalendarCheck2,
  CalendarPlus,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import api from '../../lib/axios';
import { buildWeddingData } from './data/weddingData';
import {
  buildCosineFade,
  buildCosineTransition,
  hexWithAlpha,
} from './themeConfig';
import { TornPaperWave } from './components/TornPaperWave';
import { CountdownTimer } from './components/CountdownTimer';
import { MomentGallery } from './components/MomentGallery';
import { LocationModal } from './components/LocationModal';
import { RsvpModal } from './components/RsvpModal';
import { GiftSection } from './components/GiftSection';
import { WishesSection } from './components/WishesSection';
import { InvitationCover } from './components/InvitationCover';
import { MusicPlayer } from './components/MusicPlayer';
import { AutoPlayVideo } from './components/AutoPlayVideo';
import { VenueIllustration } from './components/VenueIllustration';

function InstagramIcon({ className = 'w-3.5 h-3.5 shrink-0' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

import './style.css';

const GUESTBOOK_STORAGE_KEY = 'ivory_latte_rsvp_entries_v1';

const NAV_LINKS = [
  { href: '#opening', label: 'Pembuka' },
  { href: '#couple', label: 'Mempelai' },
  { href: '#celebration', label: 'Acara' },
  { href: '#moment', label: 'Galeri' },
  { href: '#gift', label: 'Hadiah' },
  { href: '#wishes', label: 'Ucapan' },
];

function mapAttendanceToBackend(status) {
  if (status === 'Berhalangan') return 'tidak_hadir';
  if (status === 'InsyaAllah Hadir') return 'ragu';
  return 'hadir';
}

function mapAttendanceFromBackend(attendance) {
  if (attendance === 'tidak_hadir') return 'Berhalangan';
  if (attendance === 'ragu') return 'InsyaAllah Hadir';
  return 'Hadir';
}

export default function IvoryLatteTemplate({
  invitation,
  slug,
  guestName = '',
  rsvpSource = 'web',
  initialOpenRsvp = false,
  isOpen = false,
  isPlaying = false,
  disableMusic = false,
  onOpen,
  onToggleMusic,
  audioRef,
}) {
  const weddingData = useMemo(() => buildWeddingData(invitation), [invitation]);
  const theme = weddingData.theme;
  const vis = weddingData.visibility;
  const coverOpen = vis.show_cover_gate !== false && !isOpen;
  const isLiveApi = Boolean(slug && slug !== 'preview');
  const isPreview = !isLiveApi;

  const showGiftSection =
    vis.show_amplop && (vis.show_gift_transfer || vis.show_gift_physical);
  const aboveCoupleBg = theme.sections.opening.bg;
  const aboveCountdownBg = vis.show_couple_section
    ? theme.sections.couple.bg
    : aboveCoupleBg;
  const aboveCelebrationBg = vis.show_countdown
    ? theme.sections.countdown.bg
    : aboveCountdownBg;
  const celebrationOrAboveBg = vis.show_celebration_section
    ? theme.sections.celebration.bg
    : aboveCelebrationBg;
  const belowMomentBg = vis.show_rsvp
    ? theme.sections.attendance.bg
    : showGiftSection
      ? theme.sections.gift.bg
      : theme.sections.wishes.bg;
  const aboveGiftBg = vis.show_rsvp
    ? theme.sections.attendance.bg
    : vis.show_gallery
      ? theme.sections.moment.bg
      : celebrationOrAboveBg;
  const aboveGiftIsMoment = !vis.show_rsvp && vis.show_gallery;
  const aboveWishesBg = showGiftSection
    ? theme.sections.gift.bg
    : vis.show_rsvp
      ? theme.sections.attendance.bg
      : vis.show_gallery
        ? theme.sections.moment.bg
        : celebrationOrAboveBg;
  const aboveWishesIsMoment = !showGiftSection && !vis.show_rsvp && vis.show_gallery;
  const hasOpeningToCoupleTransition =
    theme.sections.opening.bg !== theme.sections.couple.bg;
  const hasCoupleToCountdownTransition =
    aboveCountdownBg !== theme.sections.countdown.bg;
  const hasCelebrationToAttendanceTransition =
    !vis.show_gallery && celebrationOrAboveBg !== theme.sections.attendance.bg;

  const coupleCards =
    weddingData.coupleOrder === 'groom_first'
      ? [
          { key: 'groom', person: weddingData.groom, isLeft: true },
          { key: 'bride', person: weddingData.bride, isLeft: false },
        ]
      : [
          { key: 'bride', person: weddingData.bride, isLeft: true },
          { key: 'groom', person: weddingData.groom, isLeft: false },
        ];

  const defaultMusic = '/templates/ivory-latte/audio/wedding-song.mp3';
  const musicSource = invitation?.music_url || defaultMusic;

  const [locationOpen, setLocationOpen] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(() => Boolean(initialOpenRsvp));
  const [guestEntries, setGuestEntries] = useState([]);
  const [audioPlaying, setAudioPlaying] = useState(Boolean(isPlaying));
  const userPausedMusicRef = useRef(false);
  const internalAudioRef = useRef(null);
  const resolvedAudioRef = audioRef || internalAudioRef;
  const [isDesktopViewport, setIsDesktopViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false
  );
  const [desktopSlideIdx, setDesktopSlideIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const desktopSlides = useMemo(() => {
    const base =
      Array.isArray(weddingData.desktopSlides) && weddingData.desktopSlides.length > 0
        ? weddingData.desktopSlides
        : [
            {
              src: weddingData.assets.heroPhoto,
              style: weddingData.assets.heroPhotoStyle,
              filterClass: weddingData.assets.heroPhotoFilterClass || '',
            },
          ];
    if (!weddingData.visibility?.show_desktop_slideshow) {
      return [base[0]];
    }
    return base;
  }, [weddingData]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktopViewport(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setDesktopSlideIdx(0);
  }, [desktopSlides.length, weddingData.assets.heroPhoto]);

  useEffect(() => {
    if (!isDesktopViewport || desktopSlides.length <= 1 || prefersReducedMotion) {
      return undefined;
    }

    const nextIdx = (desktopSlideIdx + 1) % desktopSlides.length;
    const preloader = new window.Image();
    preloader.src = desktopSlides[nextIdx].src;

    const timer = window.setTimeout(() => {
      setDesktopSlideIdx(nextIdx);
    }, 5500);

    return () => window.clearTimeout(timer);
  }, [isDesktopViewport, desktopSlideIdx, desktopSlides, prefersReducedMotion]);

  const activeDesktopSlide =
    desktopSlides[desktopSlideIdx % desktopSlides.length] || desktopSlides[0];

  useEffect(() => {
    if (isLiveApi) {
      let mounted = true;
      api
        .get(`/api/invitations/${slug}/rsvp`)
        .then((res) => {
          if (!mounted) return;
          const items = (res.data?.data || []).map((entry) => ({
            id: String(entry.id),
            name: entry.guest_name,
            status: mapAttendanceFromBackend(entry.attendance),
            guests: entry.attendance === 'tidak_hadir' ? 0 : entry.guest_count || 1,
            wish: entry.message || '',
            createdAt: entry.created_at
              ? new Date(entry.created_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })
              : 'Baru saja',
            amenCount: 0,
            amenedByMe: false,
          }));
          setGuestEntries(items);
        })
        .catch(() => {
          // Ignore fetch failure and keep local entries
        });
      return () => {
        mounted = false;
      };
    }

    try {
      const raw = window.localStorage.getItem(GUESTBOOK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setGuestEntries(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
    return undefined;
  }, [isLiveApi, slug]);

  const persistEntries = (next) => {
    setGuestEntries(next);
    if (!isLiveApi) {
      try {
        window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
    }
  };

  const handleAddGuestEntry = async (entry) => {
    if (isLiveApi) {
      try {
        await api.post(`/api/invitations/${slug}/rsvp`, {
          guest_name: entry.name,
          attendance: mapAttendanceToBackend(entry.status),
          guest_count: Math.max(1, entry.guests || 1),
          message: entry.wish || null,
          source: rsvpSource,
        });
      } catch {
        // Still optimistically add entry locally on transient failure
      }
    }
    persistEntries([entry, ...guestEntries]);
  };

  const handleToggleAmen = (id) => {
    const next = guestEntries.map((item) => {
      if (item.id !== id) return item;
      const nextAmened = !item.amenedByMe;
      const currentCount = item.amenCount ?? 0;
      return {
        ...item,
        amenedByMe: nextAmened,
        amenCount: Math.max(0, currentCount + (nextAmened ? 1 : -1)),
      };
    });
    persistEntries(next);
  };

  const { scrollYProgress: globalScrollProgress } = useScroll();
  const scrollBarScaleX = useSpring(globalScrollProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const heroRef = useRef(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScrollProgress, [0, 1], [0, 130]);
  const heroImageScale = useTransform(heroScrollProgress, [0, 1], [1.06, 1.2]);
  const heroTextY = useTransform(heroScrollProgress, [0, 1], [0, -48]);
  const heroTextOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0.15]);

  const coupleRef = useRef(null);
  const { scrollYProgress: coupleScrollProgress } = useScroll({
    target: coupleRef,
    offset: ['start end', 'end start'],
  });
  const coupleFrameY = useTransform(coupleScrollProgress, [0, 1], [-10, 12]);
  const coupleCardY = useTransform(coupleScrollProgress, [0, 1], [6, -8]);
  const floralParallaxY = useTransform(coupleScrollProgress, [0, 1], [18, -22]);

  const celebrationRef = useRef(null);
  const { scrollYProgress: celebrationScrollProgress } = useScroll({
    target: celebrationRef,
    offset: ['start end', 'end start'],
  });
  const venueParallaxY = useTransform(celebrationScrollProgress, [0, 1], [18, -18]);
  const venueScale = useTransform(celebrationScrollProgress, [0, 1], [0.96, 1.04]);

  useEffect(() => {
    if (initialOpenRsvp) {
      setRsvpOpen(true);
    }
  }, [initialOpenRsvp]);

  useEffect(() => {
    const audio = resolvedAudioRef.current;
    if (audio) {
      setAudioPlaying(!audio.paused);
    } else {
      setAudioPlaying(Boolean(isPlaying));
    }
  }, [isPlaying, resolvedAudioRef]);

  // Ivory & Latte: attempt autoplay immediately on load/canplay, and keep valid gesture listeners active until playback succeeds
  useEffect(() => {
    if (disableMusic) return undefined;
    const audio = resolvedAudioRef.current;
    if (!audio) return undefined;

    audio.muted = false;

    const syncFromAudio = () => {
      setAudioPlaying(!audio.paused);
    };

    const removeGestureListeners = () => {
      window.removeEventListener('click', unlockOnGesture, true);
      window.removeEventListener('touchend', unlockOnGesture, true);
      window.removeEventListener('pointerup', unlockOnGesture, true);
      window.removeEventListener('keydown', unlockOnGesture, true);
    };

    const tryAutoplay = () => {
      if (userPausedMusicRef.current) {
        removeGestureListeners();
        return;
      }
      if (!audio.paused) {
        setAudioPlaying(true);
        removeGestureListeners();
        return;
      }
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            setAudioPlaying(true);
            removeGestureListeners();
          })
          .catch(() => {
            setAudioPlaying(false);
          });
      }
    };

    const unlockOnGesture = (e) => {
      if (e?.target?.closest?.('[data-music-toggle="true"]')) return;
      tryAutoplay();
    };

    audio.addEventListener('play', syncFromAudio);
    audio.addEventListener('playing', syncFromAudio);
    audio.addEventListener('pause', syncFromAudio);
    audio.addEventListener('ended', syncFromAudio);
    audio.addEventListener('canplay', tryAutoplay);
    audio.addEventListener('loadeddata', tryAutoplay);

    window.addEventListener('click', unlockOnGesture, true);
    window.addEventListener('touchend', unlockOnGesture, true);
    window.addEventListener('pointerup', unlockOnGesture, true);
    window.addEventListener('keydown', unlockOnGesture, true);

    tryAutoplay();

    return () => {
      audio.removeEventListener('play', syncFromAudio);
      audio.removeEventListener('playing', syncFromAudio);
      audio.removeEventListener('pause', syncFromAudio);
      audio.removeEventListener('ended', syncFromAudio);
      audio.removeEventListener('canplay', tryAutoplay);
      audio.removeEventListener('loadeddata', tryAutoplay);
      removeGestureListeners();
    };
  }, [disableMusic, resolvedAudioRef, musicSource]);

  const handleToggleMusic = () => {
    const audio = resolvedAudioRef.current;
    if (audio) {
      userPausedMusicRef.current = !audio.paused;
    } else {
      userPausedMusicRef.current = audioPlaying;
    }
    if (onToggleMusic) {
      onToggleMusic();
    } else if (audio) {
      if (!audio.paused) {
        audio.pause();
      } else {
        audio.play().catch(() => {});
      }
    }
  };

  const handleOpenCover = () => {
    if (!disableMusic && !userPausedMusicRef.current) {
      const audio = resolvedAudioRef.current;
      if (audio && audio.paused) {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => setAudioPlaying(true))
            .catch(() => {});
        }
      }
    }
    if (onOpen) onOpen();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          backgroundColor: theme.sections.opening.bg,
          color: theme.sections.opening.text,
          '--il-font-script': theme.fonts.script,
          '--il-font-serif-display': theme.fonts.serif,
          '--il-font-sans-body': theme.fonts.sans,
        }}
        className="ivory-latte-template min-h-screen lg:grid lg:grid-cols-[1fr_430px] xl:grid-cols-[1fr_440px]"
      >
        {/* Background audio element */}
        {!disableMusic && (
          <audio ref={resolvedAudioRef} src={musicSource} loop autoPlay playsInline preload="auto" />
        )}

        {/* Compact Floating Music Player (available immediately on cover and inside invitation) */}
        {!disableMusic && (
          <MusicPlayer
            isPlaying={audioPlaying}
            onToggleMusic={handleToggleMusic}
            hasMusic={Boolean(musicSource)}
            theme={theme}
          />
        )}

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: scrollBarScaleX,
              background: `linear-gradient(to right, ${theme.palette.accent}, ${theme.palette.accentDeep}, ${theme.palette.border})`,
            }}
            className="fixed inset-x-0 top-0 z-40 h-[2px] origin-left pointer-events-none"
          />
        )}

        {/* Desktop Editorial Stage (prevents narrow strip void on large screens) */}
        <aside
          style={{
            backgroundColor: theme.palette.coverBg,
            borderColor: hexWithAlpha(theme.palette.border, 0.25),
          }}
          className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen flex-col justify-between overflow-hidden text-white p-10 xl:p-14 border-r"
        >
          {isDesktopViewport && (
            <div aria-hidden="true" className="absolute inset-0">
              {weddingData.assets.coverVideoUrl ? (
                <AutoPlayVideo
                  src={weddingData.assets.coverVideoUrl}
                  playTrigger={isDesktopViewport}
                  resumeSignal={!coverOpen}
                  style={weddingData.assets.coverPhotoStyle}
                  className={`absolute inset-0 h-full w-full object-cover opacity-55 ${weddingData.assets.coverPhotoFilterClass || ''}`}
                />
              ) : (
                <AnimatePresence mode="sync" initial={false}>
                  <motion.img
                    key={activeDesktopSlide?.src}
                    src={activeDesktopSlide?.src || weddingData.assets.heroPhoto}
                    alt=""
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.45 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.15, ease: 'easeInOut' }}
                    style={activeDesktopSlide?.style}
                    className={`absolute inset-0 h-full w-full object-cover scale-105 will-change-[opacity] ${activeDesktopSlide?.filterClass || ''}`}
                  />
                </AnimatePresence>
              )}
              <div
                style={{
                  background: `linear-gradient(to top, ${theme.palette.coverDeep}, ${hexWithAlpha(theme.palette.coverBg, 0.7)}, ${hexWithAlpha(theme.palette.coverBg, 0.8)})`,
                }}
                className="absolute inset-0"
              />
            </div>
          )}

          <div className="relative z-10 flex items-center justify-between gap-6">
            <span
              style={{ color: theme.palette.champagne }}
              className="font-script text-3xl whitespace-nowrap shrink-0"
            >
              {weddingData.monogram}
            </span>
            {vis.show_desktop_nav && (
              <nav
                aria-label="Navigasi bagian undangan"
                className="flex items-center gap-5 text-xs tracking-[0.14em] uppercase text-white/80"
              >
                {NAV_LINKS.filter((link) => {
                  if (link.href === '#couple') return vis.show_couple_section;
                  if (link.href === '#celebration') return vis.show_celebration_section;
                  if (link.href === '#moment') return vis.show_gallery;
                  if (link.href === '#gift') return showGiftSection;
                  if (link.href === '#wishes') return vis.show_wishes;
                  return true;
                }).map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="hover:opacity-100 opacity-85 transition-opacity whitespace-nowrap shrink-0 py-1"
                    style={{ color: theme.palette.champagne }}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
          </div>

          <div className="relative z-10 max-w-lg">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={coverOpen ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: coverOpen ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ color: hexWithAlpha(theme.palette.champagne, 0.9) }}
              className="text-xs tracking-[0.28em] uppercase"
            >
              {weddingData.heroKicker}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.94 }}
              animate={
                coverOpen
                  ? { opacity: 0, y: 22, scale: 0.94 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={{ duration: 0.95, delay: coverOpen ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.h1
                animate={
                  prefersReducedMotion || coverOpen
                    ? undefined
                    : { y: [-4, 4, -4], rotate: [-0.35, 0.35, -0.35] }
                }
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mt-3 font-script text-6xl xl:text-7xl text-white leading-tight will-change-transform"
              >
                {weddingData.coupleShortName}
              </motion.h1>
            </motion.div>
            {vis.show_hero_date && (
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={coverOpen ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: coverOpen ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-xs tracking-[0.22em] uppercase text-white/85 leading-relaxed"
              >
                {weddingData.saveTheDateDisplay} · {weddingData.celebration.venueName}
                {weddingData.dateSecondaryDisplay ? ` · ${weddingData.dateSecondaryDisplay}` : ''}
              </motion.p>
            )}

            {weddingData.visibility.show_countdown && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={coverOpen ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: coverOpen ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8"
              >
                <CountdownTimer
                  targetIso={weddingData.targetDateIsoWib}
                  compact
                  expiredDateLabel={weddingData.heroDateDisplay}
                  theme={theme}
                  labels={weddingData.countdown}
                />
              </motion.div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={coverOpen ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: coverOpen ? 0 : 0.78, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center gap-4"
          >
            {weddingData.visibility.show_rsvp && (
              <button
                type="button"
                onClick={() => setRsvpOpen(true)}
                style={{ backgroundColor: theme.palette.accent }}
                className="min-h-[44px] rounded-full px-7 py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-white hover:brightness-90 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {weddingData.rsvp.buttonLabel}
              </button>
            )}
            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MapPin className="w-4 h-4" />
              <span>{weddingData.heroLocationButtonLabel}</span>
            </button>

            {!weddingData.assets.coverVideoUrl && desktopSlides.length > 1 && (
              <div
                aria-label="Indikator slide foto latar"
                className="ml-auto flex items-center gap-1.5"
              >
                {desktopSlides.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setDesktopSlideIdx(idx)}
                    aria-label={`Tampilkan foto slide ${idx + 1}`}
                    style={
                      idx === desktopSlideIdx % desktopSlides.length
                        ? { backgroundColor: theme.palette.champagne }
                        : undefined
                    }
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === desktopSlideIdx % desktopSlides.length
                        ? 'w-5'
                        : 'w-1.5 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </aside>

        {/* Primary 430px Mobile-First Invitation Canvas */}
        <main
          style={{ backgroundColor: theme.sections.opening.bg }}
          className="w-full max-w-[430px] lg:max-w-none mx-auto shadow-[0_0_40px_rgba(47,36,30,0.09)] lg:shadow-none overflow-x-clip"
        >
          {/* Hero Section with Full-Screen Viewport Height & Multi-Layer Parallax */}
          <section
            id="opening"
            ref={heroRef}
            style={{ backgroundColor: theme.sections.opening.bg }}
            className="relative h-[100svh] min-h-[540px] max-h-[920px] w-full overflow-hidden"
          >
            <motion.div
              style={{ y: heroImageY, scale: heroImageScale }}
              className="absolute -inset-y-16 inset-x-0 will-change-transform"
            >
              <motion.img
                src={weddingData.assets.heroPhoto}
                alt={`Genggaman tangan ${weddingData.coupleShortName} dengan cincin pernikahan`}
                referrerPolicy="no-referrer"
                initial={false}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : coverOpen
                      ? { scale: 1.08, opacity: 0.85 }
                      : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                style={weddingData.assets.heroPhotoStyle}
                className={`h-full w-full object-cover will-change-transform ${weddingData.assets.heroPhotoFilterClass || ''}`}
              />
            </motion.div>

            {/* Measured contrast scrim + soft bottom theme-aware gradient dissolve */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/55"
            />
            <div
              aria-hidden="true"
              style={{ background: buildCosineFade(theme.sections.opening.bg, 'to top') }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-10"
            />

            <motion.div
              style={{ y: heroTextY, opacity: heroTextOpacity }}
              className="relative z-20 flex h-full flex-col items-center justify-between px-5 pt-16 pb-24 text-center text-white will-change-transform"
            >
              <span aria-hidden="true" className="h-2" />

              <div className="my-auto flex flex-col items-center">
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={
                    coverOpen
                      ? { opacity: 0, y: 16 }
                      : { opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.75, delay: coverOpen ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
                  style={{ color: theme.palette.champagne }}
                  className="text-[11.5px] tracking-[0.28em] uppercase font-normal drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                >
                  {weddingData.heroKicker}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 28, scale: 0.9 }}
                  animate={
                    coverOpen
                      ? { opacity: 0, y: 28, scale: 0.9 }
                      : { opacity: 1, y: 0, scale: 1 }
                  }
                  transition={{ duration: 0.95, delay: coverOpen ? 0 : 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5"
                >
                  <motion.h2
                    animate={
                      prefersReducedMotion || coverOpen
                        ? undefined
                        : { y: [-4, 4, -4], rotate: [-0.45, 0.45, -0.45] }
                    }
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="font-script text-[54px] sm:text-[60px] leading-none text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)] will-change-transform"
                  >
                    {weddingData.coupleShortName}
                  </motion.h2>
                </motion.div>

                {vis.show_hero_date && (
                  <>
                    <motion.div
                      aria-hidden="true"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={
                        coverOpen
                          ? { scaleX: 0, opacity: 0 }
                          : { scaleX: 1, opacity: 1 }
                      }
                      transition={{ duration: 0.75, delay: coverOpen ? 0 : 0.56, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        background: `linear-gradient(to right, transparent, ${hexWithAlpha(theme.palette.champagne, 0.8)}, transparent)`,
                      }}
                      className="mt-5 h-px w-16 origin-center"
                    />

                    <motion.p
                      initial={{ opacity: 0, y: 16 }}
                      animate={
                        coverOpen
                          ? { opacity: 0, y: 16 }
                          : { opacity: 1, y: 0 }
                      }
                      transition={{ duration: 0.8, delay: coverOpen ? 0 : 0.66, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-4 text-[11.5px] tracking-[0.26em] uppercase font-medium text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                    >
                      {weddingData.saveTheDateDisplay}
                    </motion.p>
                    {weddingData.dateSecondaryDisplay && (
                      <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={
                          coverOpen
                            ? { opacity: 0, y: 12 }
                            : { opacity: 1, y: 0 }
                        }
                        transition={{ duration: 0.75, delay: coverOpen ? 0 : 0.74, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-1 text-[10.5px] tracking-[0.2em] uppercase text-white/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                      >
                        {weddingData.dateSecondaryDisplay}
                      </motion.p>
                    )}
                  </>
                )}
              </div>

              <motion.a
                href={vis.show_opening_section ? '#opening-greeting' : '#couple'}
                initial={{ opacity: 0, y: 14 }}
                animate={
                  coverOpen
                    ? { opacity: 0, y: 14 }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.8, delay: coverOpen ? 0 : 0.86, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex min-h-[44px] flex-col items-center justify-center gap-1.5 px-4 py-1 text-[10px] tracking-[0.24em] uppercase text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)] hover:text-white transition-colors"
              >
                <span>{weddingData.heroScrollLabel}</span>
                <motion.span
                  animate={prefersReducedMotion || coverOpen ? undefined : { y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </motion.a>
            </motion.div>

            <div className="absolute inset-x-0 -bottom-[2px] z-20">
              <TornPaperWave fill={theme.sections.opening.bg} />
            </div>
          </section>

          {/* Opening Greeting & Verse */}
          {vis.show_opening_section && (
            <section
              id="opening-greeting"
              style={{ backgroundColor: theme.sections.opening.bg }}
              className="relative -mt-[2px] px-7 pt-[30px] pb-9 text-center"
            >
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                dir="rtl"
                lang="ar"
                style={{ color: theme.sections.opening.heading }}
                className="font-arabic text-[24px] leading-relaxed"
              >
                {weddingData.basmalahArabic}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                style={{ color: theme.sections.opening.text }}
                className="mt-5 font-serif-display italic text-[14.5px] leading-[1.65] whitespace-pre-line"
              >
                {weddingData.openingGreeting}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                style={{ color: theme.sections.opening.secondary }}
                className="mt-5 font-serif-display italic text-[13.5px] tracking-[0.04em]"
              >
                {weddingData.verseRef}
              </motion.p>
            </section>
          )}

          {/* The Happy Couple (Photo-less Editorial Stationery Showcase) */}
          {vis.show_couple_section && (
            <section
              id="couple"
              ref={coupleRef}
              style={{ backgroundColor: theme.sections.couple.bg }}
              className={`relative -mt-[2px] px-6 pb-14 overflow-x-clip ${hasOpeningToCoupleTransition ? 'pt-20' : 'pt-[10px]'}`}
            >
              {hasOpeningToCoupleTransition && (
                <div
                  aria-hidden="true"
                  style={{
                    background: buildCosineTransition(
                      theme.sections.opening.bg,
                      theme.sections.couple.bg
                    ),
                  }}
                  className="pointer-events-none absolute inset-x-0 -top-[2px] h-24"
                />
              )}
              <div className="relative z-10 text-center px-2">
                <motion.h2
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{ color: theme.sections.couple.heading }}
                  className="font-serif-display text-[25px] font-normal"
                >
                  {weddingData.coupleSectionTitle}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  style={{ color: theme.sections.couple.secondary }}
                  className="mt-2.5 text-[11.5px] leading-[1.65] max-w-[340px] mx-auto"
                >
                  {weddingData.coupleSectionLead}
                </motion.p>
              </div>

              {coupleCards.map((card, cardIdx) => (
                <div key={card.key}>
                  {cardIdx === 1 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                      className="relative z-10 my-6 flex items-center justify-center gap-4 max-w-[220px] mx-auto"
                    >
                      <span
                        style={{
                          background: `linear-gradient(to right, transparent, ${theme.sections.couple.divider})`,
                        }}
                        className="h-px flex-1"
                      />
                      <span
                        style={{ color: theme.sections.couple.accent }}
                        className="font-serif-display italic text-[34px] leading-none"
                      >
                        &amp;
                      </span>
                      <span
                        style={{
                          background: `linear-gradient(to left, transparent, ${theme.sections.couple.divider})`,
                        }}
                        className="h-px flex-1"
                      />
                    </motion.div>
                  )}

                  <motion.div
                    initial={{ opacity: 0, x: card.isLeft ? -42 : 42, y: 12 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative z-10 mx-auto max-w-[350px] ${cardIdx === 0 ? 'mt-9' : ''}`}
                  >
                    <motion.div
                      aria-hidden="true"
                      style={{
                        ...(prefersReducedMotion ? undefined : { y: coupleFrameY }),
                        borderColor: theme.coupleCard.frameBorder,
                      }}
                      className={`pointer-events-none absolute -top-2 bottom-2 rounded-t-[48px] rounded-b-2xl border will-change-transform ${
                        card.isLeft ? '-left-2 right-2' : '-right-2 left-2'
                      }`}
                    />

                    <motion.div
                      style={{
                        ...(prefersReducedMotion ? undefined : { y: coupleCardY }),
                        background: `linear-gradient(to bottom, ${theme.coupleCard.from}, ${theme.coupleCard.to})`,
                        borderColor: theme.coupleCard.border,
                        boxShadow: theme.coupleCard.shadow,
                      }}
                      className="relative rounded-t-[44px] rounded-b-2xl border px-6 pt-8 pb-6 text-center will-change-transform"
                    >
                      <p
                        style={{
                          color: theme.coupleCard.badgeText,
                          backgroundColor: theme.coupleCard.isBadgePill
                            ? theme.coupleCard.badgeBg
                            : 'transparent',
                          borderColor: theme.coupleCard.isBadgePill
                            ? theme.coupleCard.badgeBorder
                            : 'transparent',
                        }}
                        className={
                          theme.coupleCard.isBadgePill
                            ? 'inline-block rounded-full border px-3.5 py-1 text-[10px] tracking-[0.26em] uppercase font-medium shadow-xs'
                            : 'text-[10px] tracking-[0.28em] uppercase font-medium'
                        }
                      >
                        {card.person.roleLabel}
                      </p>

                      <h3
                        style={{ color: theme.coupleCard.heading }}
                        className="mt-2.5 font-script text-[35px] leading-[1.15]"
                      >
                        {card.person.name}
                      </h3>

                      <p style={{ color: theme.coupleCard.muted }} className="mt-2 text-[11px]">
                        {card.person.childLabel}
                      </p>
                      <p
                        style={{ color: theme.coupleCard.heading }}
                        className="mt-0.5 text-[12px] font-semibold"
                      >
                        {card.person.parents}
                      </p>

                      {card.person.quote && card.person.quote.trim() !== '' && (
                        <>
                          <div
                            aria-hidden="true"
                            style={{ backgroundColor: theme.coupleCard.divider }}
                            className="mx-auto my-3.5 h-px w-12"
                          />

                          <p
                            style={{ color: theme.coupleCard.text }}
                            className="font-serif-display italic text-[13px] leading-[1.55] max-w-[270px] mx-auto"
                          >
                            {card.person.quote}
                          </p>
                        </>
                      )}

                      {card.person.instagramHandle && (
                        <a
                          href={card.person.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: theme.coupleCard.linkText }}
                          className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 text-[11.5px] font-medium hover:opacity-75 transition-opacity"
                        >
                          <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>{card.person.instagramHandle}</span>
                        </a>
                      )}
                    </motion.div>

                    {vis.show_floral_ornament && (
                      <motion.img
                        style={{
                          ...(prefersReducedMotion ? undefined : { y: floralParallaxY }),
                          ...(weddingData.assets.floralOrnamentStyle || {}),
                        }}
                        src={weddingData.assets.floralOrnament}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className={`pointer-events-none select-none absolute -bottom-7 max-w-none drop-shadow-sm will-change-transform ${
                          card.isLeft ? '-left-6' : '-right-6 -scale-x-100'
                        } ${weddingData.assets.floralOrnamentFilterClass || ''}`}
                      />
                    )}
                  </motion.div>
                </div>
              ))}
            </section>
          )}

          {/* Save The Date / Live WIB Countdown */}
          {weddingData.visibility.show_countdown && (
            <section
              id="save-the-date"
              style={{ backgroundColor: theme.sections.countdown.bg }}
              className={`relative -mt-[2px] px-5 pb-12 text-center ${hasCoupleToCountdownTransition ? 'pt-20' : 'pt-[18px]'}`}
            >
              {hasCoupleToCountdownTransition && (
                <div
                  aria-hidden="true"
                  style={{
                    background: buildCosineTransition(
                      aboveCountdownBg,
                      theme.sections.countdown.bg
                    ),
                  }}
                  className="pointer-events-none absolute inset-x-0 -top-[2px] h-24"
                />
              )}
              <div className="relative z-10">
                <motion.h2
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{ color: theme.sections.countdown.heading }}
                  className="font-serif-display text-[22px] font-normal"
                >
                  {weddingData.saveTheDateTitle}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  style={{ color: theme.sections.countdown.secondary }}
                  className={`mt-1.5 text-[11px] tracking-[0.26em] uppercase ${
                    weddingData.dateSecondaryDisplay ? 'mb-1' : 'mb-7'
                  }`}
                >
                  {weddingData.saveTheDateDateDisplay || weddingData.saveTheDateDisplay}
                </motion.p>
                {weddingData.dateSecondaryDisplay && (
                  <p
                    style={{ color: theme.sections.countdown.muted }}
                    className="mb-7 text-[10px] tracking-[0.18em] uppercase"
                  >
                    {weddingData.dateSecondaryDisplay}
                  </p>
                )}
              </div>

              <div className="relative z-10">
                <CountdownTimer
                  targetIso={weddingData.targetDateIsoWib}
                  expiredDateLabel={weddingData.heroDateDisplay}
                  theme={theme}
                  labels={weddingData.countdown}
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 mt-7"
              >
                <a
                  href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                    weddingData.calendar.eventTitle
                  )}&dates=${weddingData.calendarDates}&details=${encodeURIComponent(
                    weddingData.calendar.eventDetails
                  )}&location=${encodeURIComponent(weddingData.celebration.fullAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    borderColor: theme.sections.countdown.secondaryBtnBorder,
                    backgroundColor: theme.sections.countdown.secondaryBtnBg,
                    color: theme.sections.countdown.secondaryBtnText,
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border hover:opacity-90 active:scale-[0.98] px-6 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase shadow-xs transition-all"
                >
                  <CalendarPlus
                    className="w-3.5 h-3.5"
                    style={{ color: theme.sections.countdown.accent }}
                  />
                  <span>{weddingData.calendar.buttonLabel}</span>
                </a>
              </motion.div>
            </section>
          )}

          {/* The Celebration (Venue & Schedule) with smooth cosine-eased theme transition */}
          {vis.show_celebration_section && (
            <section
              id="celebration"
              ref={celebrationRef}
              style={{ backgroundColor: theme.sections.celebration.bg }}
              className="relative -mt-[2px] pt-[98px] pb-12 text-center overflow-x-clip"
            >
              <div
                aria-hidden="true"
                style={{
                  background: buildCosineTransition(
                    aboveCelebrationBg,
                    theme.sections.celebration.bg
                  ),
                }}
                className="pointer-events-none absolute inset-x-0 -top-[2px] h-48"
              />
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{ color: theme.sections.celebration.heading }}
                className="relative z-10 font-serif-display text-[23px] font-normal px-6"
              >
                {weddingData.celebration.title}
              </motion.h2>

              <VenueIllustration
                weddingData={weddingData}
                prefersReducedMotion={prefersReducedMotion}
                venueParallaxY={venueParallaxY}
                venueScale={venueScale}
              />

              {weddingData.celebration.layoutMode === 'akad_only' ? (
                <div className="relative z-10 mt-5 px-6">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p
                      style={{ color: theme.sections.celebration.secondary }}
                      className="text-[11px] tracking-[0.22em] uppercase"
                    >
                      {weddingData.celebration.akad.label}
                    </p>
                    <p
                      style={{ color: theme.sections.celebration.heading }}
                      className="mt-1 text-[12px] tracking-[0.14em] uppercase font-medium"
                    >
                      {weddingData.celebration.akad.date}
                    </p>
                    <p
                      style={{ color: theme.sections.celebration.secondary }}
                      className="mt-0.5 text-[11px] tabular-nums"
                    >
                      {weddingData.celebration.akad.time}
                    </p>
                  </motion.div>
                </div>
              ) : weddingData.celebration.layoutMode === 'resepsi_only' ? (
                <div className="relative z-10 mt-5 px-6">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p
                      style={{ color: theme.sections.celebration.secondary }}
                      className="text-[11px] tracking-[0.22em] uppercase"
                    >
                      {weddingData.celebration.resepsi.label}
                    </p>
                    <p
                      style={{ color: theme.sections.celebration.heading }}
                      className="mt-1 text-[12px] tracking-[0.14em] uppercase font-medium"
                    >
                      {weddingData.celebration.resepsi.date}
                    </p>
                    <p
                      style={{ color: theme.sections.celebration.secondary }}
                      className="mt-0.5 text-[11px] tabular-nums"
                    >
                      {weddingData.celebration.resepsi.time}
                    </p>
                  </motion.div>
                </div>
              ) : (
                <div className="relative z-10 mt-5 px-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                  <motion.div
                    initial={{ opacity: 0, x: -34 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p
                      style={{ color: theme.sections.celebration.secondary }}
                      className="text-[11px] tracking-[0.22em] uppercase"
                    >
                      {weddingData.celebration.akad.label}
                    </p>
                    <p
                      style={{ color: theme.sections.celebration.heading }}
                      className="mt-1 text-[11px] tracking-[0.14em] uppercase font-medium"
                    >
                      {weddingData.celebration.akad.date}
                    </p>
                    <p
                      style={{ color: theme.sections.celebration.secondary }}
                      className="mt-0.5 text-[10.5px] tabular-nums"
                    >
                      {weddingData.celebration.akad.time}
                    </p>
                  </motion.div>

                  <motion.span
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                    style={{ color: theme.sections.celebration.heading }}
                    className="font-serif-display text-[42px] leading-none px-2"
                  >
                    &amp;
                  </motion.span>

                  <motion.div
                    initial={{ opacity: 0, x: 34 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p
                      style={{ color: theme.sections.celebration.secondary }}
                      className="text-[11px] tracking-[0.22em] uppercase"
                    >
                      {weddingData.celebration.resepsi.label}
                    </p>
                    <p
                      style={{ color: theme.sections.celebration.heading }}
                      className="mt-1 text-[11px] tracking-[0.14em] uppercase font-medium"
                    >
                      {weddingData.celebration.resepsi.date}
                    </p>
                    <p
                      style={{ color: theme.sections.celebration.secondary }}
                      className="mt-0.5 text-[10.5px] tabular-nums"
                    >
                      {weddingData.celebration.resepsi.time}
                    </p>
                  </motion.div>
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ color: theme.sections.celebration.heading }}
                className="relative z-10 mt-6 px-6"
              >
                <p className="text-[12px] font-semibold">{weddingData.celebration.venueName}</p>
                <p
                  style={{ color: theme.sections.celebration.secondary }}
                  className="mt-1 text-[11px] leading-[1.55]"
                >
                  {weddingData.celebration.venueAddressLine1}
                  {weddingData.celebration.venueAddressLine2 && (
                    <>
                      <br />
                      {weddingData.celebration.venueAddressLine2}
                    </>
                  )}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 mt-5"
              >
                <button
                  type="button"
                  onClick={() => setLocationOpen(true)}
                  style={{
                    backgroundColor: theme.palette.champagne,
                    color: '#231A15',
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center rounded-full hover:brightness-95 active:scale-[0.98] px-10 py-2.5 text-[11px] font-medium tracking-[0.22em] uppercase shadow-[0_2px_8px_rgba(62,38,24,0.14)] transition-all cursor-pointer"
                >
                  {weddingData.celebration.locationButtonLabel}
                </button>
              </motion.div>
            </section>
          )}

          {/* MOMENT Photo Gallery */}
          {weddingData.visibility.show_gallery && (
            <MomentGallery
              weddingData={weddingData}
              aboveBg={celebrationOrAboveBg}
              belowBg={belowMomentBg}
            />
          )}

          {/* ATTENDANCE / RSVP */}
          {weddingData.visibility.show_rsvp && (
            <section
              id="attendance"
              style={{ backgroundColor: theme.sections.attendance.bg }}
              className={`relative -mt-[2px] px-6 pb-12 text-center ${
                hasCelebrationToAttendanceTransition ? 'pt-24' : 'pt-[34px]'
              }`}
            >
              {hasCelebrationToAttendanceTransition && (
                <div
                  aria-hidden="true"
                  style={{
                    background: buildCosineTransition(
                      celebrationOrAboveBg,
                      theme.sections.attendance.bg
                    ),
                  }}
                  className="pointer-events-none absolute inset-x-0 -top-[2px] h-32"
                />
              )}
              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{ color: theme.sections.attendance.accent }}
                  className="inline-flex items-center justify-center"
                >
                  <CalendarCheck2 className="w-7 h-7 stroke-[1.5]" />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  style={{ color: theme.sections.attendance.heading }}
                  className="mt-2 font-serif-display text-[24px] tracking-[0.24em] font-normal"
                >
                  {weddingData.rsvp.title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  style={{ color: theme.sections.attendance.secondary }}
                  className="mt-3 text-[12px]"
                >
                  {weddingData.rsvp.lead}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  style={{ color: theme.sections.attendance.heading }}
                  className="mt-1.5 text-[11.5px] tracking-[0.24em] uppercase font-medium"
                >
                  {weddingData.rsvp.deadline}
                </motion.p>

                <motion.button
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  type="button"
                  onClick={() => setRsvpOpen(true)}
                  style={{
                    backgroundColor: theme.sections.attendance.buttonBg,
                    color: theme.sections.attendance.buttonText,
                  }}
                  className="mt-5 min-h-[44px] inline-flex items-center justify-center rounded-full hover:brightness-95 active:scale-[0.98] px-8 py-3 text-[11px] font-medium tracking-[0.16em] uppercase shadow-[0_4px_14px_rgba(62,38,24,0.18)] transition-all cursor-pointer"
                >
                  {weddingData.rsvp.buttonLabel}
                </motion.button>
              </div>
            </section>
          )}

          {/* Wedding Gift / Tanda Kasih */}
          {showGiftSection && (
            <GiftSection
              weddingData={weddingData}
              isPreview={isPreview}
              aboveBg={aboveGiftBg}
              aboveIsMoment={aboveGiftIsMoment}
            />
          )}

          {/* Guest Comments, Prayers & Closing Footer */}
          <WishesSection
            entries={guestEntries}
            onAddEntry={handleAddGuestEntry}
            onToggleAmen={handleToggleAmen}
            weddingData={weddingData}
            aboveBg={aboveWishesBg}
            aboveIsMoment={aboveWishesIsMoment}
          />
        </main>

        <InvitationCover
          visible={coverOpen}
          guestName={guestName || null}
          onOpen={handleOpenCover}
          weddingData={weddingData}
        />
        <LocationModal
          open={locationOpen}
          onClose={() => setLocationOpen(false)}
          weddingData={weddingData}
        />
        <RsvpModal
          open={rsvpOpen}
          onClose={() => setRsvpOpen(false)}
          entries={guestEntries}
          onAddEntry={handleAddGuestEntry}
          coupleShortName={weddingData.coupleShortName}
          defaultName={guestName || ''}
          theme={theme}
          modalSubtitle={weddingData.rsvp.modalSubtitle}
          modalTitle={weddingData.rsvp.modalTitle}
        />
      </div>
    </MotionConfig>
  );
}
