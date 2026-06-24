<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useCart } from '../composables/useCart.js'

const { cart } = useCart()
const visible = ref(false)
let ticking = false

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    visible.value = window.scrollY > window.innerHeight * 0.65
    ticking = false
  })
}

function goRange() {
  const el = document.getElementById('range')
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -40 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="siteheader" :class="{ 'is-visible': visible }">
    <a class="siteheader__brand" href="#top" dir="ltr" aria-label="Chakrane — back to top">
      <span class="siteheader__logo">Chakrane</span>
      <span class="siteheader__ar">شَكران</span>
    </a>

    <button
      v-if="cart.count > 0"
      class="siteheader__cart"
      type="button"
      @click="goRange"
      :aria-label="`السلّة: ${cart.count}`"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h7.8a1.5 1.5 0 0 0 1.45-1.1L21 7H6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle cx="9.5" cy="20" r="1.4" fill="currentColor" />
        <circle cx="17.5" cy="20" r="1.4" fill="currentColor" />
      </svg>
      <span class="siteheader__count">{{ cart.count }}</span>
    </button>
  </header>
</template>

<style scoped>
.siteheader {
  position: fixed;
  inset-block-start: 0;
  inset-inline: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: clamp(0.7rem, 1.6vw, 1.1rem) clamp(1.2rem, 4vw, 2.6rem);
  pointer-events: none;
  opacity: 0;
  transform: translateY(-12px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.siteheader::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(247, 236, 211, 0.92), rgba(247, 236, 211, 0));
  opacity: 0;
  transition: opacity 0.6s ease;
  z-index: -1;
}
.siteheader.is-visible {
  opacity: 1;
  transform: translateY(0);
}
.siteheader.is-visible::before {
  opacity: 1;
}
.siteheader.is-visible .siteheader__brand,
.siteheader.is-visible .siteheader__cart {
  pointer-events: auto;
}

.siteheader__brand {
  display: inline-flex;
  align-items: baseline;
  gap: 0.6rem;
  text-decoration: none;
}
.siteheader__logo {
  font-family: var(--font-script);
  font-size: clamp(1.7rem, 3vw, 2.2rem);
  line-height: 1;
  color: var(--amber-700);
}
.siteheader__ar {
  font-family: var(--font-ar-display);
  font-size: clamp(1rem, 2vw, 1.3rem);
  color: var(--ink);
  opacity: 0.75;
}

.siteheader__cart {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-ar);
  font-weight: 700;
  color: #5a3408;
  background: linear-gradient(180deg, #f6dca6, #e7b25a);
  border: none;
  border-radius: 999px;
  padding: 0.4em 0.85em;
  cursor: pointer;
  box-shadow: 0 8px 20px -10px rgba(90, 56, 18, 0.7);
  transition: transform 0.25s var(--ease-soft);
}
.siteheader__cart:hover {
  transform: translateY(-2px);
}
.siteheader__cart svg {
  width: 19px;
  height: 19px;
}
.siteheader__count {
  font-size: 0.95rem;
  min-width: 1.2em;
  text-align: center;
}
</style>
