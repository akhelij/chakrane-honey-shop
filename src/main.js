import { createApp } from 'vue'

// Self-hosted typefaces (no external CDN — fast, offline-safe, no fallback flash)
import '@fontsource/amiri/arabic-400.css'
import '@fontsource/amiri/arabic-700.css'
import '@fontsource/amiri/latin-400.css'
import '@fontsource/aref-ruqaa/arabic-400.css'
import '@fontsource/aref-ruqaa/arabic-700.css'
import '@fontsource/pinyon-script/latin-400.css'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'

import './style.css'
import App from './App.vue'
import { initSmoothScroll } from './composables/useSmoothScroll.js'

createApp(App).mount('#app')

// Momentum smooth-scrolling (skipped automatically under prefers-reduced-motion)
initSmoothScroll()
