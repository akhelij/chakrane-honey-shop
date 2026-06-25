<script setup>
import { INSTAGRAM_URL, WHATSAPP_CONTACT_URL } from '../config.js'
</script>

<template>
  <div class="socials">
    <a
      :href="INSTAGRAM_URL"
      target="_blank"
      rel="noopener noreferrer"
      class="socials__link"
      aria-label="Instagram — coop.chakranbouerousse"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.4" fill="none" stroke="currentColor" stroke-width="1.7" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7" />
        <circle cx="17.3" cy="6.7" r="1.25" fill="currentColor" />
      </svg>
    </a>
    <a
      :href="WHATSAPP_CONTACT_URL"
      target="_blank"
      rel="noopener noreferrer"
      class="socials__link"
      aria-label="WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.42 1.32-1.95 1.36-.5.05-.97.24-3.27-.68-2.77-1.09-4.5-3.94-4.64-4.13-.13-.19-1.1-1.46-1.1-2.79s.7-1.98.94-2.25c.24-.27.53-.34.71-.34l.5.01c.16.01.38-.06.59.45.24.58.81 2 .88 2.14.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.27.72 1.19 1.55 1.93 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.6-.07.16-.19.69-.81.88-1.09.18-.27.37-.22.62-.13.25.09 1.6.76 1.87.9.27.14.45.2.52.31.07.12.07.66-.17 1.34Z"
        />
      </svg>
    </a>
  </div>
</template>

<style scoped>
.socials {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}
.socials__link {
  display: grid;
  place-items: center;
  width: var(--social-size, 2.1rem);
  height: var(--social-size, 2.1rem);
  border-radius: 50%;
  color: inherit;
  text-decoration: none;
  transition: background 0.25s ease, transform 0.25s var(--ease-soft), color 0.25s ease;
}
.socials__link:hover {
  background: rgba(169, 110, 24, 0.14);
  transform: translateY(-2px);
}
.socials__link svg {
  width: 58%;
  height: 58%;
}
</style>
