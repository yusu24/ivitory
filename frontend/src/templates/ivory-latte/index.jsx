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
import { TornPaperWave } from './components/TornPaperWave';
import { CountdownTimer } from './components/CountdownTimer';
import { MomentGallery } from './components/MomentGallery';
import { LocationModal } from './components/LocationModal';
import { RsvpModal } from './components/RsvpModal';
import { GiftSection } from './components/GiftSection';
import { WishesSection } from './components/WishesSection';
import { InvitationCover } from './components/InvitationCover';
import { MusicPlayer } from './components/MusicPlayer';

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
  isOpen = false,
  isPlaying = false,
  disableMusic = false,
  onOpen,
  onToggleMusic,
  audioRef,
}) {
  const weddingData = useMemo(() => buildWeddingData(invitation), [invitation]);
  const coverOpen = !isOpen;
  const isLiveApi = Boolean(slug && slug !== 'preview');
  const isPreview = !isLiveApi;

  const defaultMusic = '/templates/ivory-latte/audio/wedding-song.mp3';
  const musicSource = invitation?.music_url || defaultMusic;

  const [locationOpen, setLocationOpen] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [guestEntries, setGuestEntries] = useState([]);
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

  const handleOpenCover = () => {
    if (onOpen) onOpen();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="ivory-latte-template min-h-screen bg-[#FAF7F2] text-[#2F241E] selection:bg-[#8B644B]/25 lg:grid lg:grid-cols-[1fr_430px] xl:grid-cols-[1fr_440px]">
        {/* Background audio element */}
        {!disableMusic && <audio ref={audioRef} src={musicSource} loop />}

        {/* Floating Ivory & Latte Music Player (only when opened and music enabled) */}
        {!disableMusic && isOpen && onToggleMusic && (
          <MusicPlayer
            isPlaying={isPlaying}
            onToggleMusic={onToggleMusic}
            hasMusic={Boolean(musicSource)}
          />
        )}

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollBarScaleX }}
            className="fixed inset-x-0 top-0 z-40 h-[2px] origin-left bg-gradient-to-r from-[#8B644B] via-[#825122] to-[#B69378] pointer-events-none"
          />
        )}

        {/* Desktop Editorial Stage (prevents narrow strip void on large screens) */}
        <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen flex-col justify-between overflow-hidden bg-[#231A15] text-white p-10 xl:p-14 border-r border-[#B69378]/25">
          {isDesktopViewport && (
            <div aria-hidden="true" className="absolute inset-0">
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#19120E] via-[#231A15]/70 to-[#231A15]/80" />
            </div>
          )}

          <div className="relative z-10 flex items-center justify-between gap-6">
            <span className="font-script text-3xl text-[#E8D7C3] whitespace-nowrap shrink-0">
              {weddingData.monogram}
            </span>
            <nav
              aria-label="Navigasi bagian undangan"
              className="flex items-center gap-5 text-xs tracking-[0.14em] uppercase text-white/80"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#E8D7C3] transition-colors whitespace-nowrap shrink-0 py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="relative z-10 max-w-lg">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={coverOpen ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: coverOpen ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.28em] uppercase text-[#E8D7C3]/90"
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
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={coverOpen ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: coverOpen ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-serif-display italic text-xl text-white/85 leading-relaxed"
            >
              {weddingData.saveTheDateDisplay} · {weddingData.celebration.venueName}
            </motion.p>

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
                className="min-h-[44px] rounded-full bg-[#8B644B] px-7 py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-white hover:bg-[#75523C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
              <span>Lokasi Acara</span>
            </button>

            {desktopSlides.length > 1 && (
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
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === desktopSlideIdx % desktopSlides.length
                        ? 'w-5 bg-[#E8D7C3]'
                        : 'w-1.5 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </aside>

        {/* Primary 430px Mobile-First Invitation Canvas */}
        <main className="w-full max-w-[430px] lg:max-w-none mx-auto bg-[#FAF7F2] shadow-[0_0_40px_rgba(47,36,30,0.09)] lg:shadow-none overflow-x-clip">
          {/* Hero Section with Full-Screen Viewport Height & Multi-Layer Parallax */}
          <section
            id="opening"
            ref={heroRef}
            className="relative h-[100svh] min-h-[540px] max-h-[920px] w-full overflow-hidden bg-[#FAF7F2]"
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

            {/* Measured contrast scrim + soft bottom cream gradient dissolve */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-ease-hero-dissolve z-10"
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
                  className="text-[11.5px] tracking-[0.28em] uppercase font-normal text-[#E8D7C3] drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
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

                <motion.div
                  aria-hidden="true"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={
                    coverOpen
                      ? { scaleX: 0, opacity: 0 }
                      : { scaleX: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.75, delay: coverOpen ? 0 : 0.56, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 h-px w-16 origin-center bg-gradient-to-r from-transparent via-[#E8D7C3]/80 to-transparent"
                />

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={
                    coverOpen
                      ? { opacity: 0, y: 16 }
                      : { opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.8, delay: coverOpen ? 0 : 0.66, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4 font-serif-display italic text-[18px] text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                >
                  {weddingData.heroDateDisplay}
                </motion.p>
              </div>

              <motion.a
                href="#opening-greeting"
                initial={{ opacity: 0, y: 14 }}
                animate={
                  coverOpen
                    ? { opacity: 0, y: 14 }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.8, delay: coverOpen ? 0 : 0.86, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex min-h-[44px] flex-col items-center justify-center gap-1.5 px-4 py-1 text-[10px] tracking-[0.24em] uppercase text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)] hover:text-white transition-colors"
              >
                <span>Gulir ke bawah</span>
                <motion.span
                  animate={prefersReducedMotion || coverOpen ? undefined : { y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </motion.a>
            </motion.div>

            <div className="absolute inset-x-0 -bottom-[1px] z-20">
              <TornPaperWave fill="#FAF7F2" />
            </div>
          </section>

          {/* Opening Greeting & Verse */}
          <section id="opening-greeting" className="bg-[#FAF7F2] px-7 pt-7 pb-9 text-center">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              dir="rtl"
              lang="ar"
              className="font-arabic text-[24px] leading-relaxed text-[#231A15]"
            >
              {weddingData.basmalahArabic}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-serif-display italic text-[14.5px] leading-[1.65] text-[#2F241E] whitespace-pre-line"
            >
              {weddingData.openingGreeting}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-[11.5px] tracking-[0.06em] text-[#4A3B32]"
            >
              {weddingData.verseRef}
            </motion.p>
          </section>

          {/* The Happy Couple (Photo-less Editorial Stationery Showcase) */}
          <section id="couple" ref={coupleRef} className="bg-[#FAF7F2] px-6 pt-2 pb-14 overflow-x-clip">
            <div className="text-center px-2">
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif-display text-[25px] text-[#231A15] font-normal"
              >
                {weddingData.coupleSectionTitle}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2.5 text-[11.5px] leading-[1.65] text-[#4A3B32] max-w-[340px] mx-auto"
              >
                {weddingData.coupleSectionLead}
              </motion.p>
            </div>

            {/* Bride Stationery Card */}
            <motion.div
              initial={{ opacity: 0, x: -42, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-9 mx-auto max-w-[350px]"
            >
              {/* Layer 1: Offset architectural hairline frame */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: coupleFrameY }}
                className="pointer-events-none absolute -top-2 -left-2 right-2 bottom-2 rounded-t-[48px] rounded-b-2xl border border-[#B69378]/50 will-change-transform"
              />

              {/* Layer 2: Primary ivory stationery card */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: coupleCardY }}
                className="relative rounded-t-[44px] rounded-b-2xl bg-gradient-to-b from-white/95 to-[#F4ECE2]/55 border border-[#B69378]/45 px-6 pt-8 pb-6 text-center shadow-[0_12px_30px_rgba(47,36,30,0.07)] will-change-transform"
              >
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#825122] font-medium">
                  Mempelai Wanita
                </p>

                <h3 className="mt-2.5 font-script text-[35px] leading-[1.15] text-[#231A15]">
                  {weddingData.bride.name}
                </h3>

                <p className="mt-2 text-[11px] text-[#736156]">
                  {weddingData.bride.childLabel}
                </p>
                <p className="mt-0.5 text-[12px] font-semibold text-[#231A15]">
                  {weddingData.bride.parents}
                </p>

                <div
                  aria-hidden="true"
                  className="mx-auto my-3.5 h-px w-12 bg-[#B69378]/50"
                />

                <p className="font-serif-display italic text-[13px] leading-[1.55] text-[#4A3B32] max-w-[270px] mx-auto">
                  {weddingData.bride.quote}
                </p>

                <a
                  href={weddingData.bride.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 text-[11.5px] font-medium text-[#231A15] hover:text-[#825122] transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{weddingData.bride.instagramHandle}</span>
                </a>
              </motion.div>

              {/* Layer 3: Tucked botanical watercolor corner */}
              <motion.img
                style={prefersReducedMotion ? undefined : { y: floralParallaxY }}
                src={weddingData.assets.floralOrnament}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none select-none absolute -bottom-7 -left-6 w-[124px] max-w-none opacity-90 drop-shadow-sm will-change-transform"
              />
            </motion.div>

            {/* Editorial Ampersand Connector */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="my-6 flex items-center justify-center gap-4 max-w-[220px] mx-auto"
            >
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B69378]/55" />
              <span className="font-serif-display italic text-[34px] leading-none text-[#825122]">
                &amp;
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B69378]/55" />
            </motion.div>

            {/* Groom Stationery Card */}
            <motion.div
              initial={{ opacity: 0, x: 42, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto max-w-[350px]"
            >
              {/* Layer 1: Offset architectural hairline frame (mirrored) */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: coupleFrameY }}
                className="pointer-events-none absolute -top-2 -right-2 left-2 bottom-2 rounded-t-[48px] rounded-b-2xl border border-[#B69378]/50 will-change-transform"
              />

              {/* Layer 2: Primary ivory stationery card */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: coupleCardY }}
                className="relative rounded-t-[44px] rounded-b-2xl bg-gradient-to-b from-white/95 to-[#F4ECE2]/55 border border-[#B69378]/45 px-6 pt-8 pb-6 text-center shadow-[0_12px_30px_rgba(47,36,30,0.07)] will-change-transform"
              >
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#825122] font-medium">
                  Mempelai Pria
                </p>

                <h3 className="mt-2.5 font-script text-[36px] leading-[1.15] text-[#231A15]">
                  {weddingData.groom.name}
                </h3>

                <p className="mt-2 text-[11px] text-[#736156]">
                  {weddingData.groom.childLabel}
                </p>
                <p className="mt-0.5 text-[12px] font-semibold text-[#231A15]">
                  {weddingData.groom.parents}
                </p>

                <div
                  aria-hidden="true"
                  className="mx-auto my-3.5 h-px w-12 bg-[#B69378]/50"
                />

                <p className="font-serif-display italic text-[13px] leading-[1.55] text-[#4A3B32] max-w-[270px] mx-auto">
                  {weddingData.groom.quote}
                </p>

                <a
                  href={weddingData.groom.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 text-[11.5px] font-medium text-[#231A15] hover:text-[#825122] transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{weddingData.groom.instagramHandle}</span>
                </a>
              </motion.div>

              {/* Layer 3: Tucked botanical watercolor corner (mirrored) */}
              <motion.img
                style={prefersReducedMotion ? undefined : { y: floralParallaxY }}
                src={weddingData.assets.floralOrnament}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none select-none absolute -bottom-7 -right-6 w-[124px] max-w-none opacity-90 -scale-x-100 drop-shadow-sm will-change-transform"
              />
            </motion.div>
          </section>

          {/* Save The Date / Live WIB Countdown */}
          {weddingData.visibility.show_countdown && (
            <section id="save-the-date" className="bg-[#FAF7F2] px-5 pt-4 pb-12 text-center">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif-display text-[22px] text-[#231A15] font-normal"
                >
                  Save The Date
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-1.5 mb-7 text-[11px] tracking-[0.26em] uppercase text-[#4A3B32]"
                >
                  {weddingData.saveTheDateDisplay}
                </motion.p>
              </div>

              <CountdownTimer
                targetIso={weddingData.targetDateIsoWib}
                expiredDateLabel={weddingData.heroDateDisplay}
              />

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7"
              >
                <a
                  href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                    `Pernikahan ${weddingData.coupleShortName}`
                  )}&dates=${weddingData.calendarDates}&details=${encodeURIComponent(
                    `Akad Nikah (${weddingData.celebration.akad.time}) & Resepsi (${weddingData.celebration.resepsi.time}) Pernikahan ${weddingData.bride.name} & ${weddingData.groom.name}.`
                  )}&location=${encodeURIComponent(weddingData.celebration.fullAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#B69378]/75 bg-white/90 hover:bg-[#F4ECE2] active:scale-[0.98] px-6 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#3E2618] shadow-xs transition-all"
                >
                  <CalendarPlus className="w-3.5 h-3.5 text-[#825122]" />
                  <span>Simpan ke Kalender</span>
                </a>
              </motion.div>
            </section>
          )}

          {/* The Celebration (Venue & Schedule) with smooth cosine-eased ivory-to-latte transition */}
          <section
            id="celebration"
            ref={celebrationRef}
            className="relative bg-[#F4ECE2] pt-24 pb-12 text-center overflow-x-clip"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-ease-ivory-to-latte"
            />
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 font-serif-display text-[23px] text-[#231A15] font-normal px-6"
            >
              {weddingData.celebration.title}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-5 px-2"
            >
              <motion.img
                style={prefersReducedMotion ? undefined : { y: venueParallaxY, scale: venueScale }}
                src={weddingData.assets.venueBuilding}
                alt={`Ilustrasi gedung ${weddingData.celebration.venueName}`}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain mx-auto mix-blend-multiply opacity-85 [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] will-change-transform"
              />
            </motion.div>

            <div className="mt-5 px-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <motion.div
                initial={{ opacity: 0, x: -34 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#4A3B32]">
                  {weddingData.celebration.akad.label}
                </p>
                <p className="mt-0.5 font-serif-display italic text-[16px] text-[#231A15]">
                  {weddingData.celebration.akad.date}
                </p>
                <p className="mt-0.5 text-[10.5px] text-[#4A3B32] tabular-nums">
                  {weddingData.celebration.akad.time}
                </p>
              </motion.div>

              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
                className="font-serif-display text-[42px] leading-none text-[#231A15] px-2"
              >
                &amp;
              </motion.span>

              <motion.div
                initial={{ opacity: 0, x: 34 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#4A3B32]">
                  {weddingData.celebration.resepsi.label}
                </p>
                <p className="mt-0.5 font-serif-display italic text-[16px] text-[#231A15]">
                  {weddingData.celebration.resepsi.date}
                </p>
                <p className="mt-0.5 text-[10.5px] text-[#4A3B32] tabular-nums">
                  {weddingData.celebration.resepsi.time}
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 px-6 text-[#231A15]"
            >
              <p className="text-[12px] font-semibold">{weddingData.celebration.venueName}</p>
              <p className="mt-1 text-[11px] leading-[1.55] text-[#4A3B32]">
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
              className="mt-5"
            >
              <button
                type="button"
                onClick={() => setLocationOpen(true)}
                className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#E8D7C3] hover:bg-[#DEC7AE] active:scale-[0.98] px-10 py-2.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#3E2618] shadow-[0_2px_8px_rgba(62,38,24,0.1)] transition-all cursor-pointer"
              >
                LOKASI
              </button>
            </motion.div>
          </section>

          {/* MOMENT Photo Gallery */}
          {weddingData.visibility.show_gallery && <MomentGallery weddingData={weddingData} />}

          {/* ATTENDANCE / RSVP */}
          {weddingData.visibility.show_rsvp && (
            <section id="attendance" className="bg-[#F4ECE2] px-6 pt-8 pb-12 text-center">
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center justify-center text-[#825122]"
                >
                  <CalendarCheck2 className="w-7 h-7 stroke-[1.5]" />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-2 font-serif-display text-[24px] tracking-[0.24em] text-[#231A15] font-normal"
                >
                  {weddingData.rsvp.title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-3 text-[12px] text-[#4A3B32]"
                >
                  {weddingData.rsvp.lead}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-0.5 font-serif-display italic text-[17px] text-[#231A15]"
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
                  className="mt-5 min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#8B644B] hover:bg-[#75523C] active:scale-[0.98] px-8 py-3 text-[11px] font-medium tracking-[0.16em] uppercase text-white shadow-[0_4px_14px_rgba(62,38,24,0.18)] transition-all cursor-pointer"
                >
                  {weddingData.rsvp.buttonLabel}
                </motion.button>
              </div>
            </section>
          )}

          {/* Wedding Gift / Tanda Kasih */}
          {weddingData.visibility.show_amplop && (
            <GiftSection weddingData={weddingData} isPreview={isPreview} />
          )}

          {/* Guest Comments & Prayers Section */}
          <WishesSection
            entries={guestEntries}
            onAddEntry={handleAddGuestEntry}
            onToggleAmen={handleToggleAmen}
            weddingData={weddingData}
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
        />
      </div>
    </MotionConfig>
  );
}
