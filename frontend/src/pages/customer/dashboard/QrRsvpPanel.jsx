import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  QrCode,
  X,
  AlertTriangle,
} from 'lucide-react';

export default function QrRsvpPanel({
  invitation,
  selectedGuestName = '',
  onClearGuest,
  onClose,
  showToast,
}) {
  const [guestLabel, setGuestLabel] = useState(selectedGuestName || '');
  const [directOpenForm, setDirectOpenForm] = useState(true);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [qrSvg, setQrSvg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setGuestLabel(selectedGuestName || '');
  }, [selectedGuestName]);

  const qrUrl = useMemo(() => {
    if (!invitation?.slug || typeof window === 'undefined') return '';
    const params = new URLSearchParams();
    if (guestLabel.trim()) {
      params.set('to', guestLabel.trim());
    }
    params.set('src', 'qr');
    if (directOpenForm) {
      params.set('rsvp', '1');
    }
    return `${window.location.origin}/${invitation.slug}?${params.toString()}`;
  }, [invitation?.slug, guestLabel, directOpenForm]);

  useEffect(() => {
    if (!qrUrl) return undefined;
    let active = true;

    QRCode.toDataURL(qrUrl, {
      width: 1024,
      margin: 3,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#18181b',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});

    QRCode.toString(qrUrl, {
      type: 'svg',
      width: 512,
      margin: 3,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#18181b',
        light: '#ffffff',
      },
    })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [qrUrl]);

  const fileBaseName = useMemo(() => {
    const slugPart = invitation?.slug || 'undangan';
    const guestPart = guestLabel.trim()
      ? `-${guestLabel
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '')}`
      : '-umum';
    return `qr-rsvp-${slugPart}${guestPart}`;
  }, [invitation?.slug, guestLabel]);

  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `${fileBaseName}.png`;
    link.click();
    showToast?.('QR Code PNG siap cetak berhasil diunduh!');
  };

  const handleDownloadSvg = () => {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileBaseName}.svg`;
    link.click();
    URL.revokeObjectURL(url);
    showToast?.('QR Code SVG (vektor) berhasil diunduh!');
  };

  const handleCopyUrl = async () => {
    if (!qrUrl) return;
    try {
      await navigator.clipboard.writeText(qrUrl);
      setCopied(true);
      showToast?.('Link QR Code berhasil disalin!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <QrCode className="w-4 h-4 text-amber-700 shrink-0" />
            <span>QR Code Formulir RSVP (Undangan Kertas)</span>
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            Unduh QR Code untuk ditempel di undangan fisik/kertas. Tamu yang scan otomatis tercatat sebagai{' '}
            <strong>QR Kertas</strong> di rekap tab <strong>RSVP</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-lg bg-white/80 hover:bg-white text-slate-500 hover:text-slate-800 inline-flex items-center justify-center shrink-0 cursor-pointer border border-amber-200"
          title="Tutup Panel QR"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {!invitation?.is_published && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-rose-800">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>
            Undangan ini masih berstatus <strong>Draft</strong>. Pastikan status undangan sudah{' '}
            <strong>Tayang Publik</strong> di tab <em>Acara &amp; Mempelai</em> agar tamu yang scan QR bisa membuka link dan mengirim konfirmasi RSVP.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-5 items-center">
        {/* QR Preview Card */}
        <div className="bg-white border border-amber-200 rounded-2xl p-4 flex flex-col items-center text-center shadow-xs mx-auto w-full max-w-[240px]">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="QR Code Konfirmasi Kehadiran"
              className="w-44 h-44 object-contain rounded-lg"
            />
          ) : (
            <div className="w-44 h-44 rounded-lg bg-slate-100 animate-pulse" />
          )}
          <span className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-700">
            {guestLabel.trim() ? `Khusus: ${guestLabel.trim()}` : 'QR Umum (Semua Tamu)'}
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5">
            Resolusi 1024×1024px • Siap Cetak
          </span>
        </div>

        {/* Settings & Download Buttons */}
        <div className="space-y-3.5 text-xs">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <label className="font-bold text-slate-700">
                Nama Tamu Personal (Opsional)
              </label>
              {guestLabel.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setGuestLabel('');
                    onClearGuest?.();
                  }}
                  className="text-[11px] text-amber-800 underline cursor-pointer"
                >
                  Ubah ke QR Umum
                </button>
              )}
            </div>
            <input
              type="text"
              value={guestLabel}
              onChange={(e) => setGuestLabel(e.target.value)}
              placeholder="Kosongkan untuk 1 QR umum, atau isi nama tamu (mis: Bpk. Ahmad)"
              className="w-full bg-white border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Jika dikosongkan, tamu akan mengetik namanya sendiri saat scan. Jika diisi (atau klik ikon QR di baris tamu), nama tamu otomatis terisi di form konfirmasi.
            </p>
          </div>

          <label className="flex items-center gap-2.5 bg-white border border-amber-200/80 rounded-xl px-3.5 py-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={directOpenForm}
              onChange={(e) => setDirectOpenForm(e.target.checked)}
              className="rounded border-slate-300 text-amber-700 focus:ring-0"
            />
            <span className="text-slate-700 font-medium">
              Langsung buka formulir RSVP saat QR di-scan (<code>?rsvp=1</code>)
            </span>
          </label>

          <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-slate-600 truncate">{qrUrl}</span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Tersalin' : 'Salin'}</span>
              </button>
              <a
                href={qrUrl}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold inline-flex items-center gap-1"
                title="Uji link QR"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Tes</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={!qrDataUrl}
              className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl font-semibold inline-flex items-center gap-2 shadow-sm cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>Download PNG (Siap Cetak)</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              disabled={!qrSvg}
              className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>Download SVG (Vektor)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
