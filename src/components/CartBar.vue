<script setup>
import { ref, watch } from 'vue'
import { useCart } from '../composables/useCart.js'
import { CURRENCY } from '../config.js'

const { cart, count, total, openCart } = useCart()

// Gentle pulse when an item is added (only while the bar is already showing —
// the first appearance plays the slide-up transition instead).
const bump = ref(false)
let timer
watch(count, (n, o) => {
  if (n > 0 && o > 0) {
    bump.value = false
    requestAnimationFrame(() => {
      bump.value = true
    })
    clearTimeout(timer)
    timer = setTimeout(() => (bump.value = false), 520)
  }
})
</script>

<template>
  <Transition name="cartbar">
    <button
      v-if="count > 0 && !cart.open"
      class="cartbar"
      :class="{ 'is-bump': bump }"
      type="button"
      @click="openCart"
      :aria-label="`عرض السلّة — ${count} عناصر — المجموع ${total} ${CURRENCY}`"
    >
      <span class="cartbar__icon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h7.8a1.5 1.5 0 0 0 1.45-1.1L21 7H6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="9.5" cy="20" r="1.4" fill="currentColor" />
          <circle cx="17.5" cy="20" r="1.4" fill="currentColor" />
        </svg>
        <span class="cartbar__count">{{ count }}</span>
      </span>
      <span class="cartbar__text">عرض السلّة</span>
      <span class="cartbar__sep" aria-hidden="true"></span>
      <span class="cartbar__total">{{ total }} {{ CURRENCY }}</span>
    </button>
  </Transition>
</template>

<style scoped>
.cartbar {
  position: fixed;
  inset-block-end: calc(clamp(1rem, 4vh, 2rem) + env(safe-area-inset-bottom));
  inset-inline: 0;
  margin-inline: auto;
  z-index: 55;
  width: max-content;
  max-width: 92vw;
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  font-family: var(--font-ar);
  font-weight: 700;
  font-size: 1.05rem;
  color: #4a3208;
  background: linear-gradient(180deg, #f5d588 0%, #e6ad42 58%, #d0931f 100%);
  border: none;
  border-radius: 999px;
  padding: 0.5rem 1.2rem 0.5rem 0.55rem;
  cursor: pointer;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.4) inset,
    0 18px 38px -16px rgba(120, 78, 14, 0.95);
  transition: transform 0.25s var(--ease-soft), filter 0.2s ease;
}
.cartbar:hover {
  transform: translateY(-2px);
  filter: brightness(1.03);
}
.cartbar:active {
  transform: translateY(0) scale(0.98);
}
.cartbar.is-bump {
  animation: cartbump 0.52s var(--ease-soft);
}
@keyframes cartbump {
  0% { transform: scale(1); }
  28% { transform: scale(1.07); }
  60% { transform: scale(0.985); }
  100% { transform: scale(1); }
}

.cartbar__icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: rgba(74, 50, 8, 0.16);
  flex: none;
}
.cartbar__icon svg {
  width: 19px;
  height: 19px;
}
.cartbar__count {
  position: absolute;
  inset-block-start: -5px;
  inset-inline-end: -5px;
  min-width: 19px;
  height: 19px;
  padding: 0 4px;
  display: grid;
  place-items: center;
  font-size: 0.72rem;
  font-weight: 700;
  color: #fff;
  background: var(--clay-600);
  border-radius: 999px;
  box-shadow: 0 0 0 2px #f0c065;
}
.cartbar__text {
  white-space: nowrap;
}
.cartbar__sep {
  width: 1px;
  height: 1.1rem;
  background: rgba(74, 50, 8, 0.25);
}
.cartbar__total {
  white-space: nowrap;
  font-family: var(--font-ar-display);
}

/* slide up on first appearance, drop away when emptied/opened */
.cartbar-enter-active {
  transition: transform 0.45s var(--ease-soft), opacity 0.45s ease;
}
.cartbar-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.cartbar-enter-from,
.cartbar-leave-to {
  transform: translateY(160%);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .cartbar.is-bump { animation: none; }
}
</style>
