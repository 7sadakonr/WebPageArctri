<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Github, Menu, X } from 'lucide-vue-next'
import { setLocale } from '../i18n'
import { REPO_URL } from '../config'

const { t, locale } = useI18n()
const links = ['features', 'agents', 'download', 'faq'] as const
const open = ref(false)

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header class="fixed inset-x-0 top-3 z-50 px-3 lg:right-14">
    <div class="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border border-line bg-surface/70 pl-5 pr-2 shadow-lg shadow-black/40 backdrop-blur-md">
      <a href="#" class="flex items-center gap-2 font-semibold text-fg" @click="open = false">
        <img src="/icon-64.png" alt="" class="h-7 w-7" /> Arctri
      </a>
      <nav class="hidden gap-1 text-sm text-muted md:flex">
        <a v-for="l in links" :key="l" :href="`#${l}`" class="rounded-full px-3 py-1.5 transition hover:bg-surface-2 hover:text-fg">{{ t(`nav.${l}`) }}</a>
      </nav>
      <div class="flex items-center gap-2 text-sm">
        <button class="rounded-full border border-line px-3 py-1.5 text-muted transition hover:text-fg"
          @click="setLocale(locale === 'en' ? 'th' : 'en')">{{ locale === 'en' ? 'TH' : 'EN' }}</button>
        <a :href="REPO_URL" target="_blank" rel="noopener" aria-label="GitHub" class="hidden p-1.5 text-muted transition hover:text-fg sm:block"><Github :size="18" /></a>
        <a href="#download" class="rounded-full bg-accent px-4 py-2 font-medium text-accent-fg transition hover:bg-white" @click="open = false">{{ t('nav.download') }}</a>
        <button class="p-2 text-muted transition hover:text-fg md:hidden" :aria-label="t('nav.menu')" :aria-expanded="open" aria-controls="mobile-menu" @click="open = !open">
          <component :is="open ? X : Menu" :size="20" />
        </button>
      </div>
    </div>
    <nav v-if="open" id="mobile-menu" class="mx-auto mt-2 flex max-w-5xl flex-col rounded-2xl border border-line bg-surface/95 p-2 text-sm text-muted shadow-lg shadow-black/40 backdrop-blur-md md:hidden">
      <a v-for="l in links" :key="l" :href="`#${l}`" class="rounded-xl px-4 py-3 transition hover:bg-surface-2 hover:text-fg" @click="open = false">{{ t(`nav.${l}`) }}</a>
      <a :href="REPO_URL" target="_blank" rel="noopener" class="rounded-xl px-4 py-3 transition hover:bg-surface-2 hover:text-fg sm:hidden" @click="open = false">GitHub</a>
    </nav>
  </header>
</template>
