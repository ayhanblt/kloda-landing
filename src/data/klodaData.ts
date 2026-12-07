import { Lang } from './i18n';

export type DestinationKey = 'pc' | 'nas' | 'external' | 'cloud';

export const GITHUB_REPO_URL = 'https://github.com/ayhanblt/kloda';

export const STORE_LINKS = {
  googlePlay: '',
  appStore: '',
};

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
    chips: ['macOS', 'Windows'],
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

export const RELEASE_VERSION = 'v1.0.0';
export const RELEASE_SHA256SUMS_URL =
  'https://github.com/ayhanblt/kloda/releases/download/v1.0.0/SHA256SUMS.txt';

export interface ReleaseArtifact {
  id: 'macos' | 'windows';
  label: string;
  platform: Record<Lang, string>;
  filename: string;
  version: string;
  sha256: string;
  downloadUrl: string;
  requirements: Record<Lang, string>;
  verifyShell: string;
  verifyCommand: string;
}

export const RELEASE_ARTIFACTS: Record<ReleaseArtifact['id'], ReleaseArtifact> = {
  macos: {
    id: 'macos',
    label: 'macOS (Apple Silicon)',
    platform: { tr: 'macOS (Apple Silicon)', en: 'macOS (Apple Silicon)' },
    filename: 'Kloda-1.0.0-macos-arm64.dmg',
    version: RELEASE_VERSION,
    sha256: '493f8b8fe74462ecb6cd24acb1237a9bcd12f068238f758f26b430029f88ba08',
    downloadUrl:
      'https://github.com/ayhanblt/kloda/releases/download/v1.0.0/Kloda-1.0.0-macos-arm64.dmg',
    requirements: {
      tr: 'macOS 13 Ventura veya üzeri · Noter onaylı (Developer ID)',
      en: 'macOS 13 Ventura or later · Notarized (Developer ID)',
    },
    verifyShell: 'Terminal',
    verifyCommand: 'shasum -a 256 ~/Downloads/Kloda-1.0.0-macos-arm64.dmg',
  },
  windows: {
    id: 'windows',
    label: 'Windows 11 (64-bit)',
    platform: { tr: 'Windows 11 (64-bit)', en: 'Windows 11 (64-bit)' },
    filename: 'Kloda-1.0.0-windows-x64-setup.exe',
    version: RELEASE_VERSION,
    sha256: 'd4717e17cb6371cfb26c36fa4e59812df2d14819fe40b0eed89672c83f27a59e',
    downloadUrl:
      'https://github.com/ayhanblt/kloda/releases/download/v1.0.0/Kloda-1.0.0-windows-x64-setup.exe',
    requirements: {
      tr: 'Windows 11 · TPM 2.0 donanım güvenliği',
      en: 'Windows 11 · TPM 2.0 hardware security',
    },
    verifyShell: 'PowerShell',
    verifyCommand:
      'Get-FileHash "$env:USERPROFILE\\Downloads\\Kloda-1.0.0-windows-x64-setup.exe" -Algorithm SHA256',
  },
};
