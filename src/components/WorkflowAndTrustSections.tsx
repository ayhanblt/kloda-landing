import React, { useState } from 'react';
import { Lang, TranslationDict } from '../data/i18n';
import { GITHUB_REPO_URL, RELEASE_ARTIFACTS, ReleaseArtifact, STORE_LINKS } from '../data/klodaData';
import { LegalDocType } from '../data/legalContent';
import { KlodaLogo } from './KlodaPrimitives';

interface WorkflowAndTrustSectionsProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: TranslationDict;
  onOpenLegal: (doc: LegalDocType) => void;
}

type InfoDocKey = 'docs' | 'support' | null;

const GooglePlayIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4 shrink-0' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M3.61 1.814L13.793 12 3.61 22.186a1.48 1.48 0 0 1-.61-1.2V3.014c0-.492.24-.926.61-1.2zm11.24 11.242l2.685 2.684-11.24 6.453 8.555-9.137zm3.673-2.108l2.248 1.29a1.46 1.46 0 0 1 0 2.524l-2.248 1.29-2.852-2.552 2.852-2.552zM6.295 1.807l11.24 6.453-2.685 2.684-8.555-9.137z" />
  </svg>
);

const AppStoreIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4 shrink-0' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
  </svg>
);

export const WorkflowAndTrustSections: React.FC<WorkflowAndTrustSectionsProps> = ({
  lang,
  setLang,
  t,
  onOpenLegal,
}) => {
  const [selectedRelease, setSelectedRelease] = useState<ReleaseArtifact | null>(null);
  const [copiedHash, setCopiedHash] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoDocKey>(null);

  const openRelease = (id: ReleaseArtifact['id']) => {
    setSelectedRelease(RELEASE_ARTIFACTS[id]);
    setCopiedHash(false);
    setDownloadStarted(false);
  };

  const handleCopyChecksum = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    } catch {
      setCopiedHash(true);
    }
  };

  const handleTriggerDownload = () => {
    if (selectedRelease?.downloadUrl) {
      const a = document.createElement('a');
      a.href = selectedRelease.downloadUrl;
      a.download = selectedRelease.filename;
      a.click();
    }
    setDownloadStarted(true);
  };

  const getInfoContent = (key: Exclude<InfoDocKey, null>) => {
    if (lang === 'tr') {
      switch (key) {
        case 'docs':
          return {
            title: 'Kloda Dokümantasyon',
            body: 'Kloda Masaüstü uygulamasını bilgisayarınıza kurduktan sonra "Telefon eşleştir" sekmesinden QR kodu tarayarak yerel Wi-Fi köprüsünü başlatabilirsiniz. SMB, WebDAV, SFTP veya Nextcloud hedefleri için Hedefler menüsünden bağlantı bilgilerinizi girmeniz yeterlidir.',
          };
        case 'support':
          return {
            title: 'Topluluk ve Destek',
            body: 'Hata bildirimleri, özellik önerileri ve kendi sunucunuza kurulum rehberleri için GitHub deposundaki (github.com/ayhanblt/kloda) Tartışmalar ve Sorunlar sayfalarını kullanabilirsiniz.',
          };
      }
    }
    switch (key) {
      case 'docs':
        return {
          title: 'Kloda Documentation',
          body: 'After installing Kloda Desktop on your computer, scan the QR code from the Pair Phone tab to establish your encrypted local Wi-Fi bridge. For SMB, WebDAV, SFTP, or Nextcloud targets, enter your endpoint credentials directly inside Kloda Mobile or Desktop.',
        };
      case 'support':
        return {
          title: 'Community & Support',
          body: 'For bug reports, feature requests, and self-hosting guides, visit the Discussions and Issues tabs on the official Kloda GitHub repository (github.com/ayhanblt/kloda).',
        };
    }
  };

  return (
    <>
      {/* 4. How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-28 border-b border-dark-border bg-dark-surface/40">
        <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-background mb-4 text-balance">
              {t.how_title}
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-secondary text-pretty">{t.how_subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <article className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-10 h-10 rounded-full bg-dark-background border border-dark-border-strong flex items-center justify-center font-label text-label-lg text-dark-primary tabular-nums">
                  1
                </div>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">{t.step1_title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-secondary">{t.step1_desc}</p>
              </div>
              <div className="rounded-md bg-dark-background border border-dark-border p-3 flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-dark-primary" aria-hidden="true">
                  photo_library
                </span>
                <span className="font-label text-label-md text-dark-on-surface-secondary">{t.step1_visual}</span>
              </div>
            </article>

            <article className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-10 h-10 rounded-full bg-dark-background border border-dark-border-strong flex items-center justify-center font-label text-label-lg text-dark-primary tabular-nums">
                  2
                </div>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">{t.step2_title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-secondary">{t.step2_desc}</p>
              </div>
              <div className="rounded-md bg-dark-background border border-dark-border p-3 flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-dark-primary" aria-hidden="true">
                  link
                </span>
                <span className="font-label text-label-md text-dark-on-surface-secondary">{t.step2_visual}</span>
              </div>
            </article>

            <article className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-10 h-10 rounded-full bg-dark-background border border-dark-border-strong flex items-center justify-center font-label text-label-lg text-dark-primary tabular-nums">
                  3
                </div>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">{t.step3_title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-secondary">{t.step3_desc}</p>
              </div>
              <div className="rounded-md bg-dark-background border border-dark-border p-3 flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-synced" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-label text-label-md text-synced">{t.step3_visual}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Privacy Section (Architectural Illustration) */}
      <section id="privacy" className="py-20 md:py-28 border-b border-dark-border">
        <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-background text-balance">
                {t.privacy_title}
              </h2>
              <p className="font-body text-body-lg text-dark-on-surface-secondary text-pretty">{t.privacy_body1}</p>
              <p className="font-body text-body-md text-dark-on-surface-secondary text-pretty">{t.privacy_body2}</p>
            </div>

            {/* Minimal Architectural Illustration */}
            <div className="lg:col-span-7 rounded-xl bg-dark-surface border border-dark-border p-6 md:p-8 flex flex-col gap-gutter-lg">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-center">
                {/* User Devices */}
                <div className="rounded-lg bg-dark-background border border-dark-border p-4 text-center flex flex-col items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-dark-on-surface" aria-hidden="true">
                    devices
                  </span>
                  <p className="font-label text-label-lg text-dark-on-surface">{t.arch_devices}</p>
                  <p className="font-body text-body-sm text-dark-muted">{t.arch_devices_sub}</p>
                </div>

                {/* Direct Bridge (No Middleman) */}
                <div className="flex flex-col items-center gap-gutter-sm text-center">
                  <div className="w-full flex items-center justify-center">
                    <svg viewBox="0 0 120 24" fill="none" className="hidden sm:block w-28 h-6" aria-hidden="true">
                      <path d="M4 12 H116" stroke="#E8C3A1" strokeWidth="2" strokeLinecap="round" className="transfer-path-anim" />
                      <circle cx="114" cy="12" r="3.5" fill="#E8C3A1" />
                    </svg>
                    <svg viewBox="0 0 24 44" fill="none" className="sm:hidden w-6 h-11" aria-hidden="true">
                      <path d="M12 4 V40" stroke="#E8C3A1" strokeWidth="2" strokeLinecap="round" className="transfer-path-anim" />
                      <circle cx="12" cy="38" r="3.5" fill="#E8C3A1" />
                    </svg>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-dark-background border border-dark-border font-label text-label-md text-dark-primary">
                    {t.arch_direct}
                  </span>
                </div>

                {/* User Storage */}
                <div className="rounded-lg bg-dark-background border border-dark-primary p-4 text-center flex flex-col items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden="true">
                    folder_managed
                  </span>
                  <p className="font-label text-label-lg text-dark-on-surface">{t.arch_storage}</p>
                  <p className="font-body text-body-sm text-dark-muted text-balance">{t.arch_storage_sub}</p>
                </div>
              </div>

              {/* Absent Central Server Callout */}
              <div className="rounded-md bg-dark-background border border-dark-border px-4 py-3 flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm text-dark-muted">
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    cloud_off
                  </span>
                  <span className="font-body text-body-sm">{t.arch_no_server}</span>
                </div>
                <span className="font-label text-label-md text-dark-on-surface-secondary">{t.arch_local_first}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Open-Source Section */}
      <section id="open-source" className="py-20 md:py-28 border-b border-dark-border">
        <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg">
          <div className="rounded-xl bg-dark-surface border border-dark-border p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
            <div className="max-w-2xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-dark-primary">{t.oss_tag}</span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-background text-balance">
                {t.oss_title}
              </h2>
              <p className="font-body text-body-lg text-dark-on-surface-secondary text-pretty">{t.oss_body}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md shrink-0">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-dark-surface text-dark-on-surface border border-dark-border-strong font-label text-label-lg transition-colors duration-state-change hover:bg-dark-surface-secondary whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  code
                </span>
                <span>{t.oss_cta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final CTA / Download Section */}
      <section id="download" className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg">
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md mb-12">
            <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-background text-balance">
              {t.dl_title}
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-secondary text-pretty">{t.dl_subtitle}</p>
          </div>

          {/* Platform Download Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg max-w-4xl mx-auto">
            {/* Desktop Downloads (macOS & Windows) */}
            <article className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden="true">
                    desktop_windows
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-dark-background border border-dark-border font-label text-label-md text-synced">
                    {t.dl_available}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-dark-on-surface">{t.dl_desktop_title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-secondary">{t.dl_desktop_desc}</p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => openRelease('macos')}
                  className="px-4 py-2 rounded bg-dark-background text-dark-on-surface border border-dark-border-strong font-label text-label-lg hover:bg-dark-surface-secondary transition-colors duration-state-change whitespace-nowrap"
                >
                  macOS
                </button>
                <button
                  type="button"
                  onClick={() => openRelease('windows')}
                  className="px-4 py-2 rounded bg-dark-background text-dark-on-surface border border-dark-border-strong font-label text-label-lg hover:bg-dark-surface-secondary transition-colors duration-state-change whitespace-nowrap"
                >
                  Windows
                </button>
              </div>
            </article>

            {/* Mobile Downloads (Google Play & App Store — Both Ready) */}
            <article className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden="true">
                    smartphone
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-dark-background border border-dark-border font-label text-label-md text-synced">
                    {t.dl_mobile_status}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-dark-on-surface">{t.dl_mobile_title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-secondary">{t.dl_mobile_desc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={STORE_LINKS.googlePlay || '#download'}
                  target={STORE_LINKS.googlePlay ? '_blank' : undefined}
                  rel={STORE_LINKS.googlePlay ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (!STORE_LINKS.googlePlay) e.preventDefault();
                  }}
                  aria-label={t.dl_google_play}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-dark-background text-dark-on-surface border border-dark-border-strong font-label text-label-lg hover:bg-dark-surface-secondary transition-colors duration-state-change whitespace-nowrap"
                >
                  <GooglePlayIcon className="w-4 h-4 text-dark-primary shrink-0" />
                  <span>{t.dl_google_play}</span>
                </a>
                <a
                  href={STORE_LINKS.appStore || '#download'}
                  target={STORE_LINKS.appStore ? '_blank' : undefined}
                  rel={STORE_LINKS.appStore ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (!STORE_LINKS.appStore) e.preventDefault();
                  }}
                  aria-label={t.dl_app_store}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-dark-background text-dark-on-surface border border-dark-border-strong font-label text-label-lg hover:bg-dark-surface-secondary transition-colors duration-state-change whitespace-nowrap"
                >
                  <AppStoreIcon className="w-4 h-4 text-dark-primary shrink-0" />
                  <span>{t.dl_app_store}</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-dark-border bg-dark-surface/50 py-12">
        <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            {/* Brand */}
            <div className="flex items-center gap-gutter-sm">
              <KlodaLogo className="w-6 h-6" />
              <span className="font-headline text-headline-sm text-dark-on-background">Kloda</span>
              <span className="font-mono text-mono-sm text-dark-muted ml-2">kloda.app</span>
            </div>

            {/* Footer Links */}
            <nav
              className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm"
              aria-label={lang === 'tr' ? 'Alt gezinme' : 'Footer navigation'}
            >
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-on-background"
              >
                GitHub
              </a>
              <button
                type="button"
                onClick={() => setInfoModal('docs')}
                className="font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-on-background"
              >
                {t.footer_docs}
              </button>
              <a
                href="#download"
                className="font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-on-background"
              >
                {t.footer_downloads}
              </a>
              <a
                href="/gizlilik-politikasi"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal('privacy');
                }}
                className="font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-on-background"
              >
                {t.footer_privacy}
              </a>
              <a
                href="/kullanim-kosullari"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal('terms');
                }}
                className="font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-on-background"
              >
                {t.footer_terms}
              </a>
              <button
                type="button"
                onClick={() => setInfoModal('support')}
                className="font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-on-background"
              >
                {t.footer_support}
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-dark-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm text-dark-muted">{t.footer_copy}</p>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-body text-body-sm text-dark-muted">{t.footer_lang_label}</span>
              <button
                type="button"
                onClick={() => setLang('tr')}
                className={`font-label text-label-md hover:text-dark-primary ${
                  lang === 'tr' ? 'text-dark-on-surface' : 'text-dark-on-surface-secondary'
                }`}
              >
                Türkçe
              </button>
              <span className="text-dark-border-strong">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`font-label text-label-md hover:text-dark-primary ${
                  lang === 'en' ? 'text-dark-on-surface' : 'text-dark-on-surface-secondary'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Release Download Modal */}
      {selectedRelease && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="release-modal-title"
          onClick={() => setSelectedRelease(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-dark-surface border border-dark-border-strong p-6 flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-label-md text-dark-primary">
                  {t.dl_modal_version} {selectedRelease.version} · {selectedRelease.size}
                </p>
                <h3 id="release-modal-title" className="font-headline text-headline-md text-dark-on-surface mt-1">
                  {selectedRelease.platform[lang]}
                </h3>
                <p className="font-body text-body-sm text-dark-muted mt-0.5">
                  {selectedRelease.requirements[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRelease(null)}
                aria-label={t.dl_modal_close}
                className="w-8 h-8 rounded bg-dark-background border border-dark-border flex items-center justify-center text-dark-on-surface-secondary hover:text-dark-on-surface"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="rounded-md bg-dark-background border border-dark-border p-3.5 flex flex-col gap-1.5">
              <span className="font-label text-label-md text-dark-muted">{t.dl_modal_checksum}</span>
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-mono-sm text-dark-on-surface-secondary truncate">
                  {selectedRelease.sha256}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopyChecksum(selectedRelease.sha256)}
                  className="px-2.5 py-1 rounded bg-dark-surface border border-dark-border font-label text-label-md text-dark-primary hover:bg-dark-surface-secondary shrink-0"
                >
                  {copiedHash ? t.dl_modal_copied : t.dl_modal_copy}
                </button>
              </div>
            </div>

            {downloadStarted && (
              <div className="rounded-md bg-dark-background border border-synced/50 px-3.5 py-2.5 flex items-center gap-2 text-synced">
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-body text-body-sm">
                  {selectedRelease.filename} — {t.dl_modal_started}
                </span>
              </div>
            )}

            <div className="flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setSelectedRelease(null)}
                className="px-4 py-2 rounded bg-dark-background border border-dark-border text-dark-on-surface-secondary hover:text-dark-on-surface font-label text-label-lg"
              >
                {t.dl_modal_close}
              </button>
              <button
                type="button"
                onClick={handleTriggerDownload}
                className="inline-flex items-center gap-2 px-5 py-2 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  download
                </span>
                <span>{t.dl_modal_start}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Info Modal (Docs & Support) */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-dark-surface border border-dark-border-strong p-6 flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-headline text-headline-sm text-dark-on-surface">
                {getInfoContent(infoModal).title}
              </h3>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                aria-label={t.dl_modal_close}
                className="w-8 h-8 rounded bg-dark-background border border-dark-border flex items-center justify-center text-dark-on-surface-secondary hover:text-dark-on-surface"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-secondary leading-relaxed">
              {getInfoContent(infoModal).body}
            </p>
            <div className="flex justify-end gap-gutter-sm pt-1">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded bg-dark-background border border-dark-border text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-secondary"
              >
                GitHub
              </a>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="px-4 py-2 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90"
              >
                {t.dl_modal_close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
