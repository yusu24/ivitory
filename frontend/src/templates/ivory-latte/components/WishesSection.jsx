import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, CheckCircle2, Heart, MessageCircleHeart } from 'lucide-react';
import { useLandingContent } from '../../../hooks/useBrandSettings';
import { buildCosineTransition, hexWithAlpha } from '../themeConfig';

export function WishesSection({
  entries,
  onAddEntry,
  onToggleAmen,
  weddingData,
  aboveBg,
  aboveIsMoment = false,
}) {
  const { data: brandData } = useLandingContent();
  const brandName = brandData?.site_name || 'Ivitory';
  const theme = weddingData.theme;
  const wishesTheme = theme.sections.wishes;
  const footerLogoUrl = wishesTheme.isDark
    ? '/brand/ivitory-logo-white.png'
    : '/brand/ivitory-logo-black.png';
  const [logoError, setLogoError] = useState(false);
  const topTransitionFrom = aboveIsMoment ? wishesTheme.bg : aboveBg || wishesTheme.bg;
  const hasTopTransition = topTransitionFrom !== wishesTheme.bg;
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [status, setStatus] = useState('Hadir');
  const [wish, setWish] = useState('');
  const [error, setError] = useState('');
  const [justSent, setJustSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const sentTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (sentTimerRef.current !== null) {
        window.clearTimeout(sentTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedWish = wish.trim();

    if (!trimmedName) {
      setError('Mohon tuliskan nama Anda terlebih dahulu.');
      return;
    }
    if (!trimmedWish) {
      setError('Mohon tuliskan ucapan atau doa terbaik Anda.');
      return;
    }

    const newEntry = {
      id: `${Date.now()}`,
      name: trimmedName,
      status,
      guests: status === 'Berhalangan' ? 0 : 1,
      wish: trimmedWish,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      amenCount: 0,
      amenedByMe: false,
    };

    setSubmitting(true);
    try {
      await onAddEntry(newEntry);
      setName('');
      setWish('');
      setError('');
      setJustSent(true);
      if (sentTimerRef.current !== null) {
        window.clearTimeout(sentTimerRef.current);
      }
      sentTimerRef.current = window.setTimeout(() => setJustSent(false), 3200);
    } finally {
      setSubmitting(false);
    }
  };

  const commentEntries = entries.filter((item) => item.wish && item.wish.trim().length > 0);

  const showWishesBlock = weddingData.visibility?.show_wishes !== false;

  return (
    <section
      id="wishes"
      style={{ backgroundColor: wishesTheme.bg }}
      className={`relative -mt-[2px] px-6 pb-12 overflow-x-clip ${
        showWishesBlock ? 'pt-[66px]' : 'pt-6'
      }`}
    >
      {hasTopTransition && (
        <div
          aria-hidden="true"
          style={{
            background: buildCosineTransition(topTransitionFrom, wishesTheme.bg),
          }}
          className="pointer-events-none absolute inset-x-0 -top-[2px] h-48"
        />
      )}
      {showWishesBlock && (
        <>
          <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ color: wishesTheme.accent }}
          className="inline-flex items-center justify-center"
        >
          <MessageCircleHeart className="w-6 h-6 stroke-[1.5]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          style={{ color: wishesTheme.heading }}
          className="mt-2 font-serif-display text-[23px] tracking-[0.2em] font-normal uppercase"
        >
          {weddingData.wishes?.title || 'Ucapan & Doa'}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          style={{ color: wishesTheme.secondary }}
          className="mt-1 font-script text-[24px]"
        >
          {weddingData.wishes?.subtitle || 'Doa Restu untuk Mempelai'}
        </motion.p>
      </div>

      {/* Inline Guest Comment & Prayer Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        style={{
          backgroundColor: wishesTheme.cardBg,
          borderColor: wishesTheme.cardBorder,
        }}
        className="relative z-10 mt-6 rounded-2xl border p-4 shadow-[0_6px_22px_rgba(47,36,30,0.06)] space-y-3.5"
      >
        <div>
          <label
            htmlFor="wish-name"
            style={{ color: wishesTheme.secondary }}
            className="block text-[11px] font-medium tracking-[0.1em] uppercase mb-1"
          >
            Nama Pengirim
          </label>
          <input
            id="wish-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="Tulis nama Anda"
            style={{
              borderColor: wishesTheme.cardBorder,
              backgroundColor: wishesTheme.inputBg,
              color: wishesTheme.inputText,
            }}
            className="w-full min-h-[44px] rounded-xl border px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B644B]"
          />
        </div>

        <div>
          <span
            style={{ color: wishesTheme.secondary }}
            className="block text-[11px] font-medium tracking-[0.1em] uppercase mb-1"
          >
            Kehadiran
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {['Hadir', 'InsyaAllah Hadir', 'Berhalangan'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setStatus(option)}
                style={
                  status === option
                    ? {
                        backgroundColor: wishesTheme.buttonBg,
                        color: wishesTheme.buttonText,
                        borderColor: wishesTheme.buttonBg,
                      }
                    : {
                        backgroundColor: wishesTheme.inputBg,
                        color: wishesTheme.secondary,
                        borderColor: wishesTheme.cardBorder,
                      }
                }
                className="min-h-[44px] rounded-xl px-2 py-1.5 text-[11px] font-medium transition-colors border whitespace-nowrap truncate cursor-pointer"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="wish-message"
            style={{ color: wishesTheme.secondary }}
            className="block text-[11px] font-medium tracking-[0.1em] uppercase mb-1"
          >
            Ucapan &amp; Doa
          </label>
          <textarea
            id="wish-message"
            rows={3}
            value={wish}
            onChange={(e) => {
              setWish(e.target.value);
              if (error) setError('');
            }}
            placeholder={`Tuliskan doa dan harapan hangat untuk ${weddingData.coupleShortName}...`}
            style={{
              borderColor: wishesTheme.cardBorder,
              backgroundColor: wishesTheme.inputBg,
              color: wishesTheme.inputText,
            }}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B644B]"
          />
        </div>

        {error && (
          <p className="text-xs" style={{ color: wishesTheme.errorText }}>
            {error}
          </p>
        )}

        {justSent && (
          <div
            style={{
              color: wishesTheme.successText,
              backgroundColor: wishesTheme.inputBg,
              borderColor: wishesTheme.cardBorder,
            }}
            className="flex items-center gap-2 text-xs rounded-xl px-3 py-2 border"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Terima kasih, ucapan &amp; doa Anda telah ditambahkan.</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          style={{
            backgroundColor: wishesTheme.buttonBg,
            color: wishesTheme.buttonText,
          }}
          className="w-full min-h-[44px] rounded-full hover:brightness-95 active:scale-[0.98] px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase shadow-[0_4px_12px_rgba(62,38,24,0.16)] transition-all disabled:opacity-60 cursor-pointer"
        >
          {submitting ? 'Mengirim...' : weddingData.wishes?.buttonLabel || 'Kirim Ucapan'}
        </button>
      </motion.form>

      {/* Public Wishes & Comments Wall */}
      <div className="relative z-10 mt-7">
        <div
          style={{
            color: wishesTheme.muted,
            borderColor: wishesTheme.divider,
          }}
          className="flex items-center justify-between text-xs pb-2.5 border-b"
        >
          <span
            style={{ color: wishesTheme.secondary }}
            className="font-medium tracking-[0.12em] uppercase"
          >
            {weddingData.wishes?.wallTitle || 'Komentar & Doa Tamu'}
          </span>
          <span className="tabular-nums">{commentEntries.length} ucapan</span>
        </div>

        {commentEntries.length === 0 ? (
          <div
            style={{
              borderColor: wishesTheme.cardBorder,
              backgroundColor: wishesTheme.cardBg,
            }}
            className="mt-4 rounded-2xl border border-dashed px-5 py-7 text-center"
          >
            <p
              style={{ color: wishesTheme.secondary }}
              className="font-serif-display italic text-[15px] leading-relaxed"
            >
              {weddingData.wishes?.emptyText ||
                `Belum ada ucapan yang tertulis. Jadilah yang pertama mengirimkan doa restu untuk ${weddingData.coupleShortName}.`}
            </p>
          </div>
        ) : (
          <div className="mt-3.5 space-y-3 max-h-[360px] overflow-y-auto pr-1">
            {commentEntries.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  backgroundColor: wishesTheme.cardBg,
                  borderColor: wishesTheme.cardBorder,
                }}
                className="rounded-2xl border p-4 shadow-[0_2px_10px_rgba(47,36,30,0.04)]"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    style={{ color: wishesTheme.heading }}
                    className="text-[13.5px] font-semibold truncate"
                  >
                    {item.name}
                  </h3>
                  <span
                    style={{ color: wishesTheme.muted }}
                    className="text-[11px] shrink-0 whitespace-nowrap"
                  >
                    {item.status} · {item.createdAt}
                  </span>
                </div>

                <p
                  style={{ color: wishesTheme.text }}
                  className="mt-2 font-sans-body text-[12.5px] leading-[1.6]"
                >
                  “{item.wish}”
                </p>

                <div className="mt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onToggleAmen(item.id)}
                    style={
                      item.amenedByMe
                        ? {
                            backgroundColor: hexWithAlpha(theme.palette.accent, 0.14),
                            color: wishesTheme.accent,
                            borderColor: theme.palette.accent,
                          }
                        : {
                            backgroundColor: 'transparent',
                            color: wishesTheme.muted,
                            borderColor: wishesTheme.cardBorder,
                          }
                    }
                    className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] transition-colors border cursor-pointer"
                    aria-pressed={Boolean(item.amenedByMe)}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${item.amenedByMe ? 'fill-current' : ''}`}
                    />
                    <span className="tabular-nums">
                      Aamiin{(item.amenCount ?? 0) > 0 ? ` · ${item.amenCount}` : ''}
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
        </>
      )}

      <footer
        style={{ borderColor: wishesTheme.divider }}
        className={`relative z-10 text-center ${
          showWishesBlock ? 'mt-12 pt-8 border-t' : 'mt-2 pt-4'
        }`}
      >
        <p
          style={{ color: wishesTheme.secondary }}
          className="font-serif-display italic text-[14.5px] leading-[1.65] max-w-[330px] mx-auto"
        >
          {weddingData.closingMessage}
        </p>

        <p
          style={{ color: wishesTheme.heading }}
          className="mt-4 font-script text-[30px] leading-none"
        >
          {weddingData.coupleShortName}
        </p>

        {weddingData.visibility?.show_footer_date !== false && (
          <>
            <p
              style={{ color: wishesTheme.muted }}
              className="mt-2 text-[11px] tracking-[0.22em] uppercase"
            >
              {weddingData.footerDateDisplay}
            </p>
            {weddingData.dateSecondaryDisplay && (
              <p
                style={{ color: wishesTheme.muted }}
                className="mt-0.5 text-[10px] tracking-[0.16em] uppercase opacity-80"
              >
                {weddingData.dateSecondaryDisplay}
              </p>
            )}
          </>
        )}

        <button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
          }
          style={{
            borderColor: wishesTheme.secondaryBtnBorder,
            backgroundColor: wishesTheme.secondaryBtnBg,
            color: wishesTheme.secondaryBtnText,
          }}
          className="mt-6 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border hover:opacity-90 active:scale-[0.98] px-5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-all cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" style={{ color: wishesTheme.accent }} />
          <span>{weddingData.wishes?.backToTopLabel || 'Kembali ke Atas'}</span>
        </button>

        {/* Subtle Ivitory Brand Attribution (Uses Black or White Logo Matching Footer Background) */}
        <div
          style={{ borderColor: wishesTheme.divider }}
          className="mt-8 pt-6 border-t flex flex-col items-center gap-2.5"
        >
          <p
            style={{ color: wishesTheme.muted }}
            className="text-[10px] tracking-[0.22em] uppercase"
          >
            Digital Invitation by
          </p>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={brandName}
            className="inline-flex items-center justify-center py-1 px-2 hover:opacity-80 transition-opacity"
          >
            {!logoError ? (
              <img
                src={footerLogoUrl}
                alt={brandName}
                onError={() => setLogoError(true)}
                className="h-8 sm:h-9 w-auto object-contain select-none"
              />
            ) : (
              <span
                style={{ color: wishesTheme.isDark ? '#FFFFFF' : '#111111' }}
                className="text-sm font-semibold tracking-[0.24em] uppercase"
              >
                {brandName}
              </span>
            )}
          </a>
        </div>
      </footer>
    </section>
  );
}
