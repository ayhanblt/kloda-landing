import { useEffect, useState } from 'react';
import {
  RELEASE_ARTIFACTS,
  RELEASE_SHA256SUMS_URL,
  RELEASE_VERSION,
  ReleaseArtifact,
} from '../data/klodaData';

const LATEST_RELEASE_API_URL = 'https://api.github.com/repos/ayhanblt/kloda/releases/latest';
const CACHE_KEY = 'kloda_latest_release_v1';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export interface LatestReleaseState {
  version: string;
  sha256SumsUrl: string;
  artifacts: Record<ReleaseArtifact['id'], ReleaseArtifact>;
}

interface CachedReleasePayload {
  fetchedAt: number;
  data: LatestReleaseState;
}

interface GitHubReleaseAsset {
  name?: unknown;
  browser_download_url?: unknown;
  digest?: unknown;
}

interface GitHubLatestReleaseResponse {
  tag_name?: unknown;
  assets?: unknown;
}

const FALLBACK_RELEASE: LatestReleaseState = {
  version: RELEASE_VERSION,
  sha256SumsUrl: RELEASE_SHA256SUMS_URL,
  artifacts: RELEASE_ARTIFACTS,
};

let inFlightRequest: Promise<LatestReleaseState | null> | null = null;

function isSafeHttpsUrl(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith('https://');
}

function parseSha256Digest(digest: unknown): string | null {
  if (typeof digest !== 'string') return null;
  const cleaned = digest.trim().replace(/^sha256:/i, '').trim();
  return cleaned.length > 0 ? cleaned : null;
}

function readCachedRelease(): LatestReleaseState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedReleasePayload>;
    if (
      typeof parsed.fetchedAt !== 'number' ||
      Date.now() - parsed.fetchedAt > CACHE_TTL_MS ||
      !parsed.data ||
      typeof parsed.data.version !== 'string' ||
      typeof parsed.data.sha256SumsUrl !== 'string' ||
      !parsed.data.artifacts?.macos ||
      !parsed.data.artifacts?.windows
    ) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedRelease(data: LatestReleaseState): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: CachedReleasePayload = {
      fetchedAt: Date.now(),
      data,
    };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode errors silently
  }
}

function mapGitHubRelease(payload: GitHubLatestReleaseResponse): LatestReleaseState {
  const version =
    typeof payload.tag_name === 'string' && payload.tag_name.trim().length > 0
      ? payload.tag_name.trim()
      : RELEASE_VERSION;

  const assets: GitHubReleaseAsset[] = Array.isArray(payload.assets)
    ? (payload.assets as GitHubReleaseAsset[])
    : [];

  const macAsset = assets.find(
    (asset) =>
      typeof asset.name === 'string' &&
      asset.name.toLowerCase().endsWith('.dmg') &&
      isSafeHttpsUrl(asset.browser_download_url),
  );

  const winAsset = assets.find(
    (asset) =>
      typeof asset.name === 'string' &&
      asset.name.toLowerCase().endsWith('-setup.exe') &&
      isSafeHttpsUrl(asset.browser_download_url),
  );

  const sumsAsset = assets.find(
    (asset) => asset.name === 'SHA256SUMS.txt' && isSafeHttpsUrl(asset.browser_download_url),
  );

  const macFilename =
    macAsset && typeof macAsset.name === 'string' ? macAsset.name : RELEASE_ARTIFACTS.macos.filename;
  const macSha256 =
    (macAsset ? parseSha256Digest(macAsset.digest) : null) ?? RELEASE_ARTIFACTS.macos.sha256;

  const winFilename =
    winAsset && typeof winAsset.name === 'string'
      ? winAsset.name
      : RELEASE_ARTIFACTS.windows.filename;
  const winSha256 =
    (winAsset ? parseSha256Digest(winAsset.digest) : null) ?? RELEASE_ARTIFACTS.windows.sha256;

  return {
    version,
    sha256SumsUrl:
      sumsAsset && isSafeHttpsUrl(sumsAsset.browser_download_url)
        ? sumsAsset.browser_download_url
        : RELEASE_SHA256SUMS_URL,
    artifacts: {
      macos: {
        ...RELEASE_ARTIFACTS.macos,
        version,
        filename: macFilename,
        downloadUrl:
          macAsset && isSafeHttpsUrl(macAsset.browser_download_url)
            ? macAsset.browser_download_url
            : RELEASE_ARTIFACTS.macos.downloadUrl,
        verifyCommand: `shasum -a 256 ~/Downloads/${macFilename}`,
        sha256: macSha256,
      },
      windows: {
        ...RELEASE_ARTIFACTS.windows,
        version,
        filename: winFilename,
        downloadUrl:
          winAsset && isSafeHttpsUrl(winAsset.browser_download_url)
            ? winAsset.browser_download_url
            : RELEASE_ARTIFACTS.windows.downloadUrl,
        verifyCommand: `Get-FileHash "$env:USERPROFILE\\Downloads\\${winFilename}" -Algorithm SHA256`,
        sha256: winSha256,
      },
    },
  };
}

function fetchLatestReleaseOnce(): Promise<LatestReleaseState | null> {
  if (!inFlightRequest) {
    inFlightRequest = fetch(LATEST_RELEASE_API_URL, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
    })
      .then((res) => {
        if (!res.ok) return null;
        return res.json() as Promise<GitHubLatestReleaseResponse>;
      })
      .then((json) => {
        if (!json || typeof json !== 'object') return null;
        const mapped = mapGitHubRelease(json);
        writeCachedRelease(mapped);
        return mapped;
      })
      .catch(() => null)
      .finally(() => {
        inFlightRequest = null;
      });
  }
  return inFlightRequest;
}

export function useLatestRelease(): LatestReleaseState {
  const [release, setRelease] = useState<LatestReleaseState>(
    () => readCachedRelease() ?? FALLBACK_RELEASE,
  );

  useEffect(() => {
    const cached = readCachedRelease();
    if (cached) {
      setRelease(cached);
      return;
    }

    let active = true;
    fetchLatestReleaseOnce().then((fresh) => {
      if (active && fresh) {
        setRelease(fresh);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return release;
}
