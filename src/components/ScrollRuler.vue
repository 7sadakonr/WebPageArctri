<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const ids = ['features', 'agents', 'download', 'faq'] as const
const ticks = Array.from({ length: 101 }, (_, i) => i)

const progress = ref(0)
const lead = ref(1) // % of the page; a section counts as current once it is 40% of the viewport from the top
const positions = ref<Record<string, number>>({})
const hovered = ref(false)
const focused = ref(false)
// Pointer position on the tick rail in % (1 tick = 1%); null when not hovering. Drives the magnify effect.
const rail = ref<HTMLElement | null>(null)
const pointer = ref<number | null>(null)

function onMove(e: MouseEvent) {
  const r = rail.value?.getBoundingClientRect()
  if (r) pointer.value = ((e.clientY - r.top) / r.height) * 100
}

// Dock-style magnification: ticks within 8% of the pointer grow up to 3x long and 3px thick, easing out with distance.
function tickSize(i: number) {
  const base = i % 5 === 0 ? 16 : 8
  if (pointer.value === null) return { width: `${base}px`, height: '1px' }
  const k = Math.max(0, 1 - Math.abs(i - pointer.value) / 8) ** 2
  return { width: `${base * (1 + 2 * k)}px`, height: `${1 + 2 * k}px` }
}

const open = computed(() => hovered.value || focused.value)
let raf = 0
let ro: ResizeObserver | null = null

const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

function updateProgress() {
  raf = 0
  lead.value = (window.innerHeight * 0.4) / maxScroll() * 100
  progress.value = Math.min(100, Math.max(0, (window.scrollY / maxScroll()) * 100))
}

function onScroll() {
  if (!raf) raf = requestAnimationFrame(updateProgress)
}

function measure() {
  const next: Record<string, number> = {}
  for (const id of ids) {
    const el = document.getElementById(id)
    // Subtract scroll-mt: a click on the label lands the section there, so the ruler must agree.
    if (el) next[id] = Math.min(100, Math.max(0, (el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(el).scrollMarginTop)) / maxScroll() * 100))
  }
  positions.value = next
  updateProgress()
}

const active = computed(() => {
  let current: string | null = null
  for (const id of ids) {
    const p = positions.value[id]
    if (p !== undefined && p <= progress.value + lead.value) current = id
  }
  return current
})

// Collapsed: only the label of the section being scrolled pops up, at its own position. Open: all labels show.
const labelTop = (id: string) => `${positions.value[id] ?? 0}%`

// Only keyboard focus holds the ruler open. A mouse click focuses the button too and would leave it stuck.
function onFocusIn(e: FocusEvent) {
  focused.value = (e.target as HTMLElement).matches(':focus-visible')
}

function jump(id: string) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}

onMounted(() => {
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', measure)
  ro = new ResizeObserver(measure)
  ro.observe(document.body)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', measure)
  ro?.disconnect()
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <aside
    class="fixed right-0 top-20 z-40 hidden h-[calc(100vh-5rem)] transition-[width] duration-300 motion-reduce:transition-none lg:block"
    :class="open ? 'w-24' : 'w-14'"
    aria-label="Page progress"
    @mouseenter="hovered = true"
    @mousemove="onMove"
    @mouseleave="hovered = false; pointer = null"
    @focusin="onFocusIn"
    @focusout="focused = false"
  >
    <!--
      Hover area while the pointer is on the ruler. The labels sit left of this aside and slide away as it opens; without
      this the pointer would be left over nothing, closing the ruler and starting the loop again.
    -->
    <div v-show="hovered" class="absolute inset-y-0 right-0 w-56" />

    <!-- panel background, only visible when open -->
    <div
      class="absolute inset-0 border-l border-line bg-bg/80 backdrop-blur-md transition-opacity duration-300"
      :class="open ? 'opacity-100' : 'opacity-0'"
    />

    <div ref="rail" class="absolute inset-x-0 bottom-9 top-3">
      <div
        v-for="i in ticks"
        :key="i"
        class="absolute right-0 flex items-center transition-opacity duration-300"
        :class="open ? 'opacity-100' : i % 5 === 0 ? 'opacity-30' : 'opacity-0'"
        :style="{ top: `${i}%`, transform: 'translateY(-50%)' }"
      >
        <span
          v-if="i % 5 === 0"
          class="mr-1.5 font-mono text-[10px] leading-none text-muted transition-opacity duration-300"
          :class="open ? 'opacity-100' : 'opacity-0'"
        >{{ i }}</span>
        <span :class="i % 5 === 0 ? 'bg-muted' : 'bg-line'" :style="tickSize(i)" />
      </div>

      <button
        v-for="id in ids"
        :key="id"
        v-show="positions[id] !== undefined"
        class="absolute right-full mr-4 -translate-y-1/2 whitespace-nowrap px-1 text-xs font-semibold uppercase tracking-widest transition-[opacity,color,background-color] duration-300 hover:text-fg motion-reduce:transition-none"
        :class="[
          active === id || open ? 'text-fg' : 'text-muted',
          open || active === id ? 'bg-bg/70 opacity-100' : 'pointer-events-none opacity-0',
        ]"
        :style="{ top: labelTop(id) }"
        @click="jump(id)"
      >
        {{ t(`nav.${id}`) }}
      </button>

      <!-- progress marker: short when collapsed, long when open -->
      <div
        class="pointer-events-none absolute right-0 h-0.5 bg-accent transition-[width,opacity] duration-300"
        :class="open ? 'w-20 opacity-100 shadow-[0_0_8px_var(--color-accent)]' : 'w-5 opacity-60'"
        :style="{ top: `${progress}%`, transform: 'translateY(-50%)' }"
      />
    </div>

    <div
      class="absolute inset-x-0 bottom-0 flex h-9 items-center justify-center border-t border-line font-mono text-[10px] text-accent transition-opacity duration-300"
      :class="open ? 'opacity-100' : 'opacity-0'"
    >
      {{ Math.round(progress) }}%
    </div>
  </aside>
</template>
