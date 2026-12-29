import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { GET } from './release'

const asset = (name: string, size = 10) => ({ name, size, browser_download_url: `https://gh.test/${name}` })
const releases = [
  { tag_name: 'v0.8.0', draft: true, assets: [asset('Arctri-Setup-0.8.0-x64.exe')] },
  {
    tag_name: 'v0.7.0-beta', draft: false,
    assets: [asset('Arctri-Setup-0.7.0-x64.exe', 1), asset('Arctri-0.7.0-arm64.dmg', 2), asset('Arctri-0.7.0-arm64.dmg.blockmap'), asset('latest.yml')],
  },
]
const upstream = (body: unknown, status = 200) =>
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(body), { status })))

beforeEach(() => { vi.spyOn(console, 'error').mockImplementation(() => {}) })
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks() })

describe('GET /api/release', () => {
  it('returns the newest non-draft release, pre-releases included, cached at the edge', async () => {
    upstream(releases)
    const res = await GET()
    expect(res.status).toBe(200)
    expect(res.headers.get('cache-control')).toContain('s-maxage=300')
    expect(await res.json()).toEqual({
      tag: '0.7.0-beta',
      windows: { url: 'https://gh.test/Arctri-Setup-0.7.0-x64.exe', size: 1 },
      macArm: { url: 'https://gh.test/Arctri-0.7.0-arm64.dmg', size: 2 },
    })
  })
  it('404s when nothing is published', async () => {
    upstream([])
    expect((await GET()).status).toBe(404)
  })
  it('502s without caching when GitHub fails', async () => {
    upstream({}, 403)
    const res = await GET()
    expect(res.status).toBe(502)
    expect(res.headers.get('cache-control')).toBe('no-store')
  })
})
