export const SAMPLE_INVITATION = {
  id: 1,
  slug: 'kirana-arjuna',
  groom_name: 'Arjuna Pratama',
  groom_nickname: 'Arjuna',
  groom_parents: 'Bapak Hendra Wijaya & Ibu Ratna Sari',
  bride_name: 'Kirana Larasati',
  bride_nickname: 'Kirana',
  bride_parents: 'Bapak Suryo Kusumo & Ibu Dewi Anggraini',
  cover_photo_url: '/templates/minimal-monochrome/couple-dummy-lineart.jpg',
  opening_text:
    'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.',
  akad_date: '2027-02-14',
  akad_time: '08:00',
  akad_location: 'Masjid Al-Ikhlas Menteng',
  akad_address: 'Jl. Cilacap No. 1, Menteng, Kec. Menteng, Jakarta Pusat 10310',
  akad_map_url: 'https://maps.google.com/?q=Masjid+Al-Ikhlas+Menteng+Jakarta',
  resepsi_date: '2027-02-14',
  resepsi_time: '11:00',
  resepsi_location: 'The Hermitage Ballroom',
  resepsi_address: 'Jl. Cilacap No. 1, Menteng, Kec. Menteng, Jakarta Pusat, DKI Jakarta 10310',
  resepsi_map_url: 'https://maps.google.com/?q=The+Hermitage+Menteng+Jakarta',
  music_url: null,
  is_published: true,
  love_story_items: [
    {
      id: 1,
      item_date: '2022-03-15',
      title: 'Pertama Bertemu',
      story: 'Takdir mempertemukan kami dalam suasana sederhana yang menumbuhkan rasa saling mengagumi dan menghargai satu sama lain.',
    },
    {
      id: 2,
      item_date: '2025-08-20',
      title: 'Khitbah & Komitmen',
      story: 'Di hadapan kedua keluarga besar, kami mengikrarkan niat tulus untuk melangkah bersama membangun masa depan.',
    },
    {
      id: 3,
      item_date: '2027-02-14',
      title: 'Ikrar Suci Pernikahan',
      story: 'Dengan memohon ridha Allah SWT, kami menyatukan cinta dalam ikrar suci walimatul ‘urs yang penuh berkah.',
    },
  ],
  gallery_photos: [
    { id: 1, url: '/templates/minimal-monochrome/couple-dummy-lineart.jpg', caption: 'Momen Bahagia Bersama' },
    { id: 2, url: '/templates/minimal-monochrome/study_lineart.jpg', caption: 'Sketsa Cerita' },
    { id: 3, url: '/templates/minimal-monochrome/mosque_lineart.jpg', caption: 'Tempat Ibadah & Akad' },
  ],
  bank_accounts: [
    { id: 1, type: 'bank', bank_name: 'Bank Central Asia (BCA)', account_number: '0123456789', account_holder: 'Arjuna Pratama' },
    { id: 2, type: 'bank', bank_name: 'Bank Mandiri', account_number: '0987654321', account_holder: 'Kirana Larasati' },
  ],
  owner: null,
  template: null,
  created_at: new Date().toISOString(),
};

/**
 * Curated Template Metadata & Dummy Couples per Theme
 */
export const TEMPLATE_SHOWCASE_META = {
  'ivory-latte': {
    cleanName: 'Ivory & Latte Editorial',
    styleBadge: 'Ivory & Latte Editorial',
    coupleLabel: 'Nadia & Dimas',
    eventCity: 'Yogyakarta • MINGGU, 21 MARET 2027',
    description:
      'Desain undangan bernuansa Ivory & Latte editorial hangat dengan kaligrafi Alex Brush, transisi kertas sobek organik, galeri kolase parallax, RSVP modal, dan buku tamu interaktif.',
    dummyData: {
      slug: 'nadia-dimas',
      bride_name: 'Nadia Putri Maharani',
      bride_nickname: 'Nadia',
      bride_parents: 'Bapak Bambang Hartono & Ibu Sri Wahyuni',
      groom_name: 'Dimas Adityo Nugroho',
      groom_nickname: 'Dimas',
      groom_parents: 'Bapak Budi Santoso & Ibu Endang Lestari',
      cover_photo_url: '/templates/ivory-latte/assets/hero-hands.jpg',
      hero_image_url: '/templates/ivory-latte/assets/hero-hands.jpg',
      bride_photo_url: '/templates/ivory-latte/assets/gallery-1.jpg',
      groom_photo_url: '/templates/ivory-latte/assets/gallery-4.jpg',
      opening_text:
        "“Assalamu'alaikum Warahmatullahi Wabarakatuh.\nDengan memohon rahmat dan ridho Allah Subhanahuwa Ta'ala,\nkami bermaksud menyelenggarakan pernikahan putra-putri kami.”",
      akad_date: '2027-03-21',
      akad_time: '08:00',
      akad_location: 'Pendopo Agung Taman Sari',
      akad_address:
        'Jl. Taman Sari No. 18, Kraton, Kota Yogyakarta, DI Yogyakarta 55133',
      akad_map_url:
        'https://www.google.com/maps/search/?api=1&query=Taman+Sari+Kraton+Yogyakarta',
      resepsi_date: '2027-03-21',
      resepsi_time: '09:00',
      resepsi_location: 'Pendopo Agung Taman Sari',
      resepsi_address:
        'Jl. Taman Sari No. 18, Kraton, Kota Yogyakarta, DI Yogyakarta 55133',
      resepsi_map_url:
        'https://www.google.com/maps/search/?api=1&query=Taman+Sari+Kraton+Yogyakarta',
      music_url: '/templates/ivory-latte/audio/wedding-song.mp3',
      gallery_photos: [
        {
          id: 'moment-1',
          url: '/templates/ivory-latte/assets/gallery-wide.jpg',
          caption: 'Langkah bersama di tepi pantai',
        },
        {
          id: 'moment-2',
          url: '/templates/ivory-latte/assets/gallery-1.jpg',
          caption: 'Dalam balutan busana suci',
        },
        {
          id: 'moment-3',
          url: '/templates/ivory-latte/assets/gallery-2.jpg',
          caption: 'Tawa dan kebahagiaan',
        },
        {
          id: 'moment-4',
          url: '/templates/ivory-latte/assets/gallery-3.jpg',
          caption: 'Senyum ketulusan',
        },
        {
          id: 'moment-5',
          url: '/templates/ivory-latte/assets/gallery-4.jpg',
          caption: 'Menanti hari bahagia',
        },
        {
          id: 'moment-6',
          url: '/templates/ivory-latte/assets/gallery-5.jpg',
          caption: 'Ikrar suci selamanya',
        },
        {
          id: 'moment-7',
          url: '/templates/ivory-latte/assets/gallery-6.jpg',
          caption: 'Anggun dalam doa',
        },
      ],
      bank_accounts: [
        {
          id: 'bca',
          type: 'bank',
          bank_name: 'Bank BCA',
          account_number: '1122334455',
          account_holder: 'Nadia Putri Maharani',
        },
        {
          id: 'mandiri',
          type: 'bank',
          bank_name: 'Bank Mandiri',
          account_number: '5544332211',
          account_holder: 'Dimas Adityo Nugroho',
        },
      ],
      custom_texts: {
        hero_subtitle: 'THE WEDDING CELEBRATION OF',
        opening_bismillah: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
        opening_surah: 'QS. Ar-Rum: 21',
        couple_title: 'The Happy Couple',
        couple_intro_text:
          'Dengan penuh rasa syukur dan memohon ridha Allah SWT, kami mengharapkan berkah atas ikrar suci pernikahan kami berdua:',
        bride_parents_label: 'Putri Tercinta Dari',
        bride_quote:
          '“Doa di balik setiap doa tulus, selalu ada harapan untuk melangkah bersama dalam jalan kebaikan.”',
        bride_instagram: 'nadiamaharani.id',
        groom_parents_label: 'Putra Tercinta Dari',
        groom_quote:
          '“Memimpin dengan kasih, melindungi dengan kesabaran, dan mencintai dalam ketaatan pada-Nya.”',
        groom_instagram: 'dimasnugroho.id',
        event_title: 'The Celebration',
        akad_title: 'AKAD NIKAH',
        resepsi_title: 'RESEPSI',
        gift_title: 'WEDDING GIFT',
        gift_subtitle: 'Tanda Kasih',
        gift_intro_text:
          'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih, Anda dapat mengirimkan hadiah melalui:',
        physical_gift_title: 'Nadia & Dimas',
        physical_gift_receiver: '0812-0000-2222',
        physical_gift_address:
          'Jl. Taman Sari No. 18, Kraton, Kota Yogyakarta, DI Yogyakarta 55133',
        rsvp_title: 'ATTENDANCE',
        rsvp_lead: 'Mohon konfirmasi kehadiran Anda sebelum',
        rsvp_deadline: 'MINGGU, 21 MARET 2027',
        rsvp_button_label: 'KONFIRMASI KEHADIRAN',
        closing_text:
          'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.',
      },
    },
  },
  'monochrome-lineart': {
    cleanName: 'Atelier Line-Art',
    styleBadge: 'Putih Line-Art Monokrom',
    coupleLabel: 'Kirana & Arjuna',
    eventCity: 'Jakarta • 14 Feb 2027',
    description:
      'Desain putih line-art monokrom bergaya editorial dengan ilustrasi sketsa garis romantis, ornamen botani halus, serta versi cetak fisik siap pakai.',
    dummyData: {
      slug: 'kirana-arjuna',
      bride_name: 'Kirana Larasati',
      bride_nickname: 'Kirana',
      bride_parents: 'Bapak Suryo Kusumo & Ibu Dewi Anggraini',
      groom_name: 'Arjuna Pratama',
      groom_nickname: 'Arjuna',
      groom_parents: 'Bapak Hendra Wijaya & Ibu Ratna Sari',
      cover_photo_url: '/templates/minimal-monochrome/couple-dummy-lineart.jpg',
      hero_image_url: '/templates/minimal-monochrome/couple-dummy-lineart.jpg',
      akad_date: '2027-02-14',
      akad_time: '08:00',
      akad_location: 'Masjid Al-Ikhlas Menteng',
      akad_address: 'Jl. Cilacap No. 1, Menteng, Kec. Menteng, Jakarta Pusat 10310',
      akad_map_url: 'https://maps.google.com/?q=Masjid+Al-Ikhlas+Menteng+Jakarta',
      resepsi_date: '2027-02-14',
      resepsi_time: '11:00',
      resepsi_location: 'The Hermitage Ballroom',
      resepsi_address: 'Jl. Cilacap No. 1, Menteng, Kec. Menteng, Jakarta Pusat, DKI Jakarta 10310',
      resepsi_map_url: 'https://maps.google.com/?q=The+Hermitage+Menteng+Jakarta',
    },
  },
};

export function getDummyInvitationForTemplate(templateSlug) {
  const meta =
    TEMPLATE_SHOWCASE_META[templateSlug] ||
    (templateSlug === 'cahya-yusuf' ? TEMPLATE_SHOWCASE_META['ivory-latte'] : null) ||
    TEMPLATE_SHOWCASE_META['monochrome-lineart'];

  return {
    ...SAMPLE_INVITATION,
    ...meta.dummyData,
  };
}
