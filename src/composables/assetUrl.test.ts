import { describe, expect, it } from 'vitest'
import { githubAssetUrl } from './assetUrl'

describe('githubAssetUrl', () => {
  const blob = 'https://x.public.blob.vercel-storage.com/releases/0.6.1-beta/Arctri-0.6.1-beta-arm64.dmg'
  it('points at the GitHub release asset with the same file name', () => {
    expect(githubAssetUrl('0.6.1-beta', blob)).toBe('https://github.com/7sadakonr/Arctri/releases/download/v0.6.1-beta/Arctri-0.6.1-beta-arm64.dmg')
  })
  it('keeps the blob url when the version is missing', () => {
    expect(githubAssetUrl('', blob)).toBe(blob)
  })
})
