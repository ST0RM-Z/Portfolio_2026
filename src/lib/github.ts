import { Octokit } from "octokit";

// Never wait out a rate-limit window during a build (it can be up to an hour and
// times out static generation). Fail fast instead: callers fall back gracefully.
const logRateLimit = (retryAfter: number, options: { method: string; url: string }) => {
  console.warn(`GitHub rate limit hit for ${options.method} ${options.url}; not retrying (resets in ${retryAfter}s).`);
};

const createClient = (auth?: string) =>
  new Octokit({
    auth,
    throttle: {
      onRateLimit: logRateLimit,
      onSecondaryRateLimit: logRateLimit,
    },
  });

let octokit = createClient(process.env.GITHUB_TOKEN);
const FEATURED_REPOS = ["portfolio-st0rm", "mac-file-declutter"];
// Portfolio_2026 is this site; filo is shown in the Featured Work section instead.
const EXCLUDED_REPOS = ["Portfolio_2026", "filo"];

// "shopper-ecommerce-ui" -> "Shopper Ecommerce Ui"; leaves already-styled names alone.
function displayName(name: string): string {
  if (/[A-Z]/.test(name)) return name.replace(/[-_]/g, " ");
  return name.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Fetches and parses the README from GitHub to extract a clean description.
 * This ensures your portfolio content is always in sync with your repository docs.
 */
async function getRepoReadme(username: string, repoName: string): Promise<string | null> {
  try {
    const { data } = await octokit.rest.repos.getReadme({
      owner: username,
      repo: repoName,
    });
    
    // Decode base64 content from GitHub API
    const content = Buffer.from(data.content, 'base64').toString('utf-8');
    
    // Clean the Markdown:
    // 1. Remove Headers (#)
    // 2. Remove Images (![...])
    // 3. Remove Links ([text](url) -> text)
    // 4. Extract first paragraph block
    const cleanContent = content
      .replace(/^#+\s+.+$/gm, '') 
      .replace(/!\[.*?\]\(.*?\)/g, '') 
      .replace(/\[(.*?)\]\(.*?\)/g, '$1')
      .trim()
      .split('\n\n')[0];

    return cleanContent.length > 150 
      ? cleanContent.substring(0, 150) + "..." 
      : cleanContent;
  } catch {
    // If README doesn't exist, we return null so the fallback description is used
    return null;
  }
}

export async function getRepositories(username: string) {
  try {
    return await fetchRepositories(username);
  } catch (error) {
    // An expired or revoked GITHUB_TOKEN returns 401 for public data too.
    // Fall back to unauthenticated requests so the page still lists projects.
    if (process.env.GITHUB_TOKEN && (error as { status?: number }).status === 401) {
      console.warn("GITHUB_TOKEN was rejected (401); retrying without a token. Update the token in your environment.");
      octokit = createClient();
      try {
        return await fetchRepositories(username);
      } catch (retryError) {
        console.error("Error fetching GitHub repos:", retryError);
        return [];
      }
    }
    console.error("Error fetching GitHub repos:", error);
    return [];
  }
}

async function fetchRepositories(username: string) {
  const { data } = await octokit.rest.repos.listForUser({
    username,
    sort: 'updated',
    per_page: 20, 
  });

  // Fetch READMEs for the top repos to keep API calls manageable
  const reposWithData = await Promise.all(
    data
      .filter((repo) => !EXCLUDED_REPOS.includes(repo.name))
      .map(async (repo) => {
        const readmeDesc = await getRepoReadme(username, repo.name);

        return {
          id: repo.id,
          name: repo.name,
          title: displayName(repo.name),
          // Use README content, fallback to repo description, or a default.
          // Strip a leading Markdown quote marker ("> ") from README text.
          description: (readmeDesc || repo.description || "A high-performance project built with care.").replace(/^>\s*/, ""),
          link: repo.html_url,
          stars: repo.stargazers_count || 0,
          forks: repo.forks_count || 0,
          language: repo.language || "N/A",
        };
      })
  );

  // Apply sorting logic: Featured repos first, then by stars
  return reposWithData.sort((a, b) => {
    const aFeatured = FEATURED_REPOS.includes(a.name) ? 1 : 0;
    const bFeatured = FEATURED_REPOS.includes(b.name) ? 1 : 0;
    return bFeatured - aFeatured || b.stars - a.stars;
  });
}