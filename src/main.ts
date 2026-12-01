import { createApp, type Directive } from 'vue'
import { inject } from '@vercel/analytics'
import { i18n } from './i18n'
import './style.css'

const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
}, { threshold: 0.12 })

// v-reveal="delayMs". The classes come off once the element has faded in, because `.reveal`
// would otherwise keep overriding the element's own hover transitions.
const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, { value }) {
    el.classList.add('reveal')
    if (value) el.style.transitionDelay = `${value}ms`
    const done = (e: TransitionEvent) => {
      if (e.target !== el || !el.classList.contains('in')) return
      el.classList.remove('reveal', 'in')
      el.style.transitionDelay = ''
      el.removeEventListener('transitionend', done)
    }
    el.addEventListener('transitionend', done)
    io.observe(el)
  },
}

const isAdmin = location.pathname === '/admin' || location.pathname.startsWith('/admin/')

// Admin code is a separate chunk and admin visits are not counted by Web Analytics.
const Root = isAdmin
  ? (await import('./admin/AdminApp.vue')).default
  : (await import('./App.vue')).default
if (!isAdmin) inject()

createApp(Root)
  .use(i18n)
  .directive('reveal', reveal)
  .mount('#app')
