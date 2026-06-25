<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import SocialLinks from './SocialLinks.vue'
import { useCart } from '../composables/useCart.js'

const { count, openCart } = useCart()
const scrolled = ref(false)
let ticking = false

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    scrolled.value = window.scrollY > window.innerHeight * 0.6
    ticking = false
  })
}

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -50 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
const goRange = () => scrollToId('range')
const goAbout = () => scrollToId('about')

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div class="topbar">
    <div class="topbar__side">
      <SocialLinks class="topbar__social" />
      <button
        v-if="count > 0"
        class="topbar__cart"
        type="button"
        @click="openCart"
        :aria-label="`فتح السلّة: ${count}`"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h7.8a1.5 1.5 0 0 0 1.45-1.1L21 7H6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="9.5" cy="20" r="1.4" fill="currentColor" />
          <circle cx="17.5" cy="20" r="1.4" fill="currentColor" />
        </svg>
        <span class="topbar__count">{{ count }}</span>
      </button>
    </div>

    <a href="#top" class="topbar__logo" :class="{ 'is-shown': scrolled }" aria-label="Chakrane — أعلى الصفحة">
      <img src="/chakrane-logo.png" alt="Chakrane" class="brandmark" />
    </a>

    <nav class="topbar__side topbar__nav">
      <button type="button" class="topbar__link" @click="goRange">تشكيلتنا</button>
      <span class="topbar__sep" aria-hidden="true">·</span>
      <button type="button" class="topbar__link" @click="goAbout">قصّتنا</button>
      <span class="topbar__sep topbar__sep--loc" aria-hidden="true">·</span>
      <span class="topbar__loc">طنجة · المغرب</span>
    </nav>
  </div>
</template>

<style scoped>
.topbar {
  position: fixed;
  inset-block-start: 0;
  inset-inline: 0;
  z-index: 45;
  height: var(--topbar-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0 clamp(1rem, 4vw, 2.6rem);
  background: rgba(247, 236, 211, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(169, 110, 24, 0.16);
}

.topbar__side {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* centred logo that fades in once you scroll past the hero */
.topbar__logo {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease;
}
.topbar__logo.is-shown {
  opacity: 1;
  pointer-events: auto;
}
.topbar__logo img {
  width: auto;
  height: 1.55rem;
}

.topbar__nav {
  font-family: var(--font-ar);
  color: var(--ink);
}
.topbar__link {
  font-family: var(--font-ar);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--amber-900);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.2rem 0.1rem;
  position: relative;
}
.topbar__link::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  inset-block-end: -1px;
  height: 1.5px;
  background: var(--honey);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.3s var(--ease-soft);
}
.topbar__link:hover::after {
  transform: scaleX(1);
}
.topbar__sep {
  color: var(--ink-soft);
  opacity: 0.5;
}
.topbar__loc {
  font-size: 0.9rem;
  color: var(--ink-soft);
}

.topbar__social {
  color: var(--amber-900);
  --social-size: 1.9rem;
}

.topbar__cart {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: var(--font-ar);
  font-weight: 700;
  font-size: 0.9rem;
  color: #5a3408;
  background: linear-gradient(180deg, #f6dca6, #e7b25a);
  border: none;
  border-radius: 999px;
  padding: 0.22em 0.7em;
  cursor: pointer;
  box-shadow: 0 6px 16px -10px rgba(90, 56, 18, 0.7);
  transition: transform 0.2s var(--ease-soft);
}
.topbar__cart:hover {
  transform: translateY(-1px);
}
.topbar__cart svg {
  width: 16px;
  height: 16px;
}

@media (max-width: 540px) {
  .topbar__loc,
  .topbar__sep--loc {
    display: none;
  }
}
</style>
