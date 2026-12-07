import React from 'react';
import { Lang } from '../data/i18n';
import { KlodaLogo } from './KlodaPrimitives';

interface VisualProps {
  lang: Lang;
  caption: string;
}

/**
 * Hero Architecture Visual — Direct Local-First Encrypted Transfer
 * Crisp vector + UI composition showing Mobile -> Direct Encrypted Stream -> Desktop with zero central servers.
 */
export const DocsArchitectureVisual: React.FC<VisualProps> = ({ lang, caption }) => {
  const isTr = lang === 'tr';

  return (
    <figure className="rounded-lg border border-dark-border bg-dark-surface overflow-hidden">
      <div className="relative bg-dark-background px-5 py-7 md:px-8 md:py-9 overflow-hidden">
        {/* Subtle technical dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(#3E3A36 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Kloda Mobile Device Frame */}
          <div className="md:col-span-4 flex justify-center">
            <div className="w-full max-w-[236px] rounded-[22px] bg-dark-surface border border-dark-border-strong p-3 shadow-sm">
              {/* Mobile Top Notch & Status */}
              <div className="flex items-center justify-between px-2 pb-2.5 border-b border-dark-border">
                <div className="flex items-center gap-1.5">
                  <KlodaLogo className="w-4 h-4" />
                  <span className="font-label text-label-md text-dark-on-surface">
                    {isTr ? 'Kloda Mobil' : 'Kloda Mobile'}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-dark-muted">iOS · Android</span>
              </div>

              {/* Mini Photo Grid */}
              <div className="pt-3 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-body text-dark-on-surface-secondary">
                    {isTr ? 'Seçili Kaynaklar' : 'Selected Sources'}
                  </span>
                  <span className="font-mono text-dark-primary tabular-nums">1.248</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    'from-[#3B3026] to-[#241E1A]',
                    'from-[#2E3832] to-[#1D231F]',
                    'from-[#382C26] to-[#231D1A]',
                    'from-[#2C3138] to-[#1C1F24]',
                    'from-[#423326] to-[#261E18]',
                    'from-[#2B332E] to-[#1B201D]',
                  ].map((grad, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded bg-gradient-to-br ${grad} border border-dark-border flex items-end justify-end p-1`}
                    >
                      <span className="material-symbols-outlined text-[11px] text-synced" aria-hidden="true">
                        check_circle
                      </span>
                    </div>
                  ))}
                </div>
                <div className="rounded bg-dark-background border border-dark-border px-2.5 py-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-dark-muted">Keystore / Enclave</span>
                  <span className="material-symbols-outlined text-[13px] text-dark-primary" aria-hidden="true">
                    lock
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Center: Encrypted Direct Channel + Zero Central Server Indicator */}
          <div className="md:col-span-4 flex flex-col items-center justify-center gap-3 text-center">
            {/* Crossed-out Central Server cue */}
            <div className="flex flex-col items-center gap-1 opacity-75">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-md border border-dashed border-dark-border-strong bg-dark-surface/50">
                <span className="material-symbols-outlined text-body-lg text-dark-muted" aria-hidden="true">
                  cloud_off
                </span>
              </div>
              <span className="font-body text-[11px] text-dark-muted">
                {isTr ? 'Merkezi dosya sunucusu yok' : 'No central file server'}
              </span>
            </div>

            {/* Animated Direct Encrypted Line */}
            <div className="w-full flex flex-col items-center gap-1.5">
              <svg viewBox="0 0 220 30" className="w-full max-w-[220px] h-7 hidden md:block" aria-hidden="true">
                <line x1="8" y1="15" x2="206" y2="15" stroke="#2E2B28" strokeWidth="2" />
                <line
                  x1="8"
                  y1="15"
                  x2="206"
                  y2="15"
                  stroke="#E8C3A1"
                  strokeWidth="2"
                  className="transfer-path-anim"
                />
                <circle cx="8" cy="15" r="3.5" fill="#E8C3A1" />
                <polygon points="214,15 202,9 202,21" fill="#E8C3A1" />
              </svg>
              <span className="material-symbols-outlined md:hidden text-dark-primary" aria-hidden="true">
                arrow_downward
              </span>
              <span className="font-mono text-[11px] text-dark-primary">SPKI-pinned TLS 1.3 mTLS</span>
              <span className="font-body text-[11px] text-dark-on-surface-secondary">
                {isTr ? 'Doğrudan uçtan uca şifreli aktarım' : 'Direct end-to-end encrypted transfer'}
              </span>
            </div>
          </div>

          {/* Right: Kloda Desktop Receiver Frame */}
          <div className="md:col-span-4 flex justify-center">
            <div className="w-full max-w-[270px] rounded-lg bg-dark-surface border border-dark-border-strong overflow-hidden shadow-sm">
              {/* Window Title Bar */}
              <div className="px-3 py-2 bg-dark-surface-secondary/70 border-b border-dark-border flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <KlodaLogo className="w-4 h-4" />
                  <span className="font-label text-label-md text-dark-on-surface">
                    {isTr ? 'Kloda Masaüstü' : 'Kloda Desktop'}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-dark-muted">macOS · Win 11</span>
              </div>

              {/* Clean Folder Structure Preview */}
              <div className="p-3.5 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono text-dark-primary">~/KlodaBackup/Phone/</span>
                  <span className="font-mono text-synced tabular-nums">100%</span>
                </div>

                <div className="rounded bg-dark-background border border-dark-border p-2.5 flex flex-col gap-1.5 font-mono text-[11px]">
                  <div className="flex items-center justify-between text-dark-on-surface">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[13px] text-dark-primary" aria-hidden="true">
                        folder
                      </span>
                      Photos/
                    </span>
                    <span className="text-dark-muted tabular-nums">1.190</span>
                  </div>
                  <div className="flex items-center justify-between text-dark-on-surface">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[13px] text-dark-primary" aria-hidden="true">
                        folder
                      </span>
                      Files/
                    </span>
                    <span className="text-dark-muted tabular-nums">58</span>
                  </div>
                  <div className="flex items-center justify-between text-dark-muted pt-1 border-t border-dark-border">
                    <span>.kloda/objects/</span>
                    <span>hardlinks</span>
                  </div>
                </div>

                <div className="flex items-center justify-between font-body text-[11px] text-dark-on-surface-secondary">
                  <span>{isTr ? 'Okunabilir yerel klasör' : 'Human-readable folder'}</span>
                  <span className="font-mono text-dark-muted">Keychain / TPM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="px-5 py-3.5 border-t border-dark-border bg-dark-surface font-body text-body-sm text-dark-on-surface-secondary">
        {caption}
      </figcaption>
    </figure>
  );
};

/**
 * Section 3 Quick Start Visual — Crystal-clear Desktop QR Display & Front-Facing Mobile Scanner UI
 * Eliminates any front/back phone ambiguity by showing both app screens cleanly side by side.
 */
export const DocsQrPairingVisual: React.FC<VisualProps> = ({ lang, caption }) => {
  const isTr = lang === 'tr';

  // Crisp deterministic 7x7 stylized QR matrix modules (excluding 3 corner finder patterns)
  const qrModules: [number, number][] = [
    [3, 0], [5, 0], [3, 1], [4, 2], [6, 2],
    [0, 3], [2, 3], [3, 3], [5, 3], [6, 3],
    [1, 4], [3, 4], [4, 4], [6, 4],
    [3, 5], [5, 5], [4, 6], [6, 6],
  ];

  return (
    <figure className="rounded-lg border border-dark-border bg-dark-surface overflow-hidden">
      <div className="relative bg-dark-background px-5 py-7 md:px-8 md:py-9 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'radial-gradient(#3E3A36 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Step A: Kloda Desktop Pairing Window */}
          <div className="md:col-span-5 rounded-lg bg-dark-surface border border-dark-border-strong overflow-hidden">
            <div className="px-3.5 py-2.5 bg-dark-surface-secondary/70 border-b border-dark-border flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <KlodaLogo className="w-4 h-4" />
                <span className="font-label text-label-md text-dark-on-surface">
                  {isTr ? '1. Masaüstü — Eşleştirme' : '1. Desktop — Pairing'}
                </span>
              </div>
              <span className="font-mono text-[10px] text-dark-primary">TLS 1.3 mTLS</span>
            </div>

            <div className="p-4 flex flex-col sm:flex-row items-center gap-4">
              {/* Crisp Vector QR Matrix */}
              <div className="w-[116px] h-[116px] shrink-0 rounded-md bg-dark-background border border-dark-border-strong p-2.5 flex items-center justify-center">
                <svg viewBox="0 0 110 110" className="w-full h-full" aria-hidden="true">
                  {/* Top-left finder */}
                  <rect x="4" y="4" width="30" height="30" rx="3" fill="none" stroke="#E8C3A1" strokeWidth="4" />
                  <rect x="13" y="13" width="12" height="12" rx="1.5" fill="#E8C3A1" />
                  {/* Top-right finder */}
                  <rect x="76" y="4" width="30" height="30" rx="3" fill="none" stroke="#E8C3A1" strokeWidth="4" />
                  <rect x="85" y="13" width="12" height="12" rx="1.5" fill="#E8C3A1" />
                  {/* Bottom-left finder */}
                  <rect x="4" y="76" width="30" height="30" rx="3" fill="none" stroke="#E8C3A1" strokeWidth="4" />
                  <rect x="13" y="85" width="12" height="12" rx="1.5" fill="#E8C3A1" />
                  {/* Data modules */}
                  {qrModules.map(([col, row], idx) => (
                    <rect
                      key={idx}
                      x={40 + col * 9.5}
                      y={40 + row * 9.5}
                      width="6.5"
                      height="6.5"
                      rx="1"
                      fill={idx % 3 === 0 ? '#E8C3A1' : '#F2EDE7'}
                      opacity={idx % 2 === 0 ? 0.95 : 0.72}
                    />
                  ))}
                  {/* Top-mid & left-mid data accents */}
                  <rect x="44" y="8" width="7" height="7" rx="1" fill="#F2EDE7" opacity="0.85" />
                  <rect x="56" y="8" width="7" height="7" rx="1" fill="#E8C3A1" />
                  <rect x="44" y="20" width="7" height="7" rx="1" fill="#E8C3A1" />
                  <rect x="56" y="20" width="7" height="7" rx="1" fill="#F2EDE7" opacity="0.7" />
                  <rect x="8" y="44" width="7" height="7" rx="1" fill="#F2EDE7" opacity="0.85" />
                  <rect x="20" y="44" width="7" height="7" rx="1" fill="#E8C3A1" />
                  <rect x="8" y="56" width="7" height="7" rx="1" fill="#E8C3A1" />
                  <rect x="20" y="56" width="7" height="7" rx="1" fill="#F2EDE7" opacity="0.7" />
                </svg>
              </div>

              {/* Pairing Details & Folder Approval */}
              <div className="flex flex-col gap-2 w-full">
                <span className="font-label text-label-md text-dark-on-surface">
                  {isTr ? 'Eşleştirme QR Kodu' : 'Pairing QR Code'}
                </span>
                <div className="rounded bg-dark-background border border-dark-border px-2.5 py-1.5 font-mono text-[10px] text-dark-muted">
                  SPKI: 9f:4a:7b:1c:e8:3a
                </div>
                <div className="rounded bg-dark-background border border-dark-border px-2.5 py-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-dark-on-surface-secondary truncate">
                    ~/KlodaBackup/
                  </span>
                  <span className="font-label text-[10px] text-synced whitespace-nowrap">
                    {isTr ? 'Klasör Onaylı' : 'Folder Approved'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Center Handshake Arrow */}
          <div className="md:col-span-2 flex flex-col items-center justify-center gap-2 text-center">
            <svg viewBox="0 0 110 26" className="w-full max-w-[110px] h-6 hidden md:block" aria-hidden="true">
              <line
                x1="8"
                y1="13"
                x2="96"
                y2="13"
                stroke="#E8C3A1"
                strokeWidth="2"
                className="transfer-path-anim"
              />
              <polygon points="104,13 92,7 92,19" fill="#E8C3A1" />
            </svg>
            <span className="material-symbols-outlined md:hidden text-dark-primary" aria-hidden="true">
              arrow_downward
            </span>
            <span className="font-mono text-[10px] text-dark-muted">
              {isTr ? 'QR Okut & Onayla' : 'Scan & Approve'}
            </span>
          </div>

          {/* Step B: Kloda Mobile Front Screen QR Scanner */}
          <div className="md:col-span-5 flex justify-center">
            <div className="w-full max-w-[260px] rounded-[22px] bg-dark-surface border border-dark-border-strong p-3">
              {/* Phone Top Bar */}
              <div className="flex items-center justify-between px-2 pb-2 border-b border-dark-border">
                <span className="font-label text-label-md text-dark-on-surface">
                  {isTr ? '2. Mobil — QR Tarayıcı' : '2. Mobile — QR Scanner'}
                </span>
                <span className="material-symbols-outlined text-[15px] text-dark-primary" aria-hidden="true">
                  qr_code_scanner
                </span>
              </div>

              {/* Camera Viewfinder Frame */}
              <div className="mt-3 rounded-md bg-dark-background border border-dark-border p-4 flex flex-col items-center gap-3">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  {/* Viewfinder amber corner brackets */}
                  <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-dark-primary rounded-tl-sm" />
                  <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-dark-primary rounded-tr-sm" />
                  <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-dark-primary rounded-bl-sm" />
                  <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-dark-primary rounded-br-sm" />
                  {/* Locked-on QR Target Icon */}
                  <span className="material-symbols-outlined text-[36px] text-dark-on-surface/80" aria-hidden="true">
                    qr_code_2
                  </span>
                </div>

                {/* Verified Handshake Banner */}
                <div className="w-full rounded bg-dark-surface border border-dark-border px-2.5 py-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-synced">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      verified_user
                    </span>
                    {isTr ? 'SPKI Doğrulandı' : 'SPKI Verified'}
                  </span>
                  <span className="font-mono text-[10px] text-dark-muted">mTLS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="px-5 py-3.5 border-t border-dark-border bg-dark-surface font-body text-body-sm text-dark-on-surface-secondary">
        {caption}
      </figcaption>
    </figure>
  );
};

/**
 * Section 4 Storage Destinations Visual — Architectural Multi-Destination Hub
 * Shows Kloda Mobile routing directly to Desktop/LAN, Server Protocols, and OAuth 2.0 PKCE Clouds.
 */
export const DocsStorageVaultVisual: React.FC<VisualProps> = ({ lang, caption }) => {
  const isTr = lang === 'tr';

  const lanes = [
    {
      icon: 'laptop_mac',
      title: isTr ? 'Masaüstü & Yerel Ağ' : 'Desktop & Local LAN',
      items: ['PC Desktop (TLS 1.3 mTLS)', 'SMB3 / NAS'],
      protocol: isTr ? 'Doğrudan Yerel Ağ' : 'Direct Local Network',
    },
    {
      icon: 'dns',
      title: isTr ? 'Sunucu Protokolleri' : 'Server Protocols',
      items: ['WebDAV (MKCOL)', 'SFTP · FTPS · Nextcloud'],
      protocol: isTr ? 'Kendi Sunucun / Router' : 'Self-Hosted / Router',
    },
    {
      icon: 'cloud_done',
      title: isTr ? 'Bulut (OAuth 2.0 PKCE)' : 'Cloud (OAuth 2.0 PKCE)',
      items: ['Dropbox · OneDrive', 'Yandex Disk'],
      protocol: isTr ? 'Aracısız Açık İstemci' : 'Broker-Free Public Client',
    },
  ];

  return (
    <figure className="rounded-lg border border-dark-border bg-dark-surface overflow-hidden">
      <div className="relative bg-dark-background px-5 py-7 md:px-8 md:py-9 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'radial-gradient(#3E3A36 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Source Hub: Kloda Mobile */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start gap-3">
            <div className="w-full rounded-lg bg-dark-surface border border-dark-border-strong p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <KlodaLogo className="w-5 h-5" />
                  <span className="font-label text-label-lg text-dark-on-surface">Kloda V1</span>
                </div>
                <span className="font-mono text-mono-sm text-dark-primary tabular-nums">
                  {isTr ? '9 Hedef' : '9 Targets'}
                </span>
              </div>
              <p className="font-body text-body-sm text-dark-on-surface-secondary leading-5">
                {isTr
                  ? 'Tek uygulama içinden yerel disk, NAS, router, SFTP/WebDAV veya kendi bulut hesabına doğrudan yedekleme.'
                  : 'Back up directly from one app to your PC, NAS, router, SFTP/WebDAV server, or cloud account.'}
              </p>
              <div className="pt-2 border-t border-dark-border flex items-center justify-between font-mono text-[11px] text-dark-muted">
                <span>{isTr ? 'Çoklu hedef' : 'Multi-target'}</span>
                <span className="text-synced">SHA-256</span>
              </div>
            </div>
          </div>

          {/* Vector Branching Connectors (Desktop) */}
          <div className="hidden lg:flex lg:col-span-2 items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 110 180" className="w-full h-[180px]" fill="none">
              <path d="M4 90 C44 90, 52 28, 102 28" stroke="#E8C3A1" strokeWidth="1.75" className="transfer-path-anim" />
              <path d="M4 90 L102 90" stroke="#E8C3A1" strokeWidth="1.75" className="transfer-path-anim" />
              <path d="M4 90 C44 90, 52 152, 102 152" stroke="#E8C3A1" strokeWidth="1.75" className="transfer-path-anim" />
              <circle cx="4" cy="90" r="3.5" fill="#E8C3A1" />
              <circle cx="102" cy="28" r="3" fill="#5FA374" />
              <circle cx="102" cy="90" r="3" fill="#E8C3A1" />
              <circle cx="102" cy="152" r="3" fill="#E8C3A1" />
            </svg>
          </div>

          {/* 3 Destination Lanes */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {lanes.map((lane) => (
              <div
                key={lane.title}
                className="rounded-md bg-dark-surface border border-dark-border p-3.5 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded bg-dark-background border border-dark-border flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-body-lg text-dark-primary" aria-hidden="true">
                    {lane.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <span className="font-label text-label-lg text-dark-on-surface">{lane.title}</span>
                    <span className="font-mono text-[11px] text-dark-muted">{lane.protocol}</span>
                  </div>
                  <span className="font-body text-body-sm text-dark-on-surface-secondary">
                    {lane.items.join(' · ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <figcaption className="px-5 py-3.5 border-t border-dark-border bg-dark-surface font-body text-body-sm text-dark-on-surface-secondary">
        {caption}
      </figcaption>
    </figure>
  );
};
