import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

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
      // Emits static route entry points (dist/<route>/index.html) so GitHub Pages
      // serves /privacy, /terms, /support, and /docs directly with HTTP 200 OK
      // instead of falling back to 404.html (required by Google Play Console, etc.).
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
          const staticRoutes: Array<{
            route: string;
            title: string;
            description: string;
          }> = [
            {
              route: 'privacy',
              title: 'Gizlilik Politikası — Kloda',
              description:
                'Kloda Gizlilik Politikası: yerel ve doğrudan aktarımlar, isteğe bağlı Cloudflare TURN uzaktan erişim, Google AdMob onayı, GDPR ve KVKK hakları.',
            },
            {
              route: 'terms',
              title: 'Kullanım Koşulları — Kloda',
              description:
                'Kloda Kullanım Koşulları: AGPL-3.0 açık kaynak lisansı, kullanıcı sorumlulukları, kurtarma kodu, garanti reddi ve ticari markalar.',
            },
            {
              route: 'support',
              title: 'Destek ve Yardım — Kloda',
              description:
                'Kloda destek politikası: desteklenen sürümler (Android, iOS, macOS, Windows 11), hata bildirimi, e-posta desteği ve güvenlik bildirimi.',
            },
            {
              route: 'docs',
              title: 'Dokümantasyon — Kloda',
              description:
                'Kloda resmî dokümantasyonu: SPKI-pinned TLS 1.3 mTLS eşleştirme, macOS ve Windows 11 kurulumu, 9 V1 depolama hedefi, AfterFirstUnlock ve sorun giderme.',
            },
          ];

          for (const entry of staticRoutes) {
            const canonicalUrl = `https://kloda.app/${entry.route}`;
            const routeHtml = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${entry.title}</title>`)
              .replace(
                /<meta\s+name="description"[\s\S]*?\/>/,
                `<meta name="description" content="${entry.description}" />`,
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
                '</head>',
                `    <link rel="canonical" href="${canonicalUrl}" />\n    <meta property="og:url" content="${canonicalUrl}" />\n  </head>`,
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
