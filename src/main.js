import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// v-reveal : fait apparaître l'élément quand il entre dans l'écran.
// v-reveal="150" ajoute un délai (réduit au quart dans style.css ; pratique pour décaler les éléments d'une liste).
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const el = entry.target
        el.classList.add('is-visible')
        observer.unobserve(el)
        // Une fois apparu, on rend la main aux transitions Tailwind (effets de survol)
        const done = (e) => {
          if (e.target !== el) return // ignore les transitions des enfants
          el.removeEventListener('transitionend', done)
          el.classList.remove('reveal', 'is-visible')
          el.style.removeProperty('--reveal-delay')
        }
        el.addEventListener('transitionend', done)
      }
    }
  },
  { threshold: 0, rootMargin: '0px 0px 150px 0px' },
)

const reveal = {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    observer.observe(el)
  },
  unmounted(el) {
    observer.unobserve(el)
  },
}

createApp(App).directive('reveal', reveal).mount('#app')
