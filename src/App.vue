<script setup>
import { ref } from 'vue'
import TopBar from './components/TopBar.vue'
import LoadingScreen from './components/LoadingScreen.vue'
import SiteHeader from './components/SiteHeader.vue'
import JourneyScene from './components/JourneyScene.vue'
import ProductRange from './components/ProductRange.vue'
import AboutSection from './components/AboutSection.vue'
import CartDrawer from './components/CartDrawer.vue'
import { useCart } from './composables/useCart.js'

const ready = ref(false)
const { cart } = useCart()
</script>

<template>
  <span id="top"></span>
  <LoadingScreen :done="ready" />
  <TopBar />
  <SiteHeader />

  <main>
    <JourneyScene @ready="ready = true" />
    <ProductRange />
    <AboutSection />
  </main>

  <CartDrawer />

  <!-- UI-only cart confirmation -->
  <Transition name="toast">
    <div v-if="cart.toast" class="cart-toast" role="status" aria-live="polite">
      <svg viewBox="0 0 24 24" class="cart-toast__check" aria-hidden="true">
        <path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span>أُضيفَ إلى السلّة: {{ cart.toast }}</span>
    </div>
  </Transition>
</template>

<style scoped>
.cart-toast {
  position: fixed;
  inset-block-end: clamp(1.2rem, 4vh, 2.2rem);
  inset-inline: 0;
  margin-inline: auto;
  width: max-content;
  max-width: 90vw;
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-ar);
  font-size: 1.02rem;
  color: #4a3208;
  background: linear-gradient(180deg, #fdf6e6, #f4e3bf);
  border: 1px solid rgba(169, 110, 24, 0.3);
  padding: 0.7em 1.2em;
  border-radius: 999px;
  box-shadow: 0 18px 40px -18px rgba(90, 56, 18, 0.6);
}
.cart-toast__check {
  width: 20px;
  height: 20px;
  color: #1f8a4c;
  background: rgba(31, 138, 76, 0.12);
  border-radius: 50%;
  padding: 2px;
  flex: none;
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.4s ease, transform 0.4s var(--ease-soft);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(14px);
}
</style>
