<script setup>
defineProps({
  done: { type: Boolean, default: false }
})
</script>

<template>
  <Transition name="load">
    <div v-if="!done" class="loader" role="status" aria-live="polite">
      <div class="loader__inner">
        <p class="loader__eyebrow" dir="ltr">Premium Moroccan Honey</p>
        <h1 class="logo loader__logo" dir="ltr">Chakrane</h1>
        <div class="loader__drip" aria-hidden="true"><span></span></div>
        <p class="loader__hint">…نُحضِّرُ الحكاية</p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.loader {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  background:
    radial-gradient(120% 90% at 50% 12%, var(--cream-100) 0%, var(--cream-200) 45%, var(--cream-300) 100%);
}

.loader__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
}

.loader__eyebrow {
  margin: 0;
  font-family: var(--font-latin);
  text-transform: uppercase;
  letter-spacing: 0.42em;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--amber-700);
  opacity: 0.85;
  padding-inline-start: 0.42em;
}

.loader__logo {
  margin: 0.1rem 0 0.6rem;
  font-size: clamp(3.4rem, 11vw, 6rem);
  line-height: 1;
}

/* A honey drop that swells and falls */
.loader__drip {
  position: relative;
  width: 6px;
  height: 64px;
  overflow: hidden;
  margin-top: 0.2rem;
}
.loader__drip span {
  position: absolute;
  inset-inline-start: 50%;
  top: -14px;
  width: 9px;
  height: 9px;
  margin-inline-start: -4.5px;
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  background: linear-gradient(180deg, var(--honey) 0%, var(--amber-700) 100%);
  box-shadow: 0 0 10px rgba(224, 165, 46, 0.5);
  animation: drip 1.7s cubic-bezier(0.6, 0, 0.4, 1) infinite;
}
@keyframes drip {
  0% { transform: translateY(0) scaleY(0.7); opacity: 0; }
  25% { opacity: 1; }
  100% { transform: translateY(70px) scaleY(1.25); opacity: 0; }
}

.loader__hint {
  margin: 0.6rem 0 0;
  font-family: var(--font-ar);
  font-size: 1.05rem;
  color: var(--ink-soft);
  letter-spacing: 0.01em;
}

/* fade the whole curtain away */
.load-leave-active {
  transition: opacity 0.9s ease, visibility 0.9s;
}
.load-leave-to {
  opacity: 0;
  visibility: hidden;
}

@media (prefers-reduced-motion: reduce) {
  .loader__drip span { animation: none; opacity: 1; }
}
</style>
