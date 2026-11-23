export function getReleaseGroupCoverUrl(id: string): string {
  return `https://coverartarchive.org/release-group/${encodeURIComponent(id)}/front-500`
}
