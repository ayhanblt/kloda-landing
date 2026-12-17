import React, { useEffect, useState } from 'react';
import { Lang, TranslationDict } from '../data/i18n';
import { GITHUB_REPO_URL } from '../data/klodaData';
import { SubPageRoute } from '../data/legalContent';
import {
  DOCS_CONTENT,
  DestinationCategoryKey,
  InstallPlatformKey,
} from '../data/docsContent';
import { KlodaLogo } from './KlodaPrimitives';
import {
  DocsArchitectureVisual,
  DocsQrPairingVisual,
  DocsStorageVaultVisual,
} from './DocsIllustrations';

interface DocsPageProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: TranslationDict;
  onNavigateHome: (sectionId?: string) => void;
  onSelectDoc: (doc: SubPageRoute) => void;
}

export const DocsPage: React.FC<DocsPageProps> = ({
  lang,
  setLang,
  t,
  onNavigateHome,
  onSelectDoc,
}) => {
  const doc = DOCS_CONTENT[lang];
  const [activeSectionId, setActiveSectionId] = useState<string>(doc.sections[0].id);
  const [transportMode, setTransportMode] = useState<'lan' | 'remote'>('lan');
  const [installPlatform, setInstallPlatform] = useState<InstallPlatformKey>('macos');
  const [destCategory, setDestCategory] = useState<DestinationCategoryKey>('all');
  const [cellularPreviewOn, setCellularPreviewOn] = useState<boolean>(false);
  const [showRecoveryPreview, setShowRecoveryPreview] = useState<boolean>(false);
  const [openFaqId, setOpenFaqId] = useState<string>('remote-offline');

  // Keep active section aligned when language switches
  useEffect(() => {
    setActiveSectionId(doc.sections[0].id);
  }, [lang, doc.sections]);

  // Lightweight scroll-spy for sticky TOC
  useEffect(() => {
    const ids = doc.sections.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [doc.sections]);

  const tabs: { id: SubPageRoute; href: string; label: string }[] = [
    { id: 'docs', href: '/docs/', label: t.footer_docs },
    { id: 'support', href: '/support/', label: t.footer_support },
    { id: 'privacy', href: '/privacy/', label: t.footer_privacy },
    { id: 'terms', href: '/terms/', label: t.footer_terms },
  ];

  const activePlatform =
    doc.installation.platforms.find((p) => p.key === installPlatform) ?? doc.installation.platforms[0];

  const filteredDestinations =
    destCategory === 'all'
      ? doc.destinations.items
      : doc.destinations.items.filter((item) => item.category === destCategory);

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)]">
      <main className="flex-1 py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg">
          {/* Top Breadcrumb & Subpage Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-8 mb-10 border-b border-dark-border">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="inline-flex items-center gap-2 font-label text-label-lg text-dark-on-surface-secondary hover:text-dark-on-background transition-colors whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                arrow_back
              </span>
              <span>{t.legal_back_home}</span>
            </button>

            <nav
              className="flex flex-wrap items-center max-w-full rounded-md bg-dark-surface border border-dark-border p-1 gap-1"
              aria-label={lang === 'tr' ? 'Sayfalar' : 'Pages'}
            >
              {tabs.map((tab) => {
                const active = tab.id === 'docs';
                return (
                  <a
                    key={tab.id}
                    href={tab.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectDoc(tab.id);
                    }}
                    className={`px-3 py-1.5 rounded font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-dark-surface-secondary text-dark-on-surface'
                        : 'text-dark-muted hover:text-dark-on-surface'
                    }`}
                  >
                    {tab.label}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Two-Column Documentation Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Sticky Left Table of Contents (3 cols) */}
            <aside className="min-w-0 lg:col-span-3 lg:sticky lg:top-24 rounded-lg bg-dark-surface border border-dark-border p-5 flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1 pb-3 border-b border-dark-border">
                <span className="font-label text-label-md text-dark-primary">{doc.tocTitle}</span>
                <span className="font-body text-body-sm text-dark-muted">
                  {t.legal_last_updated}: {doc.updatedDate}
                </span>
              </div>

              <nav aria-label={doc.tocTitle} className="flex flex-col gap-1">
                {doc.sections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={() => setActiveSectionId(section.id)}
                      className={`px-2.5 py-2 rounded font-body text-body-sm transition-colors ${
                        isActive
                          ? 'bg-dark-surface-secondary text-dark-on-surface font-medium'
                          : 'text-dark-on-surface-secondary hover:text-dark-primary'
                      }`}
                    >
                      {section.shortTitle}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-dark-border flex flex-col gap-2">
                <a
                  href="https://github.com/ayhanblt/kloda/blob/main/docs/DOCUMENTATION.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 font-label text-label-md text-dark-primary hover:underline"
                >
                  <span>{lang === 'tr' ? 'Kaynak: DOCUMENTATION.md' : 'GitHub: DOCUMENTATION.md'}</span>
                  <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
                <a
                  href="https://github.com/ayhanblt/kloda/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-on-background"
                >
                  <span>{lang === 'tr' ? 'Sorun Bildir (Issues)' : 'Report an Issue'}</span>
                  <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
              </div>
            </aside>

            {/* Main Documentation Body (9 cols) */}
            <article className="min-w-0 lg:col-span-9 flex flex-col gap-16">
              {/* Document Header */}
              <header className="flex flex-col gap-6 pb-10 border-b border-dark-border">
                <div className="flex flex-col gap-4 max-w-3xl">
                  <h1 className="font-display text-display-md-mobile md:text-display-md text-dark-on-background text-balance">
                    {doc.title}
                  </h1>
                  <p className="font-body text-body-lg text-dark-on-surface-secondary leading-7 text-pretty">
                    {doc.subtitle}
                  </p>
                </div>

                {/* Clean Unboxed Metadata Row */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-body text-body-sm text-dark-muted">
                  {doc.meta.map((item, idx) => (
                    <React.Fragment key={item.label}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>
                        <span className="text-dark-muted">{item.label}: </span>
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-dark-primary hover:underline font-mono text-mono-sm"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-dark-on-surface">{item.value}</span>
                        )}
                      </span>
                    </React.Fragment>
                  ))}
                </div>

                {/* Crisp Editorial Architecture Vector Illustration */}
                <DocsArchitectureVisual lang={lang} caption={doc.architecture.heroImageCaption} />
              </header>

              {/* ============================================================
                  SECTION 1: ARCHITECTURE & SECURITY MODEL
              ============================================================ */}
              <section id={doc.sections[0].id} className="scroll-mt-24 flex flex-col gap-8">
                <div className="flex flex-col gap-3 max-w-3xl">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-dark-on-background">
                    {doc.sections[0].heading}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-secondary leading-7">
                    {doc.architecture.lead}
                  </p>
                </div>

                {/* Zero Central Storage Summary Block */}
                <div className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col gap-2">
                  <h3 className="font-headline text-headline-sm text-dark-on-surface">
                    {doc.architecture.zeroCentralTitle}
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-secondary leading-7">
                    {doc.architecture.zeroCentralBody}
                  </p>
                </div>

                {/* Interactive LAN vs Remote PC Access Diagram */}
                <div className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col gap-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex flex-col gap-2 max-w-xl">
                      <h3 className="font-headline text-headline-sm text-dark-on-surface">
                        {doc.architecture.transportTitle}
                      </h3>
                      <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                        {doc.architecture.transportLead}
                      </p>
                    </div>

                    {/* Interactive Mode Switcher — Stacks cleanly on mobile with zero overflow */}
                    <div
                      className="grid grid-cols-1 sm:inline-flex w-full sm:w-auto items-center rounded-md bg-dark-background border border-dark-border p-1 gap-1 sm:self-start"
                      role="tablist"
                      aria-label={lang === 'tr' ? 'Bağlantı modu' : 'Connection mode'}
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={transportMode === 'lan'}
                        onClick={() => setTransportMode('lan')}
                        className={`w-full sm:w-auto text-center px-3 py-2 sm:py-1.5 rounded font-label text-label-md transition-colors whitespace-nowrap ${
                          transportMode === 'lan'
                            ? 'bg-dark-primary text-dark-on-primary'
                            : 'text-dark-on-surface-secondary hover:text-dark-on-surface'
                        }`}
                      >
                        {doc.architecture.lanTabLabel}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={transportMode === 'remote'}
                        onClick={() => setTransportMode('remote')}
                        className={`w-full sm:w-auto text-center px-3 py-2 sm:py-1.5 rounded font-label text-label-md transition-colors whitespace-nowrap ${
                          transportMode === 'remote'
                            ? 'bg-dark-primary text-dark-on-primary'
                            : 'text-dark-on-surface-secondary hover:text-dark-on-surface'
                        }`}
                      >
                        {doc.architecture.remoteTabLabel}
                      </button>
                    </div>
                  </div>

                  {/* Visual Network Flow Diagram */}
                  <div className="rounded-md bg-dark-background border border-dark-border p-5 md:p-6 flex flex-col gap-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-dark-border text-body-sm">
                      <span className="font-mono text-mono-sm text-dark-primary">
                        {transportMode === 'lan'
                          ? doc.architecture.lanProtocolNote
                          : doc.architecture.remoteProtocolNote}
                      </span>
                      <span className="font-body text-body-sm text-dark-muted">
                        {transportMode === 'lan'
                          ? doc.architecture.lanPathLabel
                          : doc.architecture.remotePathLabel}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-4 py-2">
                      {/* Node 1: Mobile */}
                      <div className="rounded-md bg-dark-surface border border-dark-border p-4 flex flex-col items-center text-center gap-2">
                        <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden="true">
                          smartphone
                        </span>
                        <span className="font-label text-label-lg text-dark-on-surface">
                          {doc.architecture.mobileNode}
                        </span>
                        <span className="font-mono text-mono-sm text-dark-muted">Android / iOS</span>
                      </div>

                      {/* Connector 1 */}
                      <div className="flex items-center justify-center" aria-hidden="true">
                        <svg viewBox="0 0 120 24" className="w-full h-6 max-w-[120px] hidden md:block">
                          <line
                            x1="4"
                            y1="12"
                            x2="112"
                            y2="12"
                            stroke={transportMode === 'lan' ? '#5FA374' : '#E8C3A1'}
                            strokeWidth="2"
                            className="transfer-path-anim"
                          />
                          <polygon
                            points="116,12 106,7 106,17"
                            fill={transportMode === 'lan' ? '#5FA374' : '#E8C3A1'}
                          />
                        </svg>
                        <span className="material-symbols-outlined md:hidden text-dark-primary">arrow_downward</span>
                      </div>

                      {/* Node 2: Middle Hop (Router vs Cloudflare TURN) */}
                      <div className="rounded-md bg-dark-surface border border-dark-border-strong p-4 flex flex-col items-center text-center gap-2">
                        <span
                          className={`material-symbols-outlined text-headline-md ${
                            transportMode === 'lan' ? 'text-synced' : 'text-dark-primary'
                          }`}
                          aria-hidden="true"
                        >
                          {transportMode === 'lan' ? 'router' : 'hub'}
                        </span>
                        <span className="font-label text-label-lg text-dark-on-surface">
                          {transportMode === 'lan'
                            ? doc.architecture.routerNode
                            : doc.architecture.cloudflareNode}
                        </span>
                        <span className="font-body text-body-sm text-dark-muted">
                          {transportMode === 'lan'
                            ? lang === 'tr'
                              ? 'Dış sunucu yok'
                              : 'Zero external hops'
                            : doc.architecture.e2eeNote}
                        </span>
                      </div>

                      {/* Connector 2 */}
                      <div className="flex items-center justify-center" aria-hidden="true">
                        <svg viewBox="0 0 120 24" className="w-full h-6 max-w-[120px] hidden md:block">
                          <line
                            x1="4"
                            y1="12"
                            x2="112"
                            y2="12"
                            stroke={transportMode === 'lan' ? '#5FA374' : '#E8C3A1'}
                            strokeWidth="2"
                            className="transfer-path-anim"
                          />
                          <polygon
                            points="116,12 106,7 106,17"
                            fill={transportMode === 'lan' ? '#5FA374' : '#E8C3A1'}
                          />
                        </svg>
                        <span className="material-symbols-outlined md:hidden text-dark-primary">arrow_downward</span>
                      </div>

                      {/* Node 3: Desktop */}
                      <div className="rounded-md bg-dark-surface border border-dark-border p-4 flex flex-col items-center text-center gap-2">
                        <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden="true">
                          laptop_mac
                        </span>
                        <span className="font-label text-label-lg text-dark-on-surface">
                          {doc.architecture.desktopNode}
                        </span>
                        <span className="font-mono text-mono-sm text-dark-muted">macOS / Win 11</span>
                      </div>
                    </div>

                    <p className="font-body text-body-sm text-dark-on-surface-secondary pt-2 border-t border-dark-border">
                      {transportMode === 'lan' ? doc.architecture.lanCaption : doc.architecture.remoteCaption}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2.5 pl-5 list-disc marker:text-dark-primary text-dark-on-surface-secondary">
                    {(transportMode === 'lan' ? doc.architecture.lanDetails : doc.architecture.remoteDetails).map(
                      (line, idx) => (
                        <li key={idx} className="font-body text-body-md leading-7">
                          {line}
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                {/* Human-Readable Desktop Backup Directory Tree Visual */}
                <div className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col gap-6">
                  <div className="flex flex-col gap-2 max-w-3xl">
                    <h3 className="font-headline text-headline-sm text-dark-on-surface">
                      {doc.architecture.folderTitle}
                    </h3>
                    <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                      {doc.architecture.folderLead}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Folder Tree Schematic */}
                    <div className="lg:col-span-5 rounded-md bg-dark-background border border-dark-border p-5 font-mono text-mono-sm flex flex-col justify-between gap-4">
                      <div className="flex flex-col gap-2 text-dark-on-surface-secondary">
                        <div className="text-dark-on-surface font-medium">&lt;BackupRoot&gt;/&lt;Device&gt;/</div>
                        <div className="pl-3 flex flex-col gap-1.5 border-l border-dark-border">
                          <div className="text-dark-muted">├── .kloda/</div>
                          <div className="pl-5 text-syncing">├── staging/</div>
                          <div className="pl-5 text-dark-primary">└── objects/</div>
                          <div className="text-dark-on-surface">├── Photos/</div>
                          <div className="pl-5 text-dark-on-surface-secondary">├── IMG_4021.jpg</div>
                          <div className="pl-5 text-synced">└── IMG_4021 (2).jpg</div>
                          <div className="text-dark-on-surface">└── Files/</div>
                          <div className="pl-5 text-dark-on-surface-secondary">└── invoice-2026.pdf</div>
                        </div>
                      </div>
                      <p className="font-body text-body-sm text-dark-muted pt-3 border-t border-dark-border leading-5">
                        {doc.architecture.conflictNote}
                      </p>
                    </div>

                    {/* 3 Pipeline Stages */}
                    <div className="lg:col-span-7 flex flex-col gap-3 justify-between">
                      {doc.architecture.folderStages.map((stage, index) => (
                        <div
                          key={stage.path}
                          className="rounded-md bg-dark-background border border-dark-border p-4 flex flex-col gap-1.5"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-label text-label-lg text-dark-on-surface">
                              0{index + 1}. {stage.role}
                            </span>
                            <code className="font-mono text-mono-sm text-dark-primary break-all">{stage.path}</code>
                          </div>
                          <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                            {stage.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* OS-Backed Key Custody 4-Column Grid */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5 max-w-3xl">
                    <h3 className="font-headline text-headline-sm text-dark-on-background">
                      {doc.architecture.custodyTitle}
                    </h3>
                    <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                      {doc.architecture.custodyLead}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {doc.architecture.custodyItems.map((item) => (
                      <div
                        key={item.platform}
                        className="rounded-lg bg-dark-surface border border-dark-border p-4 flex flex-col gap-2"
                      >
                        <span className="font-label text-label-md text-dark-muted">{item.platform}</span>
                        <span className="font-headline text-headline-sm text-dark-primary">{item.vault}</span>
                        <p className="font-body text-body-sm text-dark-on-surface-secondary leading-5">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ============================================================
                  SECTION 2: INSTALLATION
              ============================================================ */}
              <section id={doc.sections[1].id} className="scroll-mt-24 pt-12 border-t border-dark-border flex flex-col gap-8">
                <div className="flex flex-col gap-3 max-w-3xl">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-dark-on-background">
                    {doc.sections[1].heading}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-secondary leading-7">
                    {doc.installation.lead}
                  </p>
                </div>

                {/* Interactive Platform Switcher */}
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="flex flex-wrap items-center max-w-full rounded-md bg-dark-surface border border-dark-border p-1 gap-1"
                    role="tablist"
                    aria-label={lang === 'tr' ? 'Kurulum platformu' : 'Installation platform'}
                  >
                    {doc.installation.platforms.map((platform) => {
                      const active = platform.key === installPlatform;
                      return (
                        <button
                          key={platform.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setInstallPlatform(platform.key)}
                          className={`px-4 py-2 rounded font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-dark-primary text-dark-on-primary'
                              : 'text-dark-on-surface-secondary hover:text-dark-on-surface'
                          }`}
                        >
                          {platform.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Platform Install Steps + Tailored Visual Schematic */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  {/* Steps Column */}
                  <div className="lg:col-span-7 rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col gap-5">
                    <div className="flex flex-col gap-1 pb-4 border-b border-dark-border">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-headline text-headline-sm text-dark-on-surface">
                          {activePlatform.label}
                        </h3>
                        <code className="font-mono text-mono-sm text-dark-primary">{activePlatform.artifact}</code>
                      </div>
                      <p className="font-body text-body-sm text-dark-muted">{activePlatform.subtitle}</p>
                    </div>

                    <ol className="flex flex-col gap-4">
                      {activePlatform.steps.map((step, idx) => (
                        <li key={step.title} className="flex items-start gap-3.5">
                          <span className="font-mono text-mono-sm text-dark-primary tabular-nums pt-0.5 shrink-0">
                            0{idx + 1}.
                          </span>
                          <div className="flex flex-col gap-1">
                            <span className="font-label text-label-lg text-dark-on-surface">{step.title}</span>
                            <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                              {step.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>

                    <p className="mt-auto pt-4 border-t border-dark-border font-body text-body-sm text-dark-on-surface-secondary leading-6">
                      {activePlatform.callout}
                    </p>
                  </div>

                  {/* Platform Visual Schematic Column */}
                  <div className="lg:col-span-5 rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col justify-between gap-5">
                    {installPlatform === 'macos' && (
                      <>
                        <div className="rounded-md bg-dark-background border border-dark-border overflow-hidden">
                          {/* Fake macOS menu bar & DMG window schematic */}
                          <div className="px-3.5 py-2 bg-dark-surface-secondary/70 border-b border-dark-border flex items-center justify-between text-mono-sm font-mono text-dark-muted">
                            <span>Kloda-1.0.0-macos-arm64.dmg</span>
                            <span className="text-dark-primary">DMG</span>
                          </div>
                          <div className="p-6 flex items-center justify-around gap-3">
                            <div className="flex flex-col items-center gap-2">
                              <div className="w-14 h-14 rounded-lg bg-dark-surface border border-dark-border-strong flex items-center justify-center">
                                <KlodaLogo className="w-9 h-9" />
                              </div>
                              <span className="font-mono text-mono-sm text-dark-on-surface">Kloda.app</span>
                            </div>
                            <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden="true">
                              arrow_forward
                            </span>
                            <div className="flex flex-col items-center gap-2">
                              <div className="w-14 h-14 rounded-lg bg-dark-surface border border-dark-border flex items-center justify-center">
                                <span className="material-symbols-outlined text-headline-md text-dark-on-surface-secondary" aria-hidden="true">
                                  folder_special
                                </span>
                              </div>
                              <span className="font-mono text-mono-sm text-dark-on-surface-secondary">Applications</span>
                            </div>
                          </div>
                          <div className="px-4 py-2.5 border-t border-dark-border bg-dark-surface/50 flex items-center justify-between font-body text-body-sm text-dark-muted">
                            <span>{lang === 'tr' ? 'Menü Çubuğu' : 'Menu Bar Tray'}</span>
                            <span className="inline-flex items-center gap-1.5 text-dark-on-surface">
                              <KlodaLogo className="w-4 h-4" />
                              <span className="font-mono text-mono-sm">
                                {lang === 'tr' ? 'Alıcı Hazır' : 'Receiver Ready'}
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <h4 className="font-label text-label-lg text-dark-on-surface">
                            {doc.installation.trayNoteTitle}
                          </h4>
                          <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                            {doc.installation.trayNoteBody}
                          </p>
                        </div>
                      </>
                    )}

                    {installPlatform === 'windows' && (
                      <>
                        <div className="rounded-md bg-dark-background border border-dark-border overflow-hidden">
                          <div className="px-3.5 py-2 bg-dark-surface-secondary/70 border-b border-dark-border flex items-center justify-between text-mono-sm font-mono text-dark-muted">
                            <span>{lang === 'tr' ? 'Kloda Kurulumu — Windows 11' : 'Kloda Setup — Windows 11'}</span>
                            <span className="text-dark-primary">x64</span>
                          </div>
                          <div className="p-5 flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                              <KlodaLogo className="w-7 h-7 shrink-0" />
                              <div className="flex flex-col">
                                <span className="font-label text-label-lg text-dark-on-surface">
                                  {lang === 'tr' ? 'Kloda Masaüstü 1.0.0' : 'Kloda Desktop 1.0.0'}
                                </span>
                                <span className="font-mono text-mono-sm text-dark-muted">com.kloda.desktop</span>
                              </div>
                            </div>
                            <div className="flex flex-col gap-2 pt-2 border-t border-dark-border font-body text-body-sm text-dark-on-surface-secondary">
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-body-md text-synced" aria-hidden="true">
                                  check_circle
                                </span>
                                <span>{lang === 'tr' ? 'Kullanım Koşulları & Lisans' : 'Terms of Use & License'}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-body-md text-synced" aria-hidden="true">
                                  check_circle
                                </span>
                                <span>{lang === 'tr' ? 'Masaüstü kısayolu (isteğe bağlı)' : 'Desktop shortcut (optional)'}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-body-md text-dark-primary" aria-hidden="true">
                                  verified_user
                                </span>
                                <span>Windows TPM / CNG</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <h4 className="font-label text-label-lg text-dark-on-surface">
                            {doc.installation.installerNoteTitle}
                          </h4>
                          <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                            {doc.installation.installerNoteBody}
                          </p>
                        </div>
                      </>
                    )}

                    {installPlatform === 'mobile' && (
                      <>
                        <div className="rounded-md bg-dark-background border border-dark-border p-5 flex flex-col gap-4">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="rounded bg-dark-surface border border-dark-border p-3.5 flex flex-col gap-1.5">
                              <span className="font-label text-label-lg text-dark-on-surface">Google Play</span>
                              <span className="font-mono text-mono-sm text-dark-muted">Android</span>
                            </div>
                            <div className="rounded bg-dark-surface border border-dark-border p-3.5 flex flex-col gap-1.5">
                              <span className="font-label text-label-lg text-dark-on-surface">App Store</span>
                              <span className="font-mono text-mono-sm text-dark-muted">iOS</span>
                            </div>
                          </div>
                          <div className="pt-3 border-t border-dark-border flex flex-col gap-1.5 font-body text-body-sm text-dark-on-surface-secondary">
                            <span className="font-mono text-mono-sm text-dark-primary">
                              {lang === 'tr' ? '0 Banner Reklam · Katı Sıklık Sınırı' : '0 Banner Ads · Strict Cooldown Caps'}
                            </span>
                            <span>
                              {lang === 'tr'
                                ? 'Geçiş reklamları yalnızca tamamlanan işlemlerden sonra ön planda gösterilir.'
                                : 'Interstitials appear only in the foreground after completed actions.'}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <h4 className="font-label text-label-lg text-dark-on-surface">
                            {doc.installation.storeNoteTitle}
                          </h4>
                          <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                            {doc.installation.storeNoteBody}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </section>

              {/* ============================================================
                  SECTION 3: QUICK START
              ============================================================ */}
              <section id={doc.sections[2].id} className="scroll-mt-24 pt-12 border-t border-dark-border flex flex-col gap-8">
                <div className="flex flex-col gap-3 max-w-3xl">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-dark-on-background">
                    {doc.sections[2].heading}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-secondary leading-7">
                    {doc.quickStart.lead}
                  </p>
                </div>

                {/* Crisp QR Pairing UI Visual (Desktop QR + Front-Facing Mobile Scanner) */}
                <DocsQrPairingVisual lang={lang} caption={doc.quickStart.pairingImageCaption} />

                {/* 4 Numbered Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {doc.quickStart.steps.map((step) => (
                    <div
                      key={step.number}
                      className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col gap-3"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-mono-sm text-dark-primary tabular-nums">{step.number}.</span>
                        <h3 className="font-headline text-headline-sm text-dark-on-surface">{step.title}</h3>
                      </div>
                      <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">{step.summary}</p>
                      <ul className="flex flex-col gap-2 pl-4 list-disc marker:text-dark-primary text-dark-on-surface-secondary pt-1">
                        {step.highlights.map((bullet, i) => (
                          <li key={i} className="font-body text-body-sm leading-6">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Visual Companion: Schedule Modes + Biometric Recovery Code */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  {/* Schedule Mode Visual */}
                  <div className="lg:col-span-7 rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col gap-4">
                    <h3 className="font-headline text-headline-sm text-dark-on-surface">
                      {doc.quickStart.scheduleVisualTitle}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                      <div className="rounded-md bg-dark-background border border-dark-border p-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-lg text-dark-on-surface">
                            {doc.quickStart.liveModeTitle}
                          </span>
                          <span className="material-symbols-outlined text-body-lg text-synced" aria-hidden="true">
                            sync
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                          {doc.quickStart.liveModeBody}
                        </p>
                      </div>
                      <div className="rounded-md bg-dark-background border border-dark-border p-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-lg text-dark-on-surface">
                            {doc.quickStart.scheduledModeTitle}
                          </span>
                          <span className="material-symbols-outlined text-body-lg text-dark-primary" aria-hidden="true">
                            schedule
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                          {doc.quickStart.scheduledModeBody}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Recovery Code Biometric Gate Preview */}
                  <div className="lg:col-span-5 rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-headline-sm text-dark-on-surface">
                        {doc.quickStart.recoveryVisualTitle}
                      </h3>
                      <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                        {doc.quickStart.recoveryVisualBody}
                      </p>
                    </div>
                    <div className="rounded-md bg-dark-background border border-dark-border p-4 flex flex-col gap-3">
                      <span className="font-body text-body-sm text-dark-muted">
                        {doc.quickStart.recoveryCodeSampleLabel}
                      </span>
                      <div className="flex items-center justify-between gap-3">
                        <code className="font-mono text-body-md text-dark-primary tracking-wider tabular-nums">
                          {showRecoveryPreview ? 'KLDA-94F2-7B1C-E83A' : '••••-••••-••••-••••'}
                        </code>
                        <button
                          type="button"
                          onClick={() => setShowRecoveryPreview((v) => !v)}
                          className="px-3 py-1.5 rounded bg-dark-surface border border-dark-border-strong font-label text-label-md text-dark-on-surface hover:bg-dark-surface-secondary transition-colors whitespace-nowrap shrink-0"
                        >
                          {showRecoveryPreview
                            ? lang === 'tr'
                              ? 'Gizle'
                              : 'Hide'
                            : lang === 'tr'
                              ? 'Örnek Göster'
                              : 'Preview'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ============================================================
                  SECTION 4: SUPPORTED V1 DESTINATIONS
              ============================================================ */}
              <section id={doc.sections[3].id} className="scroll-mt-24 pt-12 border-t border-dark-border flex flex-col gap-8">
                <div className="flex flex-col gap-3 max-w-3xl">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-dark-on-background">
                    {doc.sections[3].heading}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-secondary leading-7">
                    {doc.destinations.lead}
                  </p>
                </div>

                {/* Crisp Multi-Destination Vector Architecture Visual */}
                <DocsStorageVaultVisual lang={lang} caption={doc.destinations.vaultImageCaption} />

                {/* Category Filter Buttons */}
                <div
                  className="flex flex-wrap items-center max-w-full rounded-md bg-dark-surface border border-dark-border p-1 gap-1 self-start"
                  role="tablist"
                  aria-label={lang === 'tr' ? 'Hedef kategorisi' : 'Destination category'}
                >
                  {doc.destinations.filters.map((filter) => {
                    const active = destCategory === filter.key;
                    return (
                      <button
                        key={filter.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setDestCategory(filter.key)}
                        className={`px-3.5 py-1.5 rounded font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-dark-primary text-dark-on-primary'
                            : 'text-dark-on-surface-secondary hover:text-dark-on-surface'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>

                {/* Responsive Reference Table */}
                <div className="rounded-lg bg-dark-surface border border-dark-border overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-dark-border bg-dark-surface-secondary/50">
                          <th className="py-3.5 px-5 font-label text-label-md text-dark-muted whitespace-nowrap">
                            {doc.destinations.columns.destination}
                          </th>
                          <th className="py-3.5 px-5 font-label text-label-md text-dark-muted whitespace-nowrap">
                            {doc.destinations.columns.protocol}
                          </th>
                          <th className="py-3.5 px-5 font-label text-label-md text-dark-muted">
                            {doc.destinations.columns.notes}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-dark-border">
                        {filteredDestinations.map((item) => (
                          <tr key={item.name} className="hover:bg-dark-surface-secondary/30 transition-colors">
                            <td className="py-4 px-5 align-top">
                              <div className="flex flex-col gap-0.5">
                                <span className="font-label text-label-lg text-dark-on-surface whitespace-nowrap">
                                  {item.name}
                                </span>
                                <span className="font-body text-body-sm text-dark-muted">{item.categoryLabel}</span>
                              </div>
                            </td>
                            <td className="py-4 px-5 align-top">
                              <code className="font-mono text-mono-sm text-dark-primary whitespace-nowrap">
                                {item.transport}
                              </code>
                            </td>
                            <td className="py-4 px-5 align-top font-body text-body-sm text-dark-on-surface-secondary leading-6 min-w-[260px]">
                              {item.notes}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* ============================================================
                  SECTION 5: PRIVACY, NETWORK & BACKGROUND BEHAVIOR
              ============================================================ */}
              <section id={doc.sections[4].id} className="scroll-mt-24 pt-12 border-t border-dark-border flex flex-col gap-8">
                <div className="flex flex-col gap-3 max-w-3xl">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-dark-on-background">
                    {doc.sections[4].heading}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-secondary leading-7">
                    {doc.behavior.lead}
                  </p>
                </div>

                {/* 5A. Cellular Data Policy Interactive Preview */}
                <div className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-headline-sm text-dark-on-surface">
                      {doc.behavior.cellularTitle}
                    </h3>
                    <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                      {doc.behavior.cellularLead}
                    </p>
                  </div>

                  <div className="rounded-md bg-dark-background border border-dark-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm text-dark-muted">
                        {doc.behavior.cellularSettingPath}
                      </span>
                      <span className="font-label text-label-lg text-dark-on-surface">
                        {cellularPreviewOn
                          ? doc.behavior.cellularOptInLabel
                          : doc.behavior.cellularDefaultLabel}
                      </span>
                      <span className="font-body text-body-sm text-dark-on-surface-secondary">
                        {cellularPreviewOn
                          ? doc.behavior.cellularOptInDesc
                          : doc.behavior.cellularDefaultDesc}
                      </span>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={cellularPreviewOn}
                      onClick={() => setCellularPreviewOn((v) => !v)}
                      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors ${
                        cellularPreviewOn
                          ? 'bg-dark-primary border-dark-primary'
                          : 'bg-dark-surface-secondary border-dark-border-strong'
                      }`}
                    >
                      <span className="sr-only">{doc.behavior.cellularSettingPath}</span>
                      <span
                        className={`inline-block h-5 w-5 rounded-full transition-transform ${
                          cellularPreviewOn
                            ? 'translate-x-6 bg-dark-on-primary'
                            : 'translate-x-1 bg-dark-on-surface-secondary'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* 5B. Screen-Locked Backups (AfterFirstUnlock) Timeline */}
                <div className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-headline-sm text-dark-on-surface">
                      {doc.behavior.screenLockTitle}
                    </h3>
                    <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                      {doc.behavior.screenLockLead}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {doc.behavior.screenLockStages.map((stage) => (
                      <div
                        key={stage.step}
                        className="rounded-md bg-dark-background border border-dark-border p-4 flex flex-col gap-2"
                      >
                        <span className="font-mono text-mono-sm text-dark-primary tabular-nums">{stage.step}</span>
                        <span className="font-label text-label-lg text-dark-on-surface">{stage.title}</span>
                        <p className="font-body text-body-sm text-dark-on-surface-secondary leading-5">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5C. PII-Free Error Reporting Redaction Matrix */}
                <div className="rounded-lg bg-dark-surface border border-dark-border p-6 flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-headline-sm text-dark-on-surface">
                      {doc.behavior.errorReportTitle}
                    </h3>
                    <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                      {doc.behavior.errorReportLead}
                    </p>
                  </div>

                  <div className="rounded-md bg-dark-background border border-dark-border overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-dark-border bg-dark-surface-secondary/50">
                            <th className="py-3 px-4 font-label text-label-md text-dark-muted">
                              {lang === 'tr' ? 'Alan' : 'Field'}
                            </th>
                            <th className="py-3 px-4 font-label text-label-md text-dark-muted">
                              {doc.behavior.beforeLabel}
                            </th>
                            <th className="py-3 px-4 font-label text-label-md text-dark-muted">
                              {doc.behavior.afterLabel}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-dark-border font-mono text-mono-sm">
                          {doc.behavior.redactionRows.map((row) => (
                            <tr key={row.field}>
                              <td className="py-3 px-4 font-body text-body-sm text-dark-on-surface whitespace-nowrap">
                                {row.field}
                              </td>
                              <td className="py-3 px-4 text-dark-muted line-through decoration-danger/70">
                                {row.raw}
                              </td>
                              <td className="py-3 px-4 text-synced">{row.sanitized}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                    {doc.behavior.manualSendNote}
                  </p>
                </div>
              </section>

              {/* ============================================================
                  SECTION 6: TROUBLESHOOTING & FAQ
              ============================================================ */}
              <section id={doc.sections[5].id} className="scroll-mt-24 pt-12 border-t border-dark-border flex flex-col gap-6">
                <div className="flex flex-col gap-3 max-w-3xl">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-dark-on-background">
                    {doc.sections[5].heading}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-secondary leading-7">
                    {doc.troubleshooting.lead}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {doc.troubleshooting.items.map((item) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="rounded-lg bg-dark-surface border border-dark-border overflow-hidden"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                          className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-dark-surface-secondary/40 transition-colors"
                        >
                          <div className="flex flex-col gap-1">
                            <span className="font-label text-label-md text-dark-primary">{item.category}</span>
                            <span className="font-headline text-headline-sm text-dark-on-surface">
                              {item.symptom}
                            </span>
                          </div>
                          <span
                            className={`material-symbols-outlined text-headline-sm text-dark-on-surface-secondary transition-transform shrink-0 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          >
                            expand_more
                          </span>
                        </button>

                        {isOpen && (
                          <div className="px-6 pb-6 pt-2 border-t border-dark-border flex flex-col gap-4">
                            <div className="flex flex-col gap-1">
                              <span className="font-label text-label-md text-dark-muted">
                                {doc.troubleshooting.causeLabel}
                              </span>
                              <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                                {item.cause}
                              </p>
                            </div>
                            <div className="flex flex-col gap-2">
                              <span className="font-label text-label-md text-dark-muted">
                                {doc.troubleshooting.resolutionLabel}
                              </span>
                              <ol className="flex flex-col gap-2">
                                {item.steps.map((step, idx) => (
                                  <li key={idx} className="flex items-start gap-2.5 font-body text-body-sm text-dark-on-surface-secondary leading-6">
                                    <span className="font-mono text-mono-sm text-dark-primary tabular-nums pt-0.5 shrink-0">
                                      {idx + 1}.
                                    </span>
                                    <span>{step}</span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* ============================================================
                  SECTION 7: LICENSE & SUPPORT
              ============================================================ */}
              <section id={doc.sections[6].id} className="scroll-mt-24 pt-12 border-t border-dark-border flex flex-col gap-6">
                <div className="flex flex-col gap-3 max-w-3xl">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-dark-on-background">
                    {doc.sections[6].heading}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-secondary leading-7">
                    {doc.licenseSupport.lead}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {doc.licenseSupport.resources.map((res) =>
                    res.internalRoute ? (
                      <a
                        key={res.label}
                        href={res.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectDoc(res.internalRoute!);
                        }}
                        className="rounded-lg bg-dark-surface border border-dark-border p-5 flex flex-col gap-1.5 hover:border-dark-border-strong hover:bg-dark-surface-secondary/40 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-lg text-dark-primary">{res.label}</span>
                          <span className="material-symbols-outlined text-body-md text-dark-muted" aria-hidden="true">
                            arrow_forward
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                          {res.description}
                        </p>
                      </a>
                    ) : (
                      <a
                        key={res.label}
                        href={res.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-dark-surface border border-dark-border p-5 flex flex-col gap-1.5 hover:border-dark-border-strong hover:bg-dark-surface-secondary/40 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-lg text-dark-primary">{res.label}</span>
                          <span className="material-symbols-outlined text-body-md text-dark-muted" aria-hidden="true">
                            open_in_new
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-dark-on-surface-secondary leading-6">
                          {res.description}
                        </p>
                      </a>
                    ),
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-gutter-sm pt-2">
                  <a
                    href="https://github.com/ayhanblt/kloda/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-dark-primary text-dark-on-primary font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                  >
                    <span>GitHub Issues</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                  <a
                    href="mailto:ayhanbulut91@gmail.com"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-dark-surface border border-dark-border-strong font-label text-label-md text-dark-on-surface hover:bg-dark-surface-secondary transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>ayhanbulut91@gmail.com</span>
                  </a>
                  <a
                    href="https://github.com/ayhanblt/kloda/blob/main/NOTICE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-dark-surface border border-dark-border-strong font-label text-label-md text-dark-on-surface-secondary hover:text-dark-on-surface hover:bg-dark-surface-secondary transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{lang === 'tr' ? 'Üçüncü Taraf Bildirimleri' : 'NOTICE'}</span>
                  </a>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>

      {/* Quiet Subpage Footer */}
      <footer className="border-t border-dark-border bg-dark-surface/50 py-10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <img
              src="/kloda-logo-512.png"
              alt="Kloda"
              width={24}
              height={24}
              className="w-6 h-6 rounded border border-dark-border shrink-0"
            />
            <span className="font-body text-body-sm text-dark-muted">{t.footer_copy}</span>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-on-background"
            >
              GitHub
            </a>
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
    </div>
  );
};
