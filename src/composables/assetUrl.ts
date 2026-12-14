import { REPO_URL } from '../config'

// Installers are mirrored to Vercel Blob, but browsers got truncated downloads from there (the .dmg
// stopped at 139 MB of 233 MB: "The disk image is corrupted"). The same files on GitHub Releases
// download complete, so the buttons point there. Blob stays the source of the manifest and sizes.
export function githubAssetUrl(version: string, blobUrl: string): string {
  const name = decodeURIComponent(new URL(blobUrl).pathname.split('/').pop() ?? '')
  if (!name || !version) return blobUrl
  return `${REPO_URL}/releases/download/v${version}/${encodeURIComponent(name)}`
}
