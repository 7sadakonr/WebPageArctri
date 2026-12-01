<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Folder, History, Laptop, ShieldCheck } from 'lucide-vue-next'

const { t } = useI18n()
const agents = [
  { name: 'Claude Code', soon: false },
  { name: 'Codex CLI', soon: false },
  { name: 'Antigravity CLI', soon: true },
]
</script>

<template>
  <section id="agents" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-16">
    <div class="grid gap-4 md:grid-cols-2">
      <div v-reveal class="card card-hover flex flex-col p-8">
        <h2 class="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{{ t('agents.title') }}</h2>
        <p class="mt-3 text-muted">{{ t('agents.body') }}</p>
        <div class="mt-auto grid gap-3 pt-8 font-mono text-sm text-fg">
          <div v-for="a in agents" :key="a.name" class="flex items-center gap-3 rounded-xl border border-line bg-bg px-4 py-3">
            <span class="h-2 w-2 shrink-0 rounded-full" :class="a.soon ? 'bg-red-400' : 'bg-green-400'" />{{ a.name }}
            <span v-if="a.soon" class="text-muted">({{ t('agents.soon') }})</span>
          </div>
        </div>
      </div>
      <div v-reveal="80" class="card card-hover flex flex-col p-8">
        <ShieldCheck :size="24" class="text-accent" />
        <h2 class="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{{ t('privacy.title') }}</h2>
        <p class="mt-3 text-muted">{{ t('privacy.body') }}</p>
        <div class="mt-auto pt-8">
          <div class="rounded-xl border border-dashed border-muted/40 bg-bg p-4">
            <div class="flex items-center gap-2 text-xs text-muted"><Laptop :size="14" />{{ t('privacy.machine') }}</div>
            <div class="mt-3 grid grid-cols-2 gap-3 text-sm text-fg">
              <div class="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5"><Folder :size="15" class="shrink-0 text-muted" />{{ t('privacy.projects') }}</div>
              <div class="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5"><History :size="15" class="shrink-0 text-muted" />{{ t('privacy.history') }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
