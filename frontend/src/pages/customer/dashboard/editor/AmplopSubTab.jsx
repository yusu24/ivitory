import { useEffect, useState } from 'react';
import { Plus, Trash2, CreditCard, Package } from 'lucide-react';
import { useAddBankAccount, useDeleteBankAccount } from '../../../../hooks/useAdminChildResources';
import { useUpdateInvitation } from '../../../../hooks/useAdminInvitations';
import { getTemplateTexts, isIvoryLatteInvitation } from '../../../../templates/editorConfig';

export default function AmplopSubTab({ invitation, showToast }) {
  const addBankAccount = useAddBankAccount(invitation.id);
  const deleteBankAccount = useDeleteBankAccount(invitation.id);
  const updateInvitation = useUpdateInvitation(invitation.id);
  const isIvoryLatte = isIvoryLatteInvitation(invitation);

  const savedVis = invitation?.custom_texts?.section_visibility ?? {};
  const [showTransfer, setShowTransfer] = useState(() => savedVis.show_gift_transfer !== false);
  const [showPhysical, setShowPhysical] = useState(() => savedVis.show_gift_physical !== false);

  useEffect(() => {
    const vis = invitation?.custom_texts?.section_visibility ?? {};
    setShowTransfer(vis.show_gift_transfer !== false);
    setShowPhysical(vis.show_gift_physical !== false);
  }, [invitation]);

  const handleToggleGiftOption = async (field, nextVal) => {
    if (field === 'show_gift_transfer') setShowTransfer(nextVal);
    if (field === 'show_gift_physical') setShowPhysical(nextVal);

    const existingTexts = getTemplateTexts(invitation);
    const mergedVisibility = {
      ...(invitation?.custom_texts?.section_visibility ?? {}),
      [field]: nextVal,
    };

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
        section_visibility: mergedVisibility,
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

    showToast('Pengaturan opsi Wedding Gift berhasil diperbarui!');
  };

  const [form, setForm] = useState({ type: 'bank', bank_name: '', account_number: '', account_holder: '' });

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.bank_name || !form.account_number || !form.account_holder) return;
    await addBankAccount.mutateAsync(form);
    setForm({ type: 'bank', bank_name: '', account_number: '', account_holder: '' });
    showToast('Rekening berhasil ditambahkan!');
  };

  const handleDelete = (id) => {
    if (confirm('Hapus rekening ini?')) {
      deleteBankAccount.mutate(id);
      showToast('Rekening dihapus.');
    }
  };

  return (
    <div className="space-y-4 text-xs">
      {isIvoryLatte && (
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <div>
            <h4 className="font-semibold text-slate-800">
              Izin Fitur di Seksi Wedding Gift (Ivory &amp; Latte)
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Aktifkan atau nonaktifkan Transfer Bank (No. Rekening) dan Pengiriman Hadiah Fisik secara terpisah.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2.5 min-w-0">
                <CreditCard className="w-4 h-4 text-purple-600 shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 truncate">Transfer Bank / No. Rekening</p>
                  <p className="text-[10.5px] text-slate-500">
                    {showTransfer ? 'Ditampilkan ke tamu' : 'Disembunyikan'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={showTransfer}
                disabled={updateInvitation.isPending}
                onClick={() => handleToggleGiftOption('show_gift_transfer', !showTransfer)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 transition-colors ${
                  showTransfer ? 'bg-emerald-500 border-emerald-600' : 'bg-slate-300 border-slate-400'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform ${
                    showTransfer ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2.5 min-w-0">
                <Package className="w-4 h-4 text-amber-600 shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 truncate">Hadiah Fisik (Kirim Kado)</p>
                  <p className="text-[10.5px] text-slate-500">
                    {showPhysical ? 'Ditampilkan ke tamu' : 'Disembunyikan'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={showPhysical}
                disabled={updateInvitation.isPending}
                onClick={() => handleToggleGiftOption('show_gift_physical', !showPhysical)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 transition-colors ${
                  showPhysical ? 'bg-emerald-500 border-emerald-600' : 'bg-slate-300 border-slate-400'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform ${
                    showPhysical ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      )}

      <label className="font-semibold text-slate-600 block">Rekening Amplop &amp; Digital Gift</label>

      <div className="space-y-3">
        {invitation.bank_accounts?.map((bank) => (
          <div key={bank.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
            <span className="font-semibold text-slate-800">{bank.bank_name}</span>
            <span className="text-slate-600 font-mono">{bank.account_number}</span>
            <span className="text-slate-600">{bank.account_holder}</span>
            <button
              onClick={() => handleDelete(bank.id)}
              className="justify-self-end p-2 text-rose-500 hover:bg-rose-50 rounded-xl"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {(!invitation.bank_accounts || invitation.bank_accounts.length === 0) && (
          <p className="text-slate-400 text-center py-4">Belum ada rekening ditambahkan.</p>
        )}
      </div>

      <form onSubmit={handleAdd} className="bg-slate-50 p-4 rounded-2xl border border-dashed border-slate-300 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          >
            <option value="bank">Bank</option>
            <option value="ewallet">E-Wallet</option>
          </select>
          <input
            type="text"
            value={form.bank_name}
            onChange={(e) => setForm({ ...form, bank_name: e.target.value })}
            placeholder="Nama Bank / E-Wallet"
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
          <input
            type="text"
            value={form.account_number}
            onChange={(e) => setForm({ ...form, account_number: e.target.value })}
            placeholder="Nomor Rekening"
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
          <input
            type="text"
            value={form.account_holder}
            onChange={(e) => setForm({ ...form, account_holder: e.target.value })}
            placeholder="Atas Nama"
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
          />
        </div>
        <button
          type="submit"
          disabled={addBankAccount.isPending}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold flex items-center gap-1.5 disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Rekening</span>
        </button>
      </form>
    </div>
  );
}
