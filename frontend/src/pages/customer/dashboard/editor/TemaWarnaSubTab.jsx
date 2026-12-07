import { useEffect, useMemo, useState } from 'react';
import { Check, Palette, RotateCcw, Sparkles, Sliders, Type } from 'lucide-react';
import { useUpdateInvitation } from '../../../../hooks/useAdminInvitations';
import { getTemplateTexts } from '../../../../templates/editorConfig';
import {
  COUPLE_CARD_STYLES,
  DEFAULT_THEME_SETTINGS,
  FONT_PAIRING_PRESETS,
  FONT_SANS_OPTIONS,
  FONT_SCRIPT_OPTIONS,
  FONT_SERIF_OPTIONS,
  IVORY_LATTE_THEME_PRESETS,
  SECTION_BG_MODES,
  buildCosineTransition,
  getThemeSettings,
  resolveIvoryLatteTheme,
} from '../../../../templates/ivory-latte/themeConfig';

const CUSTOM_COLOR_FIELDS = [
  {
    key: 'primaryBg',
    label: 'Latar Pembuka, Countdown & Ucapan',
    placeholder: '#FAF7F2',
  },
  {
    key: 'coupleSectionBg',
    label: 'Latar Seksi Mempelai',
    placeholder: '#FAF7F2 / #382317',
  },
  {
    key: 'coupleCardBg',
    label: 'Warna Kartu / Batch Mempelai',
    placeholder: '#3E271A',
  },
  {
    key: 'secondaryBg',
    label: 'Latar Seksi Celebration, Moment & Gift',
    placeholder: '#F4ECE2 / #362217',
  },
  {
    key: 'accent',
    label: 'Warna Tombol & Aksen Utama',
    placeholder: '#8B644B',
  },
];

export default function TemaWarnaSubTab({ invitation, showToast }) {
  const updateInvitation = useUpdateInvitation(invitation.id);
  const [settings, setSettings] = useState(() => getThemeSettings(invitation));
  const [showCustomColors, setShowCustomColors] = useState(() => {
    const initial = getThemeSettings(invitation);
    return Object.values(initial.custom_colors || {}).some((v) => Boolean(v && v.trim()));
  });

  useEffect(() => {
    const next = getThemeSettings(invitation);
    setSettings(next);
  }, [invitation]);

  const previewTheme = useMemo(
    () =>
      resolveIvoryLatteTheme({
        ...invitation,
        custom_texts: {
          ...(invitation?.custom_texts || {}),
          theme_settings: settings,
        },
      }),
    [invitation, settings]
  );

  const handleSelectPreset = (presetId) => {
    setSettings((prev) => ({
      ...prev,
      preset: presetId,
      // Keep couple_card_style / section_bg_mode synced to preset default for predictable one-click switching
      couple_card_style: 'theme',
      section_bg_mode: 'theme',
      custom_colors: { ...DEFAULT_THEME_SETTINGS.custom_colors },
    }));
  };

  const handleCustomColorChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      custom_colors: {
        ...(prev.custom_colors || {}),
        [key]: value,
      },
    }));
  };

  const handleSelectFontPairing = (pairing) => {
    setSettings((prev) => ({
      ...prev,
      font_pairing: pairing.id,
      fonts: { ...pairing.fonts },
    }));
  };

  const handleSelectRoleFont = (role, cssValue) => {
    setSettings((prev) => ({
      ...prev,
      font_pairing: 'custom',
      fonts: {
        ...(prev.fonts || DEFAULT_THEME_SETTINGS.fonts),
        [role]: cssValue,
      },
    }));
  };

  const handleReset = () => {
    setSettings({
      ...DEFAULT_THEME_SETTINGS,
      fonts: { ...DEFAULT_THEME_SETTINGS.fonts },
      custom_colors: { ...DEFAULT_THEME_SETTINGS.custom_colors },
    });
    setShowCustomColors(false);
    showToast('Tema warna & font dikembalikan ke Ivory & Latte klasik. Klik Simpan untuk menerapkan.');
  };

  const handleSave = async () => {
    const existingTexts = getTemplateTexts(invitation);
    await updateInvitation.mutateAsync({
      slug: invitation.slug,
      template_id: invitation.template_id ?? invitation.template?.id ?? 1,
      groom_name: invitation.groom_name,
      groom_nickname: invitation.groom_nickname ?? '',
      groom_parents: invitation.groom_parents ?? '',
      bride_name: invitation.bride_name,
      bride_nickname: invitation.bride_nickname ?? '',
      bride_parents: invitation.bride_parents ?? '',
      opening_text: invitation.opening_text ?? existingTexts.opening_text,
      custom_texts: {
        theme_settings: settings,
      },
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
      photo_settings: invitation.photo_settings ?? {},
    });
    showToast('Tema warna & transisi undangan berhasil disimpan!');
  };

  const flowSections = [
    { label: 'Pembuka', bg: previewTheme.sections.opening.bg, text: previewTheme.sections.opening.heading },
    { label: 'Mempelai', bg: previewTheme.sections.couple.bg, text: previewTheme.sections.couple.heading },
    { label: 'Countdown', bg: previewTheme.sections.countdown.bg, text: previewTheme.sections.countdown.heading },
    { label: 'Celebration', bg: previewTheme.sections.celebration.bg, text: previewTheme.sections.celebration.heading },
    { label: 'Moment', bg: previewTheme.sections.moment.bg, text: previewTheme.sections.moment.heading },
    { label: 'RSVP', bg: previewTheme.sections.attendance.bg, text: previewTheme.sections.attendance.heading },
    { label: 'Gift', bg: previewTheme.sections.gift.bg, text: previewTheme.sections.gift.heading },
    { label: 'Ucapan', bg: previewTheme.sections.wishes.bg, text: previewTheme.sections.wishes.heading },
  ];

  return (
    <div className="space-y-5 text-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
            <Palette className="w-4 h-4 text-purple-500" />
            Pilihan Tema Warna &amp; Transisi Seksi
          </h4>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Pilih palet warna siap pakai atau padukan kartu mempelai &amp; latar belakang coklat tua. Semua transisi antar seksi otomatis disesuaikan agar tetap mulus.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Klasik</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={updateInvitation.isPending}
            className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-semibold shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all disabled:opacity-50 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>{updateInvitation.isPending ? 'Menyimpan...' : 'Simpan Tema Warna'}</span>
          </button>
        </div>
      </div>

      {/* 1. Curated Color Theme Presets */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <h5 className="font-semibold text-purple-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          1. Pilihan Palet Tema Utama
        </h5>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {IVORY_LATTE_THEME_PRESETS.map((preset) => {
            const active = settings.preset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-semibold text-xs">{preset.name}</span>
                  <div className="flex items-center -space-x-1 shrink-0">
                    {preset.swatches.map((hex, i) => (
                      <span
                        key={`${preset.id}-${i}`}
                        className="w-4 h-4 rounded-full border border-white/80 shadow-xs"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
                <p
                  className={`text-[11px] leading-relaxed ${
                    active ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Couple Card ("Batch Mempelai") Style & Section Background Mode */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5">
          <h5 className="font-semibold text-amber-700 uppercase tracking-wider text-[11px]">
            2. Gaya Kartu &amp; Badge Mempelai
          </h5>
          <div className="space-y-2">
            {COUPLE_CARD_STYLES.map((opt) => {
              const active = settings.couple_card_style === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setSettings((prev) => ({ ...prev, couple_card_style: opt.id }))
                  }
                  className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#3E271A] text-[#FAF7F2] border-[#3E271A] shadow-xs'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  <p className="font-semibold text-[11.5px]">{opt.label}</p>
                  <p
                    className={`text-[10.5px] mt-0.5 leading-snug ${
                      active ? 'text-[#E8D7C3]' : 'text-slate-500'
                    }`}
                  >
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5">
          <h5 className="font-semibold text-indigo-600 uppercase tracking-wider text-[11px]">
            3. Pola Background Antar Seksi
          </h5>
          <div className="space-y-2">
            {SECTION_BG_MODES.map((opt) => {
              const active = settings.section_bg_mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setSettings((prev) => ({ ...prev, section_bg_mode: opt.id }))
                  }
                  className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  <p className="font-semibold text-[11.5px]">{opt.label}</p>
                  <p
                    className={`text-[10.5px] mt-0.5 leading-snug ${
                      active ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Live Transition & Couple Card Mini Simulator */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h5 className="font-semibold text-slate-800 text-xs">
              Simulasi Alur Background, Transisi &amp; Kartu Mempelai
            </h5>
            <p className="text-[11px] text-slate-500">
              Menunjukkan bagaimana setiap seksi menyatu mulus dengan cosine-eased gradient sebelum disimpan.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-semibold">
            {previewTheme.presetName}
          </span>
        </div>

        {/* Continuous vertical flow strip rotated horizontally as connected gradient pills */}
        <div className="rounded-2xl overflow-hidden border border-slate-200 grid grid-cols-4 sm:grid-cols-8">
          {flowSections.map((sec, idx) => {
            const prevBg = idx > 0 ? flowSections[idx - 1].bg : sec.bg;
            return (
              <div
                key={sec.label}
                style={{
                  background: buildCosineTransition(prevBg, sec.bg, 'to right'),
                  color: sec.text,
                }}
                className="px-2 py-3 text-center flex flex-col items-center justify-center min-h-[56px]"
              >
                <span className="text-[10px] font-semibold tracking-wide">{sec.label}</span>
                <span className="text-[9px] opacity-75 font-mono mt-0.5">{sec.bg}</span>
              </div>
            );
          })}
        </div>

        {/* Couple card mini preview */}
        <div
          style={{ backgroundColor: previewTheme.sections.couple.bg }}
          className="rounded-2xl p-4 border border-slate-200 flex items-center justify-center"
        >
          <div
            style={{
              background: `linear-gradient(to bottom, ${previewTheme.coupleCard.from}, ${previewTheme.coupleCard.to})`,
              borderColor: previewTheme.coupleCard.border,
              boxShadow: previewTheme.coupleCard.shadow,
            }}
            className="w-full max-w-[260px] rounded-t-[28px] rounded-b-xl border px-4 py-4 text-center"
          >
            <span
              style={{
                color: previewTheme.coupleCard.badgeText,
                backgroundColor: previewTheme.coupleCard.isBadgePill
                  ? previewTheme.coupleCard.badgeBg
                  : 'transparent',
                borderColor: previewTheme.coupleCard.isBadgePill
                  ? previewTheme.coupleCard.badgeBorder
                  : 'transparent',
              }}
              className={
                previewTheme.coupleCard.isBadgePill
                  ? 'inline-block rounded-full border px-3 py-0.5 text-[9px] tracking-[0.22em] uppercase font-semibold'
                  : 'text-[9px] tracking-[0.22em] uppercase font-semibold'
              }
            >
              Mempelai Wanita
            </span>
            <p
              style={{
                color: previewTheme.coupleCard.heading,
                fontFamily: previewTheme.fonts.script,
              }}
              className="mt-1.5 text-2xl leading-tight"
            >
              {invitation.bride_name || 'Nadia Putri Maharani'}
            </p>
            <p
              style={{
                color: previewTheme.coupleCard.text,
                fontFamily: previewTheme.fonts.serif,
              }}
              className="mt-0.5 text-xs italic"
            >
              Preview kartu mempelai
            </p>
            <p
              style={{
                color: previewTheme.coupleCard.muted,
                fontFamily: previewTheme.fonts.sans,
              }}
              className="mt-1 text-[10px]"
            >
              Teks &amp; keterangan acara memakai font body aktif
            </p>
          </div>
        </div>
      </div>

      {/* 4. Pilihan Font Populer */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h5 className="font-semibold text-emerald-700 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5" />
            4. Pilihan Font Undangan (Font Populer &amp; Nyaman Dibaca)
          </h5>
          <span className="text-[10.5px] text-slate-500">
            Pilih kombinasi cepat atau ubah per bagian
          </span>
        </div>

        {/* Quick Font Pairing Presets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {FONT_PAIRING_PRESETS.map((pairing) => {
            const active = settings.font_pairing === pairing.id;
            return (
              <button
                key={pairing.id}
                type="button"
                onClick={() => handleSelectFontPairing(pairing)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[11.5px]">{pairing.label}</span>
                  <span
                    style={{ fontFamily: pairing.fonts.script }}
                    className={`text-lg leading-none ${active ? 'text-[#E8D7C3]' : 'text-[#825122]'}`}
                  >
                    Nadia &amp; Dimas
                  </span>
                </div>
                <p
                  className={`text-[10px] mt-1 ${
                    active ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {pairing.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Per-role fine tuning */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
            <div>
              <label className="block font-semibold text-slate-700 text-[11px]">
                Font Kaligrafi / Nama &amp; Sub-judul
              </label>
              <p className="text-[10px] text-slate-400">
                Dipakai di Nama Mempelai, Monogram, &ldquo;Tanda Kasih&rdquo;, &amp; &ldquo;Doa Restu&rdquo;
              </p>
            </div>
            <div className="space-y-1.5">
              {FONT_SCRIPT_OPTIONS.map((opt) => {
                const selected = previewTheme.fonts.script === opt.css;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectRoleFont('script', opt.css)}
                    className={`w-full px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-purple-50 border-purple-500 text-purple-900'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[11px]">{opt.label}</span>
                      <span style={{ fontFamily: opt.css }} className="text-base leading-none">
                        Abc
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
            <div>
              <label className="block font-semibold text-slate-700 text-[11px]">
                Font Judul &amp; Kutipan (Serif)
              </label>
              <p className="text-[10px] text-slate-400">
                Dipakai di Judul Seksi, Tanggal, Kutipan Mempelai, &amp; Ucapan
              </p>
            </div>
            <div className="space-y-1.5">
              {FONT_SERIF_OPTIONS.map((opt) => {
                const selected = previewTheme.fonts.serif === opt.css;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectRoleFont('serif', opt.css)}
                    className={`w-full px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-purple-50 border-purple-500 text-purple-900'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[11px]">{opt.label}</span>
                      <span style={{ fontFamily: opt.css }} className="text-sm font-medium">
                        Abc
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
            <div>
              <label className="block font-semibold text-slate-700 text-[11px]">
                Font Teks &amp; Tombol (Sans)
              </label>
              <p className="text-[10px] text-slate-400">
                Dipakai di Paragraf, Nama Orang Tua, Alamat, &amp; Tombol
              </p>
            </div>
            <div className="space-y-1.5">
              {FONT_SANS_OPTIONS.map((opt) => {
                const selected = previewTheme.fonts.sans === opt.css;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectRoleFont('sans', opt.css)}
                    className={`w-full px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-purple-50 border-purple-500 text-purple-900'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[11px]">{opt.label}</span>
                      <span style={{ fontFamily: opt.css }} className="text-xs font-medium">
                        Abc
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 5. Optional Custom Hex Color Overrides */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowCustomColors((v) => !v)}
            className="flex items-center gap-2 font-semibold text-slate-700 hover:text-purple-600 cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-purple-500" />
            <span>Kustomisasi Warna Manual (Opsional / Lanjutan)</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setSettings((prev) => ({
                ...prev,
                custom_colors: { ...DEFAULT_THEME_SETTINGS.custom_colors },
              }))
            }
            className="text-[11px] text-slate-500 hover:text-slate-800 underline cursor-pointer"
          >
            Hapus Warna Manual
          </button>
        </div>

        {showCustomColors && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
            {CUSTOM_COLOR_FIELDS.map((field) => {
              const val = settings.custom_colors?.[field.key] || '';
              const pickerVal = /^#[0-9a-fA-F]{6}$/.test(val)
                ? val
                : field.key === 'coupleCardBg'
                  ? previewTheme.coupleCard.from
                  : field.key === 'coupleSectionBg'
                    ? previewTheme.sections.couple.bg
                    : field.key === 'secondaryBg'
                      ? previewTheme.sections.celebration.bg
                      : field.key === 'accent'
                        ? previewTheme.palette.accent
                        : previewTheme.sections.opening.bg;

              return (
                <div
                  key={field.key}
                  className="bg-white p-3 rounded-xl border border-slate-200 space-y-1.5"
                >
                  <label className="block text-[11px] font-medium text-slate-600">
                    {field.label}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={pickerVal}
                      onChange={(e) =>
                        handleCustomColorChange(field.key, e.target.value.toUpperCase())
                      }
                      className="w-9 h-9 rounded-lg border border-slate-200 cursor-pointer bg-transparent p-0.5 shrink-0"
                    />
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => handleCustomColorChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-slate-800"
                    />
                    {val && (
                      <button
                        type="button"
                        onClick={() => handleCustomColorChange(field.key, '')}
                        className="text-[10px] text-slate-400 hover:text-rose-600 px-1 cursor-pointer"
                        title="Reset warna ini"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Save Bar */}
      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={updateInvitation.isPending}
          className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-semibold shadow-md shadow-emerald-600/20 flex items-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>{updateInvitation.isPending ? 'Menyimpan...' : 'Simpan Tema Warna'}</span>
        </button>
      </div>
    </div>
  );
}
