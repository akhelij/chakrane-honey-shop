<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { heroLine, beats } from '../data/poem.js'
import { prefersReducedMotion } from '../composables/useReducedMotion.js'
import { createScrollJourney } from '../composables/useScrollJourney.js'

const emit = defineEmits(['ready'])

const reduced = prefersReducedMotion()
const poster = '/journey-poster.jpg'

const journeyRef = ref(null)
const stageRef = ref(null)
const videoRef = ref(null)
const heroRef = ref(null)
const beatRefs = ref([])

const setBeatRef = (el, i) => {
  if (el) beatRefs.value[i] = el
}

let cleanup = null
let readyEmitted = false

function markReady() {
  if (readyEmitted) return
  readyEmitted = true
  emit('ready')
}

function primeVideo() {
  const v = videoRef.value
  if (!v) return
  // A muted play()/pause() forces decoders to warm up (esp. iOS Safari),
  // so the very first scrub is smooth.
  const p = v.play()
  if (p && typeof p.then === 'function') {
    p.then(() => v.pause()).catch(() => {})
  }
}

onMounted(async () => {
  const v = videoRef.value

  if (v) {
    if (v.readyState >= 2) {
      markReady()
      primeVideo()
    } else {
      v.addEventListener(
        'loadeddata',
        () => {
          markReady()
          primeVideo()
        },
        { once: true }
      )
    }
    // Safety net so the curtain never gets stuck on a slow/unsupported load.
    setTimeout(markReady, 7000)
  } else {
    markReady()
  }

  if (reduced) return

  await nextTick()

  const start = () => {
    cleanup = createScrollJourney({
      journeyEl: journeyRef.value,
      stageEl: stageRef.value,
      videoEl: videoRef.value,
      heroEl: heroRef.value,
      beatEls: beatRefs.value,
      beats
    })
  }

  // Wait for fonts so the pin measurements are correct.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(start))
  } else {
    requestAnimationFrame(start)
  }
})

onBeforeUnmount(() => {
  if (cleanup) cleanup()
})
</script>

<template>
  <!-- ============ Cinematic, scroll-tied journey ============ -->
  <section v-if="!reduced" ref="journeyRef" class="journey" aria-label="رحلة صناعة العسل">
    <div ref="stageRef" class="journey__stage">
      <video
        ref="videoRef"
        class="journey__video"
        :poster="poster"
        src="/journey.mp4"
        muted
        playsinline
        webkit-playsinline
        preload="auto"
        disablepictureinpicture
        tabindex="-1"
        aria-hidden="true"
      ></video>

      <div class="journey__scrim" aria-hidden="true"></div>
      <div class="journey__grain" aria-hidden="true"></div>

      <!-- Opening movement / hero -->
      <div ref="heroRef" class="beat beat--hero">
        <p class="eyebrow">عسلٌ مغربيٌّ فاخر</p>
        <h1 class="hero__logo">
          <img src="/chakrane-logo.png" alt="Chakrane — premium Moroccan honey" class="brandmark" />
        </h1>
        <p class="hero__line">{{ heroLine }}</p>
        <div class="scrollcue" aria-hidden="true">
          <span class="scrollcue__word">اسحب للأسفل</span>
          <span class="scrollcue__rail"><span class="scrollcue__dot"></span></span>
        </div>
      </div>

      <!-- Poem beats -->
      <article
        v-for="(b, i) in beats"
        :key="b.id"
        :ref="(el) => setBeatRef(el, i)"
        class="beat"
        :class="'beat--' + b.id"
      >
        <span class="beat__index" dir="ltr">0{{ i + 1 }}</span>
        <h2 class="beat__title">{{ b.title }}</h2>
        <p v-for="(ln, j) in b.lines" :key="j" class="beat__line">{{ ln }}</p>
      </article>
    </div>
  </section>

  <!-- ============ Reduced-motion: static poem ============ -->
  <section v-else class="journey-static" aria-label="رحلة صناعة العسل">
    <header
      class="static-hero"
      :style="{ backgroundImage: `url(${poster})` }"
    >
      <div class="static-hero__panel">
        <p class="eyebrow">عسلٌ مغربيٌّ فاخر</p>
        <h1 class="hero__logo">
          <img src="/chakrane-logo.png" alt="Chakrane — premium Moroccan honey" class="brandmark" />
        </h1>
        <p class="hero__line">{{ heroLine }}</p>
      </div>
    </header>

    <article
      v-for="(b, i) in beats"
      :key="b.id"
      class="static-beat"
      :style="{ backgroundImage: `url(${b.still})` }"
    >
      <div class="static-beat__panel">
        <span class="beat__index" dir="ltr">0{{ i + 1 }}</span>
        <h2 class="beat__title">{{ b.title }}</h2>
        <p v-for="(ln, j) in b.lines" :key="j" class="beat__line">{{ ln }}</p>
      </div>
    </article>
  </section>
</template>

<style scoped>
/* ---------- Animated journey ---------- */
.journey {
  position: relative;
  height: 580vh; /* scroll distance that drives the 15s of footage */
}

.journey__stage {
  position: relative;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  background: var(--cream-200);
}

.journey__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* nudge slightly so the focal action sits a touch above dead-centre */
  object-position: 50% 46%;
  /* promote to its own GPU layer so repainting scrubbed frames is cheap */
  transform: translateZ(0);
  backface-visibility: hidden;
}

/* legibility scrim — soft top + warm pooled bottom, plus a gentle vignette */
.journey__scrim {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(130% 80% at 50% 38%, transparent 42%, rgba(58, 38, 20, 0.32) 100%),
    linear-gradient(
      to bottom,
      rgba(40, 26, 12, 0.28) 0%,
      rgba(40, 26, 12, 0) 24%,
      rgba(40, 26, 12, 0) 60%,
      rgba(40, 26, 12, 0.42) 100%
    );
}

/* faint film grain for a tactile, hand-made feel */
.journey__grain {
  position: absolute;
  inset: -50%;
  pointer-events: none;
  opacity: 0.05;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.beat {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: clamp(1.5rem, 5vw, 4rem);
  will-change: opacity, transform;
}
/* poem beats start hidden; the journey controller fades them in */
.beat--field,
.beat--hive,
.beat--jar {
  opacity: 0;
}

/* a soft dark pool behind the poem keeps the light text readable on a bright
   field frame as well as the darker hive/jar frames */
.beat::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    66% 56% at 50% 49%,
    rgba(20, 12, 4, 0.74) 0%,
    rgba(20, 12, 4, 0.56) 36%,
    rgba(20, 12, 4, 0.22) 62%,
    transparent 82%
  );
}
/* the opening holds on the bright field and uses dark text + the black logo,
   so it doesn't need (or want) the dark pool */
.beat--hero::before {
  display: none;
}

.beat > * {
  position: relative;
}

/* ---------- Hero / opening ---------- */
.hero__logo {
  width: min(34rem, 84vw);
  margin: 0.2rem 0 0.7rem;
}
.hero__logo img {
  filter: drop-shadow(0 8px 24px rgba(40, 26, 12, 0.28));
}
.hero__line {
  font-family: var(--font-ar-display);
  font-size: clamp(1.35rem, 3.6vw, 2.6rem);
  font-weight: 400;
  line-height: 1.9;
  color: var(--cream-100);
  max-width: 24ch;
  margin: 0.4rem auto 0;
  text-shadow: 0 2px 22px rgba(36, 22, 10, 0.55);
}
/* the animated opening holds on the bright field — dark text reads best there
   and pairs with the black logo (the static/reduced-motion hero keeps light text) */
.beat--hero .eyebrow {
  color: var(--amber-900);
  text-shadow: 0 1px 10px rgba(255, 246, 230, 0.6);
}
.beat--hero .hero__line {
  color: var(--ink);
  text-shadow: 0 1px 0 rgba(255, 248, 235, 0.55), 0 2px 16px rgba(255, 246, 230, 0.65);
}

.scrollcue {
  position: absolute;
  inset-block-end: clamp(1.6rem, 5vh, 3rem);
  inset-inline: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.7rem;
}
.scrollcue__word {
  font-family: var(--font-ar);
  font-size: 0.95rem;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
  opacity: 0.9;
  text-shadow: 0 1px 10px rgba(255, 246, 230, 0.6);
}
.scrollcue__rail {
  position: relative;
  width: 2px;
  height: 46px;
  border-radius: 2px;
  background: linear-gradient(to bottom, rgba(90, 60, 28, 0.6), rgba(90, 60, 28, 0));
  overflow: hidden;
}
.scrollcue__dot {
  position: absolute;
  inset-inline-start: -2px;
  top: 0;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--amber-900);
  box-shadow: 0 0 8px rgba(255, 244, 222, 0.7);
  animation: cue 1.9s cubic-bezier(0.6, 0, 0.3, 1) infinite;
}
@keyframes cue {
  0% { transform: translateY(-8px); opacity: 0; }
  35% { opacity: 1; }
  100% { transform: translateY(46px); opacity: 0; }
}

/* ---------- Poem typography ---------- */
.beat__index {
  font-family: var(--font-latin);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.5em;
  color: var(--honey);
  opacity: 0.9;
  margin-bottom: 1.1rem;
  padding-inline-start: 0.5em;
}
.beat__title {
  font-family: var(--font-ar-display);
  font-weight: 700;
  font-size: clamp(2.1rem, 7vw, 4.6rem);
  line-height: 1.4;
  margin: 0 0 clamp(1rem, 2.5vw, 1.8rem);
  color: transparent;
  background: linear-gradient(180deg, #fff1d4 0%, #f7d079 52%, #e8aa31 100%);
  -webkit-background-clip: text;
  background-clip: text;
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.42)) drop-shadow(0 6px 22px rgba(10, 6, 2, 0.55));
}
.beat__line {
  font-family: var(--font-ar);
  font-size: clamp(1.2rem, 3.1vw, 2.05rem);
  line-height: 2.05;
  margin: 0.1rem 0;
  color: #fdf4e1;
  max-width: 30ch;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5), 0 3px 24px rgba(10, 6, 2, 0.72);
}

/* ---------- Reduced-motion static layout ---------- */
.journey-static {
  display: flex;
  flex-direction: column;
}
.static-hero,
.static-beat {
  position: relative;
  min-height: 100vh;
  display: grid;
  place-items: center;
  text-align: center;
  padding: clamp(2rem, 6vw, 5rem);
  background-size: cover;
  background-position: center;
}
.static-hero::after,
.static-beat::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 55% at 50% 50%, rgba(36, 22, 10, 0.5), rgba(36, 22, 10, 0.2) 60%, rgba(36, 22, 10, 0.55));
}
.static-hero__panel,
.static-beat__panel {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

@media (max-width: 600px) {
  .beat__line { line-height: 1.95; }
  .hero__line { line-height: 1.8; }
}
</style>
