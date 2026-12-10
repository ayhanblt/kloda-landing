import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

interface StaticRouteConfig {
  route: string;
  title: string;
  description: string;
  breadcrumbName: string;
  schemaType: 'TechArticle' | 'WebPage' | 'ContactPage';
  prerenderHtml: string;
}

const SHARED_NAV_HTML = `      <header style="max-width:960px;margin:0 auto;padding:32px 24px 16px;display:flex;align-items:center;justify-content:space-between;gap:16px">
        <a href="https://kloda.app/" style="display:inline-flex;align-items:center;gap:12px;color:#F2EDE7;text-decoration:none;font-weight:700;font-size:20px">
          <img src="https://kloda.app/kloda-logo-512.png" alt="Kloda Logo" width="40" height="40" />
          <span>Kloda</span>
        </a>
        <nav aria-label="Ana menü" style="display:flex;gap:16px;flex-wrap:wrap">
          <a href="/" style="color:#E8C3A1">Ana Sayfa</a>
          <a href="/docs/" style="color:#E8C3A1">Dokümantasyon</a>
          <a href="/support/" style="color:#E8C3A1">Destek</a>
          <a href="/privacy/" style="color:#E8C3A1">Gizlilik Politikası</a>
          <a href="/terms/" style="color:#E8C3A1">Kullanım Koşulları</a>
        </nav>
      </header>`;

const STATIC_ROUTES: StaticRouteConfig[] = [
  {
    route: 'docs',
    title: 'Dokümantasyon — Kloda',
    description:
      'Kloda resmî dokümantasyonu: SPKI-pinned TLS 1.3 mTLS eşleştirme, macOS ve Windows 11 kurulumu (Mac App Store, Microsoft Store, doğrudan kurucular), 9 V1 depolama hedefi ve sorun giderme.',
    breadcrumbName: 'Dokümantasyon',
    schemaType: 'TechArticle',
    prerenderHtml: `${SHARED_NAV_HTML}
      <main style="max-width:960px;margin:0 auto;padding:24px;color:#F2EDE7;line-height:1.65">
        <h1>Kloda Dokümantasyonu — Kurulum, Güvenlik ve Depolama Rehberi</h1>
        <p>
          Kloda açık kaynaklı (AGPL-3.0), yerel öncelikli fotoğraf ve dosya yedekleme uygulamasının resmi teknik dokümantasyonudur. Telefonundaki fotoğraf, video ve dosyaları kendi bilgisayarına, NAS cihazına, harici SSD'ye veya kişisel bulutuna güvenle yedeklemek için gereken tüm adımları içerir.
        </p>
        <h2>1. Hızlı Başlangıç ve Masaüstü Kurulumu</h2>
        <ul>
          <li><strong>macOS (Apple Silicon — macOS 13 Ventura ve üzeri):</strong> Mac App Store üzerinden veya Apple Developer ID noter onaylı <code>Kloda-1.0.0-macos-arm64.dmg</code> kurucusu ve SHA-256 doğrulaması ile kurulum.</li>
          <li><strong>Windows 11 (64-bit — TPM 2.0):</strong> Microsoft Store üzerinden veya imzalı <code>Kloda-1.0.0-windows-x64-setup.exe</code> kurucusu ve PowerShell SHA-256 doğrulaması ile kurulum.</li>
          <li><strong>QR Kod Eşleştirme:</strong> Kloda Desktop üzerinde üretilen tek kullanımlık QR kodunu Android veya iOS Kloda uygulamasıyla okutarak SPKI-pinned TLS 1.3 mTLS güven ilişkisi kurun.</li>
        </ul>
        <h2>2. Yerel Ağ (LAN) ve Uzak PC Erişimi (TURN)</h2>
        <p>
          Kloda varsayılan olarak yerel Wi-Fi (LAN) üzerinden mDNS keşfi ile telefon ile bilgisayar arasında doğrudan yüksek hızlı aktarım yapar. Ev dışındayken isteğe bağlı Cloudflare TURN rölesi etkinleştirilebilir; aktarım katmanı uçtan uca SPKI-pinned TLS 1.3 mTLS ile korunduğu için röle sunucusu dosya içeriğini göremez.
        </p>
        <h2>3. Desteklenen 9 V1 Depolama Hedefi</h2>
        <ul>
          <li>Kendi Bilgisayarın (Yerel Wi-Fi / LAN &amp; İsteğe Bağlı Uzak TURN)</li>
          <li>Harici SSD ve USB Sürücüler</li>
          <li>SMB / Samba (Synology, QNAP, TrueNAS, Windows/macOS)</li>
          <li>WebDAV ve Nextcloud</li>
          <li>SFTP (SSH) ve FTP / FTPS</li>
          <li>S3 Uyumlu Nesne Depolama (Cloudflare R2, MinIO, Backblaze B2, AWS S3, Wasabi)</li>
          <li>Google Drive ve Microsoft OneDrive</li>
        </ul>
        <h2>4. Anahtar Güvenliği ve Arka Plan Yedeklemesi</h2>
        <p>
          Özel anahtarlar macOS Keychain, Windows DPAPI / TPM 2.0, Android Keystore ve iOS Keychain (<code>AfterFirstUnlock</code>) üzerinde donanım destekli olarak saklanır. Dosyalar özel bir kasaya hapsedilmez; standart klasör yapısında doğrudan erişilebilir.
        </p>
        <p>
          <em>English Documentation:</em> Complete Kloda setup guide covering Mac App Store, Microsoft Store, notarized macOS &amp; Windows 11 installers, QR pairing with SPKI-pinned TLS 1.3 mTLS, optional Cloudflare TURN remote access, all 9 V1 storage destinations, and troubleshooting.
        </p>
      </main>`,
  },
  {
    route: 'support',
    title: 'Destek ve Yardım — Kloda',
    description:
      'Kloda destek politikası: desteklenen resmi mağazalar (Google Play, Apple App Store, Mac App Store, Microsoft Store, imzalı kurucular), hata bildirimi, e-posta desteği ve güvenlik bildirimi.',
    breadcrumbName: 'Destek',
    schemaType: 'ContactPage',
    prerenderHtml: `${SHARED_NAV_HTML}
      <main style="max-width:960px;margin:0 auto;padding:24px;color:#F2EDE7;line-height:1.65">
        <h1>Kloda Destek ve Yardım Politikası</h1>
        <p>
          Kloda açık kaynaklı yedekleme uygulaması için destek kapsamı, hata bildirimi kanalları ve güvenlik açığı bildirim süreci aşağıda yer almaktadır.
        </p>
        <h2>1. Desteklenen Resmi Dağıtım Kanalları</h2>
        <ul>
          <li>Google Play Store (Android)</li>
          <li>Apple App Store (iOS)</li>
          <li>Mac App Store (macOS Apple Silicon)</li>
          <li>Microsoft Store (Windows 11 64-bit)</li>
          <li>GitHub Releases üzerinden yayımlanan resmi imzalı macOS (.dmg) ve Windows (.exe) kurucuları</li>
        </ul>
        <h2>2. Hata Bildirimi ve İletişim</h2>
        <p>
          Teknik sorunlar, özellik istekleri ve hata raporları için <a href="https://github.com/ayhanblt/kloda/issues" style="color:#E8C3A1">GitHub Issues</a> sayfasını kullanabilir veya doğrudan sorumlu geliştirici Ayhan Bulut ile <a href="mailto:ayhanbulut91@gmail.com" style="color:#E8C3A1">ayhanbulut91@gmail.com</a> e-posta adresinden iletişime geçebilirsiniz.
        </p>
        <h2>3. Güvenlik Bildirimi</h2>
        <p>
          Güvenlik zafiyetlerini herkese açık bir GitHub Issue açmadan önce <a href="mailto:ayhanbulut91@gmail.com" style="color:#E8C3A1">ayhanbulut91@gmail.com</a> adresine veya depo içindeki <code>SECURITY.md</code> yönergesine uygun şekilde gizli olarak bildirin.
        </p>
        <p>
          <em>English Support:</em> Official support covers Google Play, Apple App Store, Mac App Store, Microsoft Store, and signed macOS/Windows installers. Report bugs via GitHub Issues or contact Ayhan Bulut at ayhanbulut91@gmail.com.
        </p>
      </main>`,
  },
  {
    route: 'privacy',
    title: 'Gizlilik Politikası — Kloda',
    description:
      'Kloda Gizlilik Politikası: yerel ve doğrudan aktarımlar, reklamsız ve izlemesiz masaüstü sürümleri, isteğe bağlı Cloudflare TURN uzaktan erişim, mobil AdMob onayı, GDPR ve KVKK hakları.',
    breadcrumbName: 'Gizlilik Politikası',
    schemaType: 'WebPage',
    prerenderHtml: `${SHARED_NAV_HTML}
      <main style="max-width:960px;margin:0 auto;padding:24px;color:#F2EDE7;line-height:1.65">
        <h1>Kloda Gizlilik Politikası</h1>
        <p>
          <strong>Veri Sorumlusu / Geliştirici:</strong> Ayhan Bulut (<a href="mailto:ayhanbulut91@gmail.com" style="color:#E8C3A1">ayhanbulut91@gmail.com</a>) ·
          <strong>Proje:</strong> Kloda (<a href="https://github.com/ayhanblt/kloda" style="color:#E8C3A1">github.com/ayhanblt/kloda</a>)
        </p>
        <h2>1. Yerel Öncelikli ve Doğrudan Aktarım</h2>
        <p>
          Kloda merkezi bir dosya depolama sunucusu işletmez. Fotoğraflarınız, videolarınız ve dosyalarınız cihazınızdan doğrudan kendi bilgisayarınıza, NAS cihazınıza, harici diskinize veya sizin yapılandırdığınız bulut hesabına aktarılır. Kloda geliştiricisi yedeklediğiniz dosyalara veya kimlik bilgilerinize erişemez.
        </p>
        <h2>2. İsteğe Bağlı Uzak PC Erişimi (Cloudflare TURN)</h2>
        <p>
          Kullanıcı isterse ev dışından bilgisayarına erişmek için isteğe bağlı Cloudflare TURN rölesini açabilir. Tüm veri akışı uçtan uca SPKI-pinned TLS 1.3 mTLS ile şifrelenir; röle altyapısı aktarılan dosyaların içeriğini okuyamaz.
        </p>
        <h2>3. Reklamlar ve Masaüstü Gizlilik Garantisi</h2>
        <p>
          Mobil mağaza sürümlerinde (Google Play ve Apple App Store) bakım ve sinyal altyapısını desteklemek amacıyla GDPR/UMP onay mekanizmasına tabi Google AdMob geçiş reklamları bulunabilir.
        </p>
        <p>
          <strong>Kloda Masaüstü (macOS ve Windows):</strong> Resmi Mac App Store, Microsoft Store ve doğrudan masaüstü kurucuları hiçbir reklam SDK'sı, analitik veya üçüncü taraf izleme aracı içermez.
        </p>
        <p>
          <em>Kloda Desktop (macOS &amp; Windows):</em> Official Mac App Store, Microsoft Store, and direct desktop installers contain no advertising SDKs, analytics, or third-party tracking.
        </p>
        <h2>4. GDPR ve KVKK Hakları</h2>
        <p>
          Gizlilik haklarınız ve veri talepleriniz için <a href="mailto:ayhanbulut91@gmail.com" style="color:#E8C3A1">ayhanbulut91@gmail.com</a> adresinden bizimle iletişime geçebilirsiniz.
        </p>
      </main>`,
  },
  {
    route: 'terms',
    title: 'Kullanım Koşulları — Kloda',
    description:
      'Kloda Kullanım Koşulları: AGPL-3.0 açık kaynak lisansı, ücretsiz ve reklamsız masaüstü sürümleri, kullanıcı sorumlulukları, kurtarma kodu, garanti reddi ve ticari markalar.',
    breadcrumbName: 'Kullanım Koşulları',
    schemaType: 'WebPage',
    prerenderHtml: `${SHARED_NAV_HTML}
      <main style="max-width:960px;margin:0 auto;padding:24px;color:#F2EDE7;line-height:1.65">
        <h1>Kloda Kullanım Koşulları</h1>
        <p>
          Kloda uygulamasını indirerek, kurarak veya kullanarak aşağıdaki kullanım koşullarını kabul etmiş sayılırsınız.
        </p>
        <h2>1. Ücretsiz ve Açık Kaynak Yazılım (AGPL-3.0)</h2>
        <ul>
          <li>Kloda, GNU Affero General Public License v3.0 (AGPL-3.0) ve Bölüm 7 Ek Koşulları kapsamında yayımlanan özgür yazılımdır.</li>
          <li>Resmi mobil mağaza sürümleri (Google Play ve Apple App Store) ücretsizdir ve sürdürülebilirlik için Google AdMob geçiş reklamları içerebilir.</li>
          <li>Resmi masaüstü sürümleri (Mac App Store, Microsoft Store ve doğrudan kurucular) ücretsizdir ve reklam içermez.</li>
        </ul>
        <p>
          <em>English Summary:</em> Official desktop releases (Mac App Store, Microsoft Store, and direct installers) are free to use and contain no advertising.
        </p>
        <h2>2. Kullanıcı Sorumlulukları ve Kurtarma Kodu</h2>
        <p>
          Yapılandırdığınız depolama hedeflerinin (PC, NAS, SMB, WebDAV, SFTP, S3 veya üçüncü taraf bulut hesapları) yönetimi ve Kurtarma Kodunuzun güvenliği tamamen sizin sorumluluğunuzdadır. Kloda merkezi sunucu tutmadığı için kayıp anahtarları veya silinen dosyaları geri getiremez.
        </p>
        <h2>3. Garanti Reddi ve Ticari Markalar</h2>
        <p>
          Yazılım "OLDUĞU GİBİ" (AS IS) sunulur; kritik yedeklerinizi her zaman bağımsız olarak doğrulamanız önerilir. Kloda ticari markaları <code>TRADEMARK.md</code> politikasına tabidir. Veri işleme detayları için <a href="/privacy/" style="color:#E8C3A1">Gizlilik Politikası</a> sayfasını inceleyin.
        </p>
      </main>`,
  },
];

function buildRouteJsonLd(entry: StaticRouteConfig, canonicalUrl: string): string {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': 'https://kloda.app/#organization',
      name: 'Kloda',
      url: 'https://kloda.app/',
      email: 'ayhanbulut91@gmail.com',
      logo: {
        '@type': 'ImageObject',
        '@id': 'https://kloda.app/#logo',
        url: 'https://kloda.app/kloda-logo-512.png',
        contentUrl: 'https://kloda.app/kloda-logo-512.png',
        width: 512,
        height: 512,
        caption: 'Kloda Logo',
      },
      sameAs: ['https://github.com/ayhanblt/kloda'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://kloda.app/#website',
      name: 'Kloda',
      url: 'https://kloda.app/',
      publisher: {'@id': 'https://kloda.app/#organization'},
      inLanguage: ['tr', 'en'],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Kloda',
          item: 'https://kloda.app/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: entry.breadcrumbName,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@type': entry.schemaType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: entry.title,
      headline: entry.title,
      description: entry.description,
      inLanguage: ['tr', 'en'],
      isPartOf: {'@id': 'https://kloda.app/#website'},
      publisher: {'@id': 'https://kloda.app/#organization'},
      author: {
        '@type': 'Person',
        name: 'Ayhan Bulut',
        url: 'https://github.com/ayhanblt',
      },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: 'https://kloda.app/kloda-logo-512.png',
        width: 512,
        height: 512,
      },
      breadcrumb: {'@id': `${canonicalUrl}#breadcrumb`},
    },
  ];

  return `<script type="application/ld+json">\n${JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
    null,
    2,
  )}\n    </script>`;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Emits static route entry points (dist/<route>/index.html) with unique
      // trailing-slash canonicals, route-specific JSON-LD, and crawler-readable
      // semantic HTML so GitHub Pages serves /privacy/, /terms/, /support/, and
      // /docs/ directly with HTTP 200 OK and zero redirect/duplicate-page issues.
      {
        name: 'generate-static-spa-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexHtmlPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }

          const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

          for (const entry of STATIC_ROUTES) {
            const canonicalUrl = `https://kloda.app/${entry.route}/`;
            const routeJsonLd = buildRouteJsonLd(entry, canonicalUrl);

            const routeHtml = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${entry.title}</title>`)
              .replace(
                /<meta\s+name="description"[\s\S]*?\/>/,
                `<meta name="description" content="${entry.description}" />`,
              )
              .replace(
                /<link\s+rel="canonical"[\s\S]*?\/>/,
                `<link rel="canonical" href="${canonicalUrl}" />`,
              )
              .replace(
                /<meta\s+property="og:url"[\s\S]*?\/>/,
                `<meta property="og:url" content="${canonicalUrl}" />`,
              )
              .replace(
                /<meta\s+property="og:title"[\s\S]*?\/>/,
                `<meta property="og:title" content="${entry.title}" />`,
              )
              .replace(
                /<meta\s+property="og:description"[\s\S]*?\/>/,
                `<meta property="og:description" content="${entry.description}" />`,
              )
              .replace(
                /<meta\s+name="twitter:title"[\s\S]*?\/>/,
                `<meta name="twitter:title" content="${entry.title}" />`,
              )
              .replace(
                /<meta\s+name="twitter:description"[\s\S]*?\/>/,
                `<meta name="twitter:description" content="${entry.description}" />`,
              )
              .replace(
                /<!-- KLODA_STRUCTURED_DATA_START -->[\s\S]*?<!-- KLODA_STRUCTURED_DATA_END -->/,
                `<!-- KLODA_STRUCTURED_DATA_START -->\n    ${routeJsonLd}\n    <!-- KLODA_STRUCTURED_DATA_END -->`,
              )
              .replace(
                /<!-- KLODA_PRERENDER_START -->[\s\S]*?<!-- KLODA_PRERENDER_END -->/,
                `<!-- KLODA_PRERENDER_START -->\n${entry.prerenderHtml}\n      <!-- KLODA_PRERENDER_END -->`,
              );

            const targetDir = path.resolve(distDir, entry.route);
            fs.mkdirSync(targetDir, {recursive: true});
            fs.writeFileSync(path.resolve(targetDir, 'index.html'), routeHtml, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
