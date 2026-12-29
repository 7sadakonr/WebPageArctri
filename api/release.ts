import { json } from './_lib/http.js'
import { platformOf } from './_lib/overview.js'

const RELEASES_URL = 'https://api.github.com/repos/7sadakonr/Arctri/releases?per_page=10'
const KEYS = { windows: 'windows', 'mac-arm': 'macArm', 'mac-intel': 'macIntel' } as const

interface GhRelease { tag_name: string; draft: boolean; assets: { name: string; size: number; browser_download_url: string }[] }

/** The newest release's installers, for the download buttons. Cached at the edge to spare GitHub's rate limit. */
export async function GET(): Promise<Response> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'arctri-website' }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  try {
    const res = await fetch(RELEASES_URL, { headers, signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`GitHub releases ${res.status}`)
    // /releases/latest skips pre-releases, so take the first non-draft from the list instead.
    const release = ((await res.json()) as GhRelease[]).find((r) => !r.draft)
    if (!release) return json({ error: 'No release' }, 404, { 'Cache-Control': 'no-store' })

    const body: Record<string, unknown> = { tag: release.tag_name.replace(/^v/, '') }
    for (const a of release.assets) {
      const platform = platformOf(a.name)
      if (platform !== 'other') body[KEYS[platform]] = { url: a.browser_download_url, size: a.size }
    }
    return json(body, 200, { 'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400' })
  } catch (e) {
    console.error('[release] github failed:', e instanceof Error ? e.message : e)
    return json({ error: 'Release unavailable' }, 502, { 'Cache-Control': 'no-store' })
  }
}
