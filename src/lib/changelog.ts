import { useEffect, useState } from 'react';
import rawSnapshot from '../data/changelog.json';
import type { ChangeLogEntry, ChangelogSnapshot } from '../types';

const GITHUB_USER = 'Shadowstar2';
const GITHUB_API = 'https://api.github.com';
const CACHE_KEY = 'shadow_portfolio_changelog_v1';
const CACHE_TTL_MS = 2 * 60 * 1000;
const MAX_COMMIT_PAGES = 10;

const REPO_TO_PROJECT_SLUG: Record<string, string> = {
  'simplechat-lite': 'simplechat-lite',
  cipher: 'cipher',
  simplebroadcast: 'simplebroadcast',
  'quantum-mind-research': 'quantum-mind-research',
  'cloudflare-proxy': 'shadow-proxy',
  chromoly: 'chromoly',
  portfolio: 'portfolio'
};

const KNOWN_PROJECT_SLUGS = new Set([
  'chromoly',
  'shadow-proxy',
  'cipher',
  'quantum-mind-research',
  'simplebroadcast',
  'simplechat-lite'
]);

const snapshot = rawSnapshot as ChangelogSnapshot;

interface CachedChangelog {
  fetchedAt: number;
  lastSyncedAt: string | null;
  entries: ChangeLogEntry[];
}

interface GitHubRepo {
  name: string;
  pushed_at: string;
  fork: boolean;
}

interface GitHubCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: { date?: string } | null;
    committer: { date?: string } | null;
  };
}

let inflightFetch: Promise<ChangeLogEntry[]> | null = null;

function readCache(): CachedChangelog | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedChangelog;
    if (!Array.isArray(parsed.entries)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(entries: ChangeLogEntry[]): void {
  try {
    const payload: CachedChangelog = {
      fetchedAt: Date.now(),
      lastSyncedAt: snapshot.lastSyncedAt,
      entries
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function mapRepoToProject(repoName: string): string {
  const key = repoName.toLowerCase();
  return REPO_TO_PROJECT_SLUG[key] ?? key;
}

function mapCommitToEntry(repoName: string, item: GitHubCommit): ChangeLogEntry {
  const rawDate = item.commit.author?.date ?? item.commit.committer?.date ?? '';
  const date = rawDate ? rawDate.slice(0, 10) : new Date().toISOString().slice(0, 10);
  const firstLine = item.commit.message.split(/\r?\n/)[0]?.trim() || 'Update repository';
  return {
    date,
    text: firstLine,
    project: mapRepoToProject(repoName),
    repo: repoName,
    sha: item.sha,
    url: item.html_url
  };
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}`);
  }
  return (await res.json()) as T;
}

async function fetchRepoCommits(repoName: string, since: string | null): Promise<ChangeLogEntry[]> {
  const results: ChangeLogEntry[] = [];
  const sinceParam = since ? `&since=${encodeURIComponent(since)}` : '';

  for (let page = 1; page <= MAX_COMMIT_PAGES; page++) {
    const url = `${GITHUB_API}/repos/${GITHUB_USER}/${encodeURIComponent(repoName)}/commits?per_page=100&page=${page}${sinceParam}`;
    const res = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (res.status === 409) break; // Empty repository has no commits yet
    if (!res.ok) {
      throw new Error(`GitHub API ${res.status}`);
    }
    const commits = (await res.json()) as GitHubCommit[];
    if (commits.length === 0) break;
    for (const commit of commits) {
      results.push(mapCommitToEntry(repoName, commit));
    }
    if (commits.length < 100) break;
  }

  return results;
}

async function fetchDeltaCommits(): Promise<ChangeLogEntry[]> {
  const cached = readCache();
  if (
    cached &&
    cached.lastSyncedAt === snapshot.lastSyncedAt &&
    Date.now() - cached.fetchedAt < CACHE_TTL_MS
  ) {
    return cached.entries;
  }

  try {
    const repos = await fetchJson<GitHubRepo[]>(
      `${GITHUB_API}/users/${GITHUB_USER}/repos?type=public&sort=pushed&per_page=100`
    );

    const sinceMs = snapshot.lastSyncedAt ? Date.parse(snapshot.lastSyncedAt) : 0;
    const snapshotRepos = new Set(
      snapshot.entries
        .map(entry => (entry.repo ?? entry.project ?? '').toLowerCase())
        .filter(Boolean)
    );
    const reposToFetch = repos.filter(repo => {
      if (repo.fork) return false;
      if (!sinceMs || !snapshotRepos.has(repo.name.toLowerCase())) return true;
      return Date.parse(repo.pushed_at) > sinceMs;
    });

    const perRepo = await Promise.all(
      reposToFetch.map(repo => fetchRepoCommits(repo.name, null))
    );
    const liveEntries = perRepo.flat();
    writeCache(liveEntries);
    return liveEntries;
  } catch {
    return cached?.entries ?? [];
  }
}

function getDeltaCommitsOnce(): Promise<ChangeLogEntry[]> {
  if (!inflightFetch) {
    inflightFetch = fetchDeltaCommits().finally(() => {
      inflightFetch = null;
    });
  }
  return inflightFetch;
}

export function mergeChangelogEntries(
  liveEntries: ChangeLogEntry[],
  snapshotEntries: ChangeLogEntry[]
): ChangeLogEntry[] {
  const seenShas = new Set<string>();
  const merged: ChangeLogEntry[] = [];

  for (const entry of [...liveEntries, ...snapshotEntries]) {
    if (entry.sha) {
      if (seenShas.has(entry.sha)) continue;
      seenShas.add(entry.sha);
    }
    merged.push(entry);
  }

  return merged.sort((a, b) => b.date.localeCompare(a.date));
}

export function getEntryHref(item: ChangeLogEntry): string | undefined {
  if (KNOWN_PROJECT_SLUGS.has(item.project)) {
    return `/projects/${item.project}`;
  }
  return item.url;
}

export function useChangelog() {
  const cached = readCache();
  const initialLive =
    cached && cached.lastSyncedAt === snapshot.lastSyncedAt ? cached.entries : [];

  const [entries, setEntries] = useState<ChangeLogEntry[]>(() =>
    mergeChangelogEntries(initialLive, snapshot.entries)
  );
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    getDeltaCommitsOnce()
      .then(liveEntries => {
        if (!active) return;
        setEntries(mergeChangelogEntries(liveEntries, snapshot.entries));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return {
    entries,
    loading,
    lastSyncedAt: snapshot.lastSyncedAt
  };
}

export function useProjectChangelog(projectSlug: string) {
  const { entries, loading } = useChangelog();
  return {
    entries: entries.filter(item => item.project === projectSlug),
    loading
  };
}
