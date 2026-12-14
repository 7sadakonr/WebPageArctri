import { ref } from 'vue'
import { MANIFEST_URL } from '../config'
import { githubAssetUrl } from './assetUrl'

export interface Asset { url: string; size?: number }
export interface Release { tag: string; windows?: Asset; macArm?: Asset; macIntel?: Asset }

const release = ref<Release | null>(null)
const loading = ref(true)
let started = false

export function useLatestRelease() {
  if (!started) {
    started = true
    fetch(MANIFEST_URL, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j) => {
        const asset = (a?: Asset): Asset | undefined => (a?.url ? { ...a, url: githubAssetUrl(j.version, a.url) } : a)
        release.value = { tag: j.version, windows: asset(j.windows), macArm: asset(j.macArm), macIntel: asset(j.macIntel) }
      })
      .catch(() => {})
      .finally(() => (loading.value = false))
  }
  return { release, loading }
}
