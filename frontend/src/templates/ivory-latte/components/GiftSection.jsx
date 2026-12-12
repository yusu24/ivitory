import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Copy, CreditCard, Gift, Package } from 'lucide-react';
import { copyToClipboard } from '../utils/copyToClipboard';
import { buildGiftWashGradient } from '../themeConfig';

export function GiftSection({
  weddingData,
  isPreview = true,
  aboveBg,
  aboveIsMoment = false,
}) {
  const giftTheme = weddingData.theme.sections.gift;
  const topWashBg = aboveIsMoment ? giftTheme.bg : aboveBg || giftTheme.bg;
  const showTransfer = weddingData.visibility?.show_gift_transfer !== false;
  const showPhysical = weddingData.visibility?.show_gift_physical !== false;
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(showTransfer ? 'transfer' : 'kado');
  const [copiedId, setCopiedId] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!showTransfer && !showPhysical) {
    return null;
  }

  const effectiveTab =
    activeTab === 'transfer' && showTransfer
      ? 'transfer'
      : activeTab === 'kado' && showPhysical
        ? 'kado'
        : showTransfer
          ? 'transfer'
          : 'kado';

  const handleCopy = async (id, value) => {
    const ok = await copyToClipboard(value);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    if (ok) {
      setCopiedId(id);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } else {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="gift"
      style={{
        background: buildGiftWashGradient(topWashBg, giftTheme.midBg, giftTheme.bg),
      }}
      className="relative -mt-[2px] px-6 pt-[34px] pb-10 text-center"
    >
      <div
        className="h-px w-24 mx-auto mb-8"
        style={{ backgroundColor: giftTheme.divider }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{ color: giftTheme.accent }}
        className="inline-flex items-center justify-center"
      >
        <Gift className="w-6 h-6 stroke-[1.5]" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        style={{ color: giftTheme.heading }}
        className="mt-2 font-serif-display text-[23px] tracking-[0.2em] font-normal uppercase"
      >
        {weddingData.gift.title}
      </motion.h2>

      {weddingData.gift.subtitle && weddingData.gift.subtitle.trim() !== '' && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          style={{ color: giftTheme.secondary }}
          className="mt-1 font-script text-[24px]"
        >
          {weddingData.gift.subtitle}
        </motion.p>
      )}

      {weddingData.gift.description && weddingData.gift.description.trim() !== '' && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          style={{ color: giftTheme.secondary }}
          className="mt-3 text-[11.5px] leading-[1.65] max-w-[350px] mx-auto"
        >
          {weddingData.gift.description}
        </motion.p>
      )}

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="mt-5"
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          style={{
            backgroundColor: giftTheme.buttonBg,
            color: giftTheme.buttonText,
          }}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full hover:brightness-95 active:scale-[0.98] px-7 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase shadow-[0_4px_14px_rgba(62,38,24,0.18)] transition-all cursor-pointer"
        >
          <span>
            {isOpen ? weddingData.gift.buttonCloseLabel : weddingData.gift.buttonLabel}
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </motion.div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="gift-panel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6"
          >
            {/* Interactive Segmented Tab Switch (shown only when both transfer & physical gift are enabled) */}
            {showTransfer && showPhysical && (
              <div
                role="tablist"
                aria-label="Pilih metode tanda kasih"
                style={{
                  backgroundColor: giftTheme.cardBg,
                  borderColor: giftTheme.cardBorder,
                }}
                className="inline-grid grid-cols-2 gap-1.5 rounded-full p-1.5 border shadow-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={effectiveTab === 'transfer'}
                  onClick={() => setActiveTab('transfer')}
                  style={
                    effectiveTab === 'transfer'
                      ? { backgroundColor: giftTheme.buttonBg, color: giftTheme.buttonText }
                      : { color: giftTheme.heading }
                  }
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CreditCard className="w-3.5 h-3.5 shrink-0" />
                  <span>{weddingData.gift.transferTabLabel}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={effectiveTab === 'kado'}
                  onClick={() => setActiveTab('kado')}
                  style={
                    effectiveTab === 'kado'
                      ? { backgroundColor: giftTheme.buttonBg, color: giftTheme.buttonText }
                      : { color: giftTheme.heading }
                  }
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Package className="w-3.5 h-3.5 shrink-0" />
                  <span>{weddingData.gift.physicalTabLabel}</span>
                </button>
              </div>
            )}

            {/* Tab Content */}
            <div className={showTransfer && showPhysical ? 'mt-5' : 'mt-1'}>
              <AnimatePresence mode="wait">
                {effectiveTab === 'transfer' ? (
                  <motion.div
                    key="transfer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3"
                  >
                    {weddingData.gift.accounts.map((account) => {
                      const isCopied = copiedId === account.id;
                      return (
                        <div
                          key={account.id}
                          style={{
                            backgroundColor: giftTheme.cardSolidBg,
                            borderColor: giftTheme.cardBorder,
                          }}
                          className="rounded-2xl border p-5 text-left shadow-[0_6px_18px_rgba(47,36,30,0.09)]"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span
                              style={{ color: giftTheme.accent }}
                              className="text-[11px] font-semibold tracking-[0.18em] uppercase"
                            >
                              {account.bankName}
                            </span>
                            <span style={{ color: giftTheme.muted }} className="text-[11px]">
                              {isPreview ? 'Rekening Contoh' : 'Rekening Tujuan'}
                            </span>
                          </div>

                          <p
                            style={{ color: giftTheme.heading }}
                            className="mt-2.5 font-serif-display text-[26px] font-medium tracking-[0.06em] tabular-nums"
                          >
                            {account.displayNumber}
                          </p>
                          <p style={{ color: giftTheme.secondary }} className="mt-0.5 text-[12px]">
                            a.n.{' '}
                            <span style={{ color: giftTheme.heading }} className="font-semibold">
                              {account.accountHolder}
                            </span>
                          </p>

                          <button
                            type="button"
                            onClick={() => handleCopy(account.id, account.accountNumber)}
                            style={{
                              borderColor: giftTheme.secondaryBtnBorder,
                              backgroundColor: giftTheme.secondaryBtnBg,
                              color: giftTheme.secondaryBtnText,
                            }}
                            className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border hover:opacity-90 active:scale-[0.99] px-5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-all cursor-pointer"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-4 h-4" style={{ color: giftTheme.successText }} />
                                <span>Nomor Rekening Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                <span>Salin Rekening</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="kado"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      backgroundColor: giftTheme.cardSolidBg,
                      borderColor: giftTheme.cardBorder,
                    }}
                    className="rounded-2xl border p-5 text-left shadow-[0_6px_18px_rgba(47,36,30,0.09)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        style={{ color: giftTheme.accent }}
                        className="text-[11px] font-semibold tracking-[0.18em] uppercase"
                      >
                        Alamat Pengiriman Kado
                      </span>
                      <span style={{ color: giftTheme.muted }} className="text-[11px]">
                        {isPreview ? 'Alamat Contoh' : 'Alamat Tujuan'}
                      </span>
                    </div>

                    <p style={{ color: giftTheme.heading }} className="mt-3 text-[13px] font-semibold">
                      {weddingData.gift.physicalGift.recipient}
                    </p>
                    <p
                      style={{ color: giftTheme.muted }}
                      className="mt-0.5 text-[12px] tabular-nums"
                    >
                      {weddingData.gift.physicalGift.phone}
                    </p>
                    <p
                      style={{ color: giftTheme.secondary }}
                      className="mt-2 text-[12px] leading-[1.6]"
                    >
                      {weddingData.gift.physicalGift.address}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          'physical-address',
                          `${weddingData.gift.physicalGift.recipient} (${weddingData.gift.physicalGift.phone}) — ${weddingData.gift.physicalGift.address}`
                        )
                      }
                      style={{
                        borderColor: giftTheme.secondaryBtnBorder,
                        backgroundColor: giftTheme.secondaryBtnBg,
                        color: giftTheme.secondaryBtnText,
                      }}
                      className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border hover:opacity-90 active:scale-[0.99] px-5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-all cursor-pointer"
                    >
                      {copiedId === 'physical-address' ? (
                        <>
                          <Check className="w-4 h-4" style={{ color: giftTheme.successText }} />
                          <span>Alamat Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Salin Alamat Pengiriman</span>
                        </>
                      )}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
