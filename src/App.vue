<script setup>
import { ref } from 'vue'
import TopBar from './components/TopBar.vue'
import LoadingScreen from './components/LoadingScreen.vue'
import JourneyScene from './components/JourneyScene.vue'
import ProductRange from './components/ProductRange.vue'
import AboutSection from './components/AboutSection.vue'
import CartBar from './components/CartBar.vue'
import CartDrawer from './components/CartDrawer.vue'

const ready = ref(false)
</script>

<template>
  <span id="top"></span>
  <LoadingScreen :done="ready" />
  <TopBar />

  <main>
    <JourneyScene @ready="ready = true" />
    <ProductRange />
    <AboutSection />
  </main>

  <!-- slim, non-blocking cart indicator; opens the drawer on demand -->
  <CartBar />
  <CartDrawer />
</template>
