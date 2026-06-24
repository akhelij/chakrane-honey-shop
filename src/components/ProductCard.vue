<script setup>
import { ref } from 'vue'
import { CURRENCY } from '../config.js'

const props = defineProps({
  product: { type: Object, required: true },
  featured: { type: Boolean, default: false }
})
const emit = defineEmits(['add'])

// Prefer the real product photo; fall back to the local premium crop if it fails.
const imgSrc = ref(props.product.photo || props.product.image)
function onImgError() {
  if (props.product.image && imgSrc.value !== props.product.image) {
    imgSrc.value = props.product.image
  }
}
</script>

<template>
  <article class="card" :class="{ 'card--featured': featured }">
    <div class="card__media">
      <img :src="imgSrc" @error="onImgError" :alt="product.name" loading="lazy" decoding="async" />
      <span v-if="featured" class="card__badge">الأكثر تميُّزًا</span>
    </div>

    <div class="card__body">
      <div class="card__head">
        <span class="card__swatch" :style="{ background: product.color }" aria-hidden="true"></span>
        <div class="card__titles">
          <h3 class="card__name">{{ product.name }}</h3>
          <span class="card__tag">{{ product.tag }}</span>
        </div>
      </div>

      <p class="card__note">{{ product.note }}</p>

      <div class="card__buy">
        <div class="card__price">
          <span v-if="product.from" class="card__from">ابتداءً من</span>
          <span class="card__amount">{{ product.price }} {{ CURRENCY }}</span>
          <span class="card__size">{{ product.size }}</span>
        </div>
        <button class="card__btn" type="button" @click="emit('add', product)">
        <svg viewBox="0 0 24 24" aria-hidden="true" class="card__cart">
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
        <span>أضِفْ إلى السلّة</span>
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #fffaf0 0%, #f7ecd5 100%);
  border: 1px solid rgba(169, 110, 24, 0.16);
  border-radius: 26px;
  overflow: hidden;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.7) inset,
    0 18px 40px -24px rgba(90, 56, 18, 0.45);
  transition: transform 0.5s var(--ease-soft), box-shadow 0.5s var(--ease-soft);
}
.card:hover {
  transform: translateY(-6px);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.7) inset,
    0 28px 52px -22px rgba(90, 56, 18, 0.5);
}

.card__media {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--cream-300);
}
.card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s var(--ease-soft);
}
.card:hover .card__media img {
  transform: scale(1.05);
}

.card__badge {
  position: absolute;
  inset-block-start: 0.9rem;
  inset-inline-start: 0.9rem;
  font-family: var(--font-ar);
  font-size: 0.82rem;
  font-weight: 700;
  color: #5a3408;
  background: linear-gradient(180deg, #f6dca6, #e7b25a);
  padding: 0.34em 0.9em;
  border-radius: 999px;
  box-shadow: 0 6px 16px -8px rgba(90, 56, 18, 0.7);
}

.card__body {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: clamp(1.1rem, 2vw, 1.6rem);
  flex: 1;
}

.card__head {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}
.card__swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  flex: none;
  box-shadow:
    0 0 0 3px rgba(255, 255, 255, 0.85),
    0 2px 6px rgba(90, 56, 18, 0.35);
}
.card__titles {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
}
.card__name {
  margin: 0;
  font-family: var(--font-ar-display);
  font-weight: 700;
  font-size: clamp(1.5rem, 2.6vw, 1.9rem);
  line-height: 1.2;
  color: var(--ink);
}
.card__tag {
  font-family: var(--font-ar);
  font-size: 0.85rem;
  color: var(--amber-700);
  opacity: 0.85;
}

.card__note {
  margin: 0;
  font-family: var(--font-ar);
  font-size: 1.02rem;
  line-height: 1.95;
  color: var(--ink-soft);
  flex: 1;
}

.card__btn {
  margin-top: 0.4rem;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--font-ar);
  font-size: 1.02rem;
  font-weight: 700;
  color: #5a3408;
  background: linear-gradient(180deg, #f3cf7e 0%, #e2a93c 60%, #cf9120 100%);
  border: none;
  border-radius: 999px;
  padding: 0.62em 1.3em;
  cursor: pointer;
  box-shadow: 0 10px 22px -12px rgba(160, 104, 18, 0.9);
  transition: transform 0.25s var(--ease-soft), box-shadow 0.25s var(--ease-soft), filter 0.25s;
}
.card__btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.04);
  box-shadow: 0 14px 26px -12px rgba(160, 104, 18, 1);
}
.card__btn:active {
  transform: translateY(0) scale(0.98);
}
.card__cart {
  width: 19px;
  height: 19px;
}

.card__buy {
  margin-top: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  flex-wrap: wrap;
}
.card__buy .card__btn {
  margin-top: 0;
  align-self: auto;
}
.card__price {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
}
.card__amount {
  font-family: var(--font-ar-display);
  font-weight: 700;
  font-size: 1.45rem;
  color: var(--amber-700);
}
.card__from {
  font-family: var(--font-ar);
  font-size: 0.78rem;
  color: var(--ink-soft);
  opacity: 0.75;
}
.card__size {
  font-family: var(--font-ar);
  font-size: 0.82rem;
  color: var(--ink-soft);
  opacity: 0.85;
}
.card--featured .card__amount {
  font-size: 1.9rem;
}

/* ---------- Featured (Sidr) ---------- */
.card--featured {
  flex-direction: row;
  align-items: stretch;
  border-radius: 30px;
}
.card--featured .card__media {
  aspect-ratio: auto;
  flex: 1.15;
  min-height: 100%;
}
.card--featured .card__body {
  flex: 1;
  justify-content: center;
  padding: clamp(1.6rem, 3.5vw, 3rem);
  gap: 1rem;
}
.card--featured .card__name {
  font-size: clamp(2.1rem, 4vw, 3.2rem);
}
.card--featured .card__tag {
  font-size: 1rem;
}
.card--featured .card__note {
  font-size: clamp(1.05rem, 1.6vw, 1.22rem);
  flex: none;
}
.card--featured .card__btn {
  font-size: 1.1rem;
  padding: 0.72em 1.6em;
}

@media (max-width: 760px) {
  .card--featured {
    flex-direction: column;
  }
  .card--featured .card__media {
    aspect-ratio: 16 / 10;
    flex: none;
  }
}
</style>
