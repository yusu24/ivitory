import { useEffect, useState } from 'react';
import { Check, Heart, Calendar, Sparkles, Globe } from 'lucide-react';
import { useUpdateInvitation } from '../../../../hooks/useAdminInvitations';
import { useTemplatesList } from '../../../../hooks/useTemplates';
import {
  getDefaultOpeningText,
  isIvoryLatteInvitation,
} from '../../../../templates/editorConfig';

export default function AcaraSubTab({ invitation, showToast }) {
  const updateInvitation = useUpdateInvitation(invitation.id);
  const { data: templates = [] } = useTemplatesList();
  const isIvoryLatte = isIvoryLatteInvitation(invitation);

  const [form, setForm] = useState(() => toForm(invitation));

  useEffect(() => {
    setForm(toForm(invitation));
  }, [invitation]);

  const buildPayload = (state) => {
    const {
      hero_date_display,
      cover_date_display,
      date_secondary_display,
      save_the_date_date_display,
      footer_date_display,
      akad_date_display,
      resepsi_date_display,
      countdown_target_mode,
      countdown_custom_date,
      countdown_custom_time,
      celebration_layout_mode,
      celebration_location_mode,
      ...rest
    } = state;
    return {
      ...rest,
      custom_texts: {
        hero_date_display: hero_date_display ?? '',
        akad_date_display: akad_date_display ?? '',
        resepsi_date_display: resepsi_date_display ?? '',
        ...(isIvoryLatte
          ? {
              cover_date_display: cover_date_display ?? '',
              date_secondary_display: date_secondary_display ?? '',
              save_the_date_date_display: save_the_date_date_display ?? '',
              footer_date_display: footer_date_display ?? '',
              countdown_target_mode: countdown_target_mode || 'akad',
              countdown_custom_date: countdown_custom_date ?? '',
              countdown_custom_time: countdown_custom_time ?? '',
              celebration_layout_mode: celebration_layout_mode || 'both',
              celebration_location_mode: celebration_location_mode || 'auto',
            }
          : {}),
      },
    };
  };

  const handleSave = async () => {
    await updateInvitation.mutateAsync(buildPayload(form));
    showToast('Perubahan data mempelai & acara berhasil disimpan!');
  };

  const handleQuickTogglePublish = async () => {
    const next = !form.is_published;
    const nextForm = { ...form, is_published: next };
    setForm(nextForm);
    await updateInvitation.mutateAsync(buildPayload(nextForm));
    showToast(
      next
        ? 'Undangan berhasil DITAYANGKAN (Publik)!'
        : 'Undangan diubah ke mode DRAFT.'
    );
  };

  const handlePickHeroDate = (isoDate) => {
    if (!isoDate) return;
    const parsed = new Date(`${isoDate}T00:00:00+07:00`);
    if (Number.isNaN(parsed.getTime())) return;
    const formatted = parsed.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    setForm((prev) => ({ ...prev, hero_date_display: formatted }));
  };

  return (
    <div className="space-y-5 text-xs">
      {/* Top Bar: Slug, Locked Theme & Instant Publish Switch */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="font-semibold text-slate-600 block mb-1">
              Alamat Link Undangan (slug)
            </label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus-within:border-purple-500">
              <span className="text-slate-400 select-none">/</span>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-40 sm:w-48 bg-transparent text-slate-900 font-semibold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-600 mb-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-500" />
              <span>Tema Desain Undangan</span>
            </label>
            <select
              value={form.template_id}
              onChange={(e) =>
                setForm({ ...form, template_id: Number(e.target.value) || 1 })
              }
              className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-semibold focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              {templates.length > 0 ? (
                templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))
              ) : (
                <option value={form.template_id}>
                  {invitation.template?.name || 'Atelier Line-Art'}
                </option>
              )}
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-600 mb-1 flex items-center gap-1">
              <Globe className="w-3 h-3 text-slate-400" />
              <span>Status Tayang (1-Klik)</span>
            </label>
            <button
              type="button"
              onClick={handleQuickTogglePublish}
              disabled={updateInvitation.isPending}
              className={`px-3.5 py-2 rounded-xl font-semibold inline-flex items-center gap-2 border transition-all cursor-pointer ${
                form.is_published
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  form.is_published ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                }`}
              />
              <span>
                {form.is_published ? 'Tayang Publik (Aktif)' : 'Draft (Klik Tayangkan)'}
              </span>
            </button>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={updateInvitation.isPending}
          className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>{updateInvitation.isPending ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
        </button>
      </div>

      {/* Mempelai Pria & Wanita */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <h4 className="font-semibold text-purple-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-purple-500" />
            Mempelai Pria
          </h4>
          <Field label="Nama Lengkap">
            <input
              type="text"
              value={form.groom_name}
              onChange={(e) => setForm({ ...form, groom_name: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Nama Panggilan">
            <input
              type="text"
              value={form.groom_nickname}
              onChange={(e) => setForm({ ...form, groom_nickname: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Keterangan Orang Tua">
            <input
              type="text"
              value={form.groom_parents}
              onChange={(e) => setForm({ ...form, groom_parents: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <h4 className="font-semibold text-pink-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-pink-500" />
            Mempelai Wanita
          </h4>
          <Field label="Nama Lengkap">
            <input
              type="text"
              value={form.bride_name}
              onChange={(e) => setForm({ ...form, bride_name: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Nama Panggilan">
            <input
              type="text"
              value={form.bride_nickname}
              onChange={(e) => setForm({ ...form, bride_nickname: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Keterangan Orang Tua">
            <input
              type="text"
              value={form.bride_parents}
              onChange={(e) => setForm({ ...form, bride_parents: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
        </div>
      </div>

      {/* Tanggal Tampilan Awal (Sampul, Hero & Save The Date) */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-semibold text-purple-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-purple-500" />
              Tanggal Tampilan Awal (Sampul, Hero &amp; Save The Date)
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Atur tanggal atau teks tanggal yang tampil di halaman depan (terpisah dari tanggal Akad &amp; Resepsi). Kosongkan jika ingin otomatis mengikuti Tanggal Akad.
            </p>
          </div>
          {form.hero_date_display && (
            <button
              type="button"
              onClick={() => setForm({ ...form, hero_date_display: '' })}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold text-slate-600 cursor-pointer"
            >
              Ikut Tanggal Akad
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div className="md:col-span-2">
            <Field label="Teks Tanggal Tampilan Awal (Bebas / Rentang Tanggal)">
              <input
                type="text"
                value={form.hero_date_display}
                onChange={(e) => setForm({ ...form, hero_date_display: e.target.value })}
                placeholder="Kosongkan untuk otomatis, atau ketik misal: 20 - 21 Maret 2027"
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
              />
            </Field>
          </div>
          <Field label="Atau Pilih Tanggal dari Kalender">
            <input
              type="date"
              onChange={(e) => handlePickHeroDate(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
        </div>

        {isIvoryLatte && (
          <div className="pt-2 border-t border-slate-200/70 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Field label="Baris Tanggal Tambahan / Hijriah (Opsional)">
                <input
                  type="text"
                  value={form.date_secondary_display}
                  onChange={(e) => setForm({ ...form, date_secondary_display: e.target.value })}
                  placeholder="misal: 12 Syawal 1448 H"
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                />
              </Field>
              <Field label="Target Hitung Mundur (Countdown) & Kalender">
                <select
                  value={form.countdown_target_mode}
                  onChange={(e) => setForm({ ...form, countdown_target_mode: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 cursor-pointer"
                >
                  <option value="akad">Ikuti Tanggal &amp; Jam Akad (Default)</option>
                  <option value="resepsi">Ikuti Tanggal &amp; Jam Resepsi / Walimah</option>
                  <option value="custom">Tanggal &amp; Jam Kustom Sendiri</option>
                </select>
              </Field>
            </div>

            {form.countdown_target_mode === 'custom' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-white p-3 rounded-xl border border-slate-200">
                <Field label="Tanggal Target Countdown Kustom">
                  <input
                    type="date"
                    value={form.countdown_custom_date}
                    onChange={(e) => setForm({ ...form, countdown_custom_date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  />
                </Field>
                <Field label="Jam Target Countdown Kustom (WIB)">
                  <input
                    type="time"
                    value={form.countdown_custom_time}
                    onChange={(e) => setForm({ ...form, countdown_custom_time: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  />
                </Field>
              </div>
            )}

            <details className="bg-white/80 border border-slate-200 rounded-xl p-3">
              <summary className="cursor-pointer font-semibold text-slate-700 select-none">
                Sesuaikan Tanggal Secara Terpisah per Bagian (Sampul / Save The Date / Footer)
              </summary>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                <Field label="Tanggal Khusus di Sampul (Cover)">
                  <input
                    type="text"
                    value={form.cover_date_display}
                    onChange={(e) => setForm({ ...form, cover_date_display: e.target.value })}
                    placeholder="Kosongkan agar ikut tampilan awal"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  />
                </Field>
                <Field label="Tanggal Khusus di Save The Date">
                  <input
                    type="text"
                    value={form.save_the_date_date_display}
                    onChange={(e) =>
                      setForm({ ...form, save_the_date_date_display: e.target.value })
                    }
                    placeholder="Kosongkan agar ikut tampilan awal"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  />
                </Field>
                <Field label="Tanggal Khusus di Footer">
                  <input
                    type="text"
                    value={form.footer_date_display}
                    onChange={(e) => setForm({ ...form, footer_date_display: e.target.value })}
                    placeholder="Kosongkan agar ikut tampilan awal"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  />
                </Field>
              </div>
            </details>
          </div>
        )}
      </div>

      {/* Akad / Acara Utama */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
        <h4 className="font-semibold text-indigo-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-indigo-500" />
          Akad Nikah / Acara Utama
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Field label="Tanggal Akad">
            <input
              type="date"
              value={form.akad_date}
              onChange={(e) => setForm({ ...form, akad_date: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Teks Tanggal Akad Kustom (Opsional)">
            <input
              type="text"
              value={form.akad_date_display}
              onChange={(e) => setForm({ ...form, akad_date_display: e.target.value })}
              placeholder="Kosongkan untuk otomatis dari Tanggal Akad"
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Waktu Akad">
            <input
              type="time"
              value={form.akad_time}
              onChange={(e) => setForm({ ...form, akad_time: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Field label="Nama Tempat / Gedung / Masjid">
            <input
              type="text"
              value={form.akad_location}
              onChange={(e) => setForm({ ...form, akad_location: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Alamat Lengkap">
            <input
              type="text"
              value={form.akad_address}
              onChange={(e) => setForm({ ...form, akad_address: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
        </div>
        <Field label="Link Google Maps Akad">
          <input
            type="text"
            value={form.akad_map_url}
            onChange={(e) => setForm({ ...form, akad_map_url: e.target.value })}
            placeholder="https://maps.google.com/?q=..."
            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
        </Field>
      </div>

      {/* Resepsi */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
        <h4 className="font-semibold text-emerald-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-emerald-500" />
          Resepsi Pernikahan (Opsional)
        </h4>
        {isIvoryLatte && (
          <div className="space-y-3">
            <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
              Pada tema <strong>Ivory &amp; Latte Editorial</strong>, Akad &amp; Resepsi ditampilkan dalam satu seksi perayaan. Anda dapat memilih tampilkan 2 sesi berdampingan atau 1 sesi saja (misalnya khusus Walimatul Ursy), serta menentukan lokasi mana yang diprioritaskan.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Field label="Mode Jumlah Acara di Seksi Celebration">
                <select
                  value={form.celebration_layout_mode}
                  onChange={(e) =>
                    setForm({ ...form, celebration_layout_mode: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 cursor-pointer"
                >
                  <option value="both">2 Acara (Akad &amp; Resepsi berdampingan)</option>
                  <option value="akad_only">1 Acara Saja — Gunakan Data Acara 1 (Akad)</option>
                  <option value="resepsi_only">1 Acara Saja — Gunakan Data Acara 2 (Resepsi)</option>
                </select>
              </Field>
              <Field label="Prioritas Lokasi &amp; Peta Utama">
                <select
                  value={form.celebration_location_mode}
                  onChange={(e) =>
                    setForm({ ...form, celebration_location_mode: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 cursor-pointer"
                >
                  <option value="auto">Otomatis (Resepsi jika diisi, lalu Akad)</option>
                  <option value="akad">Selalu Gunakan Lokasi Akad</option>
                  <option value="resepsi">Selalu Gunakan Lokasi Resepsi</option>
                </select>
              </Field>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Field label="Tanggal Resepsi">
            <input
              type="date"
              value={form.resepsi_date}
              onChange={(e) => setForm({ ...form, resepsi_date: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Teks Tanggal Resepsi Kustom (Opsional)">
            <input
              type="text"
              value={form.resepsi_date_display}
              onChange={(e) => setForm({ ...form, resepsi_date_display: e.target.value })}
              placeholder="Kosongkan untuk otomatis dari Tanggal Resepsi"
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Waktu Resepsi">
            <input
              type="time"
              value={form.resepsi_time}
              onChange={(e) => setForm({ ...form, resepsi_time: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Field label="Nama Tempat Resepsi">
            <input
              type="text"
              value={form.resepsi_location}
              onChange={(e) => setForm({ ...form, resepsi_location: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
          <Field label="Alamat Lengkap Resepsi">
            <input
              type="text"
              value={form.resepsi_address}
              onChange={(e) => setForm({ ...form, resepsi_address: e.target.value })}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
            />
          </Field>
        </div>
        <Field label="Link Google Maps Resepsi">
          <input
            type="text"
            value={form.resepsi_map_url}
            onChange={(e) => setForm({ ...form, resepsi_map_url: e.target.value })}
            placeholder="https://maps.google.com/?q=..."
            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
        </Field>
      </div>

      {/* Bottom Save Action Bar */}
      <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-4">
        <label className="flex items-center gap-2 text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={form.is_published}
            onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
            className="rounded border-slate-300 text-purple-600 focus:ring-0"
          />
          <span className="font-semibold">
            Publikasikan undangan (agar link /{form.slug} bisa dibuka oleh tamu)
          </span>
        </label>

        <button
          onClick={handleSave}
          disabled={updateInvitation.isPending}
          className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer shrink-0"
        >
          <Check className="w-4 h-4" />
          <span>{updateInvitation.isPending ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-slate-500 block mb-1 font-medium">{label}</label>
      {children}
    </div>
  );
}

function toForm(invitation) {
  const custom =
    invitation.custom_texts && typeof invitation.custom_texts === 'object'
      ? invitation.custom_texts
      : {};
  return {
    template_id: invitation.template_id ?? invitation.template?.id ?? 1,
    slug: invitation.slug ?? '',
    groom_name: invitation.groom_name ?? '',
    groom_nickname: invitation.groom_nickname ?? '',
    groom_parents: invitation.groom_parents ?? '',
    bride_name: invitation.bride_name ?? '',
    bride_nickname: invitation.bride_nickname ?? '',
    bride_parents: invitation.bride_parents ?? '',
    opening_text: invitation.opening_text || getDefaultOpeningText(invitation),
    hero_date_display: custom.hero_date_display ?? '',
    cover_date_display: custom.cover_date_display ?? '',
    date_secondary_display: custom.date_secondary_display ?? '',
    save_the_date_date_display: custom.save_the_date_date_display ?? '',
    footer_date_display: custom.footer_date_display ?? '',
    countdown_target_mode: custom.countdown_target_mode || 'akad',
    countdown_custom_date: custom.countdown_custom_date ?? '',
    countdown_custom_time: custom.countdown_custom_time ?? '',
    celebration_layout_mode: custom.celebration_layout_mode || 'both',
    celebration_location_mode: custom.celebration_location_mode || 'auto',
    akad_date: invitation.akad_date ?? '',
    akad_date_display: custom.akad_date_display ?? '',
    akad_time: invitation.akad_time?.slice(0, 5) ?? '',
    akad_location: invitation.akad_location ?? '',
    akad_address: invitation.akad_address ?? '',
    akad_map_url: invitation.akad_map_url ?? '',
    resepsi_date: invitation.resepsi_date ?? '',
    resepsi_date_display: custom.resepsi_date_display ?? '',
    resepsi_time: invitation.resepsi_time?.slice(0, 5) ?? '',
    resepsi_location: invitation.resepsi_location ?? '',
    resepsi_address: invitation.resepsi_address ?? '',
    resepsi_map_url: invitation.resepsi_map_url ?? '',
    is_published: invitation.is_published ?? false,
  };
}
