<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { SquareTerminal, Layers, Boxes, TextCursorInput, Bot, GitBranch } from 'lucide-vue-next'
import FeatureDemo, { type DemoKind } from './FeatureDemo.vue'

const { t, tm } = useI18n()
const items = () => tm('features.items') as { t: string; d: string }[]

// Bento order and widths. `index` points into features.items, so the copy keeps its own order.
const cards: { index: number; span: string; icon: typeof Boxes; demo: DemoKind }[] = [
  { index: 2, span: 'lg:col-span-4', icon: Boxes, demo: 'blocks' },
  { index: 1, span: 'lg:col-span-2', icon: Layers, demo: 'shells' },
  { index: 0, span: 'lg:col-span-2', icon: SquareTerminal, demo: 'terminal' },
  { index: 3, span: 'lg:col-span-4', icon: TextCursorInput, demo: 'autocomplete' },
  { index: 4, span: 'lg:col-span-3', icon: Bot, demo: 'agent' },
  { index: 5, span: 'lg:col-span-3', icon: GitBranch, demo: 'git' },
]
</script>

<template>
  <section id="features" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
    <h2 v-reveal class="mx-auto max-w-2xl text-balance text-center text-3xl font-semibold tracking-tight text-fg sm:text-5xl">{{ t('features.title') }}</h2>
    <div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      <div v-for="(c, i) in cards" :key="c.demo" v-reveal="i * 80" class="card card-hover flex min-w-0 flex-col p-6" :class="c.span">
        <component :is="c.icon" :size="22" class="text-accent" />
        <h3 class="mt-4 text-lg font-medium text-fg">{{ items()[c.index].t }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted">{{ items()[c.index].d }}</p>
        <div class="mt-auto pt-6"><FeatureDemo :kind="c.demo" /></div>
      </div>
    </div>
  </section>
</template>
