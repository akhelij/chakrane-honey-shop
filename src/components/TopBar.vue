<script setup>
import SocialLinks from './SocialLinks.vue'

function goAbout() {
  const el = document.getElementById('about')
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -50 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="topbar">
    <nav class="topbar__nav">
      <button type="button" class="topbar__link" @click="goAbout">قصّتنا</button>
      <span class="topbar__sep" aria-hidden="true">·</span>
      <span class="topbar__loc">طنجة · المغرب</span>
    </nav>
    <SocialLinks class="topbar__social" />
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

.topbar__nav {
  display: flex;
  align-items: center;
  gap: 0.6rem;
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

@media (max-width: 540px) {
  .topbar__loc,
  .topbar__sep {
    display: none;
  }
}
</style>
