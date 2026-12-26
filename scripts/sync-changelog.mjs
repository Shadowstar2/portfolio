import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const GITHUB_USER = 'Shadowstar2';
const GITHUB_API = 'https://api.github.com';

const REPO_TO_PROJECT_SLUG = {
  'simplechat-lite': 'simplechat-lite',
  cipher: 'cipher',
  simplebroadcast: 'simplebroadcast',
  'quantum-mind-research': 'quantum-mind-research',
  'cloudflare-proxy': 'shadow-proxy',
  chromoly: 'chromoly',
  portfolio: 'portfolio'
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const snapshotPath = path.resolve(__dirname, '../src/data/changelog.json');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'shadow-portfolio-changelog-sync'
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res.json();
}

async function fetchAllPublicRepos() {
  const repos = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await fetchJson(
      `${GITHUB_API}/users/${GITHUB_USER}/repos?type=public&sort=pushed&per_page=100&page=${page}`
    );
    if (batch.length === 0) break;
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos.filter(repo => !repo.fork);
}

async function fetchRepoCommits(repoName, since) {
  const entries = [];
  const sinceParam = since ? `&since=${encodeURIComponent(since)}` : '';

  for (let page = 1; page <= 50; page++) {
    const url = `${GITHUB_API}/repos/${GITHUB_USER}/${encodeURIComponent(repoName)}/commits?per_page=100&page=${page}${sinceParam}`;
    const res = await fetch(url, { headers });
    if (res.status === 409) break; // Empty repository has no commits yet
    if (!res.ok) {
      throw new Error(`GitHub API ${res.status} for ${url}`);
    }
    const commits = await res.json();
    if (commits.length === 0) break;

    for (const item of commits) {
      const rawDate = item.commit?.author?.date ?? item.commit?.committer?.date ?? '';
      const date = rawDate ? rawDate.slice(0, 10) : new Date().toISOString().slice(0, 10);
      const firstLine = item.commit?.message?.split(/\r?\n/)[0]?.trim() || 'Update repository';
      const key = repoName.toLowerCase();

      entries.push({
        date,
        text: firstLine,
        project: REPO_TO_PROJECT_SLUG[key] ?? key,
        repo: repoName,
        sha: item.sha,
        url: item.html_url
      });
    }

    if (commits.length < 100) break;
  }

  return entries;
}

function mergeEntries(incoming, existing) {
  const seenShas = new Set();
  const merged = [];

  for (const entry of [...incoming, ...existing]) {
    if (entry.sha) {
      if (seenShas.has(entry.sha)) continue;
      seenShas.add(entry.sha);
    }
    merged.push(entry);
  }

  return merged.sort((a, b) => b.date.localeCompare(a.date));
}

async function main() {
  const raw = await fs.readFile(snapshotPath, 'utf8');
  const snapshot = JSON.parse(raw);
  const existing = snapshot.entries ?? [];
  const since = snapshot.lastSyncedAt ?? null;
  const sinceMs = since ? Date.parse(since) : 0;
  const syncedRepos = new Set(
    existing.map(entry => (entry.repo ?? entry.project ?? '').toLowerCase()).filter(Boolean)
  );

  const repos = await fetchAllPublicRepos();
  const reposToSync = repos.filter(repo => {
    const isSynced = syncedRepos.has(repo.name.toLowerCase());
    if (!isSynced || !sinceMs) return true;
    return Date.parse(repo.pushed_at) > sinceMs;
  });

  const fetched = [];
  for (const repo of reposToSync) {
    const repoCommits = await fetchRepoCommits(repo.name, null);
    fetched.push(...repoCommits);
  }

  const nextSnapshot = {
    lastSyncedAt: new Date().toISOString(),
    entries: mergeEntries(fetched, snapshot.entries ?? [])
  };

  await fs.writeFile(snapshotPath, `${JSON.stringify(nextSnapshot, null, 2)}\n`, 'utf8');
  console.log(
    `Synced ${fetched.length} new commit(s) across ${reposToSync.length} repo(s). Total entries: ${nextSnapshot.entries.length}.`
  );
}

main().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
