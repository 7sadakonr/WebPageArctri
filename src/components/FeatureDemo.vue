<script lang="ts">
export type DemoKind = 'blocks' | 'shells' | 'terminal' | 'autocomplete' | 'agent' | 'git'
</script>

<script setup lang="ts">
import { CHANGED, SHELL_NAMES } from './mockup/data'

// Static, decorative previews of each feature. The interactive version lives in the hero mockup.
defineProps<{ kind: DemoKind }>()
const shells = Object.values(SHELL_NAMES)
</script>

<template>
  <div class="h-40 overflow-hidden rounded-xl border border-line bg-bg p-3 font-mono text-xs leading-5 text-muted" aria-hidden="true">
    <template v-if="kind === 'blocks'">
      <div class="rounded-lg border border-line bg-surface px-3 py-2">
        <div class="flex justify-between gap-3"><span class="truncate"><span class="text-fg">$</span> <span class="text-yellow-300/80">npm test</span></span><span class="shrink-0 text-green-400/80">✓ 1.2s</span></div>
        <div class="truncate pl-4">Test Files 8 passed (8)</div>
      </div>
      <div class="mt-2 rounded-lg border border-red-400/30 bg-red-400/5 px-3 py-2">
        <div class="flex justify-between gap-3"><span class="truncate"><span class="text-fg">$</span> <span class="text-yellow-300/80">git push</span></span><span class="shrink-0 text-red-400/80">✗ 0.4s</span></div>
        <div class="truncate pl-4">rejected: fetch first</div>
      </div>
    </template>

    <div v-else-if="kind === 'shells'" class="flex h-full flex-wrap content-center justify-center gap-2">
      <span v-for="s in shells" :key="s" class="rounded-full border border-line bg-surface px-3 py-1 text-fg/80">{{ s }}</span>
    </div>

    <template v-else-if="kind === 'terminal'">
      <div class="truncate"><span class="text-fg">$</span> npm run build</div>
      <div class="truncate text-sky-300/80">vite building for production…</div>
      <div class="truncate"><span class="text-green-400/80">✓</span> modules transformed</div>
      <div class="truncate"><span class="text-green-400/80">✓</span> built in 826ms</div>
      <div class="truncate"><span class="text-fg">$</span> <span class="caret inline-block h-3.5 w-1.5 translate-y-0.5 bg-fg/80" /></div>
    </template>

    <template v-else-if="kind === 'autocomplete'">
      <div class="truncate"><span class="text-fg">$ git sta</span><span class="text-muted/60">tus</span></div>
      <div class="mt-2 max-w-xs rounded-lg border border-line bg-surface p-1">
        <div class="flex justify-between rounded-md bg-surface-2 px-2 py-1 text-fg"><span>git status</span><span class="text-muted">Tab</span></div>
        <div class="px-2 py-1">git stash</div>
        <div class="px-2 py-1">git stash pop</div>
      </div>
    </template>

    <div v-else-if="kind === 'agent'" class="flex h-full flex-col justify-end gap-2">
      <div class="truncate"><span class="text-fg">$</span> <span class="text-yellow-300/80">claude</span></div>
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-accent/20 bg-accent/5 px-3 py-2 text-fg/80">
        <span class="font-semibold text-fg">Claude Code</span><span>@ files</span><span>/ commands</span><span>{{ CHANGED.length }} changed</span>
      </div>
      <div class="truncate rounded-lg border border-line bg-surface px-3 py-2">@README.md <span class="text-muted/60">explain this project</span></div>
    </div>

    <template v-else>
      <div v-for="c in CHANGED" :key="c.path" class="flex gap-2"><span class="text-yellow-300/80">{{ c.flag }}</span><span class="truncate text-fg/80">{{ c.path }}</span></div>
      <div class="mt-2 overflow-hidden rounded-lg border border-line">
        <div class="truncate bg-red-400/10 px-2 py-0.5 text-red-300">- A terminal for developers.</div>
        <div class="truncate bg-green-400/10 px-2 py-0.5 text-green-300">+ An agent-first terminal.</div>
      </div>
    </template>
  </div>
</template>
