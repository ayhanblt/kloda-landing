import { useEffect, useState } from 'react';
import { i18n, Lang } from './data/i18n';
import { DestinationKey } from './data/klodaData';
import { SUBPAGE_DOCUMENTS, SubPageRoute } from './data/legalContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StorageSection } from './components/StorageSection';
import { FeaturesSection } from './components/FeaturesSection';
import { WorkflowAndTrustSections } from './components/WorkflowAndTrustSections';
import { LegalPage } from './components/LegalPage';
import { DocsPage } from './components/DocsPage';

type AppRoute = 'home' | SubPageRoute;

function normalizeRoute(rawPath: string): AppRoute {
  const clean = rawPath.replace(/\/+$/, '').toLowerCase();
  if (clean === '/docs' || clean === '/documentation') return 'docs';
  if (clean === '/support' || clean === '/destek') return 'support';
  if (clean === '/privacy' || clean === '/privacy-policy' || clean === '/gizlilik-politikasi') return 'privacy';
  if (clean === '/terms' || clean === '/terms-of-use' || clean === '/kullanim-kosullari') return 'terms';
  return 'home';
}

function getRoutePath(route: AppRoute): string {
  if (route === 'docs') return '/docs/';
  if (route === 'support') return '/support/';
  if (route === 'privacy') return '/privacy/';
  if (route === 'terms') return '/terms/';
  return '/';
}

function parseRouteFromLocation(): AppRoute {
  // Handle GitHub Pages 404.html SPA redirect (?p=/support)
  const params = new URLSearchParams(window.location.search);
  const redirectedPath = params.get('p');
  if (redirectedPath) {
    const resolved = normalizeRoute(redirectedPath);
    const canonicalPath = getRoutePath(resolved);
    window.history.replaceState({ route: resolved }, '', canonicalPath);
    return resolved;
  }

  const fromPath = normalizeRoute(window.location.pathname);
  if (fromPath !== 'home') {
    const canonicalPath = getRoutePath(fromPath);
    if (window.location.pathname !== canonicalPath) {
      window.history.replaceState({ route: fromPath }, '', canonicalPath);
    }
    return fromPath;
  }

  return 'home';
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

export default function App() {
  const [lang, setLang] = useState<Lang>('tr');
  const [selectedDest, setSelectedDest] = useState<DestinationKey>('pc');
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromLocation());

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Synchronize complete SEO metadata (title, description, OpenGraph, Twitter, canonical)
  useEffect(() => {
    document.documentElement.lang = lang;

    let title: string;
    let description: string;

    if (route === 'home') {
      title =
        lang === 'tr'
          ? 'Kloda — Açık Kaynaklı, Yerel Öncelikli Yedekleme'
          : 'Kloda — Open-Source, Local-First Backup';
      description =
        lang === 'tr'
          ? "Kloda; fotoğraflarını ve dosyalarını kendi bilgisayarına (macOS, Windows 11), NAS cihazına (SMB, WebDAV, SFTP, FTP), harici SSD'ye veya seçtiğin buluta doğrudan yedekleyen açık kaynaklı (AGPL-3.0) ve yerel öncelikli yedekleme uygulamasıdır."
          : 'Kloda is an open-source (AGPL-3.0), local-first photo and file backup app that transfers directly to your macOS or Windows 11 computer, NAS (SMB, WebDAV, SFTP, FTP), external SSD, or chosen cloud.';
    } else {
      const pageDoc = SUBPAGE_DOCUMENTS[route][lang];
      title = pageDoc.seoTitle;
      description = pageDoc.seoDescription;
    }

    const canonicalUrl = `${window.location.origin}${getRoutePath(route)}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', lang === 'tr' ? 'tr_TR' : 'en_US');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);
  }, [lang, route]);

  const navigateToPage = (page: SubPageRoute) => {
    const nextPath = getRoutePath(page);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ route: page }, '', nextPath);
    }
    setRoute(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigateHome = (sectionId?: string) => {
    const targetUrl = sectionId ? `/#${sectionId}` : '/';
    if (window.location.pathname !== '/' || window.location.hash !== (sectionId ? `#${sectionId}` : '')) {
      window.history.pushState({ route: 'home' }, '', targetUrl);
    }
    setRoute('home');
    if (sectionId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const t = i18n[lang];

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary relative">
      {/* Animated Warm Editorial Background Layer */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(#2E2B28 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          className="ambient-drift-1 absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(232, 195, 161, 0.075) 0%, rgba(18, 17, 16, 0) 70%)',
          }}
        />
        <div
          className="ambient-drift-2 absolute top-1/3 -right-32 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(154, 102, 64, 0.08) 0%, rgba(18, 17, 16, 0) 70%)',
          }}
        />
        <svg viewBox="0 0 400 400" fill="none" className="ring-orbit-slow absolute -top-24 right-8 w-[420px] h-[420px] opacity-25">
          <circle cx="200" cy="200" r="150" stroke="#2E2B28" strokeWidth="1.5" strokeDasharray="280 90" strokeLinecap="round" />
          <circle cx="200" cy="200" r="110" stroke="#3E3A36" strokeWidth="1" strokeDasharray="160 70" strokeLinecap="round" />
        </svg>
      </div>

      {/* Navigation */}
      <Navbar lang={lang} setLang={setLang} t={t} isHome={route === 'home'} onNavigateHome={navigateHome} />

      {route === 'home' ? (
        <main id="top" className="relative z-10">
          <HeroSection lang={lang} t={t} onSelectDestination={setSelectedDest} />
          <StorageSection lang={lang} t={t} selectedDest={selectedDest} onSelectDest={setSelectedDest} />
          <FeaturesSection lang={lang} t={t} />
          <WorkflowAndTrustSections lang={lang} setLang={setLang} t={t} onOpenPage={navigateToPage} />
        </main>
      ) : route === 'docs' ? (
        <DocsPage
          lang={lang}
          setLang={setLang}
          t={t}
          onNavigateHome={navigateHome}
          onSelectDoc={navigateToPage}
        />
      ) : (
        <LegalPage
          docType={route}
          lang={lang}
          setLang={setLang}
          t={t}
          onNavigateHome={navigateHome}
          onSelectDoc={navigateToPage}
        />
      )}
    </div>
  );
}
