import { Lang } from './i18n';

export type SubPageRoute = 'docs' | 'support' | 'privacy' | 'terms';

export interface PageMetaItem {
  label: string;
  value: string;
  href?: string;
}

export interface PageBullet {
  label?: string;
  text: string;
}

export interface PageActionLink {
  label: string;
  href: string;
  internalRoute?: SubPageRoute;
}

export interface PageSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: PageBullet[];
  links?: PageActionLink[];
}

export interface SubPageDocument {
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  updatedDate: string;
  meta?: PageMetaItem[];
  sections: PageSection[];
}

export const SUBPAGE_DOCUMENTS: Record<SubPageRoute, Record<Lang, SubPageDocument>> = {
  docs: {
    tr: {
      title: 'Dokümantasyon',
      subtitle:
        'Kloda kurulum rehberi, cihaz eşleştirme adımları, depolama protokolleri ve sorun giderme belgeleri bu sayfada yer alacaktır.',
      seoTitle: 'Dokümantasyon — Kloda',
      seoDescription:
        'Kloda açık kaynaklı yerel öncelikli yedekleme uygulaması için kurulum, cihaz eşleştirme, depolama hedefleri ve kullanım dokümantasyonu.',
      updatedDate: 'Aralık 2026',
      sections: [
        {
          id: 'baslangic',
          heading: '1. Başlangıç ve Kurulum',
          paragraphs: [
            'Bu bölüm yakında macOS, Windows, Android ve iOS için adım adım kurulum yönergeleriyle doldurulacaktır.',
          ],
        },
        {
          id: 'cihaz-eslestirme',
          heading: '2. Telefon ve Bilgisayar Eşleştirme',
          paragraphs: [
            'Yerel Wi-Fi ağı üzerinden QR kod ile güvenli eşleştirme ve yedek klasörü yetkilendirme adımları burada yer alacaktır.',
          ],
        },
        {
          id: 'depolama-hedefleri',
          heading: '3. Depolama Hedefleri ve Protokoller',
          paragraphs: [
            'SMB, WebDAV, SFTP, FTPS, harici disk ve kendi bulut hedeflerinin yapılandırma ayrıntıları bu bölümde paylaşılacaktır.',
          ],
        },
        {
          id: 'sorun-giderme',
          heading: '4. Hata Çözümleri ve Sık Sorulanlar',
          paragraphs: [
            'Eşleştirme, ağ erişimi, dosya doğrulama ve geri yükleme sırasında karşılaşılabilecek durumlar için çözüm rehberleri yakında eklenecektir.',
          ],
        },
      ],
    },
    en: {
      title: 'Documentation',
      subtitle:
        'Installation guides, device pairing walkthroughs, storage protocol references, and troubleshooting documentation for Kloda will live here.',
      seoTitle: 'Documentation — Kloda',
      seoDescription:
        'Official documentation for Kloda open-source, local-first backup including setup, device pairing, storage targets, and troubleshooting.',
      updatedDate: 'December 2026',
      sections: [
        {
          id: 'getting-started',
          heading: '1. Getting Started & Installation',
          paragraphs: [
            'Step-by-step installation instructions for macOS, Windows, Android, and iOS will be published in this section soon.',
          ],
        },
        {
          id: 'device-pairing',
          heading: '2. Phone & Computer Pairing',
          paragraphs: [
            'Details on secure local Wi-Fi QR pairing and backup folder approval on Kloda Desktop will be documented here.',
          ],
        },
        {
          id: 'storage-targets',
          heading: '3. Storage Destinations & Protocols',
          paragraphs: [
            'Configuration guides for SMB, WebDAV, SFTP, FTPS, external drives, and self-hosted cloud targets will appear in this section.',
          ],
        },
        {
          id: 'troubleshooting',
          heading: '4. Troubleshooting & FAQ',
          paragraphs: [
            'Grouped guidance for pairing, local network discovery, verification, and restore issues will be added here.',
          ],
        },
      ],
    },
  },
  support: {
    tr: {
      title: 'Destek ve Yardım',
      subtitle:
        'Kloda V1 (1.0.x) için desteklenen platformlar, hata ve güvenlik bildirimi kanalları ile destek kapsamı aşağıda yer almaktadır.',
      seoTitle: 'Destek ve Yardım — Kloda',
      seoDescription:
        'Kloda destek politikası: desteklenen sürümler (Android, iOS, macOS, Windows 11), hata bildirimi, e-posta desteği ve güvenlik bildirimi.',
      updatedDate: 'Aralık 2026',
      meta: [
        { label: 'Sorumlu Geliştirici', value: 'Ayhan Bulut (ayhanbulut91@gmail.com)', href: 'mailto:ayhanbulut91@gmail.com' },
        { label: 'Hata Takibi', value: 'github.com/ayhanblt/kloda/issues', href: 'https://github.com/ayhanblt/kloda/issues' },
      ],
      sections: [
        {
          id: 'desteklenen-surumler',
          heading: '1. Desteklenen Sürümler ve Platformlar (V1 — 1.0.x)',
          bullets: [
            { label: 'Mobil:', text: 'Android (com.kloda.app) ve iOS (com.kloda.app).' },
            {
              label: 'Masaüstü:',
              text: 'macOS (com.kloda.desktop, Apple Silicon / Universal) ve Windows 11 (com.kloda.desktop).',
            },
            {
              label: 'Linux Masaüstü:',
              text: 'V1 sürümünde topluluk destekli / deneyseldir; resmî paketleme V1.1+ için planlanmaktadır.',
            },
          ],
        },
        {
          id: 'yardim-alma',
          heading: '2. Yardım Alma ve Hata Bildirimi',
          bullets: [
            {
              label: 'Hata Bildirimleri ve Özellik İstekleri:',
              text: 'github.com/ayhanblt/kloda/issues üzerinden kayıt açabilir veya uygulama içi Ayarlar → Sorun Bildir (Report a Problem) akışını kullanarak kişisel veri içermeyen (PII-free) tanılama özetini paylaşabilirsiniz.',
            },
            {
              label: 'Doğrudan E-posta Desteği:',
              text: 'ayhanbulut91@gmail.com adresinden doğrudan iletişime geçebilirsiniz.',
            },
            {
              label: 'Güvenlik Açıkları:',
              text: 'Güvenlik açıklarını lütfen SECURITY.md belgesinde açıklandığı şekilde gizli olarak bildirin.',
            },
          ],
          links: [
            { label: 'GitHub Issues', href: 'https://github.com/ayhanblt/kloda/issues' },
            { label: 'E-posta: ayhanbulut91@gmail.com', href: 'mailto:ayhanbulut91@gmail.com' },
            { label: 'SECURITY.md', href: 'https://github.com/ayhanblt/kloda/blob/main/SECURITY.md' },
          ],
        },
        {
          id: 'destek-kapsami',
          heading: '3. Destek Kapsamı',
          bullets: [
            {
              text: 'Resmî mağaza sürümleri (Google Play, Apple App Store ve imzalı macOS / Windows kurulum paketleri) öncelikli hata düzeltmesi ve güvenlik güncellemeleri alır.',
            },
            {
              text: 'Değiştirilmiş üçüncü taraf çatallamalar (fork) veya kaynak koddan kendi derlediğiniz sürümler topluluk düzeyinde en iyi çaba (best-effort) esasına göre desteklenir.',
            },
          ],
        },
      ],
    },
    en: {
      title: 'Support & Help',
      subtitle:
        'Supported platforms for Kloda V1 (1.0.x), issue reporting channels, security vulnerability disclosure, and scope of support.',
      seoTitle: 'Support Policy — Kloda',
      seoDescription:
        'Kloda Support Policy covering supported V1 (1.0.x) platforms, GitHub issue reporting, email support, and security vulnerability disclosure.',
      updatedDate: 'December 2026',
      meta: [
        { label: 'Maintainer', value: 'Ayhan Bulut (ayhanbulut91@gmail.com)', href: 'mailto:ayhanbulut91@gmail.com' },
        { label: 'Issue Tracker', value: 'github.com/ayhanblt/kloda/issues', href: 'https://github.com/ayhanblt/kloda/issues' },
      ],
      sections: [
        {
          id: 'supported-versions',
          heading: '1. Supported Versions & Platforms (V1 — 1.0.x)',
          bullets: [
            { label: 'Mobile:', text: 'Android (com.kloda.app) and iOS (com.kloda.app).' },
            {
              label: 'Desktop:',
              text: 'macOS (com.kloda.desktop, Apple Silicon / Universal) and Windows 11 (com.kloda.desktop).',
            },
            {
              label: 'Linux Desktop:',
              text: 'Community / experimental in V1; official packaging is planned for V1.1+.',
            },
          ],
        },
        {
          id: 'getting-help',
          heading: '2. Getting Help',
          bullets: [
            {
              label: 'Bug Reports & Feature Requests:',
              text: 'Open an issue at github.com/ayhanblt/kloda/issues or use the in-app Report a Problem flow in Settings (which generates a PII-free diagnostic summary).',
            },
            {
              label: 'Direct Email Support:',
              text: 'Contact ayhanbulut91@gmail.com directly.',
            },
            {
              label: 'Security Vulnerabilities:',
              text: 'Please report security vulnerabilities privately as described in SECURITY.md.',
            },
          ],
          links: [
            { label: 'GitHub Issues', href: 'https://github.com/ayhanblt/kloda/issues' },
            { label: 'Email: ayhanbulut91@gmail.com', href: 'mailto:ayhanbulut91@gmail.com' },
            { label: 'SECURITY.md', href: 'https://github.com/ayhanblt/kloda/blob/main/SECURITY.md' },
          ],
        },
        {
          id: 'scope-of-support',
          heading: '3. Scope of Support',
          bullets: [
            {
              text: 'Official store releases (Google Play, Apple App Store, signed macOS/Windows installers) receive priority bugfix and security updates.',
            },
            {
              text: 'Modified third-party forks or self-compiled builds are supported on a best-effort community basis.',
            },
          ],
        },
      ],
    },
  },
  privacy: {
    tr: {
      title: 'Gizlilik Politikası',
      subtitle:
        'Kloda, yerel öncelikli ve merkezi sunucusuz (zero-central-server) bir mimari üzerine kuruludur. Kişisel fotoğraflarınızı, dosyalarınızı veya yedekleme kimlik bilgilerinizi toplayan merkezi kullanıcı hesapları, bulut depolama sunucuları ya da analitik veritabanları işletmiyoruz.',
      seoTitle: 'Gizlilik Politikası — Kloda',
      seoDescription:
        'Kloda Gizlilik Politikası: yerel ve doğrudan aktarımlar, isteğe bağlı Cloudflare TURN uzaktan erişim, Google AdMob onayı, GDPR ve KVKK hakları.',
      updatedDate: 'Aralık 2026',
      meta: [
        { label: 'Yürürlük Tarihi', value: 'Aralık 2026' },
        { label: 'Veri Sorumlusu / Geliştirici', value: 'Ayhan Bulut (ayhanbulut91@gmail.com)', href: 'mailto:ayhanbulut91@gmail.com' },
        { label: 'Depo', value: 'github.com/ayhanblt/kloda', href: 'https://github.com/ayhanblt/kloda' },
      ],
      sections: [
        {
          id: 'yerel-ve-dogrudan-aktarimlar',
          heading: '1. Yerel ve Doğrudan Depolama Aktarımları',
          bullets: [
            {
              text: 'Fotoğraflarınız, videolarınız ve dosyalarınız mobil cihazınız ile seçtiğiniz hedef (kendi bilgisayarınızdaki Kloda Masaüstü, WebDAV, SMB, SFTP, FTPS, Nextcloud, Dropbox, OneDrive veya Yandex Disk) arasında doğrudan aktarılır.',
            },
            {
              text: 'Kimlik bilgileri, OAuth belirteçleri ve eşleştirme anahtarları yalnızca kendi cihazınızda, işletim sistemi tarafından korunan güvenli depolama alanında saklanır (Android Keystore / noBackupFilesDir, Apple Keychain / Secure Enclave, Windows TPM/CNG, macOS Keychain).',
            },
            {
              text: 'Kloda, yedeklediğiniz dosyaları veya hedef kimlik bilgilerinizi hiçbir zaman geliştirici sunucularına almaz, aracı olarak iletmez veya saklamaz.',
            },
          ],
        },
        {
          id: 'uzaktan-pc-erisimi',
          heading: '2. İsteğe Bağlı Uzaktan PC Erişimi (Cloudflare Workers & TURN)',
          paragraphs: [
            'Yerel Wi-Fi ağınızdan uzaktayken eşleşmiş bilgisayarınıza yedekleme yaptığınızda (ve Ayarlar altında Uzaktan PC Erişimi etkinleştirildiğinde):',
          ],
          bullets: [
            {
              label: 'Sinyalleşme ve Aktarım (Signaling & Relay):',
              text: 'Kloda, eşleşmiş cihaz anahtarınızla şifrelenmiş geçici WebRTC oturum tanımlayıcılarını değiş tokuş etmek için bir Cloudflare Worker (kloda-remote-signaling) ve Cloudflare STUN/TURN altyapısı kullanır; doğrudan P2P bağlantı kurulamadığında ise uçtan uca şifreli (rustls TLS 1.3 mTLS) trafiği aktarır.',
            },
            {
              label: 'İşlenen Veriler:',
              text: 'Geçici oturum/eşleşme etiketleri, açık anahtar parmak izleri (SPKI), şifrelenmiş SDP yükleri (90 saniye TTL, saatlik temizleme) ve geçici IP tabanlı hız sınırı (rate-limit) sayaçları.',
            },
            {
              label: 'Yurt Dışına Veri Aktarımı (GDPR ve KVKK Madde 9):',
              text: 'Cloudflare’in küresel uç (edge) ağı, sinyalleşme ve aktarım trafiğini Cloudflare Veri İşleme Eki (DPA) ve Standart Sözleşme Maddeleri kapsamında işler.',
            },
            {
              label: 'Sizin Tercihiniz (Yalnızca Yerel Ağ / LAN-Only Modu):',
              text: 'Mobil ve Masaüstü Ayarlar bölümünden Uzaktan PC Erişimi (Cloudflare / TURN) seçeneğini dilediğiniz zaman kapatabilirsiniz. Kapatıldığında Cloudflare’e hiçbir sinyalleşme veya aktarım isteği gönderilmez ve bilgisayar-telefon bağlantıları yalnızca yerel ağınız (LAN) üzerinden çalışır.',
            },
          ],
        },
        {
          id: 'reklamlar-admob',
          heading: '3. Resmî Mağaza Sürümlerinde Reklamlar (Google AdMob)',
          paragraphs: [
            'Kloda Mobil’in resmî Google Play ve Apple App Store sürümleri ücretsizdir ve yalnızca Google AdMob geçiş reklamları (interstitial) ile desteklenir; banner reklam yer almaz.',
          ],
          bullets: [
            {
              label: 'Açık Rıza / Onay:',
              text: 'Gerekli bölgelerde (AEA/Birleşik Krallık GDPR için Google UMP, iOS için App Tracking Transparency — ATT), Kloda kişiselleştirilmiş reklamları yüklemeden önce onayınızı ister. Kişiselleştirilmemiş reklamları seçebilir veya onay ayarlarınızı dilediğiniz zaman değiştirebilirsiniz.',
            },
            {
              label: 'Gösterim Koşulları:',
              text: 'Reklamlar yalnızca uygulama ön plandayken belirli kullanıcı işlemleri tamamlandıktan sonra (manuel yedekleme, yeni hedef kurulumu veya geri yükleme) ve katı sıklık sınırları içinde gösterilir.',
            },
            {
              label: 'Kaynak Koddan Derlenen Sürümler:',
              text: 'Mağaza AdMob kimlikleri olmadan kaynak koddan derlenen açık kaynak sürümler canlı reklam göstermez.',
            },
          ],
        },
        {
          id: 'hata-bildirimi',
          heading: '4. Çökme ve Hata Bildirimi (Yalnızca İsteğe Bağlı)',
          paragraphs: [
            'Kloda, çökme günlüklerini veya telemetri verilerini hiçbir zaman arka planda sessizce göndermez. Kritik bir hata oluştuğunda, kişisel verilerden arındırılmış (PII-free) bir tanılama özetinin önizlemesini gösterir (kullanıcı ev dizinleri, IP adresleri, e-posta adresleri, belirteçler ve URL sorgu parametreleri otomatik olarak maskelenir).',
            'Raporun e-posta (ayhanbulut91@gmail.com) veya GitHub Issues üzerinden gönderilmesi tamamen manueldir ve sizin açık onayınızı gerektirir.',
          ],
        },
        {
          id: 'haklariniz-ve-iletisim',
          heading: '5. Haklarınız ve İletişim',
          paragraphs: [
            'Bulunduğunuz yargı yetkisine bağlı olarak (GDPR ve Türkiye KVKK dâhil) kişisel verilerinize erişme, bunları silme veya işlenmesini kısıtlama hakkına sahipsiniz. Kloda verilerinizi yerel olarak cihazlarınızda sakladığından, uygulamayı kaldırmanız veya yedekleme hedeflerini silmeniz yerel verileri anında ortadan kaldırır.',
            'Her türlü soru ve talebiniz için ayhanbulut91@gmail.com adresinden iletişime geçebilirsiniz.',
          ],
          links: [
            { label: 'ayhanbulut91@gmail.com', href: 'mailto:ayhanbulut91@gmail.com' },
            { label: 'PRIVACY_POLICY.md (GitHub)', href: 'https://github.com/ayhanblt/kloda/blob/main/PRIVACY_POLICY.md' },
          ],
        },
      ],
    },
    en: {
      title: 'Privacy Policy',
      subtitle:
        'Kloda is built on a local-first, zero-central-server architecture. We do not operate central user accounts, cloud storage servers, or analytics databases that collect your personal photos, files, or backup credentials.',
      seoTitle: 'Privacy Policy — Kloda',
      seoDescription:
        'Kloda Privacy Policy: local & direct storage transfers, optional Cloudflare Workers & TURN remote access, Google AdMob consent, and GDPR/KVKK rights.',
      updatedDate: 'December 2026',
      meta: [
        { label: 'Effective Date', value: 'December 2026' },
        { label: 'Controller / Developer', value: 'Ayhan Bulut (ayhanbulut91@gmail.com)', href: 'mailto:ayhanbulut91@gmail.com' },
        { label: 'Repository', value: 'github.com/ayhanblt/kloda', href: 'https://github.com/ayhanblt/kloda' },
      ],
      sections: [
        {
          id: 'local-and-direct-transfers',
          heading: '1. Local & Direct Storage Transfers',
          bullets: [
            {
              text: 'Your photos, videos, and files are transferred directly between your mobile device and your chosen destination (your own PC Desktop, WebDAV, SMB, SFTP, FTPS, Nextcloud, Dropbox, OneDrive, or Yandex Disk).',
            },
            {
              text: 'Credentials, OAuth tokens, and pairing keys are stored only on your device using OS-protected secure storage (Android Keystore / noBackupFilesDir, Apple Keychain / Secure Enclave, Windows TPM/CNG, macOS Keychain).',
            },
            {
              text: 'Kloda never receives, proxies, or stores your backed-up files or destination credentials on developer servers.',
            },
          ],
        },
        {
          id: 'optional-remote-pc-access',
          heading: '2. Optional Remote PC Access (Cloudflare Workers & TURN)',
          paragraphs: [
            'When you back up to your paired PC while away from your local Wi-Fi network (and Remote PC Access is enabled in Settings):',
          ],
          bullets: [
            {
              label: 'Signaling & Relay:',
              text: 'Kloda uses a Cloudflare Worker (kloda-remote-signaling) and Cloudflare STUN/TURN infrastructure to exchange ephemeral WebRTC session descriptors (encrypted with your paired peer key) and, when direct P2P traversal fails, relay end-to-end encrypted (rustls TLS 1.3 mTLS) traffic.',
            },
            {
              label: 'Data Processed:',
              text: 'Ephemeral session/pair tags, public key fingerprints (SPKI), encrypted SDP payloads (TTL 90 seconds, purged hourly), and temporary IP-based rate-limit counters.',
            },
            {
              label: 'Cross-Border Transfer (GDPR & KVKK Article 9):',
              text: "Cloudflare's edge network processes signaling/relay traffic globally under Cloudflare's Data Processing Addendum (DPA) and Standard Contractual Clauses.",
            },
            {
              label: 'Your Choice (LAN-Only Mode):',
              text: 'You can disable Remote PC Access (Cloudflare / TURN) at any time in Settings on Mobile and Desktop. When disabled, zero signaling or relay requests are sent to Cloudflare and PC-to-mobile connections operate strictly on your local network (LAN).',
            },
          ],
        },
        {
          id: 'advertising-admob',
          heading: '3. Advertising in Official Store Builds (Google AdMob)',
          paragraphs: [
            'Official Google Play and Apple App Store releases of Kloda Mobile are free and supported by Google AdMob interstitial ads (no banner ads).',
          ],
          bullets: [
            {
              label: 'Consent:',
              text: 'Where required (EEA/UK GDPR via Google UMP, iOS App Tracking Transparency via ATT), Kloda requests your consent before loading personalized ads. You can choose non-personalized ads or manage consent settings at any time.',
            },
            {
              label: 'Triggers:',
              text: 'Ads are only shown in the foreground after specific user actions complete (manual backup, new destination setup, or restore), subject to strict frequency caps.',
            },
            {
              label: 'Self-Built / Source Distributions:',
              text: 'Open-source builds compiled from source without store AdMob IDs do not serve live ads.',
            },
          ],
        },
        {
          id: 'crash-and-error-reporting',
          heading: '4. Crash & Error Reporting (Opt-In Only)',
          paragraphs: [
            'Kloda never silently uploads crash logs or telemetry. If a critical error occurs, Kloda shows a preview of a PII-free diagnostic summary (user home paths, IP addresses, emails, tokens, and URL query strings are automatically redacted).',
            'Sending the report via email (ayhanbulut91@gmail.com) or GitHub Issues is strictly manual and requires your explicit action.',
          ],
        },
        {
          id: 'rights-and-contact',
          heading: '5. Your Rights & Contact',
          paragraphs: [
            'Depending on your jurisdiction (including GDPR and Turkish KVKK), you have the right to access, delete, or restrict processing of any personal data. Because Kloda stores your data locally on your devices, uninstalling the app or removing destinations deletes local data immediately.',
            'For questions, contact ayhanbulut91@gmail.com.',
          ],
          links: [
            { label: 'ayhanbulut91@gmail.com', href: 'mailto:ayhanbulut91@gmail.com' },
            { label: 'PRIVACY_POLICY.md (GitHub)', href: 'https://github.com/ayhanblt/kloda/blob/main/PRIVACY_POLICY.md' },
          ],
        },
      ],
    },
  },
  terms: {
    tr: {
      title: 'Kullanım Koşulları',
      subtitle:
        'Kloda uygulamasını indirerek, kurarak veya kullanarak aşağıdaki Kullanım Koşulları’nı kabul etmiş sayılırsınız.',
      seoTitle: 'Kullanım Koşulları — Kloda',
      seoDescription:
        'Kloda Kullanım Koşulları: AGPL-3.0 açık kaynak lisansı, kullanıcı sorumlulukları, kurtarma kodu, garanti reddi ve ticari markalar.',
      updatedDate: 'Aralık 2026',
      meta: [
        { label: 'Yürürlük Tarihi', value: 'Aralık 2026' },
        { label: 'Proje', value: 'Kloda (github.com/ayhanblt/kloda)', href: 'https://github.com/ayhanblt/kloda' },
        { label: 'Sorumlu Geliştirici', value: 'Ayhan Bulut (ayhanbulut91@gmail.com)', href: 'mailto:ayhanbulut91@gmail.com' },
      ],
      sections: [
        {
          id: 'ozgur-ve-acik-kaynak-yazilim',
          heading: '1. Özgür ve Açık Kaynaklı Yazılım',
          bullets: [
            {
              text: 'Kloda, Bölüm 7 Ek Koşulları ile birlikte GNU Affero Genel Kamu Lisansı v3.0 (AGPL-3.0) altında lisanslanmış özgür bir yazılımdır (ayrıntılar için LICENSE dosyasına bakınız).',
            },
            {
              text: 'Resmî mobil mağaza sürümleri (Google Play ve Apple App Store) ücretsiz olarak kullanılabilir ve sürekli bakım ile altyapı maliyetlerini (TURN sinyalleşmesi gibi) desteklemek amacıyla Google AdMob geçiş reklamları içerir.',
            },
          ],
          links: [{ label: 'LICENSE (AGPL-3.0)', href: 'https://github.com/ayhanblt/kloda/blob/main/LICENSE' }],
        },
        {
          id: 'kullanici-sorumluluklari',
          heading: '2. Kullanıcı Sorumlulukları',
          bullets: [
            {
              label: 'Yedekleme Hedefleri ve Kimlik Bilgileri:',
              text: 'Yapılandırdığınız depolama hedeflerinden (bilgisayarınız, NAS cihazınız, WebDAV/SMB/SFTP/FTPS sunucularınız veya üçüncü taraf bulut hesaplarınız) ve bunların kendi kullanım koşullarına uymaktan yalnızca siz sorumlusunuz.',
            },
            {
              label: 'Kurtarma Kodu (Recovery Code):',
              text: 'Kurtarma Kodunuzu güvenli biçimde saklamak sizin sorumluluğunuzdadır. Kloda’nın merkezi bir sunucusu yoktur ve kaybolan anahtarları, yerel parolaları veya silinen dosyaları sizin adınıza kurtaramaz.',
            },
            {
              label: 'Yasal Kullanım:',
              text: 'Kloda’yı veya isteğe bağlı Uzaktan PC Erişimi sinyalleşme hizmetini yasa dışı faaliyetler için kullanmamayı ve ağ kaynaklarını kötüye kullanmamayı kabul edersiniz.',
            },
          ],
        },
        {
          id: 'garanti-reddi',
          heading: '3. Garanti Reddi ve Sorumluluğun Sınırlandırılması',
          paragraphs: [
            'Kloda, ticarete elverişlilik, belirli bir amaca uygunluk veya hak ihlali olmaması dâhil ancak bunlarla sınırlı olmamak üzere açık ya da zımni hiçbir garanti verilmeksizin "OLDUĞU GİBİ" ("AS IS") sunulmaktadır.',
            'Yürürlükteki yasaların izin verdiği azami ölçüde, yazarlar ve katkıda bulunanlar yazılımın kullanımından doğabilecek herhangi bir veri kaybından, dolaylı, arızi veya sonuç olarak ortaya çıkan zararlardan sorumlu tutulamaz. Kritik yedeklerinizi her zaman bağımsız olarak doğrulayın.',
          ],
        },
        {
          id: 'ticari-markalar-ve-gizlilik',
          heading: '4. Ticari Markalar ve Gizlilik',
          paragraphs: [
            'Kloda ticari markalarının kullanımı TRADEMARK.md politikasına tabidir. Veri işleme uygulamaları Gizlilik Politikası (PRIVACY_POLICY.md) sayfasında açıklanmıştır.',
          ],
          links: [
            { label: 'TRADEMARK.md', href: 'https://github.com/ayhanblt/kloda/blob/main/TRADEMARK.md' },
            { label: 'Gizlilik Politikası', href: '/privacy', internalRoute: 'privacy' },
            { label: 'TERMS_OF_USE.md (GitHub)', href: 'https://github.com/ayhanblt/kloda/blob/main/TERMS_OF_USE.md' },
          ],
        },
      ],
    },
    en: {
      title: 'Terms of Use',
      subtitle: 'By downloading, installing, or using Kloda, you agree to these Terms of Use.',
      seoTitle: 'Terms of Use — Kloda',
      seoDescription:
        'Kloda Terms of Use: AGPL-3.0 open-source license, user responsibilities, Recovery Code custody, warranty disclaimer, and trademarks.',
      updatedDate: 'December 2026',
      meta: [
        { label: 'Effective Date', value: 'December 2026' },
        { label: 'Project', value: 'Kloda (github.com/ayhanblt/kloda)', href: 'https://github.com/ayhanblt/kloda' },
        { label: 'Maintainer', value: 'Ayhan Bulut (ayhanbulut91@gmail.com)', href: 'mailto:ayhanbulut91@gmail.com' },
      ],
      sections: [
        {
          id: 'free-and-open-source-software',
          heading: '1. Free & Open-Source Software',
          bullets: [
            {
              text: 'Kloda is free software licensed under the GNU Affero General Public License v3.0 (AGPL-3.0) with Section 7 Additional Terms (see LICENSE).',
            },
            {
              text: 'Official mobile store releases (Google Play and Apple App Store) are free to use and include Google AdMob interstitial advertising to support ongoing maintenance and infrastructure costs (such as TURN signaling).',
            },
          ],
          links: [{ label: 'LICENSE (AGPL-3.0)', href: 'https://github.com/ayhanblt/kloda/blob/main/LICENSE' }],
        },
        {
          id: 'user-responsibilities',
          heading: '2. User Responsibilities',
          bullets: [
            {
              label: 'Backup Destinations & Credentials:',
              text: 'You are solely responsible for the storage destinations you configure (your PC, NAS, WebDAV/SMB/SFTP/FTPS servers, or third-party cloud accounts) and for complying with their respective terms.',
            },
            {
              label: 'Recovery Code:',
              text: 'You are responsible for safeguarding your Recovery Code. Kloda has no central server and cannot recover lost keys, local passwords, or deleted files on your behalf.',
            },
            {
              label: 'Lawful Use:',
              text: 'You agree not to use Kloda or its optional Remote PC Access signaling service for unlawful activities or to abuse network resources.',
            },
          ],
        },
        {
          id: 'disclaimer-and-liability',
          heading: '3. Disclaimer of Warranties & Limitation of Liability',
          paragraphs: [
            'Kloda is provided "AS IS", without warranty of any kind, express or implied, including merchantability, fitness for a particular purpose, or non-infringement.',
            'To the maximum extent permitted by applicable law, the authors and contributors shall not be liable for any data loss, indirect, incidental, or consequential damages arising from the use of the software. Always verify critical backups independently.',
          ],
        },
        {
          id: 'trademarks-and-privacy',
          heading: '4. Trademarks & Privacy',
          paragraphs: [
            'Use of Kloda trademarks is governed by TRADEMARK.md. Data handling is described in the Privacy Policy (PRIVACY_POLICY.md).',
          ],
          links: [
            { label: 'TRADEMARK.md', href: 'https://github.com/ayhanblt/kloda/blob/main/TRADEMARK.md' },
            { label: 'Privacy Policy', href: '/privacy', internalRoute: 'privacy' },
            { label: 'TERMS_OF_USE.md (GitHub)', href: 'https://github.com/ayhanblt/kloda/blob/main/TERMS_OF_USE.md' },
          ],
        },
      ],
    },
  },
};
