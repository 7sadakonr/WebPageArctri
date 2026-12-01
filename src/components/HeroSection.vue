<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Download } from 'lucide-vue-next'
import TerminalMockup from './TerminalMockup.vue'
import { detectOS, osLabel } from '../composables/useOS'
import { useLatestRelease } from '../composables/useLatestRelease'

const { t } = useI18n()
const os = detectOS()
const { release } = useLatestRelease()

const href = computed(() => {
  const r = release.value
  const asset = os === 'mac' ? (r?.macArm ?? r?.macIntel) : r?.windows
  return asset?.url ?? '#download'
})
</script>

<template>
  <section class="relative overflow-hidden px-5 pb-24 pt-36 text-center sm:pt-44">
    <div class="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[720px]" />
    <div class="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(ellipse_at_top,rgba(228,228,231,0.16),transparent_65%)]" />
    <div class="relative mx-auto max-w-4xl">
      <span class="mb-7 inline-block rounded-full border border-line bg-surface/70 px-4 py-1.5 text-xs text-muted">
        {{ t('hero.badge') }}<template v-if="release"> · {{ release.tag }}</template>
      </span>
      <h1 class="text-balance bg-linear-to-b from-white to-zinc-400 bg-clip-text pb-1 text-5xl font-semibold leading-[1.05] tracking-tight text-transparent sm:text-7xl">{{ t('hero.title') }}</h1>
      <p class="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted">{{ t('hero.subtitle') }}</p>
      <div class="mt-9 flex flex-wrap justify-center gap-3">
        <a :href="href" class="hidden items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-accent-fg shadow-lg shadow-white/10 transition hover:bg-white sm:inline-flex">
          <Download :size="18" /> {{ t('hero.downloadFor', { os: osLabel[os] }) }}
        </a>
        <a href="#download" class="rounded-full bg-accent px-6 py-3 font-medium text-accent-fg sm:hidden">{{ t('hero.mobile') }}</a>
        <a href="#download" class="rounded-full border border-line bg-surface/60 px-6 py-3 text-fg transition hover:bg-surface-2">{{ t('hero.allDownloads') }}</a>
      </div>
    </div>
    <div class="relative mx-auto mt-20 max-w-5xl">
      <div class="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-[radial-gradient(closest-side,rgba(255,255,255,0.16),transparent)]" />
      <div class="relative"><TerminalMockup /></div>
    </div>
  </section>
</template>
