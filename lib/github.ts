import type { Project } from './portfolio-data';

const GITHUB_API = 'https://api.github.com';

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: string[];
  homepage: string | null;
}

export async function fetchUserRepos(username: string): Promise<Project[]> {
  try {
    const res = await fetch(
      `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`,
      { headers: { Accept: 'application/vnd.github+json' } }
    );
    if (!res.ok) return [];
    const repos: GitHubRepo[] = await res.json();
    return repos
      .filter((r) => !r.name.startsWith('.'))
      .map((r) => {
        const tech = [r.language, ...(r.topics || [])].filter(Boolean) as string[];
        return {
          title: r.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
          description: r.description ?? 'No description',
          tech: tech.length > 0 ? tech : ['Code'],
          github: r.html_url,
          demo: r.homepage || undefined,
        };
      });
  } catch {
    return [];
  }
}

/** Get GitHub username from profile URL */
export function getGitHubUsername(githubUrl: string): string {
  try {
    const path = new URL(githubUrl).pathname.replace(/^\//, '').replace(/\/$/, '');
    return path.split('/')[0] || '';
  } catch {
    return '';
  }
}
