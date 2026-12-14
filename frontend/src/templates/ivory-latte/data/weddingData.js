import { resolveIvoryLatteTheme } from '../themeConfig';

export const WEDDING_DATA = {
  monogram: 'N & D',
  heroKicker: 'THE WEDDING CELEBRATION OF',
  coupleShortName: 'Nadia & Dimas',
  targetDateIsoWib: '2027-03-21T08:00:00+07:00',
  saveTheDateDisplay: 'MINGGU, 21 MARET 2027',
  heroDateDisplay: 'MINGGU, 21 MARET 2027',
  basmalahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
  openingGreeting:
    "“Assalamu'alaikum Warahmatullahi Wabarakatuh.\nDengan memohon rahmat dan ridho Allah Subhanahuwa Ta'ala,\nkami bermaksud menyelenggarakan pernikahan putra-putri kami.”",
  verseRef: 'QS. Ar-Rum: 21',
  coupleSectionTitle: 'The Happy Couple',
  coupleSectionLead:
    'Dengan penuh rasa syukur dan memohon ridha Allah SWT, kami mengharapkan berkah atas ikrar suci pernikahan kami berdua:',
  bride: {
    name: 'Nadia Putri Maharani',
    childLabel: 'Putri Tercinta Dari',
    parents: 'Bapak Bambang Hartono & Ibu Sri Wahyuni',
    quote:
      '“Doa di balik setiap doa tulus, selalu ada harapan untuk melangkah bersama dalam jalan kebaikan.”',
    instagramHandle: '@nadiamaharani.id',
    instagramUrl: 'https://www.instagram.com/nadiamaharani.id/',
    photo: '/templates/ivory-latte/assets/gallery-1.jpg',
  },
  groom: {
    name: 'Dimas Adityo Nugroho',
    childLabel: 'Putra Tercinta Dari',
    parents: 'Bapak Budi Santoso & Ibu Endang Lestari',
    quote:
      '“Memimpin dengan kasih, melindungi dengan kesabaran, dan mencintai dalam ketaatan pada-Nya.”',
    instagramHandle: '@dimasnugroho.id',
    instagramUrl: 'https://www.instagram.com/dimasnugroho.id/',
    photo: '/templates/ivory-latte/assets/gallery-4.jpg',
  },
  celebration: {
    title: 'The Celebration',
    akad: {
      label: 'AKAD NIKAH',
      date: 'MINGGU, 21 MARET 2027',
      time: '08:00 - 09:00 WIB',
    },
    resepsi: {
      label: 'RESEPSI',
      date: 'MINGGU, 21 MARET 2027',
      time: '09:00 - 12:00 WIB',
    },
    venueName: 'Pendopo Agung Taman Sari',
    venueAddressLine1: 'Jl. Taman Sari No. 18, Kraton,',
    venueAddressLine2: 'Kota Yogyakarta, DI Yogyakarta 55133',
    fullAddress:
      'Pendopo Agung Taman Sari, Jl. Taman Sari No. 18, Kraton, Kota Yogyakarta, DI Yogyakarta 55133',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Taman+Sari+Kraton+Yogyakarta',
  },
  rsvp: {
    title: 'ATTENDANCE',
    lead: 'Mohon konfirmasi kehadiran Anda sebelum',
    deadline: 'MINGGU, 21 MARET 2027',
    buttonLabel: 'KONFIRMASI KEHADIRAN',
  },
  assets: {
    heroPhoto: '/templates/ivory-latte/assets/hero-hands.jpg',
    floralOrnament: '/templates/ivory-latte/assets/floral-ornament.png',
    venueBuilding: '/templates/ivory-latte/assets/venue-sketch.png',
    momentBgPhoto: '/templates/ivory-latte/assets/moment-bg.jpg',
  },
  gallery: {
    heroWide: {
      id: 'moment-1',
      src: '/templates/ivory-latte/assets/gallery-wide.jpg',
      alt: 'Nadia & Dimas berjalan berpegangan tangan di tepi pantai saat senja',
      caption: 'Langkah bersama di tepi pantai',
    },
    leftCol: [
      {
        id: 'moment-2',
        src: '/templates/ivory-latte/assets/gallery-1.jpg',
        alt: 'Nadia dalam gaun putih dan Dimas dalam setelan jas di dekat jendela klasik',
        caption: 'Dalam balutan busana suci',
      },
      {
        id: 'moment-5',
        src: '/templates/ivory-latte/assets/gallery-4.jpg',
        alt: 'Perayaan hangat penuh kebahagiaan bersama keluarga dan sahabat',
        caption: 'Menanti hari bahagia',
      },
      {
        id: 'moment-7',
        src: '/templates/ivory-latte/assets/gallery-6.jpg',
        alt: 'Genggaman tangan lembut pengantin di taman yang teduh',
        caption: 'Anggun dalam doa',
      },
    ],
    rightCol: [
      {
        id: 'moment-3',
        src: '/templates/ivory-latte/assets/gallery-2.jpg',
        alt: 'Pasangan tertawa bahagia di tepi laut dengan busana linen krem',
        caption: 'Tawa dan kebahagiaan',
      },
      {
        id: 'moment-4',
        src: '/templates/ivory-latte/assets/gallery-3.jpg',
        alt: 'Potret hangat mempelai memegang buket bunga di cahaya senja',
        caption: 'Senyum ketulusan',
      },
      {
        id: 'moment-6',
        src: '/templates/ivory-latte/assets/gallery-5.jpg',
        alt: 'Sepasang cincin pernikahan emas di atas kain linen putih',
        caption: 'Ikrar suci selamanya',
      },
    ],
  },
  gift: {
    title: 'WEDDING GIFT',
    subtitle: '',
    description:
      'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih, Anda dapat mengirimkan hadiah melalui:',
    accounts: [
      {
        id: 'bca',
        bankName: 'Bank BCA',
        accountNumber: '1122334455',
        displayNumber: '1122 3344 55',
        accountHolder: 'Nadia Putri Maharani',
      },
      {
        id: 'mandiri',
        bankName: 'Bank Mandiri',
        accountNumber: '5544332211',
        displayNumber: '5544 3322 11',
        accountHolder: 'Dimas Adityo Nugroho',
      },
    ],
    physicalGift: {
      recipient: 'Nadia & Dimas',
      phone: '0812-0000-2222',
      address:
        'Jl. Taman Sari No. 18, Kraton, Kota Yogyakarta, DI Yogyakarta 55133',
    },
  },
  closingMessage:
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.',
  footerDateDisplay: 'MINGGU, 21 MARET 2027',
};

function formatDateLongId(dateStr) {
  if (!dateStr) return WEDDING_DATA.heroDateDisplay;
  const isoDay = String(dateStr).trim().slice(0, 10);
  if (isoDay === '2027-03-21') return WEDDING_DATA.heroDateDisplay;
  const parsed = new Date(`${isoDay}T00:00:00+07:00`);
  if (Number.isNaN(parsed.getTime())) return WEDDING_DATA.heroDateDisplay;
  return parsed.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function formatGoogleCalendarDates(dateStr, startTime = '08:00') {
  const cleanDate = (dateStr ? String(dateStr).trim().slice(0, 10) : '2027-03-21').replace(/-/g, '');
  const [hhStr = '08', mmStr = '00'] = String(startTime).slice(0, 5).split(':');
  const startDt = new Date(
    Date.UTC(
      Number(cleanDate.slice(0, 4)) || 2027,
      (Number(cleanDate.slice(4, 6)) || 3) - 1,
      Number(cleanDate.slice(6, 8)) || 21,
      (Number(hhStr) || 8) - 7,
      Number(mmStr) || 0,
      0
    )
  );
  if (Number.isNaN(startDt.getTime())) {
    return '20270321T010000Z/20270321T050000Z';
  }
  const endDt = new Date(startDt.getTime() + 4 * 60 * 60 * 1000);
  const fmt = (d) =>
    `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}T${String(d.getUTCHours()).padStart(2, '0')}${String(d.getUTCMinutes()).padStart(2, '0')}00Z`;
  return `${fmt(startDt)}/${fmt(endDt)}`;
}

function formatInstagramHandle(raw, fallbackHandle, fallbackUrl, allowEmpty = false) {
  if (!raw || !String(raw).trim()) {
    if (allowEmpty) return { handle: '', url: '' };
    return { handle: fallbackHandle, url: fallbackUrl };
  }
  const clean = String(raw).trim().replace(/^@+/, '');
  return {
    handle: `@${clean}`,
    url: `https://www.instagram.com/${clean}/`,
  };
}

function formatDisplayNumber(num) {
  const str = String(num || '').trim();
  if (/^\d{10}$/.test(str)) {
    return `${str.slice(0, 4)} ${str.slice(4, 8)} ${str.slice(8)}`;
  }
  return str;
}

function resolveOptionalText(custom, key, fallback) {
  if (Object.prototype.hasOwnProperty.call(custom, key) && custom[key] !== undefined) {
    return custom[key] ?? '';
  }
  return fallback;
}

export function buildWeddingData(invitation) {
  const theme = resolveIvoryLatteTheme(invitation);
  if (!invitation) {
    return {
      ...WEDDING_DATA,
      assets: {
        ...WEDDING_DATA.assets,
        coverPhoto: WEDDING_DATA.assets.heroPhoto,
        coverVideoUrl: null,
      },
      theme,
      heroScrollLabel: 'Gulir ke bawah',
      bride: { ...WEDDING_DATA.bride, roleLabel: 'Mempelai Wanita' },
      groom: { ...WEDDING_DATA.groom, roleLabel: 'Mempelai Pria' },
      gift: {
        ...WEDDING_DATA.gift,
        buttonLabel: 'Kirim Hadiah',
        buttonCloseLabel: 'Tutup Hadiah',
        transferTabLabel: 'Transfer Bank',
        physicalTabLabel: 'Kirim Kado',
      },
      wishes: {
        title: 'Ucapan & Doa',
        subtitle: 'Doa Restu untuk Mempelai',
        wallTitle: 'Komentar & Doa Tamu',
        buttonLabel: 'Kirim Ucapan',
        emptyText:
          'Belum ada ucapan yang tertulis. Jadilah yang pertama mengirimkan doa restu untuk kedua mempelai.',
      },
      calendarDates: '20270321T010000Z/20270321T050000Z',
      desktopSlides: [
        { src: WEDDING_DATA.assets.heroPhoto, style: undefined, filterClass: '' },
        ...(WEDDING_DATA.gallery?.heroWide
          ? [{ src: WEDDING_DATA.gallery.heroWide.src, style: undefined, filterClass: '' }]
          : []),
        ...(WEDDING_DATA.gallery?.leftCol || []).map((p) => ({
          src: p.src,
          style: undefined,
          filterClass: '',
        })),
      ].slice(0, 8),
      visibility: {
        show_countdown: true,
        show_gallery: true,
        show_amplop: true,
        show_gift_transfer: true,
        show_gift_physical: true,
        show_rsvp: true,
        show_desktop_slideshow: true,
      },
    };
  }

  const custom =
    invitation.custom_texts && typeof invitation.custom_texts === 'object'
      ? invitation.custom_texts
      : {};
  const visSaved =
    custom.section_visibility && typeof custom.section_visibility === 'object'
      ? custom.section_visibility
      : {};

  const brideName = invitation.bride_name || WEDDING_DATA.bride.name;
  const groomName = invitation.groom_name || WEDDING_DATA.groom.name;
  const brideShort =
    invitation.bride_nickname || brideName.split(' ')[0] || 'Nadia';
  const groomShort =
    invitation.groom_nickname || groomName.split(' ')[0] || 'Dimas';

  const coupleShortName = `${brideShort} & ${groomShort}`;
  const monogram = `${brideShort.charAt(0).toUpperCase()} & ${groomShort.charAt(0).toUpperCase()}`;

  const akadDate = invitation.akad_date ? String(invitation.akad_date).trim().slice(0, 10) : '2027-03-21';
  const resepsiDate = invitation.resepsi_date ? String(invitation.resepsi_date).trim().slice(0, 10) : akadDate;
  const akadTimeRaw = invitation.akad_time ? String(invitation.akad_time).slice(0, 5) : '08:00';
  const resepsiTimeRaw = invitation.resepsi_time
    ? String(invitation.resepsi_time).slice(0, 5)
    : '09:00';

  const saveTheDateDisplay =
    custom.hero_date_display && String(custom.hero_date_display).trim() !== ''
      ? String(custom.hero_date_display).trim()
      : formatDateLongId(akadDate).toUpperCase();
  const heroDateDisplay = saveTheDateDisplay;
  const akadDateDisplay =
    custom.akad_date_display && String(custom.akad_date_display).trim() !== ''
      ? String(custom.akad_date_display).trim()
      : formatDateLongId(akadDate).toUpperCase();
  const resepsiDateDisplay =
    custom.resepsi_date_display && String(custom.resepsi_date_display).trim() !== ''
      ? String(custom.resepsi_date_display).trim()
      : formatDateLongId(resepsiDate).toUpperCase();
  const targetDateIsoWib = `${akadDate}T${akadTimeRaw}:00+07:00`;

  const isPreviewSample = invitation.slug === 'nadia-dimas' && !invitation.id;
  const brideIg = formatInstagramHandle(
    custom.bride_instagram,
    WEDDING_DATA.bride.instagramHandle,
    WEDDING_DATA.bride.instagramUrl,
    !isPreviewSample && custom.bride_instagram !== undefined
  );
  const groomIg = formatInstagramHandle(
    custom.groom_instagram,
    WEDDING_DATA.groom.instagramHandle,
    WEDDING_DATA.groom.instagramUrl,
    !isPreviewSample && custom.groom_instagram !== undefined
  );

  const venueName =
    invitation.resepsi_location ||
    invitation.akad_location ||
    WEDDING_DATA.celebration.venueName;
  const rawAddress =
    invitation.resepsi_address ||
    invitation.akad_address ||
    '';

  let venueAddressLine1 = WEDDING_DATA.celebration.venueAddressLine1;
  let venueAddressLine2 = WEDDING_DATA.celebration.venueAddressLine2;
  let fullAddress = WEDDING_DATA.celebration.fullAddress;

  if (rawAddress && rawAddress.trim() !== '') {
    fullAddress = rawAddress.includes(venueName) ? rawAddress : `${venueName}, ${rawAddress}`;
    if (
      rawAddress ===
      `${WEDDING_DATA.celebration.venueAddressLine1} ${WEDDING_DATA.celebration.venueAddressLine2}`
    ) {
      venueAddressLine1 = WEDDING_DATA.celebration.venueAddressLine1;
      venueAddressLine2 = WEDDING_DATA.celebration.venueAddressLine2;
    } else {
      const mid = Math.ceil(rawAddress.length / 2);
      const splitIdx = rawAddress.indexOf(',', Math.floor(mid * 0.7));
      if (splitIdx !== -1) {
        venueAddressLine1 = rawAddress.slice(0, splitIdx + 1).trim();
        venueAddressLine2 = rawAddress.slice(splitIdx + 1).trim();
      } else {
        venueAddressLine1 = rawAddress;
        venueAddressLine2 = '';
      }
    }
  }

  const mapsUrl =
    invitation.resepsi_map_url ||
    invitation.akad_map_url ||
    WEDDING_DATA.celebration.mapsUrl;

  const akadTimeDisplay =
    akadTimeRaw === '08:00' && !custom.akad_time_display
      ? WEDDING_DATA.celebration.akad.time
      : custom.akad_time_display || `${akadTimeRaw} WIB - Selesai`;
  const resepsiTimeDisplay =
    resepsiTimeRaw === '09:00' && !custom.resepsi_time_display
      ? WEDDING_DATA.celebration.resepsi.time
      : custom.resepsi_time_display || `${resepsiTimeRaw} WIB - Selesai`;

  let gallery = WEDDING_DATA.gallery;
  if (Array.isArray(invitation.gallery_photos) && invitation.gallery_photos.length > 0) {
    const isCustomGallery = invitation.gallery_photos.some(
      (p) => p?.url && !String(p.url).includes('/templates/ivory-latte/assets/')
    );
    if (isCustomGallery) {
      const normalized = invitation.gallery_photos.map((p, idx) => {
        const caption = typeof p.caption === 'string' ? p.caption.trim() : '';
        return {
          id: String(p.id || `moment-${idx + 1}`),
          src: p.url,
          alt: caption || `Momen ${coupleShortName} #${idx + 1}`,
          caption,
        };
      });
      gallery = {
        isCustom: true,
        heroWide: normalized[0],
        leftCol: normalized.slice(1).filter((_, i) => i % 2 === 0),
        rightCol: normalized.slice(1).filter((_, i) => i % 2 === 1),
      };
    }
  }

  const accounts =
    Array.isArray(invitation.bank_accounts) && invitation.bank_accounts.length > 0
      ? invitation.bank_accounts.map((acc, idx) => ({
          id: String(acc.id || `acc-${idx}`),
          bankName: acc.bank_name,
          accountNumber: acc.account_number,
          displayNumber: formatDisplayNumber(acc.account_number),
          accountHolder: acc.account_holder,
        }))
      : WEDDING_DATA.gift.accounts;

  const heroPhoto =
    invitation.hero_image_url ||
    invitation.cover_photo_url ||
    WEDDING_DATA.assets.heroPhoto;

  const coverPhoto =
    invitation.cover_photo_url ||
    invitation.hero_image_url ||
    WEDDING_DATA.assets.heroPhoto;
  const coverVideoUrl = invitation.cover_video_url || null;

  const photoSettings =
    invitation.photo_settings && typeof invitation.photo_settings === 'object'
      ? invitation.photo_settings
      : {};
  const activeHeroSlot = invitation.hero_image_url
    ? photoSettings.hero || photoSettings.cover
    : photoSettings.cover || photoSettings.hero;
  const heroX = Number(activeHeroSlot?.x ?? 50);
  const heroY = Number(activeHeroSlot?.y ?? 50);
  const heroGrayscale = Boolean(activeHeroSlot?.grayscale);
  const heroPhotoStyle = { objectPosition: `${heroX}% ${heroY}%` };
  const heroPhotoFilterClass = heroGrayscale ? 'filter grayscale contrast-115' : '';

  const coverSlot = invitation.cover_photo_url
    ? photoSettings.cover || {}
    : photoSettings.cover || photoSettings.hero || {};
  const coverPhotoStyle = {
    objectPosition: `${Number(coverSlot?.x ?? 50)}% ${Number(coverSlot?.y ?? 50)}%`,
  };
  const coverPhotoFilterClass = coverSlot?.grayscale ? 'filter grayscale contrast-115' : '';

  const momentBgPhoto = invitation.moment_bg_photo_url || WEDDING_DATA.assets.momentBgPhoto;
  const momentBgSlot = photoSettings.moment_bg || {};
  const momentBgPhotoStyle = {
    objectPosition: `${Number(momentBgSlot?.x ?? 50)}% ${Number(momentBgSlot?.y ?? 50)}%`,
  };
  const momentBgPhotoFilterClass = momentBgSlot?.grayscale ? 'filter grayscale contrast-115' : '';

  const seenSlideUrls = new Set();
  const desktopSlides = [];
  const pushDesktopSlide = (src, style, filterClass = '') => {
    if (!src || seenSlideUrls.has(src) || desktopSlides.length >= 8) return;
    seenSlideUrls.add(src);
    desktopSlides.push({ src, style, filterClass });
  };

  if (invitation.cover_photo_url) {
    pushDesktopSlide(coverPhoto, coverPhotoStyle, coverPhotoFilterClass);
  }
  pushDesktopSlide(heroPhoto, heroPhotoStyle, heroPhotoFilterClass);
  if (gallery?.heroWide?.src) {
    pushDesktopSlide(gallery.heroWide.src, undefined, '');
  }
  const maxGalleryPairs = Math.max(gallery?.leftCol?.length || 0, gallery?.rightCol?.length || 0);
  for (let i = 0; i < maxGalleryPairs; i += 1) {
    if (gallery?.leftCol?.[i]?.src) pushDesktopSlide(gallery.leftCol[i].src, undefined, '');
    if (gallery?.rightCol?.[i]?.src) pushDesktopSlide(gallery.rightCol[i].src, undefined, '');
  }

  return {
    theme,
    monogram,
    heroKicker: custom.hero_subtitle || WEDDING_DATA.heroKicker,
    heroScrollLabel: custom.hero_scroll_label || 'Gulir ke bawah',
    coupleShortName,
    targetDateIsoWib,
    saveTheDateDisplay,
    heroDateDisplay,
    calendarDates: formatGoogleCalendarDates(akadDate, akadTimeRaw),
    basmalahArabic: custom.opening_bismillah || WEDDING_DATA.basmalahArabic,
    openingGreeting:
      invitation.opening_text || custom.opening_text || WEDDING_DATA.openingGreeting,
    verseRef: custom.opening_surah || WEDDING_DATA.verseRef,
    coupleSectionTitle: custom.couple_title || WEDDING_DATA.coupleSectionTitle,
    coupleSectionLead: custom.couple_intro_text || WEDDING_DATA.coupleSectionLead,
    bride: {
      roleLabel: custom.bride_role_label || 'Mempelai Wanita',
      name: brideName,
      childLabel: custom.bride_parents_label || WEDDING_DATA.bride.childLabel,
      parents: invitation.bride_parents || WEDDING_DATA.bride.parents,
      quote: resolveOptionalText(custom, 'bride_quote', WEDDING_DATA.bride.quote),
      instagramHandle: brideIg.handle,
      instagramUrl: brideIg.url,
      photo: invitation.bride_photo_url || WEDDING_DATA.bride.photo,
    },
    groom: {
      roleLabel: custom.groom_role_label || 'Mempelai Pria',
      name: groomName,
      childLabel: custom.groom_parents_label || WEDDING_DATA.groom.childLabel,
      parents: invitation.groom_parents || WEDDING_DATA.groom.parents,
      quote: resolveOptionalText(custom, 'groom_quote', WEDDING_DATA.groom.quote),
      instagramHandle: groomIg.handle,
      instagramUrl: groomIg.url,
      photo: invitation.groom_photo_url || WEDDING_DATA.groom.photo,
    },
    celebration: {
      title: custom.event_title || WEDDING_DATA.celebration.title,
      akad: {
        label: (custom.akad_title || WEDDING_DATA.celebration.akad.label).toUpperCase(),
        date: akadDateDisplay,
        time: akadTimeDisplay,
      },
      resepsi: {
        label: (custom.resepsi_title || WEDDING_DATA.celebration.resepsi.label).toUpperCase(),
        date: resepsiDateDisplay,
        time: resepsiTimeDisplay,
      },
      venueName,
      venueAddressLine1,
      venueAddressLine2,
      fullAddress,
      mapsUrl,
    },
    rsvp: {
      title: custom.rsvp_title || WEDDING_DATA.rsvp.title,
      lead: custom.rsvp_lead || WEDDING_DATA.rsvp.lead,
      deadline:
        custom.rsvp_deadline &&
        String(custom.rsvp_deadline).trim() !== '' &&
        custom.rsvp_deadline !== '14 Maret 2027'
          ? custom.rsvp_deadline
          : saveTheDateDisplay,
      buttonLabel: custom.rsvp_button_label || WEDDING_DATA.rsvp.buttonLabel,
    },
    assets: {
      heroPhoto,
      heroPhotoStyle,
      heroPhotoFilterClass,
      coverPhoto,
      coverPhotoStyle,
      coverPhotoFilterClass,
      coverVideoUrl,
      floralOrnament: WEDDING_DATA.assets.floralOrnament,
      venueBuilding: WEDDING_DATA.assets.venueBuilding,
      momentBgPhoto,
      momentBgPhotoStyle,
      momentBgPhotoFilterClass,
    },
    desktopSlides,
    gallery,
    gift: {
      title: custom.gift_title || WEDDING_DATA.gift.title,
      subtitle: (() => {
        const resolved = resolveOptionalText(custom, 'gift_subtitle', WEDDING_DATA.gift.subtitle);
        return resolved === 'Tanda Kasih' ? '' : resolved;
      })(),
      description: resolveOptionalText(custom, 'gift_intro_text', WEDDING_DATA.gift.description),
      buttonLabel:
        !custom.gift_button_label || custom.gift_button_label === 'Kirim Tanda Kasih'
          ? 'Kirim Hadiah'
          : custom.gift_button_label,
      buttonCloseLabel:
        !custom.gift_button_close_label || custom.gift_button_close_label === 'Tutup Tanda Kasih'
          ? 'Tutup Hadiah'
          : custom.gift_button_close_label,
      transferTabLabel: custom.gift_transfer_tab_label || 'Transfer Bank',
      physicalTabLabel: custom.gift_physical_tab_label || 'Kirim Kado',
      accounts,
      physicalGift: {
        recipient: custom.physical_gift_title || WEDDING_DATA.gift.physicalGift.recipient,
        phone: custom.physical_gift_receiver || WEDDING_DATA.gift.physicalGift.phone,
        address: custom.physical_gift_address || WEDDING_DATA.gift.physicalGift.address,
      },
    },
    wishes: {
      title: custom.wishes_title || 'Ucapan & Doa',
      subtitle: custom.wishes_subtitle || 'Doa Restu untuk Mempelai',
      wallTitle: custom.wishes_wall_title || 'Komentar & Doa Tamu',
      buttonLabel: custom.wishes_button_label || 'Kirim Ucapan',
      emptyText:
        custom.wishes_empty_text ||
        `Belum ada ucapan yang tertulis. Jadilah yang pertama mengirimkan doa restu untuk ${coupleShortName}.`,
    },
    closingMessage: custom.closing_text || WEDDING_DATA.closingMessage,
    footerDateDisplay: heroDateDisplay,
    coverButtonText: custom.cover_button_text || 'Buka Undangan',
    coverGuestLabel: custom.cover_guest_label || 'Kepada Yth. Bapak/Ibu/Saudara/i',
    visibility: {
      show_countdown: visSaved.show_countdown !== false,
      show_gallery: visSaved.show_gallery !== false,
      show_amplop: visSaved.show_amplop !== false,
      show_gift_transfer: visSaved.show_gift_transfer !== false,
      show_gift_physical: visSaved.show_gift_physical !== false,
      show_rsvp: visSaved.show_rsvp !== false,
      show_desktop_slideshow: visSaved.show_desktop_slideshow !== false,
    },
  };
}
