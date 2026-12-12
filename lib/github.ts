export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export async function fetchGitHubProfile(username: string): Promise<{
  user: GitHubUser | null;
  repos: GitHubRepo[];
}> {
  if (!username) {
    return { user: null, repos: [] };
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
        {
          next: { revalidate: 3600 },
          headers: { Accept: "application/vnd.github+json" },
        }
      ),
    ]);

    const user: GitHubUser | null = userRes.ok ? await userRes.json() : null;
    const reposData: GitHubRepo[] = reposRes.ok ? await reposRes.json() : [];
    const repos = Array.isArray(reposData) ? reposData.filter((r) => !r.fork) : [];

    return { user, repos };
  } catch {
    return { user: null, repos: [] };
  }
}

