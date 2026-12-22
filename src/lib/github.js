const GITHUB_USERNAME = "chinmayGhadigaonkar";

export const FALLBACK_GITHUB_STATS = {
  contributions: 814,
  publicRepos: 32,
  activeDays: 215,
  sinceYear: 2022,
};

export async function getGitHubStats() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "chinmay-portfolio",
  };

  try {
    const [userRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://github.com/users/${GITHUB_USERNAME}/contributions`, {
        headers: { "User-Agent": "chinmay-portfolio" },
        next: { revalidate: 3600 },
      }),
    ]);

    let publicRepos = FALLBACK_GITHUB_STATS.publicRepos;
    let sinceYear = FALLBACK_GITHUB_STATS.sinceYear;
    if (userRes.ok) {
      const user = await userRes.json();
      if (typeof user?.public_repos === "number") {
        publicRepos = user.public_repos;
      }
      if (typeof user?.created_at === "string") {
        const parsedYear = new Date(user.created_at).getFullYear();
        if (Number.isFinite(parsedYear)) sinceYear = parsedYear;
      }
    }

    let contributions = FALLBACK_GITHUB_STATS.contributions;
    let activeDays = FALLBACK_GITHUB_STATS.activeDays;
    if (contribRes.ok) {
      const html = await contribRes.text();
      const totalMatch = html.match(/([0-9,]+)\s+contributions?\s+in the last year/i);
      if (totalMatch?.[1]) {
        const parsed = parseInt(totalMatch[1].replace(/,/g, ""), 10);
        if (Number.isFinite(parsed) && parsed > 0) contributions = parsed;
      }
      const activeMatches = html.match(/data-level="([1-4])"/g);
      if (activeMatches && activeMatches.length > 0) {
        activeDays = activeMatches.length;
      }
    }

    return { contributions, publicRepos, activeDays, sinceYear };
  } catch {
    return FALLBACK_GITHUB_STATS;
  }
}
