import { Lang } from './i18n';

export type DestinationKey = 'pc' | 'nas' | 'external' | 'cloud';

export interface DestinationInfo {
  icon: string;
  protocol: string;
  targetTitle: string;
  targetPath: string;
  badge: Record<Lang, string>;
  routeLabel: Record<Lang, string>;
  explanation: Record<Lang, string>;
  chips: string[];
}

export const IMAGES = {
  heroMemories:
    'https://lh3.googleusercontent.com/aida/ALJJyrC4V7VPtXzLulQEvhMkAmk6LYaX1SOSRrsZ13bs_YoBCnU2deyDKbCNAnnHCDnumor1BwZeROKydmLH6ErI8B9iEP6IopL1QtJ1MJ7CHJasewLPdRSh6OzvNR8BLhH3vEaCg4vw9GtKLrE7HaSupKPz6_V2fZO--GGJ3BPrNYg1-f35hfA_p6VpvMPORzemT8LN5sJIvyGPjDdyOs0NldTf_O3VM7wqSghXPUNPEt-p9gsGF29o',
  memoryCoastal:
    'https://lh3.googleusercontent.com/aida/ALJJyrCoCRjEV83Y7cf3JD0iUa71eUoZOqFQ1-x2Bz-_FWUQhR2QTgc4KryFJ5FfEzP7nkRFJQyziVGYpG1AUvEEwH-K7cMt9BwCAXW8u7EO15XB2KhvIDGe4_HssVVUqc0aQZ9c3grkkD6VCLxJHKY1WwYnQ6-y0HW94a-5LUQ8vOe75HwIyjZCotgYgoI5z7Cm54fTgsLscBHICou3wjBY9_so-vggUWytCvNx79wK6Eyk2_EYAyDz',
  memoryMountain:
    'https://lh3.googleusercontent.com/aida/ALJJyrD3DicvXGdfHmJQQQeqFz6ersnwBDuyI4mPzKPiSGrHhEWxTpzNO243okWfpQMFCSl9bJawYktGU8tpNuIKAnUcZ4G791yMwQEzsydqv8ESravfSOZE3XRxJC93fOQkZwF7jjPw_htvip0jW1Cv1WAYT4ereK7jciU0bvrwbxZL3DgN7KCNOCMqHaBs1fROirGHkmufEdtRND23bz_YYFWqckd0zrh807yfbI0AWgoFI1vRysZDdizy',
  memoryHome:
    'https://lh3.googleusercontent.com/aida/ALJJyrA1FXZQhNf7bk8DGjdhVjjnDwcSlITzLnEa1YrbTax5hEBNBQhfMvF3JA8_MSWew-USXYMt8aaBOnj2qwfkQSiqMCHvH2wQElcibC7yTAH8_NtQKajsJQkoAa7rM-p3TBMYok12DGZMfE1IO86R9JpAQaIEqjmMBQfPBr21wi2jjQkZDa8v7H75gS8QxYQ1n3yVObqw-rFbH8YGDgOjPZgmHbhLQXBL8u5avl9WN6odwWIjsA',
};

export const destData: Record<DestinationKey, DestinationInfo> = {
  pc: {
    icon: 'laptop_mac',
    protocol: 'kloda-lan://macbook',
    targetTitle: 'MacBook Pro',
    targetPath: '~/Pictures/Kloda',
    badge: {
      tr: 'Yerel Ağ · Eşleştirilmiş Cihaz',
      en: 'Local Network · Paired Device',
    },
    routeLabel: {
      tr: 'Doğrudan aktarım',
      en: 'Direct transfer',
    },
    explanation: {
      tr: 'Telefonun ve bilgisayarın aynı ağdayken fotoğrafların doğrudan seçtiğin klasöre aktarılır. Aracı sunucu veya ek abonelik gerekmez.',
      en: 'When your phone and computer share a network, photos transfer directly into your chosen folder without any intermediary server.',
    },
    chips: ['macOS', 'Windows', 'Linux'],
  },
  nas: {
    icon: 'dns',
    protocol: 'smb://ev-nas.local',
    targetTitle: 'Ev NAS (SMB)',
    targetPath: '/volume1/Kloda/Deniz',
    badge: {
      tr: 'Ev Ağı · Protokol Tabanlı',
      en: 'Home Network · Protocol Based',
    },
    routeLabel: {
      tr: 'SMB / WebDAV',
      en: 'SMB / WebDAV',
    },
    explanation: {
      tr: 'Synology, TrueNAS veya kendi kurduğun ağ depolama sunucuna SMB, WebDAV, SFTP ya da FTP üzerinden doğrudan yedekle.',
      en: 'Back up directly to Synology, TrueNAS, or any network-attached storage over SMB, WebDAV, SFTP, or FTP.',
    },
    chips: ['SMB', 'WebDAV', 'SFTP', 'FTP'],
  },
  external: {
    icon: 'hard_drive',
    protocol: 'file:///Volumes/Arsiv',
    targetTitle: 'Harici SSD Arşivi',
    targetPath: '/Volumes/Arsiv/Kloda',
    badge: {
      tr: 'Çevrimdışı · Fiziksel Disk',
      en: 'Offline · Physical Drive',
    },
    routeLabel: {
      tr: 'Yerel kopyalama',
      en: 'Local copy',
    },
    explanation: {
      tr: 'İnternet bağlantısına ihtiyaç duymadan harici sabit disklerine veya taşınabilir SSD sürücülerine düzenli klasör yapısı ile arşivle.',
      en: 'Archive to external hard drives or portable SSDs with a clean folder structure, completely offline.',
    },
    chips: ['USB-C SSD', 'Harici HDD', 'exFAT / APFS'],
  },
  cloud: {
    icon: 'cloud_queue',
    protocol: 'https://bulut.senin.app',
    targetTitle: 'Nextcloud / S3',
    targetPath: '/Kloda-Yedekler',
    badge: {
      tr: 'Kendi Sunucun veya Bulut',
      en: 'Self-Hosted or Cloud',
    },
    routeLabel: {
      tr: 'WebDAV / S3 API',
      en: 'WebDAV / S3 API',
    },
    explanation: {
      tr: 'Kendi Nextcloud sunucuna, S3 uyumlu depolamaya veya mevcut bulut hesaplarına doğrudan bağlan. Verin yalnızca seçtiğin sağlayıcıya gider.',
      en: 'Connect to your own Nextcloud server, S3-compatible bucket, or existing cloud accounts. Your data goes only where you point it.',
    },
    chips: ['Nextcloud', 'S3 Uyumlu', 'Google Drive', 'Dropbox', 'OneDrive', 'MEGA', 'Box', 'Yandex Disk'],
  },
};

export interface ReleaseArtifact {
  id: 'macos' | 'windows' | 'linux' | 'android';
  label: string;
  platform: Record<Lang, string>;
  filename: string;
  size: string;
  version: string;
  sha256: string;
  requirements: Record<Lang, string>;
}

export const RELEASE_ARTIFACTS: Record<ReleaseArtifact['id'], ReleaseArtifact> = {
  macos: {
    id: 'macos',
    label: 'macOS',
    platform: { tr: 'macOS (Apple Silicon & Intel)', en: 'macOS (Apple Silicon & Intel)' },
    filename: 'Kloda-0.4.2-universal.dmg',
    size: '42.8 MB',
    version: 'v0.4.2',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    requirements: { tr: 'macOS 13 Ventura veya üzeri', en: 'macOS 13 Ventura or later' },
  },
  windows: {
    id: 'windows',
    label: 'Windows',
    platform: { tr: 'Windows 10 / 11 (x64)', en: 'Windows 10 / 11 (x64)' },
    filename: 'Kloda-Setup-0.4.2-x64.exe',
    size: '38.4 MB',
    version: 'v0.4.2',
    sha256: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
    requirements: { tr: 'Windows 10 (64-bit) veya üzeri', en: 'Windows 10 (64-bit) or later' },
  },
  linux: {
    id: 'linux',
    label: 'Linux',
    platform: { tr: 'Linux AppImage / .deb', en: 'Linux AppImage / .deb' },
    filename: 'kloda-0.4.2-x86_64.AppImage',
    size: '46.1 MB',
    version: 'v0.4.2',
    sha256: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
    requirements: { tr: 'glibc 2.31+ · Wayland & X11', en: 'glibc 2.31+ · Wayland & X11' },
  },
  android: {
    id: 'android',
    label: 'Android (APK)',
    platform: { tr: 'Android (Evrensel APK)', en: 'Android (Universal APK)' },
    filename: 'kloda-mobile-0.4.2-release.apk',
    size: '24.6 MB',
    version: 'v0.4.2',
    sha256: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
    requirements: { tr: 'Android 10 (API 29) veya üzeri', en: 'Android 10 (API 29) or later' },
  },
};
