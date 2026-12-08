<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Overview } from '../../../api/_lib/types'

const props = defineProps<{ rows: Overview['downloads']; failed?: boolean }>()
const { t } = useI18n()

const groups = computed(() => {
  const byVersion = new Map<string, Overview['downloads']>()
  for (const r of props.rows) byVersion.set(r.version, [...(byVersion.get(r.version) ?? []), r])
  return [...byVersion].map(([version, items]) => ({ version, items, total: items.reduce((s, r) => s + r.githubCount, 0) }))
})
</script>

<template>
  <section class="border border-line bg-surface p-4 sm:p-5">
    <h3 class="text-sm font-medium text-fg">{{ t('admin.dashboard.downloads') }}</h3>
    <p class="mt-1 text-xs text-muted">{{ t('admin.dashboard.githubNote') }}</p>
    <p v-if="failed" class="mt-3 text-sm text-muted">{{ t('admin.dashboard.unavailable') }}</p>
    <p v-else-if="!rows.length" class="mt-3 text-sm text-muted">{{ t('admin.dashboard.noData') }}</p>
    <div v-else class="mt-3 overflow-x-auto">
    <table class="w-full min-w-[18rem] text-sm">
      <thead class="text-left text-muted">
        <tr><th class="py-1 font-normal">{{ t('admin.dashboard.platform') }}</th><th class="py-1 text-right font-normal">{{ t('admin.dashboard.count') }}</th></tr>
      </thead>
      <tbody v-for="g in groups" :key="g.version">
        <tr class="border-t border-line bg-white/[0.03]">
          <th class="py-1.5 pl-2 text-left font-medium text-fg">{{ g.version }}</th>
          <td class="py-1.5 pr-2 text-right font-medium tabular-nums text-fg">{{ t('admin.dashboard.total') }} {{ g.total.toLocaleString() }}</td>
        </tr>
        <tr v-for="r in g.items" :key="r.platform" class="border-t border-line">
          <td class="py-1 pl-6 text-fg">{{ t(`admin.dashboard.platforms.${r.platform}`) }}</td>
          <td class="py-1 pr-2 text-right tabular-nums text-muted">{{ r.githubCount.toLocaleString() }}</td>
        </tr>
      </tbody>
    </table>
    </div>
  </section>
</template>
