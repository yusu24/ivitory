import {
  COVER_BG_THEMES,
  DEFAULT_CUSTOM_TEXTS as MONOCHROME_DEFAULT_TEXTS,
  DEFAULT_PHOTO_SETTINGS as MONOCHROME_PHOTO_SETTINGS,
  getInvitationTexts as getMonochromeTexts,
  getPhotoSlotConfig as getMonochromePhotoSlotConfig,
} from './monochrome-lineart/utils/templateConfig';
import { WEDDING_DATA as IVORY_LATTE_DEFAULTS } from './ivory-latte/data/weddingData';

export const IVORY_LATTE_SLUGS = ['ivory-latte', 'cahya-yusuf'];

export function getTemplateSlug(invitation) {
  return invitation?.template?.slug || invitation?.template_slug || 'monochrome-lineart';
}

export function isIvoryLatteSlug(slug) {
  return IVORY_LATTE_SLUGS.includes(slug);
}

export function isIvoryLatteInvitation(invitation) {
  return isIvoryLatteSlug(getTemplateSlug(invitation));
}

export const IVORY_LATTE_DEFAULT_TEXTS = {
  // 1. Cover & Hero
  hero_subtitle: IVORY_LATTE_DEFAULTS.heroKicker,
  hero_date_display: '',
  hero_scroll_label: 'Gulir ke bawah',
  cover_guest_label: 'Kepada Yth. Bapak/Ibu/Saudara/i',
  cover_button_text: 'Buka Undangan',

  // 2. Opening & Ayat Suci
  opening_bismillah: IVORY_LATTE_DEFAULTS.basmalahArabic,
  opening_text: IVORY_LATTE_DEFAULTS.openingGreeting,
  opening_surah: IVORY_LATTE_DEFAULTS.verseRef,

  // 3. Couple Section
  couple_title: IVORY_LATTE_DEFAULTS.coupleSectionTitle,
  couple_intro_text: IVORY_LATTE_DEFAULTS.coupleSectionLead,
  bride_role_label: 'Mempelai Wanita',
  bride_parents_label: IVORY_LATTE_DEFAULTS.bride.childLabel,
  bride_quote: IVORY_LATTE_DEFAULTS.bride.quote,
  bride_instagram: '',
  groom_role_label: 'Mempelai Pria',
  groom_parents_label: IVORY_LATTE_DEFAULTS.groom.childLabel,
  groom_quote: IVORY_LATTE_DEFAULTS.groom.quote,
  groom_instagram: '',

  // 4. Celebration / Event Schedule
  event_title: IVORY_LATTE_DEFAULTS.celebration.title,
  akad_title: IVORY_LATTE_DEFAULTS.celebration.akad.label,
  akad_date_display: '',
  akad_time_display: '',
  resepsi_title: IVORY_LATTE_DEFAULTS.celebration.resepsi.label,
  resepsi_date_display: '',
  resepsi_time_display: '',

  // 5. RSVP / Attendance
  rsvp_title: IVORY_LATTE_DEFAULTS.rsvp.title,
  rsvp_lead: IVORY_LATTE_DEFAULTS.rsvp.lead,
  rsvp_deadline: '',
  rsvp_button_label: IVORY_LATTE_DEFAULTS.rsvp.buttonLabel,

  // 6. Wedding Gift & Physical Gift
  gift_title: IVORY_LATTE_DEFAULTS.gift.title,
  gift_subtitle: IVORY_LATTE_DEFAULTS.gift.subtitle,
  gift_intro_text: IVORY_LATTE_DEFAULTS.gift.description,
  gift_button_label: 'Kirim Hadiah',
  gift_button_close_label: 'Tutup Hadiah',
  gift_transfer_tab_label: 'Transfer Bank',
  gift_physical_tab_label: 'Kirim Kado',
  physical_gift_title: IVORY_LATTE_DEFAULTS.gift.physicalGift.recipient,
  physical_gift_receiver: IVORY_LATTE_DEFAULTS.gift.physicalGift.phone,
  physical_gift_address: IVORY_LATTE_DEFAULTS.gift.physicalGift.address,

  // 7. Wishes & Closing Footer
  wishes_title: 'Ucapan & Doa',
  wishes_subtitle: 'Doa Restu untuk Mempelai',
  wishes_wall_title: 'Komentar & Doa Tamu',
  wishes_button_label: 'Kirim Ucapan',
  wishes_empty_text:
    'Belum ada ucapan yang tertulis. Jadilah yang pertama mengirimkan doa restu untuk kedua mempelai.',
  closing_text: IVORY_LATTE_DEFAULTS.closingMessage,

  // 8. Section Visibility
  section_visibility: {
    show_countdown: true,
    show_gallery: true,
    show_amplop: true,
    show_gift_transfer: true,
    show_gift_physical: true,
    show_rsvp: true,
    show_desktop_slideshow: true,
  },
};

export const IVORY_LATTE_PHOTO_SETTINGS = {
  cover: {
    scale: 100,
    x: 50,
    y: 50,
    fit: 'cover',
    grayscale: false,
  },
  hero: {
    scale: 100,
    x: 50,
    y: 50,
    fit: 'cover',
    grayscale: false,
  },
  moment_bg: {
    scale: 100,
    x: 50,
    y: 50,
    fit: 'cover',
    grayscale: false,
  },
};

export function getDefaultTextsForTemplate(slug) {
  return isIvoryLatteSlug(slug) ? IVORY_LATTE_DEFAULT_TEXTS : MONOCHROME_DEFAULT_TEXTS;
}

export function getDefaultOpeningText(invitation) {
  return isIvoryLatteInvitation(invitation)
    ? IVORY_LATTE_DEFAULT_TEXTS.opening_text
    : MONOCHROME_DEFAULT_TEXTS.opening_text;
}

const OPTIONAL_CLEARABLE_KEYS = new Set([
  'hero_date_display',
  'akad_date_display',
  'resepsi_date_display',
  'bride_quote',
  'groom_quote',
  'gift_subtitle',
  'gift_intro_text',
]);

export function getTemplateTexts(invitation) {
  if (!isIvoryLatteInvitation(invitation)) {
    return getMonochromeTexts(invitation);
  }

  const custom =
    invitation?.custom_texts && typeof invitation.custom_texts === 'object'
      ? invitation.custom_texts
      : {};

  const merged = { ...IVORY_LATTE_DEFAULT_TEXTS };
  for (const key of Object.keys(IVORY_LATTE_DEFAULT_TEXTS)) {
    if (key === 'section_visibility') {
      if (custom.section_visibility && typeof custom.section_visibility === 'object') {
        merged.section_visibility = {
          ...IVORY_LATTE_DEFAULT_TEXTS.section_visibility,
          ...custom.section_visibility,
        };
      }
      continue;
    }
    if (OPTIONAL_CLEARABLE_KEYS.has(key)) {
      if (Object.prototype.hasOwnProperty.call(custom, key) && custom[key] !== undefined) {
        merged[key] = custom[key] ?? '';
      }
      continue;
    }
    if (custom[key] !== undefined && custom[key] !== null && String(custom[key]).trim() !== '') {
      merged[key] = custom[key];
    }
  }

  if (
    (!custom.opening_text || String(custom.opening_text).trim() === '') &&
    invitation?.opening_text &&
    String(invitation.opening_text).trim() !== ''
  ) {
    merged.opening_text = invitation.opening_text;
  }

  if (merged.gift_subtitle === 'Tanda Kasih') {
    merged.gift_subtitle = '';
  }
  if (merged.gift_button_label === 'Kirim Tanda Kasih') {
    merged.gift_button_label = 'Kirim Hadiah';
  }
  if (merged.gift_button_close_label === 'Tutup Tanda Kasih') {
    merged.gift_button_close_label = 'Tutup Hadiah';
  }

  return merged;
}

export function getTemplatePhotoSettingsDefaults(invitation) {
  return isIvoryLatteInvitation(invitation)
    ? IVORY_LATTE_PHOTO_SETTINGS
    : MONOCHROME_PHOTO_SETTINGS;
}

export function getTemplatePhotoSlotConfig(invitation, slot) {
  if (!isIvoryLatteInvitation(invitation)) {
    return getMonochromePhotoSlotConfig(invitation, slot);
  }

  const defaults = IVORY_LATTE_PHOTO_SETTINGS[slot] || IVORY_LATTE_PHOTO_SETTINGS.hero;
  const saved =
    invitation?.photo_settings &&
    typeof invitation.photo_settings === 'object' &&
    invitation.photo_settings[slot]
      ? invitation.photo_settings[slot]
      : {};

  const scale = Number(saved.scale ?? defaults.scale);
  const x = Number(saved.x ?? defaults.x);
  const y = Number(saved.y ?? defaults.y);
  const fit = saved.fit || defaults.fit;
  const grayscale = Boolean(saved.grayscale ?? defaults.grayscale);

  return {
    scale,
    x,
    y,
    fit,
    grayscale,
    style: {
      objectFit: fit,
      objectPosition: `${x}% ${y}%`,
    },
    filterClass: grayscale ? 'filter grayscale contrast-115' : '',
  };
}

export { COVER_BG_THEMES };
