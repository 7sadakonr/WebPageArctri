import { describe, expect, it } from 'vitest'
import { formatSize } from './formatSize'

describe('formatSize', () => {
  it('shows whole megabytes', () => expect(formatSize(119482480)).toBe('114 MB'))
  it('keeps one decimal below 10 MB', () => expect(formatSize(5.25 * 1048576)).toBe('5.3 MB'))
  it('is empty when the manifest has no size', () => expect(formatSize(undefined)).toBe(''))
  it('is empty for a size that makes no sense', () => {
    expect(formatSize(0)).toBe('')
    expect(formatSize(-1)).toBe('')
    expect(formatSize(NaN)).toBe('')
  })
})
