import { useMemo, useState } from 'react';
import {
  Eye,
  Users,
  CheckCircle2,
  UserCheck,
  HelpCircle,
  UserX,
  Clock,
  Search,
  Download,
  QrCode,
  Globe,
} from 'lucide-react';
import { useInvitation } from '../../../hooks/useAdminInvitations';
import { useGuestsList } from '../../../hooks/useGuests';
import { useAdminRsvpList } from '../../../hooks/useAdminRsvp';

const ATTENDANCE_BADGES = {
  hadir: {
    label: 'Bisa Hadir',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  ragu: {
    label: 'InsyaAllah / Ragu',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  tidak_hadir: {
    label: 'Tidak Hadir',
    className: 'bg-rose-50 text-rose-700 border-rose-200',
  },
};

const SIDE_BADGE_CLASSES = {
  bride: 'bg-pink-50 text-pink-700 border-pink-200',
  groom: 'bg-sky-50 text-sky-700 border-sky-200',
  both: 'bg-slate-100 text-slate-700 border-slate-200',
};

function getSideLabel(sideId, brideShort = '', groomShort = '') {
  if (sideId === 'bride') return brideShort ? `Wanita (${brideShort})` : 'Pihak Wanita';
  if (sideId === 'groom') return groomShort ? `Pria (${groomShort})` : 'Pihak Pria';
  return 'Bersama';
}

function normalizeGuestName(name) {
  return String(name || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function formatDateTimeId(iso) {
  if (!iso) return '-';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AnalyticsTab({ invitationId }) {
  const { data: invitation } = useInvitation(invitationId);
  const { data: guests = [] } = useGuestsList(invitationId);
  const { data: rsvpData, isLoading: isRsvpLoading } = useAdminRsvpList(invitationId);

  const [activeTab, setActiveTab] = useState('all');
  const [sideFilter, setSideFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const brideShortName =
    invitation?.bride_nickname ||
    (invitation?.bride_name ? String(invitation.bride_name).split(' ')[0] : '');
  const groomShortName =
    invitation?.groom_nickname ||
    (invitation?.groom_name ? String(invitation.groom_name).split(' ')[0] : '');

  const guestSideByName = useMemo(() => {
    const map = new Map();
    for (const g of guests) {
      const key = normalizeGuestName(g.name);
      if (key && !map.has(key)) {
        map.set(key, g.side || 'both');
      }
    }
    return map;
  }, [guests]);

  const entries = useMemo(() => rsvpData?.data ?? [], [rsvpData]);

  const stats = useMemo(() => {
    const hadirEntries = entries.filter((e) => e.attendance === 'hadir');
    const raguEntries = entries.filter((e) => e.attendance === 'ragu');
    const tidakHadirEntries = entries.filter((e) => e.attendance === 'tidak_hadir');

    const hadirPax = hadirEntries.reduce((sum, e) => sum + (Number(e.guest_count) || 1), 0);
    const raguPax = raguEntries.reduce((sum, e) => sum + (Number(e.guest_count) || 1), 0);

    const respondedNameSet = new Set(
      entries.map((e) => normalizeGuestName(e.guest_name)).filter(Boolean)
    );
    const unconfirmedGuests = guests.filter(
      (g) => !respondedNameSet.has(normalizeGuestName(g.name))
    );

    const totalResponses = entries.length;
    const hadirPct = totalResponses > 0 ? Math.round((hadirEntries.length / totalResponses) * 100) : 0;
    const raguPct = totalResponses > 0 ? Math.round((raguEntries.length / totalResponses) * 100) : 0;
    const tidakHadirPct =
      totalResponses > 0 ? Math.round((tidakHadirEntries.length / totalResponses) * 100) : 0;

    return {
      hadirCount: hadirEntries.length,
      hadirPax,
      hadirPct,
      raguCount: raguEntries.length,
      raguPax,
      raguPct,
      tidakHadirCount: tidakHadirEntries.length,
      tidakHadirPct,
      unconfirmedGuests,
    };
  }, [entries, guests]);

  const filteredRsvpRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((e) => {
      if (activeTab !== 'all' && activeTab !== 'unconfirmed' && e.attendance !== activeTab) {
        return false;
      }
      if (sideFilter !== 'all') {
        const matchedSide = guestSideByName.get(normalizeGuestName(e.guest_name)) || null;
        if (matchedSide !== sideFilter) return false;
      }
      if (!q) return true;
      return (
        (e.guest_name ?? '').toLowerCase().includes(q) ||
        (e.message ?? '').toLowerCase().includes(q)
      );
    });
  }, [entries, activeTab, sideFilter, guestSideByName, searchQuery]);

  const filteredUnconfirmed = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return stats.unconfirmedGuests.filter((g) => {
      if (sideFilter !== 'all' && (g.side || 'both') !== sideFilter) {
        return false;
      }
      if (!q) return true;
      return (
        (g.name ?? '').toLowerCase().includes(q) ||
        (g.category ?? '').toLowerCase().includes(q) ||
        (g.phone ?? '').toLowerCase().includes(q)
      );
    });
  }, [stats.unconfirmedGuests, sideFilter, searchQuery]);

  const handleExportCsv = () => {
    if (activeTab === 'unconfirmed') {
      if (filteredUnconfirmed.length === 0) return;
      const headers = ['No', 'Nama Tamu', 'Tamu Pihak', 'Kategori', 'No HP', 'Status Undangan'];
      const rows = filteredUnconfirmed.map((g, idx) => [
        idx + 1,
        `"${(g.name || '').replace(/"/g, '""')}"`,
        `"${getSideLabel(g.side || 'both', brideShortName, groomShortName).replace(/"/g, '""')}"`,
        `"${(g.category || '-').replace(/"/g, '""')}"`,
        `"${(g.phone || '-').replace(/"/g, '""')}"`,
        g.status_sent ? 'Sudah Dikirim' : 'Belum Dikirim',
      ]);
      const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
      downloadCsv(csv, `belum-konfirmasi-${invitationId}.csv`);
      return;
    }

    if (filteredRsvpRows.length === 0) return;
    const headers = ['No', 'Nama Tamu', 'Tamu Pihak', 'Status Kehadiran', 'Jumlah Tamu', 'Sumber', 'Ucapan', 'Waktu Konfirmasi'];
    const rows = filteredRsvpRows.map((e, idx) => {
      const matchedSide = guestSideByName.get(normalizeGuestName(e.guest_name));
      const sideText = matchedSide ? getSideLabel(matchedSide, brideShortName, groomShortName) : '-';
      return [
        idx + 1,
        `"${(e.guest_name || '').replace(/"/g, '""')}"`,
        `"${sideText.replace(/"/g, '""')}"`,
        ATTENDANCE_BADGES[e.attendance]?.label || e.attendance,
        e.attendance === 'tidak_hadir' ? 0 : Number(e.guest_count) || 1,
        e.source === 'qr_paper' ? 'QR Undangan Kertas' : 'Undangan Digital',
        `"${(e.message || '').replace(/"/g, '""')}"`,
        `"${formatDateTimeId(e.created_at)}"`,
      ];
    });
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    downloadCsv(csv, `statistik-kehadiran-${invitationId}.csv`);
  };

  const filterTabs = [
    { id: 'all', label: `Semua RSVP (${entries.length})` },
    { id: 'hadir', label: `Bisa Hadir (${stats.hadirCount})` },
    { id: 'ragu', label: `InsyaAllah / Ragu (${stats.raguCount})` },
    { id: 'tidak_hadir', label: `Tidak Hadir (${stats.tidakHadirCount})` },
    { id: 'unconfirmed', label: `Belum Konfirmasi (${stats.unconfirmedGuests.length})` },
  ];

  const currentExportCount =
    activeTab === 'unconfirmed' ? filteredUnconfirmed.length : filteredRsvpRows.length;

  return (
    <div className="space-y-6">
      {/* Trafik Utama */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6 shadow-sm">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            Statistik &amp; Trafik Pengunjung Undangan
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Pantau performa sebaran undangan digital dan rekap konfirmasi kehadiran tamu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-2">
            <Eye className="w-8 h-8 text-indigo-500 mx-auto" />
            <div className="text-3xl font-semibold text-slate-800">
              {invitation?.views_count ?? 0}
            </div>
            <div className="text-xs text-slate-500 font-medium">Total Pengunjung Membuka Web</div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-2">
            <Users className="w-8 h-8 text-emerald-500 mx-auto" />
            <div className="text-3xl font-semibold text-slate-800">{guests.length}</div>
            <div className="text-xs text-slate-500 font-medium">Tamu Dalam Daftar Broadcast</div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-purple-500 mx-auto" />
            <div className="text-3xl font-semibold text-slate-800">{entries.length}</div>
            <div className="text-xs text-slate-500 font-medium">Total Respon RSVP Masuk</div>
          </div>
        </div>
      </div>

      {/* Ringkasan & Tabel Konfirmasi Kehadiran */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-800">
              Rekap &amp; Daftar Konfirmasi Kehadiran Tamu
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Rincian tamu yang menyatakan bisa hadir, ragu-ragu, berhalangan, dan belum merespon dari daftar broadcast.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={currentExportCount === 0}
            className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-white rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh Tabel CSV</span>
          </button>
        </div>

        {/* Kartu Ringkasan Kehadiran */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('hadir')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === 'hadir'
                ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-500/20'
                : 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-emerald-700">Bisa Hadir</span>
              <UserCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-emerald-900 tabular-nums">
              {stats.hadirCount}
              <span className="text-xs font-medium text-emerald-700 ml-1">respon</span>
            </div>
            <div className="mt-0.5 text-[11px] text-emerald-700">
              Estimasi <strong>{stats.hadirPax}</strong> tamu hadir ({stats.hadirPct}%)
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ragu')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === 'ragu'
                ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-500/20'
                : 'bg-amber-50/50 border-amber-200 hover:bg-amber-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-amber-700">InsyaAllah / Ragu</span>
              <HelpCircle className="w-4 h-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-amber-900 tabular-nums">
              {stats.raguCount}
              <span className="text-xs font-medium text-amber-700 ml-1">respon</span>
            </div>
            <div className="mt-0.5 text-[11px] text-amber-700">
              Estimasi <strong>{stats.raguPax}</strong> tamu ({stats.raguPct}%)
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tidak_hadir')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === 'tidak_hadir'
                ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-500/20'
                : 'bg-rose-50/50 border-rose-200 hover:bg-rose-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-rose-700">Tidak Hadir</span>
              <UserX className="w-4 h-4 text-rose-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-rose-900 tabular-nums">
              {stats.tidakHadirCount}
              <span className="text-xs font-medium text-rose-700 ml-1">respon</span>
            </div>
            <div className="mt-0.5 text-[11px] text-rose-700">
              Berhalangan hadir ({stats.tidakHadirPct}%)
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('unconfirmed')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === 'unconfirmed'
                ? 'bg-slate-100 border-slate-400 ring-2 ring-slate-400/20'
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100/80'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-600">Belum Konfirmasi</span>
              <Clock className="w-4 h-4 text-slate-500" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-800 tabular-nums">
              {stats.unconfirmedGuests.length}
              <span className="text-xs font-medium text-slate-500 ml-1">tamu</span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">
              Dari {guests.length} daftar broadcast
            </div>
          </button>
        </div>

        {/* Proporsi Visual */}
        {entries.length > 0 && (
          <div className="space-y-1.5">
            <div className="h-2.5 w-full rounded-full overflow-hidden bg-slate-100 flex">
              {stats.hadirPct > 0 && (
                <div
                  style={{ width: `${stats.hadirPct}%` }}
                  className="bg-emerald-500 h-full transition-all"
                  title={`Bisa Hadir: ${stats.hadirPct}%`}
                />
              )}
              {stats.raguPct > 0 && (
                <div
                  style={{ width: `${stats.raguPct}%` }}
                  className="bg-amber-400 h-full transition-all"
                  title={`InsyaAllah / Ragu: ${stats.raguPct}%`}
                />
              )}
              {stats.tidakHadirPct > 0 && (
                <div
                  style={{ width: `${stats.tidakHadirPct}%` }}
                  className="bg-rose-500 h-full transition-all"
                  title={`Tidak Hadir: ${stats.tidakHadirPct}%`}
                />
              )}
            </div>
          </div>
        )}

        {/* Filter Tabs & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
            <select
              value={sideFilter}
              onChange={(e) => setSideFilter(e.target.value)}
              className="w-full sm:w-44 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option value="all">Semua Pihak Tamu</option>
              <option value="bride">{getSideLabel('bride', brideShortName, groomShortName)}</option>
              <option value="groom">{getSideLabel('groom', brideShortName, groomShortName)}</option>
              <option value="both">Bersama / Umum</option>
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === 'unconfirmed'
                    ? 'Cari nama tamu / kategori...'
                    : 'Cari nama tamu / ucapan...'
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Tabel */}
        {isRsvpLoading ? (
          <p className="text-xs text-slate-400 py-8 text-center">Memuat data konfirmasi...</p>
        ) : activeTab === 'unconfirmed' ? (
          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10.5px] tracking-wider">
                <tr>
                  <th className="py-3 px-4 w-12">No</th>
                  <th className="py-3 px-4">Nama Tamu</th>
                  <th className="py-3 px-4">Tamu Pihak</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">No. WhatsApp</th>
                  <th className="py-3 px-4">Status Broadcast</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUnconfirmed.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 px-4 text-center text-slate-400">
                      {guests.length === 0
                        ? 'Belum ada tamu di Daftar Broadcast.'
                        : 'Semua tamu di daftar broadcast sudah memberikan konfirmasi atau tidak cocok dengan pencarian.'}
                    </td>
                  </tr>
                ) : (
                  filteredUnconfirmed.map((guest, idx) => {
                    const gSide = guest.side || 'both';
                    return (
                    <tr key={guest.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 text-slate-400 tabular-nums">{idx + 1}</td>
                      <td className="py-3 px-4 font-semibold text-slate-800">{guest.name}</td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border ${
                            SIDE_BADGE_CLASSES[gSide] || SIDE_BADGE_CLASSES.both
                          }`}
                        >
                          {getSideLabel(gSide, brideShortName, groomShortName)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{guest.category || '-'}</td>
                      <td className="py-3 px-4 text-slate-600 tabular-nums">
                        {guest.phone || '-'}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border ${
                            guest.status_sent
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {guest.status_sent ? 'Sudah Dikirim' : 'Belum Dikirim'}
                        </span>
                      </td>
                    </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10.5px] tracking-wider">
                <tr>
                  <th className="py-3 px-4 w-12">No</th>
                  <th className="py-3 px-4">Nama Tamu</th>
                  <th className="py-3 px-4">Tamu Pihak</th>
                  <th className="py-3 px-4">Status Kehadiran</th>
                  <th className="py-3 px-4">Jumlah</th>
                  <th className="py-3 px-4">Sumber</th>
                  <th className="py-3 px-4">Ucapan / Doa</th>
                  <th className="py-3 px-4 whitespace-nowrap">Waktu Konfirmasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRsvpRows.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 px-4 text-center text-slate-400">
                      {entries.length === 0
                        ? 'Belum ada tamu yang mengisi konfirmasi kehadiran (RSVP).'
                        : 'Tidak ada data konfirmasi yang cocok dengan filter / pencarian.'}
                    </td>
                  </tr>
                ) : (
                  filteredRsvpRows.map((entry, idx) => {
                    const badge =
                      ATTENDANCE_BADGES[entry.attendance] ?? ATTENDANCE_BADGES.hadir;
                    const paxCount =
                      entry.attendance === 'tidak_hadir' ? 0 : Number(entry.guest_count) || 1;
                    const matchedSide = guestSideByName.get(normalizeGuestName(entry.guest_name));
                    return (
                      <tr key={entry.id} className="hover:bg-slate-50/70 align-top">
                        <td className="py-3 px-4 text-slate-400 tabular-nums">{idx + 1}</td>
                        <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                          {entry.guest_name}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          {matchedSide ? (
                            <span
                              className={`inline-flex px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border ${
                                SIDE_BADGE_CLASSES[matchedSide] || SIDE_BADGE_CLASSES.both
                              }`}
                            >
                              {getSideLabel(matchedSide, brideShortName, groomShortName)}
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[11px]">-</span>
                          )}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-700 whitespace-nowrap tabular-nums">
                          {paxCount > 0 ? `${paxCount} Orang` : '-'}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          {entry.source === 'qr_paper' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                              <QrCode className="w-3 h-3" />
                              <span>QR Kertas</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-slate-50 text-slate-600 border border-slate-200">
                              <Globe className="w-3 h-3" />
                              <span>Digital</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-600 max-w-xs">
                          {entry.message ? (
                            <span className="line-clamp-2">{entry.message}</span>
                          ) : (
                            <span className="text-slate-300">-</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-500 whitespace-nowrap tabular-nums">
                          {formatDateTimeId(entry.created_at)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function downloadCsv(csvContent, filename) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
