type GitHubResource = 'issues' | 'pull';

export function parseGitHubSessionLink(
  value: unknown,
  resource: GitHubResource,
) {
  if (typeof value !== 'string' || value.length > 2048 || /\s/.test(value)) {
    return undefined;
  }

  const [path] = value.split(/[?#]/, 1);
  const match =
    /^https:\/\/github\.com\/([a-z0-9][a-z0-9-]{0,38})\/([a-z0-9_.-]+)\/(issues|pull)\/([1-9][0-9]*)\/?$/i.exec(
      path,
    );
  if (
    !match ||
    match[2] === '.' ||
    match[2] === '..' ||
    match[3] !== resource
  ) {
    return undefined;
  }

  const [, owner, repo, , number] = match;
  const repository = `${owner.toLowerCase()}/${repo.toLowerCase()}`;
  return {
    url: `https://github.com/${repository}/${resource}/${number}`,
    repository,
    number,
  };
}
