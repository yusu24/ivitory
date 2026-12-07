/**
 * Flexible Color Theme & Cosine-Eased Transition System for Ivory & Latte Editorial Template
 */

export const IVORY_LATTE_THEME_PRESETS = [
  {
    id: 'ivory_latte',
    name: 'Ivory & Latte (Klasik Default)',
    description: 'Nuansa krem ivory dan latte hangat dengan aksen karamel klasik.',
    swatches: ['#FAF7F2', '#F4ECE2', '#8B644B', '#FFFFFF'],
    palette: {
      primaryBg: '#FAF7F2',
      secondaryBg: '#F4ECE2',
      giftMidBg: '#EDE3D6',
      coupleSectionBg: '#FAF7F2',
      coupleCardFrom: '#FFFFFF',
      coupleCardTo: '#F4ECE2',
      coupleCardIsDark: false,
      accent: '#8B644B',
      accentHover: '#75523C',
      accentDeep: '#825122',
      border: '#B69378',
      champagne: '#E8D7C3',
      champagneHover: '#DEC7AE',
      coverBg: '#231A15',
      coverDeep: '#19120E',
      defaultSectionBgMode: 'theme',
      defaultCoupleCardStyle: 'theme',
    },
  },
  {
    id: 'espresso_ivory',
    name: 'Coklat Tua & Ivory (Kontras Elegan)',
    description:
      'Kartu/badge mempelai & seksi perayaan bernuansa coklat tua espresso dengan pembuka dan penutup ivory bersih.',
    swatches: ['#FAF7F2', '#3A2418', '#291910', '#E8D7C3'],
    palette: {
      primaryBg: '#FAF7F2',
      secondaryBg: '#362217',
      giftMidBg: '#2A1910',
      coupleSectionBg: '#FAF7F2',
      coupleCardFrom: '#3E271A',
      coupleCardTo: '#291910',
      coupleCardIsDark: true,
      accent: '#8B644B',
      accentHover: '#75523C',
      accentDeep: '#9C6B3B',
      border: '#B69378',
      champagne: '#E8D7C3',
      champagneHover: '#DEC7AE',
      coverBg: '#231A15',
      coverDeep: '#17100C',
      defaultSectionBgMode: 'espresso_contrast',
      defaultCoupleCardStyle: 'espresso_card',
    },
  },
  {
    id: 'mocha_velvet',
    name: 'Full Coklat Tua & Champagne',
    description:
      'Seluruh undangan bernuansa coklat tua velvet & espresso mewah dengan teks krem dan aksen champagne.',
    swatches: ['#241710', '#332117', '#422B1E', '#E8D7C3'],
    palette: {
      primaryBg: '#241710',
      secondaryBg: '#332117',
      giftMidBg: '#2A1A11',
      coupleSectionBg: '#241710',
      coupleCardFrom: '#3F291C',
      coupleCardTo: '#2C1B12',
      coupleCardIsDark: true,
      accent: '#A97C56',
      accentHover: '#926744',
      accentDeep: '#D8B998',
      border: '#B69378',
      champagne: '#E8D7C3',
      champagneHover: '#F2E5D5',
      coverBg: '#1D120C',
      coverDeep: '#120B07',
      defaultSectionBgMode: 'full_dark',
      defaultCoupleCardStyle: 'espresso_card',
    },
  },
  {
    id: 'sage_linen',
    name: 'Sage Olive & Warm Linen',
    description: 'Nuansa hijau sage lembut dan linen hangat untuk resepsi taman atau outdoor.',
    swatches: ['#F7F8F4', '#EAEFE6', '#4E6148', '#FFFFFF'],
    palette: {
      primaryBg: '#F7F8F4',
      secondaryBg: '#EAEFE6',
      giftMidBg: '#E1E8DC',
      coupleSectionBg: '#F7F8F4',
      coupleCardFrom: '#FFFFFF',
      coupleCardTo: '#EAEFE6',
      coupleCardIsDark: false,
      accent: '#4E6148',
      accentHover: '#3E4E39',
      accentDeep: '#3A4A35',
      border: '#8EA087',
      champagne: '#DDE6D5',
      champagneHover: '#CFDCC5',
      coverBg: '#222B20',
      coverDeep: '#171E15',
      defaultSectionBgMode: 'theme',
      defaultCoupleCardStyle: 'theme',
    },
  },
  {
    id: 'burgundy_blush',
    name: 'Burgundy & Soft Ivory',
    description: 'Kombinasi marun anggun dan krem lembut dengan sentuhan rose gold.',
    swatches: ['#FAF6F4', '#4A1B26', '#7A3241', '#EAD4CC'],
    palette: {
      primaryBg: '#FAF6F4',
      secondaryBg: '#4A1B26',
      giftMidBg: '#3C141D',
      coupleSectionBg: '#FAF6F4',
      coupleCardFrom: '#58212E',
      coupleCardTo: '#3D151F',
      coupleCardIsDark: true,
      accent: '#7A3241',
      accentHover: '#632633',
      accentDeep: '#8E3D4E',
      border: '#C49A9E',
      champagne: '#EFE0DA',
      champagneHover: '#E4CEC6',
      coverBg: '#2D1017',
      coverDeep: '#1E090E',
      defaultSectionBgMode: 'espresso_contrast',
      defaultCoupleCardStyle: 'espresso_card',
    },
  },
  {
    id: 'midnight_champagne',
    name: 'Midnight Navy & Champagne',
    description: 'Biru dongker malam yang elegan berpadu dengan ivory bersih dan aksen emas lembut.',
    swatches: ['#F6F7FA', '#1D2738', '#141C29', '#E6D6BE'],
    palette: {
      primaryBg: '#F6F7FA',
      secondaryBg: '#1D2738',
      giftMidBg: '#151D2B',
      coupleSectionBg: '#F6F7FA',
      coupleCardFrom: '#243044',
      coupleCardTo: '#17202F',
      coupleCardIsDark: true,
      accent: '#3E5170',
      accentHover: '#2E3D56',
      accentDeep: '#8A7352',
      border: '#9AA8BE',
      champagne: '#E6D6BE',
      champagneHover: '#DAC5A5',
      coverBg: '#141B27',
      coverDeep: '#0D121B',
      defaultSectionBgMode: 'espresso_contrast',
      defaultCoupleCardStyle: 'espresso_card',
    },
  },
];

export const COUPLE_CARD_STYLES = [
  {
    id: 'theme',
    label: 'Ikuti Tema Aktif',
    desc: 'Menggunakan gaya kartu bawaan dari tema warna yang dipilih.',
  },
  {
    id: 'espresso_card',
    label: 'Kartu Coklat Tua Espresso',
    desc: 'Kartu mempelai penuh coklat tua (#3E271A → #291910) dengan teks krem & badge coklat gelap.',
  },
  {
    id: 'espresso_badge',
    label: 'Kartu Terang + Badge Coklat Tua',
    desc: 'Kartu tetap terang bersih, dengan badge pill "MEMPELAI WANITA / PRIA" berwarna coklat tua.',
  },
  {
    id: 'ivory',
    label: 'Kartu Ivory Terang Klasik',
    desc: 'Kartu putih-latte lembut seperti gaya klasik Ivory & Latte.',
  },
];

export const SECTION_BG_MODES = [
  {
    id: 'theme',
    label: 'Ikuti Tema Aktif',
    desc: 'Menggunakan pola latar bawaan tema warna yang dipilih.',
  },
  {
    id: 'espresso_contrast',
    label: 'Kombinasi Ivory & Coklat Tua',
    desc: 'Pembuka, Mempelai & Ucapan tetap Ivory; seksi Celebration, Moment, RSVP & Gift memakai Coklat Tua.',
  },
  {
    id: 'couple_and_celebration_brown',
    label: 'Seksi Mempelai & Acara Coklat Tua',
    desc: 'Seksi Mempelai, Celebration, Moment & RSVP bernuansa Coklat Tua; Pembuka, Countdown & Ucapan tetap Ivory.',
  },
  {
    id: 'classic_light',
    label: 'Semua Latar Terang',
    desc: 'Seluruh latar seksi bernuansa terang lembut (cocok jika hanya ingin kartu mempelai yang coklat tua).',
  },
  {
    id: 'full_dark',
    label: 'Semua Latar Gelap / Coklat Tua',
    desc: 'Seluruh halaman menggunakan latar gelap/coklat tua dari atas hingga footer.',
  },
];

export const DEFAULT_THEME_SETTINGS = {
  preset: 'ivory_latte',
  couple_card_style: 'theme',
  section_bg_mode: 'theme',
  font_pairing: 'classic_editorial',
  fonts: {
    script: '"Alex Brush", cursive',
    serif: '"Cormorant Garamond", Georgia, serif',
    sans: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
  },
  custom_colors: {
    primaryBg: '',
    secondaryBg: '',
    coupleSectionBg: '',
    coupleCardBg: '',
    accent: '',
  },
};

export const FONT_SCRIPT_OPTIONS = [
  {
    id: 'alex_brush',
    label: 'Alex Brush (Default)',
    desc: 'Kaligrafi klasik halus & seimbang',
    css: '"Alex Brush", cursive',
  },
  {
    id: 'great_vibes',
    label: 'Great Vibes',
    desc: 'Kaligrafi mewah, populer untuk nama mempelai',
    css: '"Great Vibes", cursive',
  },
  {
    id: 'sacramento',
    label: 'Sacramento',
    desc: 'Tulisan tangan tipis modern & minimalis',
    css: '"Sacramento", cursive',
  },
  {
    id: 'pinyon_script',
    label: 'Pinyon Script',
    desc: 'Kaligrafi formal bergaya editorial klasik',
    css: '"Pinyon Script", cursive',
  },
  {
    id: 'dancing_script',
    label: 'Dancing Script',
    desc: 'Tulisan tangan hangat, jelas & mudah dibaca',
    css: '"Dancing Script", cursive',
  },
  {
    id: 'cormorant_italic',
    label: 'Cormorant Garamond (Non-Kursif)',
    desc: 'Serif elegan klasik tanpa gaya sambung',
    css: '"Cormorant Garamond", Georgia, serif',
  },
  {
    id: 'playfair_italic',
    label: 'Playfair Display (Non-Kursif)',
    desc: 'Serif tegas & sangat mudah dibaca',
    css: '"Playfair Display", Georgia, serif',
  },
];

export const FONT_SERIF_OPTIONS = [
  {
    id: 'cormorant',
    label: 'Cormorant Garamond (Default)',
    desc: 'Serif editorial ramping & anggun',
    css: '"Cormorant Garamond", Georgia, serif',
  },
  {
    id: 'playfair',
    label: 'Playfair Display',
    desc: 'Serif klasik tegas & berkarakter',
    css: '"Playfair Display", Georgia, serif',
  },
  {
    id: 'lora',
    label: 'Lora',
    desc: 'Serif lembut yang sangat nyaman dibaca',
    css: '"Lora", Georgia, serif',
  },
  {
    id: 'merriweather',
    label: 'Merriweather',
    desc: 'Serif populer dengan keterbacaan tinggi di HP',
    css: '"Merriweather", Georgia, serif',
  },
  {
    id: 'cinzel',
    label: 'Cinzel',
    desc: 'Serif kapital bergaya royal & elegan',
    css: '"Cinzel", Georgia, serif',
  },
];

export const FONT_SANS_OPTIONS = [
  {
    id: 'jakarta',
    label: 'Plus Jakarta Sans (Default)',
    desc: 'Sans-serif modern, bersih & rapi',
    css: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'poppins',
    label: 'Poppins',
    desc: 'Bulat lembut, sangat populer & ramah dibaca',
    css: '"Poppins", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'montserrat',
    label: 'Montserrat',
    desc: 'Minimalis geometris dengan kesan mewah',
    css: '"Montserrat", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'inter',
    label: 'Inter',
    desc: 'Netral, jernih & tajam di semua layar HP',
    css: '"Inter", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'roboto',
    label: 'Roboto',
    desc: 'Font standar Android yang familiar & rapi',
    css: '"Roboto", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'open_sans',
    label: 'Open Sans',
    desc: 'Bersih, natural & ringan untuk paragraf panjang',
    css: '"Open Sans", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'lato',
    label: 'Lato',
    desc: 'Humanis lembut, cocok untuk undangan formal',
    css: '"Lato", ui-sans-serif, system-ui, sans-serif',
  },
];

export const FONT_PAIRING_PRESETS = [
  {
    id: 'classic_editorial',
    label: 'Editorial Klasik (Default)',
    desc: 'Alex Brush + Cormorant Garamond + Plus Jakarta Sans',
    fonts: {
      script: '"Alex Brush", cursive',
      serif: '"Cormorant Garamond", Georgia, serif',
      sans: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
    },
  },
  {
    id: 'royal_romantic',
    label: 'Royal Romantic',
    desc: 'Great Vibes + Playfair Display + Montserrat',
    fonts: {
      script: '"Great Vibes", cursive',
      serif: '"Playfair Display", Georgia, serif',
      sans: '"Montserrat", ui-sans-serif, system-ui, sans-serif',
    },
  },
  {
    id: 'modern_minimal',
    label: 'Modern Minimalis',
    desc: 'Sacramento + Cormorant Garamond + Poppins',
    fonts: {
      script: '"Sacramento", cursive',
      serif: '"Cormorant Garamond", Georgia, serif',
      sans: '"Poppins", ui-sans-serif, system-ui, sans-serif',
    },
  },
  {
    id: 'timeless_formal',
    label: 'Timeless Formal',
    desc: 'Pinyon Script + Cinzel + Plus Jakarta Sans',
    fonts: {
      script: '"Pinyon Script", cursive',
      serif: '"Cinzel", Georgia, serif',
      sans: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
    },
  },
];

const HEX_RE = /^#([0-9a-fA-F]{6})$/;

export function normalizeHex(hex, fallback = '#FAF7F2') {
  if (typeof hex !== 'string') return fallback;
  const trimmed = hex.trim();
  if (HEX_RE.test(trimmed)) return trimmed.toUpperCase();
  return fallback;
}

export function hexToRgb(hex) {
  const safe = normalizeHex(hex, '#FAF7F2').slice(1);
  return {
    r: parseInt(safe.slice(0, 2), 16),
    g: parseInt(safe.slice(2, 4), 16),
    b: parseInt(safe.slice(4, 6), 16),
  };
}

export function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function mixHex(hexA, hexB, weight) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weight));
  return rgbToHex(
    a.r + (b.r - a.r) * w,
    a.g + (b.g - a.g) * w,
    a.b + (b.b - a.b) * w
  );
}

export function hexWithAlpha(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Relative luminance check (WCAG) so text adapts automatically on custom colors
 */
export function isDarkHex(hex) {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const lum = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return lum < 0.36;
}

// 13-stop cosine curve anchored smoothly at both ends to avoid banding & edge seams on mobile DPR
const COSINE_STOPS = [
  { pct: 0, weight: 0 },
  { pct: 6, weight: 0.009 },
  { pct: 14, weight: 0.048 },
  { pct: 23, weight: 0.125 },
  { pct: 32, weight: 0.236 },
  { pct: 41, weight: 0.369 },
  { pct: 50, weight: 0.5 },
  { pct: 59, weight: 0.631 },
  { pct: 68, weight: 0.764 },
  { pct: 77, weight: 0.875 },
  { pct: 86, weight: 0.952 },
  { pct: 94, weight: 0.991 },
  { pct: 100, weight: 1 },
];

/**
 * 7-stop cosine-eased linear gradient between two section background colors
 */
export function buildCosineTransition(fromHex, toHex, direction = 'to bottom') {
  const from = normalizeHex(fromHex);
  const to = normalizeHex(toHex);
  const stops = COSINE_STOPS.map(({ pct, weight }) => `${mixHex(from, to, weight)} ${pct}%`);
  return `linear-gradient(${direction}, ${stops.join(', ')})`;
}

/**
 * 7-stop cosine-eased alpha fade from solid color to transparent
 */
export function buildCosineFade(hex, direction = 'to bottom') {
  const safe = normalizeHex(hex);
  const stops = COSINE_STOPS.map(({ pct, weight }) => `${hexWithAlpha(safe, +(1 - weight).toFixed(2))} ${pct}%`);
  return `linear-gradient(${direction}, ${stops.join(', ')})`;
}

/**
 * Smooth multi-stop wash gradient for the Gift section
 */
export function buildGiftWashGradient(topHex, midHex, bottomHex) {
  const top = normalizeHex(topHex);
  const mid = normalizeHex(midHex);
  const bottom = normalizeHex(bottomHex);
  if (top === bottom) {
    return `linear-gradient(to bottom, ${top} 0%, ${mixHex(top, mid, 0.5)} 25%, ${mid} 50%, ${mixHex(mid, bottom, 0.5)} 75%, ${bottom} 100%)`;
  }
  return `linear-gradient(to bottom, ${top} 0%, ${mixHex(top, mid, 0.35)} 18%, ${mixHex(top, mid, 0.8)} 35%, ${mid} 55%, ${mixHex(mid, bottom, 0.6)} 80%, ${bottom} 100%)`;
}

function buildSectionTokens(bgHex, themeAccent, themeAccentDeep, themeBorder, themeChampagne, isLightAccent) {
  const bg = normalizeHex(bgHex);
  const dark = isDarkHex(bg);
  return {
    bg,
    isDark: dark,
    heading: dark ? '#FAF7F2' : '#231A15',
    text: dark ? '#F3EAE0' : '#2F241E',
    secondary: dark ? '#E2D0BC' : '#4A3B32',
    muted: dark ? '#C8B29D' : '#736156',
    accent: dark ? themeChampagne : themeAccentDeep,
    buttonBg: dark ? themeChampagne : themeAccent,
    buttonText: dark ? '#231A15' : '#FFFFFF',
    buttonHoverBg: dark ? '#FFFFFF' : isLightAccent,
    secondaryBtnBg: dark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.9)',
    secondaryBtnHoverBg: dark ? 'rgba(255,255,255,0.18)' : mixHex(bg, '#FFFFFF', 0.5),
    secondaryBtnText: dark ? '#FAF7F2' : '#3E2618',
    secondaryBtnBorder: dark ? hexWithAlpha(themeChampagne, 0.45) : hexWithAlpha(themeBorder, 0.75),
    cardBg: dark ? mixHex(bg, '#FFFFFF', 0.08) : 'rgba(255,255,255,0.88)',
    cardSolidBg: dark ? mixHex(bg, '#FFFFFF', 0.07) : '#FAF7F2',
    cardBorder: dark ? hexWithAlpha(themeChampagne, 0.28) : hexWithAlpha(themeBorder, 0.42),
    inputBg: dark ? mixHex(bg, '#000000', 0.18) : 'rgba(250,247,242,0.7)',
    inputText: dark ? '#FAF7F2' : '#2F241E',
    inputPlaceholder: dark ? '#B8A08B' : '#736156',
    divider: dark ? hexWithAlpha(themeChampagne, 0.35) : hexWithAlpha(themeBorder, 0.5),
    successText: dark ? '#A7E3BE' : '#2A4D38',
    errorText: dark ? '#FCA5A5' : '#9E2A2B',
  };
}

export function getThemeSettings(invitation) {
  const saved = invitation?.custom_texts?.theme_settings;
  if (!saved || typeof saved !== 'object') {
    return {
      ...DEFAULT_THEME_SETTINGS,
      fonts: { ...DEFAULT_THEME_SETTINGS.fonts },
      custom_colors: { ...DEFAULT_THEME_SETTINGS.custom_colors },
    };
  }
  return {
    preset: saved.preset || DEFAULT_THEME_SETTINGS.preset,
    couple_card_style: saved.couple_card_style || DEFAULT_THEME_SETTINGS.couple_card_style,
    section_bg_mode: saved.section_bg_mode || DEFAULT_THEME_SETTINGS.section_bg_mode,
    font_pairing: saved.font_pairing || DEFAULT_THEME_SETTINGS.font_pairing,
    fonts: {
      ...DEFAULT_THEME_SETTINGS.fonts,
      ...(saved.fonts && typeof saved.fonts === 'object' ? saved.fonts : {}),
    },
    custom_colors: {
      ...DEFAULT_THEME_SETTINGS.custom_colors,
      ...(saved.custom_colors && typeof saved.custom_colors === 'object' ? saved.custom_colors : {}),
    },
  };
}

export function resolveIvoryLatteTheme(invitation) {
  const settings = getThemeSettings(invitation);
  const preset =
    IVORY_LATTE_THEME_PRESETS.find((p) => p.id === settings.preset) ||
    IVORY_LATTE_THEME_PRESETS[0];
  const base = preset.palette;
  const custom = settings.custom_colors || {};

  const primaryBg = HEX_RE.test(custom.primaryBg || '') ? normalizeHex(custom.primaryBg) : base.primaryBg;
  const secondaryBg = HEX_RE.test(custom.secondaryBg || '') ? normalizeHex(custom.secondaryBg) : base.secondaryBg;
  const accent = HEX_RE.test(custom.accent || '') ? normalizeHex(custom.accent) : base.accent;
  const accentHover = HEX_RE.test(custom.accent || '') ? mixHex(accent, '#000000', 0.16) : base.accentHover;
  const accentDeep = HEX_RE.test(custom.accent || '') ? mixHex(accent, '#000000', 0.1) : base.accentDeep;
  const border = base.border;
  const champagne = base.champagne;
  const champagneHover = base.champagneHover;

  // Determine effective section background mode
  const effectiveBgMode =
    settings.section_bg_mode === 'theme' ? base.defaultSectionBgMode : settings.section_bg_mode;

  // Dark brown reference colors when user overrides light theme with dark brown mode
  const darkBrownPrimary = '#2A1B12';
  const darkBrownSecondary = '#382317';
  const darkBrownGiftMid = '#2A1910';

  let openingBg = primaryBg;
  let coupleBg = base.coupleSectionBg || primaryBg;
  let countdownBg = primaryBg;
  let celebrationBg = secondaryBg;
  let momentBg = secondaryBg;
  let attendanceBg = secondaryBg;
  let giftBg = secondaryBg;
  let giftMidBg = base.giftMidBg;
  let wishesBg = primaryBg;

  if (effectiveBgMode === 'espresso_contrast') {
    const darkSec = isDarkHex(secondaryBg) ? secondaryBg : darkBrownSecondary;
    const lightPrim = isDarkHex(primaryBg) ? '#FAF7F2' : primaryBg;
    openingBg = lightPrim;
    coupleBg = lightPrim;
    countdownBg = lightPrim;
    celebrationBg = darkSec;
    momentBg = mixHex(darkSec, '#000000', 0.15);
    attendanceBg = darkSec;
    giftBg = darkSec;
    giftMidBg = mixHex(darkSec, '#000000', 0.22);
    wishesBg = lightPrim;
  } else if (effectiveBgMode === 'couple_and_celebration_brown') {
    const darkSec = isDarkHex(secondaryBg) ? secondaryBg : darkBrownSecondary;
    const lightPrim = isDarkHex(primaryBg) ? '#FAF7F2' : primaryBg;
    openingBg = lightPrim;
    coupleBg = darkSec;
    countdownBg = lightPrim;
    celebrationBg = darkSec;
    momentBg = mixHex(darkSec, '#000000', 0.15);
    attendanceBg = darkSec;
    giftBg = lightPrim;
    giftMidBg = mixHex(lightPrim, '#B69378', 0.14);
    wishesBg = lightPrim;
  } else if (effectiveBgMode === 'classic_light') {
    const lightPrim = isDarkHex(primaryBg) ? '#FAF7F2' : primaryBg;
    const lightSec = isDarkHex(secondaryBg) ? '#F4ECE2' : secondaryBg;
    openingBg = lightPrim;
    coupleBg = lightPrim;
    countdownBg = lightPrim;
    celebrationBg = lightSec;
    momentBg = lightSec;
    attendanceBg = lightSec;
    giftBg = lightSec;
    giftMidBg = mixHex(lightSec, border, 0.12);
    wishesBg = lightPrim;
  } else if (effectiveBgMode === 'full_dark') {
    const darkPrim = isDarkHex(primaryBg) ? primaryBg : darkBrownPrimary;
    const darkSec = isDarkHex(secondaryBg) ? secondaryBg : darkBrownSecondary;
    openingBg = darkPrim;
    coupleBg = darkPrim;
    countdownBg = darkPrim;
    celebrationBg = darkSec;
    momentBg = mixHex(darkSec, '#000000', 0.14);
    attendanceBg = darkSec;
    giftBg = darkSec;
    giftMidBg = isDarkHex(base.giftMidBg) ? base.giftMidBg : darkBrownGiftMid;
    wishesBg = darkPrim;
  }

  // Optional custom override for Couple section background specifically
  if (HEX_RE.test(custom.coupleSectionBg || '')) {
    coupleBg = normalizeHex(custom.coupleSectionBg);
  }
  if (HEX_RE.test(custom.secondaryBg || '') && effectiveBgMode === 'theme') {
    celebrationBg = secondaryBg;
    momentBg = secondaryBg;
    attendanceBg = secondaryBg;
    giftBg = secondaryBg;
    giftMidBg = mixHex(secondaryBg, isDarkHex(secondaryBg) ? '#000000' : border, 0.16);
  }

  // Determine effective couple card ("batch mempelai") style
  const effectiveCardStyle =
    settings.couple_card_style === 'theme'
      ? base.coupleCardIsDark
        ? 'espresso_card'
        : 'ivory'
      : settings.couple_card_style;

  let coupleCardFrom = base.coupleCardFrom;
  let coupleCardTo = base.coupleCardTo;
  let coupleCardIsDark = base.coupleCardIsDark;
  let isBadgePill = false;

  if (effectiveCardStyle === 'espresso_card') {
    coupleCardFrom = isDarkHex(base.coupleCardFrom) ? base.coupleCardFrom : '#3E271A';
    coupleCardTo = isDarkHex(base.coupleCardTo) ? base.coupleCardTo : '#291910';
    coupleCardIsDark = true;
    isBadgePill = true;
  } else if (effectiveCardStyle === 'espresso_badge') {
    coupleCardFrom = '#FFFFFF';
    coupleCardTo = '#F4ECE2';
    coupleCardIsDark = false;
    isBadgePill = true;
  } else if (effectiveCardStyle === 'ivory') {
    coupleCardFrom = '#FFFFFF';
    coupleCardTo = isDarkHex(secondaryBg) ? '#F4ECE2' : secondaryBg;
    coupleCardIsDark = false;
    isBadgePill = false;
  }

  if (HEX_RE.test(custom.coupleCardBg || '')) {
    coupleCardFrom = normalizeHex(custom.coupleCardBg);
    coupleCardTo = mixHex(coupleCardFrom, '#000000', isDarkHex(coupleCardFrom) ? 0.22 : 0.06);
    coupleCardIsDark = isDarkHex(coupleCardFrom);
    isBadgePill = coupleCardIsDark;
  }

  const coupleCard = {
    from: coupleCardFrom,
    to: coupleCardTo,
    isDark: coupleCardIsDark,
    isBadgePill,
    border: coupleCardIsDark ? hexWithAlpha(champagne, 0.35) : hexWithAlpha(border, 0.45),
    frameBorder: coupleCardIsDark ? hexWithAlpha(champagne, 0.42) : hexWithAlpha(border, 0.5),
    badgeBg:
      effectiveCardStyle === 'espresso_badge'
        ? '#3E2618'
        : coupleCardIsDark
          ? hexWithAlpha('#140C07', 0.65)
          : 'transparent',
    badgeBorder:
      effectiveCardStyle === 'espresso_badge'
        ? hexWithAlpha('#B69378', 0.5)
        : coupleCardIsDark
          ? hexWithAlpha(champagne, 0.35)
          : 'transparent',
    badgeText:
      effectiveCardStyle === 'espresso_badge'
        ? '#FAF7F2'
        : coupleCardIsDark
          ? champagne
          : accentDeep,
    heading: coupleCardIsDark ? '#FAF7F2' : '#231A15',
    text: coupleCardIsDark ? '#E8D7C3' : '#4A3B32',
    muted: coupleCardIsDark ? '#C9B39E' : '#736156',
    divider: coupleCardIsDark ? hexWithAlpha(champagne, 0.35) : hexWithAlpha(border, 0.5),
    linkText: coupleCardIsDark ? '#FAF7F2' : '#231A15',
    linkHover: coupleCardIsDark ? champagne : accentDeep,
    shadow: coupleCardIsDark
      ? '0 16px 36px rgba(20, 12, 7, 0.28)'
      : '0 12px 30px rgba(47, 36, 30, 0.07)',
  };

  return {
    settings,
    presetId: preset.id,
    presetName: preset.name,
    fonts: {
      script: settings.fonts?.script || DEFAULT_THEME_SETTINGS.fonts.script,
      serif: settings.fonts?.serif || DEFAULT_THEME_SETTINGS.fonts.serif,
      sans: settings.fonts?.sans || DEFAULT_THEME_SETTINGS.fonts.sans,
    },
    palette: {
      primaryBg,
      secondaryBg,
      accent,
      accentHover,
      accentDeep,
      border,
      champagne,
      champagneHover,
      coverBg: base.coverBg,
      coverDeep: base.coverDeep,
    },
    coupleCard,
    sections: {
      opening: buildSectionTokens(openingBg, accent, accentDeep, border, champagne, accentHover),
      couple: buildSectionTokens(coupleBg, accent, accentDeep, border, champagne, accentHover),
      countdown: buildSectionTokens(countdownBg, accent, accentDeep, border, champagne, accentHover),
      celebration: buildSectionTokens(celebrationBg, accent, accentDeep, border, champagne, accentHover),
      moment: buildSectionTokens(momentBg, accent, accentDeep, border, champagne, accentHover),
      attendance: buildSectionTokens(attendanceBg, accent, accentDeep, border, champagne, accentHover),
      gift: {
        ...buildSectionTokens(giftBg, accent, accentDeep, border, champagne, accentHover),
        midBg: normalizeHex(giftMidBg),
      },
      wishes: buildSectionTokens(wishesBg, accent, accentDeep, border, champagne, accentHover),
    },
  };
}
