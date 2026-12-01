<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Plus } from 'lucide-vue-next'

const { t, tm } = useI18n()
const items = () => tm('faq.items') as { q: string; a: string }[]
</script>

<template>
  <section id="faq" class="mx-auto max-w-3xl scroll-mt-24 px-5 pb-24">
    <h2 v-reveal class="text-center text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{{ t('faq.title') }}</h2>
    <div class="faq card mt-10 divide-y divide-line px-6">
      <details v-for="(f, i) in items()" :key="i" class="group">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium text-fg">
          {{ f.q }}<Plus :size="18" class="shrink-0 text-muted transition group-open:rotate-45" />
        </summary>
        <p class="pb-5 text-sm leading-relaxed text-muted">{{ f.a }}</p>
      </details>
    </div>
  </section>
</template>
