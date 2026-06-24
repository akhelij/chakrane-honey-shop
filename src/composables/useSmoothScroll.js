import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './useReducedMotion.js'

gsap.registerPlugin(ScrollTrigger)

let lenis = null

/**
 * Momentum smooth-scrolling, synced to GSAP's ticker and ScrollTrigger.
 * Disabled entirely under prefers-reduced-motion (native scroll instead).
 */
export function initSmoothScroll() {
  if (prefersReducedMotion() || lenis) return lenis

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    lerp: 0.1,
    wheelMultiplier: 1,
    touchMultiplier: 1.4
  })

  lenis.on('scroll', ScrollTrigger.update)

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  // Exposed so tooling (and the console) can drive/inspect scroll.
  if (typeof window !== 'undefined') window.__lenis = lenis

  return lenis
}

export function getLenis() {
  return lenis
}
