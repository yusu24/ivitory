import { useEffect, useState } from 'react';
import {
  Check,
  RotateCcw,
  FileText,
  BookOpen,
  Users,
  Calendar,
  Gift,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { useUpdateInvitation } from '../../../../hooks/useAdminInvitations';
import {
  COVER_BG_THEMES,
  WALIMATUL_URSY_TEXT_PRESET,
  getDefaultTextsForTemplate,
  getTemplateSlug,
  getTemplateTexts,
  isIvoryLatteInvitation,
} from '../../../../templates/editorConfig';

export default function KataKataSubTab({ invitation, showToast }) {
  const updateInvitation = useUpdateInvitation(invitation.id);
  const templateSlug = getTemplateSlug(invitation);
  const isIvoryLatte = isIvoryLatteInvitation(invitation);

  const [texts, setTexts] = useState(() => getTemplateTexts(invitation));
  const [brideParents, setBrideParents] = useState(() => invitation.bride_parents ?? '');
  const [groomParents, setGroomParents] = useState(() => invitation.groom_parents ?? '');

  useEffect(() => {
    setTexts(getTemplateTexts(invitation));
    setBrideParents(invitation.bride_parents ?? '');
    setGroomParents(invitation.groom_parents ?? '');
  }, [invitation]);

  const handleChange = (key, val) => {
    setTexts((prev) => ({ ...prev, [key]: val }));
  };

  const handleResetDefault = () => {
    const themeLabel = isIvoryLatte ? 'Ivory & Latte Editorial' : 'Atelier Line-Art';
    if (confirm(`Kembalikan seluruh kata-kata ke teks bawaan (default) tema ${themeLabel}?`)) {
      setTexts({ ...getDefaultTextsForTemplate(templateSlug) });
      showToast('Teks dikembalikan ke default. Klik Simpan untuk menerapkan.');
    }
  };

  const handleApplyWalimatulUrsyPreset = () => {
    if (
      confirm(
        "Terapkan preset kata-kata Walimatul 'Ursy? Data nama mempelai, orang tua, tanggal, dan lokasi tetap aman, lalu Anda tetap bisa mengubah teksnya sesuka hati."
      )
    ) {
      setTexts((prev) => ({ ...prev, ...WALIMATUL_URSY_TEXT_PRESET }));
      showToast("Preset Walimatul 'Ursy diterapkan! Klik Simpan Kata-Kata untuk menyimpan.");
    }
  };

  const handleSave = async () => {
    const { section_visibility: _ignoredVis, ...customTextsPayload } = texts;

    await updateInvitation.mutateAsync({
      slug: invitation.slug,
      template_id: invitation.template_id ?? invitation.template?.id ?? 1,
      groom_name: invitation.groom_name,
      groom_nickname: invitation.groom_nickname ?? '',
      groom_parents: groomParents ?? '',
      bride_name: invitation.bride_name,
      bride_nickname: invitation.bride_nickname ?? '',
      bride_parents: brideParents ?? '',
      opening_text: texts.opening_text,
      custom_texts: customTextsPayload,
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
    showToast('Seluruh kata-kata & teks undangan berhasil disimpan!');
  };

  return (
    <div className="space-y-5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-800">
            Kustomisasi Kata-Kata &amp; Kalimat ({isIvoryLatte ? 'Ivory & Latte Editorial' : 'Atelier Line-Art'})
          </h4>
          <p className="text-[11px] text-slate-500">
            Seluruh teks sudah disesuaikan dengan struktur tema aktif dan terisi otomatis dengan kalimat default.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isIvoryLatte && (
            <button
              type="button"
              onClick={handleApplyWalimatulUrsyPreset}
              className="px-3.5 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Preset Walimatul &apos;Ursy</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleResetDefault}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={updateInvitation.isPending}
            className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-semibold shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all disabled:opacity-50 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>{updateInvitation.isPending ? 'Menyimpan...' : 'Simpan Kata-Kata'}</span>
          </button>
        </div>
      </div>

      {/* 1. Sampul & Hero */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <h5 className="font-semibold text-purple-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5" />
          1. Sampul (Cover) &amp; Halaman Utama (Hero)
        </h5>

        {isIvoryLatte ? (
          <p className="text-[11px] text-[#5C3D28] bg-[#FAF7F2] border border-[#B69378]/40 rounded-xl px-3 py-2">
            Latar belakang sampul &amp; hero pada tema <strong>Ivory &amp; Latte Editorial</strong> menggunakan Foto Utama yang dapat diganti di tab <em>Foto, Adjust &amp; Musik</em>. Untuk mengubah <strong>warna tema &amp; jenis font</strong> (nama mempelai, judul, teks isi), gunakan tab <strong>🎨 Tema &amp; Font</strong>.
          </p>
        ) : (
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2.5">
            <label className="text-slate-700 font-semibold block">
              Tema Background Layar Pembuka (Cover Gate)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {COVER_BG_THEMES.map((item) => {
                const selected = (texts.cover_bg_theme || 'botanical_lineart') === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleChange('cover_bg_theme', item.id)}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                      selected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: item.swatch }}
                    />
                    <span className="text-[11px] font-semibold truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <TextField
              label="Atau Gunakan URL Gambar Background Sampul Kustom (Opsional)"
              value={texts.cover_bg_custom_url || ''}
              onChange={(v) => handleChange('cover_bg_custom_url', v)}
              placeholder="https://... (Kosongkan jika menggunakan tema di atas)"
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {!isIvoryLatte && (
            <TextField
              label="Label Header Sampul"
              value={texts.cover_header}
              onChange={(v) => handleChange('cover_header', v)}
            />
          )}
          <TextField
            label="Label Sapaan Tamu di Sampul"
            value={texts.cover_guest_label}
            onChange={(v) => handleChange('cover_guest_label', v)}
          />
          <TextField
            label="Teks Tombol Buka Undangan"
            value={texts.cover_button_text}
            onChange={(v) => handleChange('cover_button_text', v)}
          />
          {!isIvoryLatte && (
            <TextField
              label="Badge Atas Hero"
              value={texts.hero_badge}
              onChange={(v) => handleChange('hero_badge', v)}
            />
          )}
          <TextField
            label={isIvoryLatte ? 'Kicker / Sub-judul Sampul & Hero' : 'Sub-judul Hero'}
            value={texts.hero_subtitle}
            onChange={(v) => handleChange('hero_subtitle', v)}
          />
          <TextField
            label="Tanggal Tampilan Awal Sampul & Hero (Opsional)"
            value={texts.hero_date_display}
            onChange={(v) => handleChange('hero_date_display', v)}
            placeholder="Kosongkan untuk otomatis, atau ketik misal: 20 - 21 Maret 2027"
          />
          {isIvoryLatte && (
            <>
              <TextField
                label="Baris Tanggal Tambahan / Hijriah (Opsional)"
                value={texts.date_secondary_display}
                onChange={(v) => handleChange('date_secondary_display', v)}
                placeholder="misal: 12 Syawal 1448 H"
              />
              <TextField
                label="Nama Tamu Default (Jika Link Tanpa Nama)"
                value={texts.cover_default_guest_name}
                onChange={(v) => handleChange('cover_default_guest_name', v)}
              />
              <TextField
                label="Teks Panah Bawah Hero"
                value={texts.hero_scroll_label}
                onChange={(v) => handleChange('hero_scroll_label', v)}
              />
              <TextField
                label="Label Tombol Lokasi di Layar PC (Desktop)"
                value={texts.hero_location_button_label}
                onChange={(v) => handleChange('hero_location_button_label', v)}
              />
            </>
          )}
          {!isIvoryLatte && (
            <TextField
              label="Teks Pembatas Hero"
              value={texts.hero_divider_text}
              onChange={(v) => handleChange('hero_divider_text', v)}
            />
          )}
        </div>
      </div>

      {/* 2. Ayat Suci & Kutipan Pembuka */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <h5 className="font-semibold text-indigo-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" />
          2. Pembuka &amp; Ayat Suci
        </h5>
        {!isIvoryLatte && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <TextField
              label="Judul Kutipan"
              value={texts.opening_title}
              onChange={(v) => handleChange('opening_title', v)}
            />
            <TextField
              label="Sub-judul Kutipan"
              value={texts.opening_subtitle}
              onChange={(v) => handleChange('opening_subtitle', v)}
            />
            <TextField
              label="Sumber Ayat / Surah"
              value={texts.opening_surah}
              onChange={(v) => handleChange('opening_surah', v)}
            />
          </div>
        )}
        <div className={`grid grid-cols-1 ${isIvoryLatte ? 'md:grid-cols-2' : ''} gap-3`}>
          <TextField
            label="Lafadz Bismillah / Pembuka Arab"
            value={texts.opening_bismillah}
            onChange={(v) => handleChange('opening_bismillah', v)}
          />
          {isIvoryLatte && (
            <TextField
              label="Sumber Ayat / Kutipan"
              value={texts.opening_surah}
              onChange={(v) => handleChange('opening_surah', v)}
            />
          )}
        </div>
        <div>
          <label className="text-slate-500 block mb-1">
            {isIvoryLatte ? 'Kalimat Salam Pembuka' : 'Isi Terjemahan Ayat / Kutipan Pembuka'}
          </label>
          <textarea
            rows={3}
            value={texts.opening_text ?? ''}
            onChange={(e) => handleChange('opening_text', e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
        </div>
      </div>

      {/* 3. Kata-Kata Profil Mempelai */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <h5 className="font-semibold text-pink-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" />
          3. Seksi Profil Kedua Mempelai
        </h5>
        <div className={`grid grid-cols-1 ${isIvoryLatte ? 'md:grid-cols-2' : ''} gap-3`}>
          <TextField
            label="Judul Seksi Mempelai"
            value={texts.couple_title}
            onChange={(v) => handleChange('couple_title', v)}
          />
          {isIvoryLatte && (
            <div>
              <label className="text-slate-500 block mb-1">Urutan Tampil Kartu Mempelai</label>
              <select
                value={texts.couple_order || 'bride_first'}
                onChange={(e) => handleChange('couple_order', e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 cursor-pointer"
              >
                <option value="bride_first">Mempelai Wanita di atas, Pria di bawah</option>
                <option value="groom_first">Mempelai Pria di atas, Wanita di bawah</option>
              </select>
            </div>
          )}
          {!isIvoryLatte && (
            <TextField
              label="Sub-judul Kaligrafi Mempelai"
              value={texts.couple_subtitle}
              onChange={(v) => handleChange('couple_subtitle', v)}
            />
          )}
        </div>
        <div>
          <label className="text-slate-500 block mb-1">Kalimat Pengantar Mempelai</label>
          <textarea
            rows={2}
            value={texts.couple_intro_text ?? ''}
            onChange={(e) => handleChange('couple_intro_text', e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {isIvoryLatte && (
            <TextField
              label="Label Badge Mempelai Wanita"
              value={texts.bride_role_label}
              onChange={(v) => handleChange('bride_role_label', v)}
            />
          )}
          <TextField
            label="Label Orang Tua Mempelai Wanita"
            value={texts.bride_parents_label}
            onChange={(v) => handleChange('bride_parents_label', v)}
          />
          {isIvoryLatte && (
            <TextField
              label="Nama Orang Tua Mempelai Wanita (di bawah nama mempelai)"
              value={brideParents}
              onChange={setBrideParents}
              placeholder="Bapak ... & Ibu ..."
            />
          )}
          <TextField
            label="Username Instagram Mempelai Wanita (kosongkan untuk sembunyikan)"
            value={texts.bride_instagram}
            onChange={(v) => handleChange('bride_instagram', v)}
            placeholder="misal: nadiamaharani.id"
          />
          <div className="md:col-span-2">
            <label className="text-slate-500 block mb-1">
              Kutipan / Doa di Bawah Nama Mempelai Wanita (kosongkan jika tidak dipakai)
            </label>
            <textarea
              rows={2}
              value={texts.bride_quote ?? ''}
              onChange={(e) => handleChange('bride_quote', e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </div>

          {isIvoryLatte && (
            <TextField
              label="Label Badge Mempelai Pria"
              value={texts.groom_role_label}
              onChange={(v) => handleChange('groom_role_label', v)}
            />
          )}
          <TextField
            label="Label Orang Tua Mempelai Pria"
            value={texts.groom_parents_label}
            onChange={(v) => handleChange('groom_parents_label', v)}
          />
          {isIvoryLatte && (
            <TextField
              label="Nama Orang Tua Mempelai Pria (di bawah nama mempelai)"
              value={groomParents}
              onChange={setGroomParents}
              placeholder="Bapak ... & Ibu ..."
            />
          )}
          <TextField
            label="Username Instagram Mempelai Pria (kosongkan untuk sembunyikan)"
            value={texts.groom_instagram}
            onChange={(v) => handleChange('groom_instagram', v)}
            placeholder="misal: dimasnugroho.id"
          />
          <div className="md:col-span-2">
            <label className="text-slate-500 block mb-1">
              Kutipan / Doa di Bawah Nama Mempelai Pria (kosongkan jika tidak dipakai)
            </label>
            <textarea
              rows={2}
              value={texts.groom_quote ?? ''}
              onChange={(e) => handleChange('groom_quote', e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </div>
        </div>
      </div>

      {/* 4. Rangkaian Acara */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <h5 className="font-semibold text-emerald-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          {isIvoryLatte
            ? '4. Seksi Perayaan & Jadwal (The Celebration)'
            : '4. Rangkaian Acara & Panduan Busana'}
        </h5>
        {!isIvoryLatte && (
          <div>
            <label className="text-slate-500 block mb-1">Kalimat Pengantar Rangkaian Acara</label>
            <textarea
              rows={2}
              value={texts.event_intro_text ?? ''}
              onChange={(e) => handleChange('event_intro_text', e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {isIvoryLatte && (
            <div className="md:col-span-2">
              <TextField
                label="Judul Seksi Acara"
                value={texts.event_title}
                onChange={(v) => handleChange('event_title', v)}
              />
            </div>
          )}
          <TextField
            label={isIvoryLatte ? 'Label Acara 1 (Akad)' : 'Judul Kartu Acara 1 (Akad)'}
            value={texts.akad_title}
            onChange={(v) => handleChange('akad_title', v)}
          />
          <TextField
            label={isIvoryLatte ? 'Label Acara 2 (Resepsi)' : 'Judul Kartu Acara 2 (Resepsi)'}
            value={texts.resepsi_title}
            onChange={(v) => handleChange('resepsi_title', v)}
          />
          <TextField
            label="Teks Tanggal Akad Kustom (Opsional)"
            value={texts.akad_date_display}
            onChange={(v) => handleChange('akad_date_display', v)}
            placeholder="Kosongkan untuk otomatis dari Tanggal Akad"
          />
          <TextField
            label="Teks Tanggal Resepsi Kustom (Opsional)"
            value={texts.resepsi_date_display}
            onChange={(v) => handleChange('resepsi_date_display', v)}
            placeholder="Kosongkan untuk otomatis dari Tanggal Resepsi"
          />
          {isIvoryLatte ? (
            <>
              <TextField
                label="Teks Jam Akad Kustom (Opsional)"
                value={texts.akad_time_display}
                onChange={(v) => handleChange('akad_time_display', v)}
                placeholder="misal: 08:00 - 09:00 WIB (kosongkan untuk otomatis)"
              />
              <TextField
                label="Teks Jam Resepsi Kustom (Opsional)"
                value={texts.resepsi_time_display}
                onChange={(v) => handleChange('resepsi_time_display', v)}
                placeholder="misal: 09:00 - 12:00 WIB (kosongkan untuk otomatis)"
              />
              <TextField
                label="Label Tombol Lokasi Acara"
                value={texts.celebration_location_button_label}
                onChange={(v) => handleChange('celebration_location_button_label', v)}
              />
              <TextField
                label="Judul Seksi Galeri Foto"
                value={texts.moment_title}
                onChange={(v) => handleChange('moment_title', v)}
              />
            </>
          ) : (
            <>
              <TextField
                label="Judul Box Dress Code"
                value={texts.dress_code_title}
                onChange={(v) => handleChange('dress_code_title', v)}
              />
              <TextField
                label="Keterangan Dress Code"
                value={texts.dress_code_text}
                onChange={(v) => handleChange('dress_code_text', v)}
              />
            </>
          )}
        </div>
        {isIvoryLatte && (
          <details className="bg-white/80 border border-slate-200 rounded-xl p-3 mt-2">
            <summary className="cursor-pointer font-semibold text-slate-700 select-none">
              Kustomisasi Seksi Hitung Mundur (Save The Date) &amp; Google Calendar
            </summary>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
              <TextField
                label="Judul Seksi Save The Date"
                value={texts.save_the_date_title}
                onChange={(v) => handleChange('save_the_date_title', v)}
              />
              <TextField
                label="Teks Tombol Simpan ke Kalender"
                value={texts.calendar_button_label}
                onChange={(v) => handleChange('calendar_button_label', v)}
              />
              <TextField
                label="Judul Acara di Google Calendar (Opsional)"
                value={texts.calendar_event_title}
                onChange={(v) => handleChange('calendar_event_title', v)}
                placeholder="Kosongkan untuk otomatis, misal: Walimatul Ursy..."
              />
              <TextField
                label="Teks Saat Waktu Acara Sudah Tiba"
                value={texts.countdown_expired_label}
                onChange={(v) => handleChange('countdown_expired_label', v)}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Catatan / Deskripsi di Google Calendar (Opsional)"
                  value={texts.calendar_event_details}
                  onChange={(v) => handleChange('calendar_event_details', v)}
                  placeholder="Kosongkan untuk otomatis mengikuti jadwal acara"
                />
              </div>
              <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                <TextField
                  label="Label Hari"
                  value={texts.countdown_label_days}
                  onChange={(v) => handleChange('countdown_label_days', v)}
                />
                <TextField
                  label="Label Jam"
                  value={texts.countdown_label_hours}
                  onChange={(v) => handleChange('countdown_label_hours', v)}
                />
                <TextField
                  label="Label Menit"
                  value={texts.countdown_label_minutes}
                  onChange={(v) => handleChange('countdown_label_minutes', v)}
                />
                <TextField
                  label="Label Detik"
                  value={texts.countdown_label_seconds}
                  onChange={(v) => handleChange('countdown_label_seconds', v)}
                />
              </div>
            </div>
          </details>
        )}
      </div>

      {/* 5. Amplop Digital & Kado Fisik */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <h5 className="font-semibold text-amber-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Gift className="w-3.5 h-3.5" />
          5. Amplop Digital &amp; Alamat Kado Fisik
        </h5>
        {isIvoryLatte && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <TextField
              label="Judul Seksi Hadiah"
              value={texts.gift_title}
              onChange={(v) => handleChange('gift_title', v)}
            />
            <TextField
              label="Sub-judul Kaligrafi Hadiah (kosongkan jika tidak dipakai)"
              value={texts.gift_subtitle}
              onChange={(v) => handleChange('gift_subtitle', v)}
              placeholder="Kosongkan untuk menyembunyikan sub-judul"
            />
            <TextField
              label="Teks Tombol Buka Hadiah"
              value={texts.gift_button_label}
              onChange={(v) => handleChange('gift_button_label', v)}
            />
            <TextField
              label="Teks Tombol Tutup Hadiah"
              value={texts.gift_button_close_label}
              onChange={(v) => handleChange('gift_button_close_label', v)}
            />
            <TextField
              label="Label Tab Transfer Bank"
              value={texts.gift_transfer_tab_label}
              onChange={(v) => handleChange('gift_transfer_tab_label', v)}
            />
            <TextField
              label="Label Tab Hadiah Fisik"
              value={texts.gift_physical_tab_label}
              onChange={(v) => handleChange('gift_physical_tab_label', v)}
            />
          </div>
        )}
        <div>
          <label className="text-slate-500 block mb-1">
            Kalimat Pengantar Tanda Kasih (kosongkan jika tidak dipakai)
          </label>
          <textarea
            rows={2}
            value={texts.gift_intro_text ?? ''}
            onChange={(e) => handleChange('gift_intro_text', e.target.value)}
            placeholder="Kosongkan jika tidak ingin menampilkan kalimat pengantar di bawah Wedding Gift"
            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <TextField
            label={isIvoryLatte ? 'Nama Penerima Kado Fisik' : 'Nama Tempat / Kediaman Penerima Kado'}
            value={texts.physical_gift_title}
            onChange={(v) => handleChange('physical_gift_title', v)}
          />
          <TextField
            label={isIvoryLatte ? 'No. HP Penerima Kado Fisik' : 'Nama & No. HP Penerima Kado'}
            value={texts.physical_gift_receiver}
            onChange={(v) => handleChange('physical_gift_receiver', v)}
          />
          <div className="md:col-span-2">
            <label className="text-slate-500 block mb-1">Alamat Lengkap Pengiriman Kado Fisik</label>
            <textarea
              rows={2}
              value={texts.physical_gift_address ?? ''}
              onChange={(e) => handleChange('physical_gift_address', e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </div>
          {!isIvoryLatte && (
            <TextField
              label="Nomor WhatsApp Konfirmasi Amplop (Format 628...)"
              value={texts.whatsapp_number}
              onChange={(v) => handleChange('whatsapp_number', v)}
            />
          )}
        </div>
      </div>

      {/* 6. RSVP & Ucapan Penutup (Footer) */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <h5 className="font-semibold text-slate-700 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5" />
          6. Seksi RSVP &amp; Kalimat Penutup (Footer)
        </h5>
        {isIvoryLatte ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <TextField
              label="Judul Seksi RSVP"
              value={texts.rsvp_title}
              onChange={(v) => handleChange('rsvp_title', v)}
            />
            <TextField
              label="Teks Tombol Konfirmasi RSVP"
              value={texts.rsvp_button_label}
              onChange={(v) => handleChange('rsvp_button_label', v)}
            />
            <TextField
              label="Kalimat Pengantar Batas Waktu RSVP"
              value={texts.rsvp_lead}
              onChange={(v) => handleChange('rsvp_lead', v)}
            />
            <TextField
              label="Tanggal Batas Konfirmasi RSVP (kosongkan agar sama dengan Save The Date)"
              value={texts.rsvp_deadline}
              onChange={(v) => handleChange('rsvp_deadline', v)}
              placeholder="Otomatis mengikuti tanggal Save The Date"
            />
            <TextField
              label="Judul Seksi Ucapan & Doa (di bawah Wedding Gift)"
              value={texts.wishes_title}
              onChange={(v) => handleChange('wishes_title', v)}
            />
            <TextField
              label="Sub-judul Kaligrafi Ucapan & Doa"
              value={texts.wishes_subtitle}
              onChange={(v) => handleChange('wishes_subtitle', v)}
            />
            <TextField
              label="Label Daftar Komentar Tamu"
              value={texts.wishes_wall_title}
              onChange={(v) => handleChange('wishes_wall_title', v)}
            />
            <TextField
              label="Teks Tombol Kirim Ucapan"
              value={texts.wishes_button_label}
              onChange={(v) => handleChange('wishes_button_label', v)}
            />
            <TextField
              label="Sub-judul Pop-up Modal RSVP"
              value={texts.rsvp_modal_subtitle}
              onChange={(v) => handleChange('rsvp_modal_subtitle', v)}
            />
            <TextField
              label="Judul Pop-up Modal RSVP"
              value={texts.rsvp_modal_title}
              onChange={(v) => handleChange('rsvp_modal_title', v)}
            />
            <TextField
              label="Teks Tombol Kembali ke Atas (Footer)"
              value={texts.wishes_back_to_top_label}
              onChange={(v) => handleChange('wishes_back_to_top_label', v)}
            />
            <TextField
              label="Tanggal Khusus di Footer (Opsional)"
              value={texts.footer_date_display}
              onChange={(v) => handleChange('footer_date_display', v)}
              placeholder="Kosongkan untuk ikut tampilan awal"
            />
            <div className="md:col-span-2">
              <TextField
                label="Teks Saat Belum Ada Ucapan Tamu"
                value={texts.wishes_empty_text}
                onChange={(v) => handleChange('wishes_empty_text', v)}
              />
            </div>
          </div>
        ) : (
          <div>
            <label className="text-slate-500 block mb-1">Kalimat Pengantar RSVP &amp; Buku Tamu</label>
            <textarea
              rows={2}
              value={texts.rsvp_intro_text ?? ''}
              onChange={(e) => handleChange('rsvp_intro_text', e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </div>
        )}
        <div>
          <label className="text-slate-500 block mb-1">Kalimat Penutup / Ucapan Terima Kasih (Footer)</label>
          <textarea
            rows={3}
            value={texts.closing_text ?? ''}
            onChange={(e) => handleChange('closing_text', e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
        </div>
        {!isIvoryLatte && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <TextField
              label="Ucapan Syukur Penutup"
              value={texts.closing_thanks}
              onChange={(v) => handleChange('closing_thanks', v)}
            />
            <TextField
              label="Salam Penutup"
              value={texts.closing_greeting}
              onChange={(v) => handleChange('closing_greeting', v)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function TextField({ label, value, onChange, placeholder = '' }) {
  return (
    <div>
      <label className="text-slate-500 block mb-1">{label}</label>
      <input
        type="text"
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
      />
    </div>
  );
}
