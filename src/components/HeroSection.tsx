import React, { useState } from 'react';
import { Lang, TranslationDict } from '../data/i18n';
import { DestinationKey, GITHUB_REPO_URL, IMAGES } from '../data/klodaData';
import { useLatestRelease } from '../hooks/useLatestRelease';
import { KlodaLogo, SafeImage } from './KlodaPrimitives';

type DesktopTab = 'home' | 'pair' | 'incoming' | 'backups';

interface HeroSectionProps {
  lang: Lang;
  t: TranslationDict;
  onSelectDestination: (dest: DestinationKey) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, t, onSelectDestination }) => {
  const { version: latestVersion } = useLatestRelease();
  const [desktopTab, setDesktopTab] = useState<DesktopTab>('home');
  const [mobileTarget, setMobileTarget] = useState<'mac' | 'nas'>('mac');
  const [pairSeed, setPairSeed] = useState('KLD-849-20A');

  const refreshPairSeed = () => {
    const code = Math.floor(100 + Math.random() * 899);
    const suffix = Math.random().toString(36).substring(2, 5).toUpperCase();
    setPairSeed(`KLD-${code}-${suffix}`);
  };

  const handleDestinationJump = (dest: DestinationKey) => {
    onSelectDestination(dest);
    const el = document.getElementById('storage');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="pt-14 pb-20 md:pt-20 md:pb-28 border-b border-dark-border overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg">
        {/* Editorial Hero Copy */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-lg mb-14 md:mb-20">
          <div className="inline-flex items-center gap-gutter-sm px-3.5 py-1.5 rounded-full bg-dark-surface border border-dark-border text-dark-on-surface-secondary">
            <span className="w-2 h-2 rounded-full bg-dark-primary" />
            <span className="font-label text-label-md">{t.hero_eyebrow}</span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-background text-balance">
            {t.hero_title}
          </h1>

          <p className="font-body text-body-lg text-dark-on-surface-secondary max-w-2xl text-pretty">
            {t.hero_subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-2">
            <a
              href="#download"
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                download
              </span>
              <span>{t.hero_cta_primary}</span>
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-dark-surface text-dark-on-surface border border-dark-border-strong font-label text-label-lg transition-colors duration-state-change hover:bg-dark-surface-secondary whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                code
              </span>
              <span>{t.hero_cta_secondary}</span>
            </a>
          </div>
        </div>

        {/* Hero Visual Composition: Mobile App + Animated Transfer Paths + Desktop App + Warm Memories + Storage Destinations */}
        <div className="relative rounded-xl bg-dark-surface/90 border border-dark-border p-4 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            {/* Mobile App Frame (left, 4 cols) */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[300px] rounded-xl bg-dark-background border border-dark-border-strong p-3 flex flex-col gap-gutter-md">
                {/* Phone Top Bar */}
                <div className="flex items-center justify-between px-2 pt-1">
                  <span className="font-label text-label-md text-dark-muted tabular-nums">09:41</span>
                  <div className="flex items-center gap-1.5 text-dark-muted">
                    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                      wifi
                    </span>
                    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                      battery_full
                    </span>
                  </div>
                </div>

                {/* Warm Memory Photo Header inside Mobile App */}
                <div className="relative rounded-lg overflow-hidden border border-dark-border h-36">
                  <SafeImage
                    src={IMAGES.heroMemories}
                    alt={
                      lang === 'tr'
                        ? 'Masada sıcak ışık altında basılı aile fotoğrafları'
                        : 'Printed family photos on a warm sunlit table'
                    }
                    className="w-full h-full object-cover"
                    fallbackIcon="photo_library"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-background via-dark-background/40 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                    <div>
                      <p className="font-label text-label-md text-dark-on-background">{t.mock_mobile_album}</p>
                      <p className="font-body text-body-sm text-dark-on-surface-secondary tabular-nums">
                        {t.mock_mobile_count}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-dark-surface border border-dark-border">
                      <KlodaLogo className="w-5 h-5" />
                    </span>
                  </div>
                </div>

                {/* Mobile Sync Targets */}
                <div className="flex flex-col gap-gutter-sm px-1 pb-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileTarget('mac');
                      setDesktopTab('home');
                    }}
                    className={`w-full text-left rounded-md bg-dark-surface border px-3 py-2.5 flex items-center justify-between transition-colors duration-state-change ${
                      mobileTarget === 'mac' ? 'border-dark-primary/70' : 'border-dark-border hover:border-dark-border-strong'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-body-lg text-dark-primary" aria-hidden="true">
                        laptop_mac
                      </span>
                      <div>
                        <p className="font-label text-label-md text-dark-on-surface">MacBook Pro</p>
                        <p className="font-body text-body-sm text-dark-muted">{t.mock_local_wifi}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 font-label text-label-md text-synced whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-synced" />
                      <span>{t.status_synced}</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileTarget('nas');
                      setDesktopTab('incoming');
                    }}
                    className={`w-full text-left rounded-md bg-dark-surface border px-3 py-2.5 flex items-center justify-between transition-colors duration-state-change ${
                      mobileTarget === 'nas' ? 'border-dark-primary/70' : 'border-dark-border hover:border-dark-border-strong'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-body-lg text-dark-on-surface-secondary"
                        aria-hidden="true"
                      >
                        dns
                      </span>
                      <div>
                        <p className="font-label text-label-md text-dark-on-surface">Ev NAS (SMB)</p>
                        <p className="font-body text-body-sm text-dark-muted tabular-nums">
                          {lang === 'tr' ? '12 / 14 fotoğraf' : '12 / 14 photos'}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 font-label text-label-md text-syncing whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-syncing" />
                      <span>{t.status_syncing}</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Animated Transfer Path Connector (center, 1 col) */}
            <div className="lg:col-span-1 flex items-center justify-center py-2 lg:py-0">
              <svg viewBox="0 0 80 40" fill="none" className="hidden lg:block w-16 h-8 text-dark-primary" aria-hidden="true">
                <path d="M4 20 H72" stroke="#3E3A36" strokeWidth="2" />
                <path d="M4 20 H72" stroke="#E8C3A1" strokeWidth="2" strokeLinecap="round" className="transfer-path-anim" />
                <circle cx="72" cy="20" r="4" fill="#E8C3A1" />
              </svg>
              <svg viewBox="0 0 28 48" fill="none" className="lg:hidden w-7 h-12 text-dark-primary" aria-hidden="true">
                <path d="M14 4 V44" stroke="#3E3A36" strokeWidth="2" />
                <path d="M14 4 V44" stroke="#E8C3A1" strokeWidth="2" strokeLinecap="round" className="transfer-path-anim" />
                <circle cx="14" cy="42" r="4" fill="#E8C3A1" />
              </svg>
            </div>

            {/* Desktop App Window + Storage Destinations (right, 7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="rounded-lg bg-dark-background border border-dark-border-strong overflow-hidden">
                {/* Window Chrome */}
                <div className="px-4 py-2.5 border-b border-dark-border bg-dark-surface flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-dark-border-strong" />
                    <span className="w-2.5 h-2.5 rounded-full bg-dark-border-strong" />
                    <span className="w-2.5 h-2.5 rounded-full bg-dark-border-strong" />
                  </div>
                  <span className="font-label text-label-md text-dark-muted">{t.mock_desktop_title}</span>
                  <span className="font-mono text-mono-sm text-dark-muted">{latestVersion}</span>
                </div>

                {/* Desktop App Interior */}
                <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[290px]">
                  {/* Sidebar */}
                  <div className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-dark-border p-3 bg-dark-surface flex flex-col justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-2 px-2 py-1.5 mb-1">
                        <KlodaLogo className="w-4 h-4" />
                        <span className="font-headline text-label-lg text-dark-on-surface">Kloda</span>
                      </div>

                      <span className="px-2 pt-1 font-label text-label-sm text-dark-muted uppercase">
                        {t.mock_nav_receiver}
                      </span>

                      {(
                        [
                          { id: 'home', icon: 'home', label: t.mock_nav_home },
                          { id: 'pair', icon: 'qr_code_2', label: t.mock_nav_pair },
                          { id: 'incoming', icon: 'download', label: t.mock_nav_incoming },
                          { id: 'backups', icon: 'folder_open', label: t.mock_nav_backups },
                        ] as const
                      ).map((item) => {
                        const active = desktopTab === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setDesktopTab(item.id)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-md flex items-center gap-2 transition-colors duration-state-change ${
                              active
                                ? 'bg-dark-surface-secondary text-dark-on-surface'
                                : 'text-dark-on-surface-secondary hover:bg-dark-surface-secondary/50 hover:text-dark-on-surface'
                            }`}
                          >
                            <span
                              className={`material-symbols-outlined text-body-md ${active ? 'text-dark-primary' : ''}`}
                              aria-hidden="true"
                            >
                              {item.icon}
                            </span>
                            <span className="font-label text-label-md truncate">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="rounded bg-dark-background border border-dark-border px-2.5 py-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-synced shrink-0" />
                      <span className="font-label text-label-md text-dark-on-surface-secondary truncate">
                        {t.mock_receiver_ready}
                      </span>
                    </div>
                  </div>

                  {/* Main Content Area */}
                  <div className="sm:col-span-8 p-4 md:p-5 flex flex-col justify-between gap-gutter-md">
                    {desktopTab === 'home' && (
                      <>
                        <div className="flex flex-col gap-gutter-xs">
                          <h2 className="font-headline text-headline-sm text-dark-on-surface">
                            {t.mock_desktop_heading}
                          </h2>
                          <p className="font-body text-body-sm text-dark-on-surface-secondary">{t.mock_desktop_sub}</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                          <div className="rounded-md bg-dark-surface border border-dark-border p-3 flex flex-col gap-1">
                            <span className="material-symbols-outlined text-body-lg text-dark-primary" aria-hidden="true">
                              folder
                            </span>
                            <p className="font-label text-label-md text-dark-on-surface">{t.mock_folder_label}</p>
                            <p className="font-mono text-mono-sm text-dark-muted truncate">~/Pictures/Kloda</p>
                          </div>
                          <div className="rounded-md bg-dark-surface border border-dark-border p-3 flex flex-col gap-1">
                            <span className="material-symbols-outlined text-body-lg text-synced" aria-hidden="true">
                              smartphone
                            </span>
                            <p className="font-label text-label-md text-dark-on-surface">{t.mock_paired_device}</p>
                            <p className="font-body text-body-sm text-dark-on-surface-secondary">{t.mock_paired_status}</p>
                          </div>
                        </div>

                        {/* Recent Memories Strip */}
                        <div className="rounded-md bg-dark-surface border border-dark-border p-3 flex items-center justify-between gap-gutter-md">
                          <div className="flex items-center gap-gutter-sm">
                            <SafeImage
                              src={IMAGES.memoryCoastal}
                              alt={lang === 'tr' ? 'Sahil yürüyüşü anısı' : 'Coastal walk memory'}
                              className="w-10 h-10 rounded object-cover border border-dark-border"
                            />
                            <SafeImage
                              src={IMAGES.memoryMountain}
                              alt={lang === 'tr' ? 'Dağ manzarası anısı' : 'Mountain landscape memory'}
                              className="w-10 h-10 rounded object-cover border border-dark-border"
                            />
                            <SafeImage
                              src={IMAGES.memoryHome}
                              alt={lang === 'tr' ? 'Ev çalışma masası anısı' : 'Home desk memory'}
                              className="w-10 h-10 rounded object-cover border border-dark-border"
                            />
                          </div>
                          <div className="text-right">
                            <p className="font-label text-label-md text-dark-on-surface tabular-nums">
                              {t.mock_recent_count}
                            </p>
                            <p className="font-body text-body-sm text-dark-muted">{t.mock_recent_time}</p>
                          </div>
                        </div>
                      </>
                    )}

                    {desktopTab === 'pair' && (
                      <>
                        <div className="flex flex-col gap-gutter-xs">
                          <h2 className="font-headline text-headline-sm text-dark-on-surface">{t.mock_nav_pair}</h2>
                          <p className="font-body text-body-sm text-dark-on-surface-secondary">{t.desktop_pair_sub}</p>
                        </div>

                        <div className="rounded-md bg-dark-surface border border-dark-border p-4 flex flex-col sm:flex-row items-center gap-gutter-md">
                          <div className="w-24 h-24 rounded bg-light-surface p-2 flex items-center justify-center shrink-0">
                            <svg viewBox="0 0 64 64" fill="none" className="w-full h-full text-light-on-background" aria-hidden="true">
                              <rect x="4" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="4" />
                              <rect x="10" y="10" width="6" height="6" fill="currentColor" />
                              <rect x="42" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="4" />
                              <rect x="48" y="10" width="6" height="6" fill="currentColor" />
                              <rect x="4" y="42" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="4" />
                              <rect x="10" y="48" width="6" height="6" fill="currentColor" />
                              <rect x="28" y="8" width="6" height="6" fill="currentColor" />
                              <rect x="28" y="20" width="6" height="6" fill="currentColor" />
                              <rect x="8" y="28" width="6" height="6" fill="currentColor" />
                              <rect x="20" y="28" width="14" height="6" fill="currentColor" />
                              <rect x="40" y="28" width="6" height="6" fill="currentColor" />
                              <rect x="52" y="28" width="8" height="6" fill="currentColor" />
                              <rect x="28" y="40" width="6" height="10" fill="currentColor" />
                              <rect x="40" y="42" width="10" height="6" fill="currentColor" />
                              <rect x="48" y="52" width="12" height="8" fill="currentColor" />
                            </svg>
                          </div>

                          <div className="flex flex-col gap-2 min-w-0 flex-1 text-center sm:text-left">
                            <p className="font-label text-label-md text-dark-muted">{t.desktop_pair_code_label}</p>
                            <p className="font-mono text-headline-sm text-dark-primary tabular-nums">{pairSeed}</p>
                            <p className="font-mono text-mono-sm text-dark-muted">192.168.1.18:8443</p>
                          </div>
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={refreshPairSeed}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-dark-surface border border-dark-border-strong font-label text-label-md text-dark-on-surface hover:bg-dark-surface-secondary transition-colors"
                          >
                            <span className="material-symbols-outlined text-body-md text-dark-primary" aria-hidden="true">
                              refresh
                            </span>
                            <span>{t.desktop_pair_refresh}</span>
                          </button>
                        </div>
                      </>
                    )}

                    {desktopTab === 'incoming' && (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <h2 className="font-headline text-headline-sm text-dark-on-surface">{t.mock_nav_incoming}</h2>
                            <p className="font-body text-body-sm text-dark-on-surface-secondary">{t.desktop_incoming_sub}</p>
                          </div>
                          <span className="font-mono text-mono-sm text-dark-primary tabular-nums shrink-0">
                            42,8 MB/sn
                          </span>
                        </div>

                        <div className="flex flex-col gap-gutter-xs">
                          <div className="rounded-md bg-dark-surface border border-dark-border px-3 py-2.5 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-mono text-mono-sm text-dark-on-surface truncate">IMG_4821.HEIC</p>
                              <p className="font-body text-body-sm text-dark-muted truncate">~/Pictures/Kloda/2026-12</p>
                            </div>
                            <span className="font-label text-label-md text-synced shrink-0">{t.status_synced}</span>
                          </div>
                          <div className="rounded-md bg-dark-surface border border-dark-border px-3 py-2.5 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-mono text-mono-sm text-dark-on-surface truncate">Yaz_Tatili_2026.mov</p>
                              <p className="font-body text-body-sm text-dark-muted truncate">smb://ev-nas.local/foto</p>
                            </div>
                            <span className="font-label text-label-md text-syncing shrink-0">{t.status_syncing}</span>
                          </div>
                          <div className="rounded-md bg-dark-surface border border-dark-border px-3 py-2.5 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-mono text-mono-sm text-dark-on-surface truncate">Vergi_Belgeleri_2025.zip</p>
                              <p className="font-body text-body-sm text-dark-muted truncate">~/Documents/Kloda</p>
                            </div>
                            <span className="font-label text-label-md text-pending shrink-0">{t.status_pending}</span>
                          </div>
                        </div>
                      </>
                    )}

                    {desktopTab === 'backups' && (
                      <>
                        <div className="flex flex-col gap-gutter-xs">
                          <h2 className="font-headline text-headline-sm text-dark-on-surface">{t.mock_nav_backups}</h2>
                          <p className="font-body text-body-sm text-dark-on-surface-secondary">{t.desktop_backups_sub}</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                          <div className="rounded-md bg-dark-surface border border-dark-border p-3 flex items-center gap-3">
                            <SafeImage
                              src={IMAGES.memoryCoastal}
                              alt={t.mock_src_camera}
                              className="w-11 h-11 rounded object-cover border border-dark-border shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-label text-label-md text-dark-on-surface truncate">{t.mock_src_camera}</p>
                              <p className="font-mono text-mono-sm text-dark-muted tabular-nums">1.428 · 18,4 GB</p>
                            </div>
                          </div>
                          <div className="rounded-md bg-dark-surface border border-dark-border p-3 flex items-center gap-3">
                            <span className="w-11 h-11 rounded bg-dark-surface-secondary border border-dark-border flex items-center justify-center text-dark-primary shrink-0">
                              <span className="material-symbols-outlined" aria-hidden="true">
                                description
                              </span>
                            </span>
                            <div className="min-w-0">
                              <p className="font-label text-label-md text-dark-on-surface truncate">{t.mock_src_docs}</p>
                              <p className="font-mono text-mono-sm text-dark-muted tabular-nums">312 · 2,1 GB</p>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-md bg-dark-surface border border-dark-border px-3 py-2 flex items-center justify-between">
                          <span className="font-mono text-mono-sm text-dark-muted truncate">~/Pictures/Kloda</span>
                          <span className="font-label text-label-md text-synced shrink-0">{t.status_synced}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Destination Pills below Desktop */}
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-1">
                <span className="font-label text-label-md text-dark-muted">{t.hero_direct_note}</span>
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => handleDestinationJump('pc')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-background border border-dark-border hover:border-dark-primary font-label text-label-md text-dark-on-surface-secondary transition-colors whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-body-sm text-dark-primary" aria-hidden="true">
                      computer
                    </span>
                    <span>{t.dest_pc_short}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDestinationJump('nas')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-background border border-dark-border hover:border-dark-primary font-label text-label-md text-dark-on-surface-secondary transition-colors whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-body-sm text-dark-primary" aria-hidden="true">
                      dns
                    </span>
                    <span>NAS</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDestinationJump('external')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-background border border-dark-border hover:border-dark-primary font-label text-label-md text-dark-on-surface-secondary transition-colors whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-body-sm text-dark-primary" aria-hidden="true">
                      hard_drive
                    </span>
                    <span>{t.dest_ext_short}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDestinationJump('cloud')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-background border border-dark-border hover:border-dark-primary font-label text-label-md text-dark-on-surface-secondary transition-colors whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-body-sm text-dark-primary" aria-hidden="true">
                      cloud_queue
                    </span>
                    <span>{t.dest_cloud_short}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
