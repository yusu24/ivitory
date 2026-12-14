/**
 * Shared Default Texts & Photo Adjustment Settings for Monochrome Line-Art Template
 * Used by both the Template Components and the Dashboard Editor (KataKataSubTab & GaleriSubTab)
 */

export const COVER_BG_THEMES = [
  {
    id: 'botanical_lineart',
    label: 'Bunga Line-Art (Botanical Ink & Paper — Default)',
    swatch: '#f6f1e6',
  },
  {
    id: 'botanical_lineart_noir',
    label: 'Bunga Line-Art Noir (Monokrom & Champagne)',
    swatch: '#272421',
  },
  {
    id: 'travertine_atelier',
    label: 'Travertine & Jasmine Flat-Lay (Studio Terang)',
    swatch: '#e8dfd1',
  },
  {
    id: 'walnut_candlelight',
    label: 'Walnut & Candlelight Flat-Lay (Kayu & Lilin Mewah)',
    swatch: '#5c3a24',
  },
  {
    id: 'photo_blur',
    label: 'Foto Prewedding / Sampul Blur Artistik',
    swatch: '#a8a29e',
  },
  {
    id: 'noir',
    label: 'Obsidian Noir (Hitam Monokrom)',
    swatch: '#18181b',
  },
];

export const DEFAULT_CUSTOM_TEXTS = {
  // 1. Cover Gate (Sampul)
  cover_header: 'HAUTE ATELIER INVITATION',
  cover_guest_label: 'Kepada Yth. Bapak/Ibu/Saudara/i:',
  cover_button_text: 'Buka Undangan',
  cover_hint_text: 'Sentuh ilustrasi atau tombol untuk membuka',
  cover_bg_theme: 'botanical_lineart',
  cover_bg_custom_url: '',

  // 2. Hero Section
  hero_badge: 'WALIMATUL ‘URS',
  hero_subtitle: 'THE WEDDING CELEBRATION OF',
  hero_date_display: '',
  hero_divider_text: 'TWO HEARTS • ONE JOURNEY',

  // 3. Quote & Ayat Suci
  opening_title: 'TWO HEARTS • ONE JOURNEY',
  opening_subtitle: 'A LIFETIME TOGETHER',
  opening_bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  opening_text:
    'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.',
  opening_surah: 'QS. Ar-Rum: 21',

  // 4. Bride & Groom Section
  couple_badge: 'MEMPELAI BERBAHAGIA',
  couple_title: 'The Happy Couple',
  couple_subtitle: 'Maha Suci Allah yang Mempersatukan Dua Hati',
  couple_intro_text:
    'Dengan penuh rasa syukur dan memohon ridha Allah SWT, kami mengharapkan berkah atas ikrar suci pernikahan kami berdua:',
  bride_role_label: 'THE BRIDE',
  bride_parents_label: 'Putri Tercinta Dari',
  bride_quote:
    'Dan di balik setiap doa tulus, selalu ada harapan untuk melangkah bersama dalam jalan kebaikan.',
  bride_instagram: '',
  groom_role_label: 'THE GROOM',
  groom_parents_label: 'Putra Tercinta Dari',
  groom_quote:
    'Memimpin dengan kasih, melindungi dengan kesabaran, dan mencintai dalam ketaatan pada-Nya.',
  groom_instagram: '',

  // 5. Countdown Section
  countdown_badge: 'MENGHITUNG HARI BAHAGIA',
  countdown_title: 'Save The Date',

  // 6. Event Details Section
  event_badge: 'WAKTU & TEMPAT PELAKSANAAN',
  event_title: 'Rangkaian Acara',
  event_intro_text:
    "Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta'ala, kami mengundang Anda untuk hadir pada:",
  akad_title: 'Akad Nikah',
  akad_subtitle: 'Ikrar Suci Pernikahan',
  akad_date_display: '',
  resepsi_title: 'Resepsi Pernikahan',
  resepsi_subtitle: 'Perayaan & Ramah Tamah',
  resepsi_date_display: '',
  dress_code_title: 'PANDUAN BUSANA (ATELIER DRESS CODE)',
  dress_code_text:
    'Klik palet warna di bawah ini untuk melihat inspirasi keselarasan busana tamu undangan:',

  // 7. Love Story Section
  story_badge: 'MEMOIR & PERJALANAN',
  story_title: 'Our Love Story',
  story_subtitle: 'Dua Hati Menenun Takdir',
  story_intro_text:
    'Setiap jengkal langkah yang kami tempuh merupakan bagian dari skenario indah Sang Maha Pencipta.',

  // 8. Gallery Section
  gallery_badge: 'EXHIBITION & MEMORI',
  gallery_title: 'Moments in Monochrome',
  gallery_subtitle: 'Dokumentasi Perjalanan Cinta',
  gallery_intro_text:
    'Setiap detik yang terekam adalah bukti kasih dan komitmen kami berdua dalam menyongsong masa depan.',

  // 9. Digital Envelope & Physical Gift
  gift_badge: 'TANDA KASIH',
  gift_title: 'Amplop & Kado Digital',
  gift_intro_text:
    'Doa restu Anda merupakan karunia terindah bagi kami. Namun jika Anda bermaksud memberikan tanda kasih, dapat melalui:',
  physical_gift_heading: 'Kirim Kado Fisik',
  physical_gift_subheading: 'Bagi yang berkenan mengirimkan kado langsung ke kediaman mempelai:',
  physical_gift_title: 'Kediaman Mempelai',
  physical_gift_address:
    'Jl. Kemang Selatan No. 42, Cilandak Timur, Kec. Pasar Minggu, Jakarta Selatan 12730',
  physical_gift_receiver: 'Penerima: Arjuna Pratama (0812-0000-1111)',
  whatsapp_number: '6281200001111',

  // 10. RSVP & Footer
  rsvp_badge: 'KONFIRMASI & DOA RESTU',
  rsvp_title: 'RSVP & Buku Tamu',
  rsvp_subtitle: 'Kehadiran Anda adalah Kebahagiaan Kami',
  rsvp_intro_text:
    'Mohon kesediaan Bapak/Ibu/Saudara/i untuk mengonfirmasi kehadiran dan menguntaikan doa restu bagi kami berdua.',
  closing_text:
    'Merupakan suatu kehormatan dan kebahagiaan yang tak terhingga bagi kami sekeluarga, apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu bagi lembaran baru kehidupan kami.',
  closing_thanks: 'Jazaakumullahu Khairan Katsiran',
  closing_greeting: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",

  // 11. Section Visibility — semua default aktif (true)
  section_visibility: {
    show_dresscode: true,
    show_story: true,
    show_gallery: true,
    show_amplop: true,
    show_rsvp: true,
    show_countdown: true,
  },
};

export const DEFAULT_PHOTO_SETTINGS = {
  cover: {
    scale: 100,
    x: 50,
    y: 20,
    fit: 'cover',
    grayscale: false,
  },
  hero: {
    scale: 100,
    x: 50,
    y: 18,
    fit: 'contain',
    grayscale: false,
  },
  bride: {
    scale: 135,
    x: 28,
    y: 18,
    fit: 'cover',
    grayscale: false,
  },
  groom: {
    scale: 135,
    x: 72,
    y: 18,
    fit: 'cover',
    grayscale: false,
  },
};

/**
 * Merge invitation's custom_texts and opening_text with DEFAULT_CUSTOM_TEXTS
 */
export function getInvitationTexts(invitation) {
  const custom = invitation?.custom_texts && typeof invitation.custom_texts === 'object'
    ? invitation.custom_texts
    : {};

  const merged = { ...DEFAULT_CUSTOM_TEXTS };
  for (const key of Object.keys(DEFAULT_CUSTOM_TEXTS)) {
    // section_visibility is an object — merge it separately
    if (key === 'section_visibility') {
      if (custom.section_visibility && typeof custom.section_visibility === 'object') {
        merged.section_visibility = {
          ...DEFAULT_CUSTOM_TEXTS.section_visibility,
          ...custom.section_visibility,
        };
      }
      continue;
    }
    if (
      key === 'gift_intro_text' ||
      key === 'hero_date_display' ||
      key === 'akad_date_display' ||
      key === 'resepsi_date_display'
    ) {
      if (Object.prototype.hasOwnProperty.call(custom, key) && custom[key] !== undefined) {
        merged[key] = custom[key] ?? '';
      }
      continue;
    }
    if (custom[key] !== undefined && custom[key] !== null && String(custom[key]).trim() !== '') {
      merged[key] = custom[key];
    }
  }

  // Keep top-level opening_text synchronized if provided
  if (
    (!custom.opening_text || String(custom.opening_text).trim() === '') &&
    invitation?.opening_text &&
    String(invitation.opening_text).trim() !== ''
  ) {
    merged.opening_text = invitation.opening_text;
  }

  return merged;
}

/**
 * Get section visibility flags for a given invitation.
 * Returns an object with boolean values for each toggleable section.
 * All sections default to true (visible) if not explicitly set to false.
 */
export function getSectionVisibility(invitation) {
  const custom = invitation?.custom_texts ?? {};
  const saved = custom.section_visibility ?? {};
  const defaults = DEFAULT_CUSTOM_TEXTS.section_visibility;
  const result = {};
  for (const key of Object.keys(defaults)) {
    result[key] = saved[key] !== false; // default true
  }
  return result;
}

/**
 * Get computed inline style & classes for a specific photo slot ('cover' | 'hero' | 'bride' | 'groom')
 */
export function getPhotoSlotConfig(invitation, slot) {
  const defaults = DEFAULT_PHOTO_SETTINGS[slot] || DEFAULT_PHOTO_SETTINGS.cover;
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
      transform: `scale(${scale / 100})`,
      transformOrigin: `${x}% ${y}%`,
    },
    filterClass: grayscale ? 'filter grayscale contrast-115' : '',
  };
}
