import { ref } from 'vue'

export interface Asset { url: string; size?: number }
export interface Release { tag: string; windows?: Asset; macArm?: Asset; macIntel?: Asset }

const release = ref<Release | null>(null)
const loading = ref(true)
let started = false

export function useLatestRelease() {
  if (!started) {
    started = true
    fetch('/api/release')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: Release) => (release.value = j))
      .catch(() => {})
      .finally(() => (loading.value = false))
  }
  return { release, loading }
}
