import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { hexWithAlpha, mixHex } from '../themeConfig';

function computeTimeLeft(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0 || Number.isNaN(diff)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, expired: false };
}

export function CountdownTimer({
  targetIso,
  compact = false,
  expiredDateLabel = 'MINGGU, 21 MARET 2027',
  theme,
  labels,
}) {
  const countdownTheme = theme?.sections?.countdown;
  const isDarkCountdown = Boolean(countdownTheme?.isDark);
  const circleBg = isDarkCountdown
    ? `linear-gradient(to bottom, ${mixHex(countdownTheme.bg, '#FFFFFF', 0.14)}, ${mixHex(countdownTheme.bg, '#000000', 0.12)})`
    : 'linear-gradient(to bottom, #FFFFFF, #F4ECE2)';
  const circleBorder = isDarkCountdown
    ? hexWithAlpha(theme.palette.champagne, 0.45)
    : hexWithAlpha(theme?.palette?.border || '#B69378', 0.65);
  const circleText = countdownTheme?.heading || '#2F241E';
  const labelText = countdownTheme?.muted || '#736156';
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetIso));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetIso));
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  const units = [
    { label: labels?.daysLabel || 'HARI', value: String(timeLeft.days).padStart(2, '0') },
    { label: labels?.hoursLabel || 'JAM', value: String(timeLeft.hours).padStart(2, '0') },
    { label: labels?.minutesLabel || 'MENIT', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: labels?.secondsLabel || 'DETIK', value: String(timeLeft.seconds).padStart(2, '0') },
  ];
  const expiredPrefix = labels?.expiredLabel || 'Hari bahagia telah tiba';

  if (compact) {
    return (
      <div
        role="timer"
        aria-live="polite"
        aria-label="Hitung mundur menuju akad nikah"
        className="grid grid-cols-4 gap-2.5"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center rounded-2xl bg-[#FAF7F2]/92 border border-[#B69378]/40 py-2.5 px-2"
          >
            <span className="font-serif-display text-2xl font-medium text-[#2F241E] tabular-nums leading-none">
              {unit.value}
            </span>
            <span className="mt-1 text-[10px] tracking-[0.18em] text-[#736156] font-medium">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-live="polite"
      aria-label="Hitung mundur menuju hari pernikahan"
      className="w-full"
    >
      <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-[368px] mx-auto">
        {units.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div
              style={{
                background: circleBg,
                borderColor: circleBorder,
              }}
              className={`w-[74px] h-[74px] sm:w-[78px] sm:h-[78px] rounded-full border flex items-center justify-center shadow-[0_8px_22px_rgba(130,81,34,0.12)] ${
                isDarkCountdown ? '' : 'ring-1 ring-inset ring-white/90'
              }`}
            >
              <span
                style={{ color: circleText }}
                className="font-serif-display text-[32px] font-medium tabular-nums leading-none"
              >
                {unit.value}
              </span>
            </div>
            <span
              style={{ color: labelText }}
              className="mt-3 text-[10.5px] tracking-[0.24em] font-medium"
            >
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>
      {timeLeft.expired && (
        <p
          style={{ color: labelText }}
          className="mt-4 text-xs font-serif-display italic"
        >
          {expiredPrefix} — {expiredDateLabel}
        </p>
      )}
    </div>
  );
}
