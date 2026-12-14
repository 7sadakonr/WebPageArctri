<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Download, Monitor, Apple } from 'lucide-vue-next'
import { useLatestRelease } from '../composables/useLatestRelease'
import { detectOS } from '../composables/useOS'
import { formatSize } from '../composables/formatSize'

const { t, tm, rt } = useI18n()
const { release, loading } = useLatestRelease()
const os = detectOS()

const cards = computed(() => {
  const r = release.value
  return [
    { os: 'windows', icon: Monitor, name: t('download.windows'), req: t('download.windowsReq'), links: [{ label: 'x64 .exe', asset: r?.windows }] },
    { os: 'mac', icon: Apple, name: t('download.mac'), req: t('download.macReq'), links: [
      { label: 'Apple Silicon .dmg', asset: r?.macArm },
      { label: 'Intel .dmg', asset: r?.macIntel },
    ] },
  ]
})
</script>

<template>
  <section id="download" class="mx-auto max-w-4xl scroll-mt-24 px-5 py-24 text-center">
    <h2 v-reveal class="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">{{ t('download.title') }}</h2>
    <p v-if="release" class="mt-3 text-muted">{{ release.tag }}</p>
    <div class="mt-14 grid gap-4 text-left sm:grid-cols-2">
      <div v-for="(c, i) in cards" :key="c.os" v-reveal="i * 80" class="card card-hover relative flex flex-col p-6" :class="c.os === os ? 'border-fg/50 shadow-xl shadow-white/5' : ''">
        <span v-if="c.os === os" class="absolute -top-3 right-5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-fg">{{ t('download.recommended') }}</span>
        <component :is="c.icon" :size="24" class="text-accent" />
        <h3 class="mt-3 text-lg font-medium text-fg">{{ c.name }}</h3>
        <p class="text-sm text-muted">{{ c.req }}</p>
        <div class="mt-auto space-y-2 pt-6">
          <template v-for="l in c.links" :key="l.label">
            <!-- Visitors on neither platform get both cards highlighted as primary. -->
            <a v-if="l.asset?.url" :href="l.asset.url" class="flex items-center justify-between gap-3 rounded-full px-5 py-2.5 text-sm font-medium transition"
              :class="os === 'other' || c.os === os ? 'bg-accent text-accent-fg hover:bg-white' : 'border border-line text-fg hover:bg-surface-2'">
              <span>{{ t('download.get') }} · {{ l.label }}</span>
              <span class="flex shrink-0 items-center gap-2">
                <span v-if="formatSize(l.asset.size)" class="text-xs opacity-70">{{ formatSize(l.asset.size) }}</span>
                <Download :size="16" />
              </span>
            </a>
            <div v-else class="rounded-full border border-line px-5 py-2.5 text-sm text-muted">{{ l.label }}</div>
          </template>
        </div>
        <details v-if="c.os === 'mac'" class="mt-4 text-sm text-muted">
          <summary class="cursor-pointer select-none text-fg/80 hover:text-fg">{{ t('download.macHelpTitle') }}</summary>
          <ol class="mt-2 list-decimal space-y-1.5 pl-5">
            <li v-for="(step, n) in tm('download.macHelpSteps')" :key="n">{{ rt(step) }}</li>
          </ol>
          <code class="mt-2 block select-all overflow-x-auto whitespace-nowrap rounded-lg bg-surface-2 px-3 py-2 text-xs text-fg">{{ t('download.macHelpCmd') }}</code>
        </details>
      </div>
    </div>
    <p v-if="!loading && !release?.windows && !release?.macArm" class="mt-6 text-sm text-muted">{{ t('download.noRelease') }}</p>
    <p class="mx-auto mt-6 max-w-xl text-xs text-muted">{{ t('download.unsigned') }}</p>
  </section>
</template>
