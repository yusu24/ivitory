import { useEffect, useState } from 'react';
import {
  Music,
  Plus,
  Trash2,
  Image as ImageIcon,
  SlidersHorizontal,
  Check,
  RotateCcw,
  Upload,
  Video,
  Share2,
} from 'lucide-react';
import {
  useUpdateInvitation,
  useUploadSlotPhoto,
  useDeleteSlotPhoto,
  useUploadMusic,
} from '../../../../hooks/useAdminInvitations';
import { useAddGalleryPhoto, useDeleteGalleryPhoto } from '../../../../hooks/useAdminChildResources';
import {
  VENUE_ILLUSTRATION_PRESETS,
  getTemplatePhotoSettingsDefaults,
  getTemplatePhotoSlotConfig,
  isIvoryLatteInvitation,
} from '../../../../templates/editorConfig';

const MONOCHROME_PHOTO_SLOTS = [
  {
    id: 'cover',
    label: '1. Foto Sampul & Footer',
    desc: 'Tampil di lingkaran pembuka (Cover Gate) dan bagian bawah (Footer).',
    urlKey: 'cover_photo_url',
    frameShape: 'rounded-full w-36 h-36',
  },
  {
    id: 'hero',
    label: '2. Foto / Ilustrasi Hero Utama',
    desc: 'Tampil di medali besar halaman utama (Hero). Jika kosong, otomatis memakai foto sampul/ilustrasi.',
    urlKey: 'hero_image_url',
    frameShape: 'rounded-full w-36 h-36',
  },
  {
    id: 'bride',
    label: '3. Foto Mempelai Wanita',
    desc: 'Tampil di bingkai lengkung kartu profil Mempelai Wanita.',
    urlKey: 'bride_photo_url',
    frameShape: 'rounded-t-full rounded-b-md w-32 h-40',
  },
  {
    id: 'groom',
    label: '4. Foto Mempelai Pria',
    desc: 'Tampil di bingkai lengkung kartu profil Mempelai Pria.',
    urlKey: 'groom_photo_url',
    frameShape: 'rounded-t-full rounded-b-md w-32 h-40',
  },
];

const IVORY_LATTE_PHOTO_SLOTS = [
  {
    id: 'hero',
    label: '1. Foto Utama (Hero)',
    desc: 'Tampil penuh layar di Halaman Utama (Hero) setelah sampul dibuka. Independen dari Foto Sampul.',
    urlKey: 'hero_image_url',
    frameShape: 'rounded-2xl w-32 h-48',
  },
  {
    id: 'cover',
    label: '2. Sampul & Slide PC (Foto/Video)',
    desc: 'Tampil di Sampul Pembuka (Cover) & sisi kiri Slide PC. Bisa pakai Foto atau 1 Video (MP4/WebM, maks 30MB).',
    urlKey: 'cover_photo_url',
    frameShape: 'rounded-2xl w-32 h-48',
  },
  {
    id: 'moment_bg',
    label: '3. Latar Belakang Moment (Album)',
    desc: 'Foto latar belakang atmosferik (parallax lembut) di belakang kolase galeri foto MOMENT.',
    urlKey: 'moment_bg_photo_url',
    frameShape: 'rounded-2xl w-44 h-32',
  },
  {
    id: 'venue_illustration',
    label: '4. Ilustrasi Gedung / Venue Acara',
    desc: 'Ilustrasi di atas jadwal pada seksi The Celebration. Bisa pilih preset (Masjid/Pendopo/Gerbang), upload gambar sendiri, atau disembunyikan.',
    urlKey: 'venue_illustration_url',
    frameShape: 'rounded-2xl w-48 h-32',
  },
  {
    id: 'floral_ornament',
    label: '5. Ornamen Bunga Kartu Mempelai',
    desc: 'Ornamen sudut pada kartu Mempelai Wanita & Pria. Bisa diganti gambar/kaligrafi sendiri atau diatur ukuran & transparansinya.',
    urlKey: 'floral_ornament_url',
    frameShape: 'rounded-2xl w-32 h-32',
  },
];

const MONOCHROME_FALLBACK_IMG = '/templates/minimal-monochrome/couple-dummy-lineart.jpg';
const IVORY_LATTE_FALLBACK_IMG = '/templates/ivory-latte/assets/hero-hands.jpg';
const IVORY_LATTE_MOMENT_BG_FALLBACK_IMG = '/templates/ivory-latte/assets/moment-bg.jpg';
const IVORY_LATTE_VENUE_FALLBACK_IMG = '/templates/ivory-latte/assets/venue-sketch.png';
const IVORY_LATTE_FLORAL_FALLBACK_IMG = '/templates/ivory-latte/assets/floral-ornament.png';

function buildPhotoSettingsState(invitation) {
  const isIvoryLatte = isIvoryLatteInvitation(invitation);
  if (isIvoryLatte) {
    return {
      hero: getTemplatePhotoSlotConfig(invitation, 'hero'),
      cover: getTemplatePhotoSlotConfig(invitation, 'cover'),
      moment_bg: getTemplatePhotoSlotConfig(invitation, 'moment_bg'),
      venue_illustration: getTemplatePhotoSlotConfig(invitation, 'venue_illustration'),
      floral_ornament: getTemplatePhotoSlotConfig(invitation, 'floral_ornament'),
    };
  }
  return {
    cover: getTemplatePhotoSlotConfig(invitation, 'cover'),
    hero: getTemplatePhotoSlotConfig(invitation, 'hero'),
    bride: getTemplatePhotoSlotConfig(invitation, 'bride'),
    groom: getTemplatePhotoSlotConfig(invitation, 'groom'),
  };
}

export default function GaleriSubTab({ invitation, showToast }) {
  const updateInvitation = useUpdateInvitation(invitation.id);
  const uploadSlotPhoto = useUploadSlotPhoto(invitation.id);
  const deleteSlotPhoto = useDeleteSlotPhoto(invitation.id);
  const uploadMusic = useUploadMusic(invitation.id);
  const addGalleryPhoto = useAddGalleryPhoto(invitation.id);
  const deleteGalleryPhoto = useDeleteGalleryPhoto(invitation.id);

  const isIvoryLatte = isIvoryLatteInvitation(invitation);
  const photoSlots = isIvoryLatte ? IVORY_LATTE_PHOTO_SLOTS : MONOCHROME_PHOTO_SLOTS;

  const [activeSlot, setActiveSlot] = useState(isIvoryLatte ? 'hero' : 'cover');
  const [caption, setCaption] = useState('');
  const [photoSettings, setPhotoSettings] = useState(() => buildPhotoSettingsState(invitation));
  const [venuePreset, setVenuePreset] = useState(
    () => invitation?.custom_texts?.venue_illustration_preset || 'default'
  );

  useEffect(() => {
    setPhotoSettings(buildPhotoSettingsState(invitation));
    setVenuePreset(invitation?.custom_texts?.venue_illustration_preset || 'default');
    setActiveSlot((prev) => {
      const validIds = (isIvoryLatte ? IVORY_LATTE_PHOTO_SLOTS : MONOCHROME_PHOTO_SLOTS).map((s) => s.id);
      return validIds.includes(prev) ? prev : validIds[0];
    });
  }, [invitation, isIvoryLatte]);

  const defaultsMap = getTemplatePhotoSettingsDefaults(invitation);
  const currentSlotMeta = photoSlots.find((s) => s.id === activeSlot) || photoSlots[0];
  const currentCfg = photoSettings[currentSlotMeta.id] || defaultsMap[currentSlotMeta.id] || defaultsMap.cover;

  const getSlotPreviewUrl = (slotId) => {
    if (isIvoryLatte) {
      if (slotId === 'moment_bg') {
        return invitation.moment_bg_photo_url || IVORY_LATTE_MOMENT_BG_FALLBACK_IMG;
      }
      if (slotId === 'venue_illustration') {
        return invitation.venue_illustration_url || IVORY_LATTE_VENUE_FALLBACK_IMG;
      }
      if (slotId === 'floral_ornament') {
        return invitation.floral_ornament_url || IVORY_LATTE_FLORAL_FALLBACK_IMG;
      }
      if (slotId === 'hero') {
        return invitation.hero_image_url || IVORY_LATTE_FALLBACK_IMG;
      }
      return invitation.cover_photo_url || IVORY_LATTE_FALLBACK_IMG;
    }

    if (slotId === 'cover') {
      return invitation.cover_photo_url || MONOCHROME_FALLBACK_IMG;
    }
    if (slotId === 'hero') {
      return invitation.hero_image_url || invitation.cover_photo_url || MONOCHROME_FALLBACK_IMG;
    }
    if (slotId === 'bride') {
      return invitation.bride_photo_url || invitation.cover_photo_url || MONOCHROME_FALLBACK_IMG;
    }
    return invitation.groom_photo_url || invitation.cover_photo_url || MONOCHROME_FALLBACK_IMG;
  };

  const updateSlotField = (field, value) => {
    const slotKey = currentSlotMeta.id;
    setPhotoSettings((prev) => ({
      ...prev,
      [slotKey]: {
        ...prev[slotKey],
        [field]: value,
      },
    }));
  };

  const handleResetSlot = () => {
    const slotKey = currentSlotMeta.id;
    const def = defaultsMap[slotKey] || defaultsMap.hero || defaultsMap.cover;
    setPhotoSettings((prev) => ({
      ...prev,
      [slotKey]: { ...def },
    }));
    if (slotKey === 'venue_illustration') {
      setVenuePreset('default');
    }
    showToast('Posisi & tampilan dikembalikan ke default. Klik Simpan untuk menerapkan.');
  };

  const handleSavePhotoSettings = async () => {
    const cleanSettings = {
      ...(invitation.photo_settings && typeof invitation.photo_settings === 'object'
        ? invitation.photo_settings
        : {}),
    };
    const slotKeys = isIvoryLatte
      ? ['hero', 'cover', 'moment_bg', 'venue_illustration', 'floral_ornament']
      : ['cover', 'hero', 'bride', 'groom'];
    for (const slot of slotKeys) {
      const s = photoSettings[slot];
      if (!s) continue;
      cleanSettings[slot] = {
        scale: Number(s.scale ?? 100),
        x: Number(s.x ?? 50),
        y: Number(s.y ?? 50),
        ...(s.opacity !== undefined ? { opacity: Number(s.opacity) } : {}),
        fit: s.fit || 'cover',
        grayscale: Boolean(s.grayscale),
      };
    }

    await updateInvitation.mutateAsync({
      slug: invitation.slug,
      template_id: invitation.template_id ?? invitation.template?.id ?? 1,
      groom_name: invitation.groom_name,
      groom_nickname: invitation.groom_nickname ?? '',
      groom_parents: invitation.groom_parents ?? '',
      bride_name: invitation.bride_name,
      bride_nickname: invitation.bride_nickname ?? '',
      bride_parents: invitation.bride_parents ?? '',
      opening_text: invitation.opening_text ?? '',
      photo_settings: cleanSettings,
      ...(isIvoryLatte
        ? {
            custom_texts: {
              venue_illustration_preset: venuePreset || 'default',
            },
          }
        : {}),
      akad_date: invitation.akad_date,
      akad_time: invitation.akad_time?.slice(0, 5) || '08:00',
      akad_location: invitation.akad_location,
      akad_address: invitation.akad_address ?? '',
      akad_map_url: invitation.akad_map_url ?? '',
      resepsi_date: invitation.resepsi_date ?? '',
      resepsi_time: invitation.resepsi_time?.slice(0, 5) || '',
      resepsi_location: invitation.resepsi_location ?? '',
      resepsi_address: invitation.resepsi_address ?? '',
      resepsi_map_url: invitation.resepsi_map_url ?? '',
      is_published: invitation.is_published ?? false,
    });
    showToast('Pengaturan posisi & tampilan foto berhasil disimpan!');
  };

  const handleSlotFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await uploadSlotPhoto.mutateAsync({ slot: currentSlotMeta.id, file });
      if (currentSlotMeta.id === 'venue_illustration' && venuePreset !== 'default') {
        setVenuePreset('default');
        await updateInvitation.mutateAsync({
          slug: invitation.slug,
          template_id: invitation.template_id ?? invitation.template?.id ?? 1,
          groom_name: invitation.groom_name,
          groom_nickname: invitation.groom_nickname ?? '',
          groom_parents: invitation.groom_parents ?? '',
          bride_name: invitation.bride_name,
          bride_nickname: invitation.bride_nickname ?? '',
          bride_parents: invitation.bride_parents ?? '',
          custom_texts: { venue_illustration_preset: 'default' },
        });
      }
      showToast(`${currentSlotMeta.label} berhasil diunggah!`);
    } catch (err) {
      showToast(err?.response?.data?.message || 'Gagal mengunggah foto. Periksa ukuran/format file.');
    }
    e.target.value = '';
  };

  const handleCoverVideoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 30 * 1024 * 1024) {
      showToast('Ukuran video maksimal 30MB.');
      e.target.value = '';
      return;
    }
    try {
      await uploadSlotPhoto.mutateAsync({ slot: 'cover_video', file });
      showToast('Video Sampul & Slide PC (1 video) berhasil diunggah!');
    } catch (err) {
      showToast(
        err?.response?.data?.message ||
          'Gagal mengunggah video. Gunakan format MP4/WebM dengan ukuran maks 30MB.'
      );
    }
    e.target.value = '';
  };

  const handleCoverVideoDelete = async () => {
    if (confirm('Hapus video sampul & kembali gunakan foto?')) {
      await deleteSlotPhoto.mutateAsync('cover_video');
      showToast('Video sampul dihapus. Kembali memakai foto.');
    }
  };

  const handleSlotDelete = async () => {
    if (confirm(`Kembalikan ${currentSlotMeta.label} ke foto bawaan tema?`)) {
      await deleteSlotPhoto.mutateAsync(currentSlotMeta.id);
      showToast('Foto dikembalikan ke bawaan tema.');
    }
  };

  const handleMusic = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadMusic.mutateAsync(file);
    showToast('Musik latar berhasil diunggah!');
  };

  const handleAddPhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await addGalleryPhoto.mutateAsync({ file, caption: caption || undefined });
    setCaption('');
    showToast('Foto galeri berhasil ditambahkan!');
    e.target.value = '';
  };

  const handleDeletePhoto = (id) => {
    if (confirm('Hapus foto ini dari galeri?')) {
      deleteGalleryPhoto.mutate(id);
      showToast('Foto galeri dihapus.');
    }
  };

  const hasCustomSlotFile = Boolean(invitation[currentSlotMeta.urlKey]);
  const isCoverSlotWithVideo =
    isIvoryLatte && currentSlotMeta.id === 'cover' && Boolean(invitation.cover_video_url);

  const resolvedSharePreviewUrl =
    invitation.share_thumbnail_url ||
    invitation.cover_photo_url ||
    invitation.hero_image_url ||
    invitation.bride_photo_url ||
    invitation.groom_photo_url ||
    invitation.gallery_photos?.[0]?.url ||
    null;

  const sharePreviewSourceLabel = invitation.share_thumbnail_url
    ? 'Foto Khusus Preview Link WA'
    : invitation.cover_photo_url
      ? 'Otomatis dari Foto Sampul'
      : invitation.hero_image_url
        ? 'Otomatis dari Foto Utama (Hero)'
        : invitation.bride_photo_url
          ? 'Otomatis dari Foto Mempelai Wanita'
          : invitation.groom_photo_url
            ? 'Otomatis dari Foto Mempelai Pria'
            : invitation.gallery_photos?.[0]?.url
              ? 'Otomatis dari Foto Galeri Pertama'
              : 'Belum ada foto (masih pakai ikon default)';

  const handleShareThumbUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await uploadSlotPhoto.mutateAsync({ slot: 'share_thumbnail', file });
      showToast('Foto preview link WhatsApp berhasil diperbarui!');
    } catch (err) {
      showToast(
        err?.response?.data?.message || 'Gagal mengunggah foto preview WhatsApp.'
      );
    }
    e.target.value = '';
  };

  const handleShareThumbDelete = async () => {
    if (
      confirm(
        'Hapus foto khusus link WhatsApp dan kembali otomatis memakai Foto Sampul/Hero/Galeri?'
      )
    ) {
      await deleteSlotPhoto.mutateAsync('share_thumbnail');
      showToast('Foto preview link WhatsApp dikembalikan ke mode otomatis.');
    }
  };

  return (
    <div className="space-y-6 text-xs">
      {/* ================= 1. UPLOAD & ADJUST FOTO UTAMA ================= */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-purple-600" />
              <span>
                {isIvoryLatte
                  ? 'Upload & Adjust Fokus Foto Utama (Ivory & Latte)'
                  : 'Upload & Adjust Posisi / Zoom Foto Utama'}
              </span>
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {isIvoryLatte
                ? 'Tema Ivory & Latte menampilkan profil mempelai tanpa foto (Stationery Editorial). Kelola Foto Sampul & Hero utama di sini.'
                : 'Pilih bagian foto di bawah ini untuk mengganti gambar dan mengatur Zoom, Geser Kiri-Kanan (X), serta Atas-Bawah (Y).'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSavePhotoSettings}
            disabled={updateInvitation.isPending}
            className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-semibold shadow-md shadow-emerald-600/20 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Check className="w-4 h-4" />
            <span>{updateInvitation.isPending ? 'Menyimpan...' : 'Simpan Pengaturan Foto'}</span>
          </button>
        </div>

        {/* Slot Selector Tabs */}
        <div className={`grid grid-cols-1 ${isIvoryLatte ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-4'} gap-2`}>
          {photoSlots.map((slot) => (
            <button
              key={slot.id}
              type="button"
              onClick={() => setActiveSlot(slot.id)}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                currentSlotMeta.id === slot.id
                  ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
              }`}
            >
              <span className="block font-semibold text-[11px] truncate">{slot.label}</span>
              <span
                className={`block text-[10px] mt-0.5 ${
                  currentSlotMeta.id === slot.id ? 'text-purple-100' : 'text-slate-400'
                }`}
              >
                {isIvoryLatte && slot.id === 'cover' && invitation.cover_video_url
                  ? '✓ Video Kustom (1 Video)'
                  : invitation[slot.urlKey]
                    ? '✓ Foto Kustom'
                    : 'Foto Bawaan Tema'}
              </span>
            </button>
          ))}
        </div>

        {/* Active Slot Editor & Live Frame Preview */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-white border border-slate-200 rounded-2xl p-4">
          {/* Live Frame Preview (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-center justify-center p-4 bg-slate-50 border border-dashed border-slate-300 rounded-2xl">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Pratinjau Bingkai ({currentSlotMeta.label})
            </span>

            <div
              className={`relative overflow-hidden border-2 ${
                isIvoryLatte ? 'border-[#B69378]' : 'border-zinc-900'
              } bg-white shadow-lg ${currentSlotMeta.frameShape}`}
            >
              {isCoverSlotWithVideo ? (
                <video
                  src={invitation.cover_video_url}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  style={{
                    objectFit: 'cover',
                    objectPosition: `${currentCfg.x}% ${currentCfg.y}%`,
                  }}
                  className={`w-full h-full ${
                    currentCfg.grayscale ? 'filter grayscale contrast-115' : ''
                  }`}
                />
              ) : isIvoryLatte &&
                currentSlotMeta.id === 'venue_illustration' &&
                venuePreset !== 'default' ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-[#FAF7F2]">
                  <span className="text-[11px] font-semibold text-[#5C3D28]">
                    {VENUE_ILLUSTRATION_PRESETS.find((p) => p.id === venuePreset)?.label ||
                      venuePreset}
                  </span>
                  <span className="text-[10px] text-[#736156] mt-1 leading-tight">
                    {venuePreset === 'none'
                      ? 'Ilustrasi disembunyikan'
                      : 'Siluet arsitektur otomatis mengikuti warna tema aktif'}
                  </span>
                </div>
              ) : (
                <img
                  src={getSlotPreviewUrl(currentSlotMeta.id)}
                  alt={currentSlotMeta.label}
                  style={
                    isIvoryLatte
                      ? currentSlotMeta.id === 'venue_illustration' ||
                        currentSlotMeta.id === 'floral_ornament'
                        ? {
                            objectFit: 'contain',
                            objectPosition: `${currentCfg.x}% ${currentCfg.y}%`,
                            opacity: Number(currentCfg.opacity ?? 90) / 100,
                            transform: `scale(${Number(currentCfg.scale ?? 100) / 100})`,
                          }
                        : {
                            objectFit: 'cover',
                            objectPosition: `${currentCfg.x}% ${currentCfg.y}%`,
                          }
                      : {
                          objectFit: currentCfg.fit,
                          objectPosition: `${currentCfg.x}% ${currentCfg.y}%`,
                          transform: `scale(${currentCfg.scale / 100})`,
                          transformOrigin: `${currentCfg.x}% ${currentCfg.y}%`,
                        }
                  }
                  className={`w-full h-full transition-all duration-150 ${
                    currentCfg.grayscale ? 'filter grayscale contrast-115' : ''
                  }`}
                />
              )}
            </div>

            <p className="text-[10px] text-slate-500 text-center mt-3 max-w-[240px]">
              {currentSlotMeta.desc}
            </p>

            {/* Upload / Reset Media File Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-3 w-full">
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold cursor-pointer shadow-xs">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadSlotPhoto.isPending ? 'Mengunggah...' : 'Ganti Foto Ini'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSlotFileUpload}
                  className="hidden"
                />
              </label>

              {isIvoryLatte && currentSlotMeta.id === 'cover' && (
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-semibold cursor-pointer shadow-xs">
                  <Video className="w-3.5 h-3.5" />
                  <span>
                    {uploadSlotPhoto.isPending
                      ? 'Mengunggah...'
                      : invitation.cover_video_url
                        ? 'Ganti Video (1)'
                        : 'Upload 1 Video'}
                  </span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    onChange={handleCoverVideoUpload}
                    className="hidden"
                  />
                </label>
              )}

              {isCoverSlotWithVideo && (
                <button
                  type="button"
                  onClick={handleCoverVideoDelete}
                  className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl font-semibold cursor-pointer"
                >
                  Hapus Video
                </button>
              )}

              {hasCustomSlotFile && (
                <button
                  type="button"
                  onClick={handleSlotDelete}
                  className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl font-semibold cursor-pointer"
                >
                  Pakai Bawaan Tema
                </button>
              )}
            </div>
          </div>

          {/* Sliders for Zoom, X, Y, Fit, Grayscale (7 cols) */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-700">
                Pengaturan Fokus &amp; Warna ({currentSlotMeta.label})
              </span>
              <button
                type="button"
                onClick={handleResetSlot}
                className="text-[11px] text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Posisi</span>
              </button>
            </div>

            {isIvoryLatte && currentSlotMeta.id === 'venue_illustration' && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
                <label className="block text-[11px] font-semibold text-slate-700">
                  Pilih Preset Ilustrasi Lokasi (Seksi Celebration)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {VENUE_ILLUSTRATION_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setVenuePreset(preset.id)}
                      className={`p-2 rounded-lg border text-left transition-all cursor-pointer ${
                        venuePreset === preset.id
                          ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      <span className="block text-[11px] font-semibold truncate">
                        {preset.label}
                      </span>
                      <span
                        className={`block text-[10px] leading-tight mt-0.5 ${
                          venuePreset === preset.id ? 'text-purple-100' : 'text-slate-400'
                        }`}
                      >
                        {preset.desc}
                      </span>
                    </button>
                  ))}
                </div>
                {invitation.venue_illustration_url && venuePreset !== 'default' && (
                  <p className="text-[10.5px] text-amber-700">
                    Catatan: Pilih &ldquo;Gedung Bawaan&rdquo; atau unggah ulang gambar jika ingin menampilkan gambar ilustrasi kustom Anda.
                  </p>
                )}
              </div>
            )}

            {(!isIvoryLatte ||
              currentSlotMeta.id === 'venue_illustration' ||
              currentSlotMeta.id === 'floral_ornament') && (
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-600 font-medium">
                    {isIvoryLatte ? 'Ukuran / Skala Ilustrasi' : 'Perbesar / Perkecil (Zoom)'}
                  </span>
                  <span className="font-semibold text-purple-600">{currentCfg.scale}%</span>
                </div>
                <input
                  type="range"
                  min={isIvoryLatte ? '40' : '50'}
                  max={isIvoryLatte ? '140' : '220'}
                  step="1"
                  value={currentCfg.scale}
                  onChange={(e) => updateSlotField('scale', Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
            )}

            {isIvoryLatte &&
              (currentSlotMeta.id === 'venue_illustration' ||
                currentSlotMeta.id === 'floral_ornament') && (
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-600 font-medium">Ketebalan / Transparansi (Opacity)</span>
                    <span className="font-semibold text-purple-600">
                      {currentCfg.opacity ?? 90}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="100"
                    step="1"
                    value={currentCfg.opacity ?? 90}
                    onChange={(e) => updateSlotField('opacity', Number(e.target.value))}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                </div>
              )}

            {/* Horizontal X Slider */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-600 font-medium">Geser Kiri ↔ Kanan (Fokus X)</span>
                <span className="font-semibold text-purple-600">{currentCfg.x}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={currentCfg.x}
                onChange={(e) => updateSlotField('x', Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            {/* Vertical Y Slider */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-600 font-medium">Geser Atas ↕ Bawah (Fokus Y)</span>
                <span className="font-semibold text-purple-600">{currentCfg.y}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={currentCfg.y}
                onChange={(e) => updateSlotField('y', Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            {/* Fit Mode & Grayscale Filter */}
            <div className={`grid grid-cols-1 ${!isIvoryLatte ? 'sm:grid-cols-2' : ''} gap-3 pt-1`}>
              {!isIvoryLatte && (
                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Mode Pas Bingkai</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { key: 'cover', label: 'Penuh (Cover)' },
                      { key: 'contain', label: 'Utuh (Contain)' },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => updateSlotField('fit', opt.key)}
                        className={`py-1.5 px-2 rounded-lg border font-semibold text-[11px] cursor-pointer ${
                          currentCfg.fit === opt.key
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-600 border-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Efek Warna Foto</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { key: false, label: 'Warna Asli' },
                    { key: true, label: 'Hitam Putih' },
                  ].map((opt) => (
                    <button
                      key={String(opt.key)}
                      type="button"
                      onClick={() => updateSlotField('grayscale', opt.key)}
                      className={`py-1.5 px-2 rounded-lg border font-semibold text-[11px] cursor-pointer ${
                        Boolean(currentCfg.grayscale) === opt.key
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 1B. FOTO PREVIEW LINK WHATSAPP (SHARE THUMBNAIL) ================= */}
      <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
              <Share2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Foto Preview Link WhatsApp (Saat Undangan Dikirim ke Tamu)</span>
            </h4>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Mengganti logo Ivitory pada kartu pratinjau link WhatsApp menjadi foto pasangan/acara Anda. Secara otomatis memakai Foto Sampul/Hero/Galeri Anda, atau unggah foto khusus di sini.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold cursor-pointer shadow-xs">
              <Upload className="w-3.5 h-3.5" />
              <span>
                {uploadSlotPhoto.isPending
                  ? 'Mengunggah...'
                  : invitation.share_thumbnail_url
                    ? 'Ganti Foto Link WA'
                    : 'Upload Foto Khusus Link WA'}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleShareThumbUpload}
                className="hidden"
              />
            </label>

            {invitation.share_thumbnail_url && (
              <button
                type="button"
                onClick={handleShareThumbDelete}
                className="px-3 py-2 bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 rounded-xl font-semibold cursor-pointer"
              >
                Pakai Otomatis
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Mockup WhatsApp Link Preview Card */}
          <div className="md:col-span-6 bg-[#0B141A] rounded-2xl p-3 text-white shadow-sm">
            <div className="bg-[#1F2C34] rounded-xl overflow-hidden border border-white/10">
              {resolvedSharePreviewUrl ? (
                <img
                  src={resolvedSharePreviewUrl}
                  alt="Preview Link WhatsApp"
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div className="w-full h-32 bg-slate-800 flex flex-col items-center justify-center text-slate-400 text-[11px] px-4 text-center">
                  <ImageIcon className="w-6 h-6 mb-1 opacity-60" />
                  <span>Belum ada foto diunggah — akan tampil ikon default</span>
                </div>
              )}
              <div className="p-2.5 space-y-0.5 bg-[#19242B]">
                <p className="text-xs font-semibold text-white truncate">
                  Undangan{' '}
                  {invitation.bride_nickname || invitation.bride_name || 'Mempelai Wanita'} &amp;{' '}
                  {invitation.groom_nickname || invitation.groom_name || 'Mempelai Pria'}
                </p>
                <p className="text-[10.5px] text-slate-300 truncate">
                  Kepada Yth. Nama Tamu • Informasi &amp; Konfirmasi Kehadiran
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  {typeof window !== 'undefined' ? window.location.host : 'ivitory'}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 space-y-2 text-[11px] text-slate-600 bg-white border border-emerald-200/80 rounded-xl p-3.5">
            <p className="font-semibold text-slate-800">
              Sumber Foto Aktif:{' '}
              <span className="text-emerald-700">{sharePreviewSourceLabel}</span>
            </p>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              <li>
                Jika Anda sudah mengunggah <strong>Foto Sampul / Hero / Galeri</strong>, gambar pratinjau WhatsApp otomatis memakai foto tersebut.
              </li>
              <li>
                Pakai tombol <strong>Upload Foto Khusus Link WA</strong> jika ingin menampilkan foto khusus di chat WhatsApp tanpa mengubah tampilan halaman undangan (disarankan rasio persegi atau landscape, maks. 6MB).
              </li>
              <li>
                <em>Catatan WhatsApp:</em> WhatsApp men-cache preview link yang pernah dikirim. Untuk melihat hasil terbaru di chat, coba tambahkan <code>?to=Nama+Baru</code> di ujung link atau hapus cache chat.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ================= 2. MUSIK LATAR ================= */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
        <label className="font-semibold text-slate-700 flex items-center gap-1.5">
          <Music className="w-3.5 h-3.5 text-purple-500" />
          Musik Latar Undangan (MP3 / WAV / OGG)
        </label>
        {invitation.music_url && (
          <audio controls src={invitation.music_url} className="w-full mb-2 h-10" />
        )}
        <input
          type="file"
          accept="audio/*"
          onChange={handleMusic}
          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-purple-600 file:text-white file:px-3 file:py-1 file:text-xs cursor-pointer"
        />
      </div>

      {/* ================= 3. GALERI FOTO KENANGAN ================= */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
        <div>
          <label className="font-semibold text-slate-700 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-purple-500" />
            Album Galeri Foto Kenangan ({invitation.gallery_photos?.length || 0} Foto)
          </label>
          {isIvoryLatte && (
            <p className="text-[11px] text-slate-500 mt-1">
              Pada tema Ivory &amp; Latte, foto pertama tampil sebagai foto lebar utama (Moment) dan foto berikutnya disusun dalam kolase editorial 2 kolom. Foto-foto ini juga otomatis diputar bergantian (slide) pada latar layar besar di tampilan PC (maks. 8 foto, ringan karena hanya dimuat di layar desktop).
            </p>
          )}
        </div>

        {invitation.gallery_photos?.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
            {invitation.gallery_photos.map((photo) => (
              <div key={photo.id} className="relative group bg-white p-1.5 rounded-xl border border-slate-200">
                <img
                  src={photo.url}
                  alt={photo.caption ?? ''}
                  className="w-full h-28 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => handleDeletePhoto(photo.id)}
                  className="absolute top-2.5 right-2.5 p-1.5 bg-rose-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
                {photo.caption && (
                  <p className="mt-1.5 text-[10px] text-slate-600 truncate px-1">{photo.caption}</p>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-3 space-y-2">
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Ketik judul / keterangan foto galeri (opsional)..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
          <label className="flex items-center justify-center gap-2 px-3 py-2.5 bg-purple-50 border border-purple-200 hover:bg-purple-100 text-purple-700 rounded-xl font-semibold cursor-pointer transition-colors">
            <Plus className="w-4 h-4" />
            <span>{addGalleryPhoto.isPending ? 'Mengunggah Foto...' : 'Tambah Foto ke Galeri'}</span>
            <input type="file" accept="image/*" onChange={handleAddPhoto} className="hidden" />
          </label>
        </div>
      </div>
    </div>
  );
}
