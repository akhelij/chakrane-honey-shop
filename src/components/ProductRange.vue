<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { products } from '../data/products.js'
import { closingLine } from '../data/poem.js'
import { useCart } from '../composables/useCart.js'
import { prefersReducedMotion } from '../composables/useReducedMotion.js'
import ProductCard from './ProductCard.vue'

const { add } = useCart()
const reduced = prefersReducedMotion()

const hero = computed(() => products.find((p) => p.featured))
const rest = computed(() => products.filter((p) => !p.featured))

const rootRef = ref(null)
let ctx = null

onMounted(async () => {
  if (reduced) return
  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)

  ctx = gsap.context(() => {
    gsap.from('.range__intro > *', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.range__intro', start: 'top 80%' }
    })

    gsap.utils.toArray('.range [data-reveal]').forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        y: 42,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      })
    })

    gsap.from('.range__closing', {
      opacity: 0,
      y: 30,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.range__closing', start: 'top 85%' }
    })
  }, rootRef.value)
})

onBeforeUnmount(() => ctx && ctx.revert())
</script>

<template>
  <section id="range" ref="rootRef" class="range">
    <div class="range__intro">
      <p class="range__eyebrow">تشكيلةُ شَكران</p>
      <h2 class="range__title">أنواعٌ مِن العسل، مصدرُها واحد</h2>
      <p class="range__sub">
        مِن مُروجِ المغربِ إلى جَرّةٍ تحملُ اسمَنا — لكلِّ نوعٍ طابعُه ولونُه،
        وكلُّها مِن نحلةٍ واحدةٍ ومنبعٍ واحد.
      </p>
    </div>

    <ProductCard
      v-if="hero"
      :product="hero"
      :featured="true"
      data-reveal
      class="range__hero"
      @add="add"
    />

    <div class="range__grid">
      <ProductCard
        v-for="p in rest"
        :key="p.id"
        :product="p"
        data-reveal
        @add="add"
      />
    </div>

    <p class="range__closing">{{ closingLine }}</p>

    <footer class="range__foot">
      <img src="/chakrane-logo.png" alt="Chakrane" class="range__sign brandmark" />
      <span class="range__copy">عسلٌ مغربيٌّ فاخر · شَكران</span>
    </footer>
  </section>
</template>

<style scoped>
.range {
  position: relative;
  padding: clamp(4rem, 10vw, 9rem) clamp(1.2rem, 5vw, 4rem) clamp(3rem, 6vw, 5rem);
  background:
    radial-gradient(140% 60% at 50% -10%, var(--cream-100) 0%, var(--cream-200) 45%, var(--cream-300) 100%);
}
/* tiny honeycomb texture wash */
.range::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'%3E%3Cg fill='none' stroke='%23a96e18' stroke-width='2'%3E%3Cpath d='M28 0l24 14v28L28 56 4 42V14z'/%3E%3Cpath d='M28 56l24 14v28L28 112 4 98V70z'/%3E%3C/g%3E%3C/svg%3E");
  background-size: 56px 100px;
}
.range > * {
  position: relative;
}

.range__intro {
  max-width: 60ch;
  margin: 0 auto clamp(2.5rem, 5vw, 4rem);
  text-align: center;
}
.range__eyebrow {
  margin: 0 0 0.6rem;
  font-family: var(--font-ar);
  font-size: 1.05rem;
  letter-spacing: 0.02em;
  color: var(--amber-700);
}
.range__title {
  margin: 0 0 1rem;
  font-family: var(--font-ar-display);
  font-weight: 700;
  font-size: clamp(2.1rem, 6vw, 4rem);
  line-height: 1.35;
  color: transparent;
  background: linear-gradient(180deg, #a9701a 0%, #7a4c12 100%);
  -webkit-background-clip: text;
  background-clip: text;
}
.range__sub {
  margin: 0;
  font-family: var(--font-ar);
  font-size: clamp(1.05rem, 2vw, 1.3rem);
  line-height: 2;
  color: var(--ink-soft);
}

.range__hero {
  max-width: 1080px;
  margin: 0 auto clamp(1.5rem, 3vw, 2.4rem);
}

.range__grid {
  max-width: 1080px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: clamp(1.1rem, 2.4vw, 1.8rem);
}

.range__closing {
  max-width: 24ch;
  margin: clamp(3.5rem, 8vw, 6.5rem) auto clamp(2rem, 4vw, 3rem);
  text-align: center;
  font-family: var(--font-ar-display);
  font-weight: 700;
  font-size: clamp(1.7rem, 4.4vw, 3.1rem);
  line-height: 1.7;
  color: transparent;
  background: linear-gradient(180deg, #e7b25a 0%, #c98a1e 55%, #9a6412 100%);
  -webkit-background-clip: text;
  background-clip: text;
  filter: drop-shadow(0 2px 14px rgba(160, 104, 18, 0.25));
}

.range__foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding-top: clamp(2rem, 4vw, 3rem);
  border-top: 1px solid rgba(169, 110, 24, 0.18);
  max-width: 1080px;
  margin: 0 auto;
}
.range__sign {
  width: clamp(12rem, 26vw, 17rem);
  margin-bottom: 0.2rem;
}
.range__copy {
  font-family: var(--font-ar);
  font-size: 0.95rem;
  color: var(--ink-soft);
  opacity: 0.8;
}
</style>
