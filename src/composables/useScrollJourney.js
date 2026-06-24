import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const clamp01 = (x) => Math.min(1, Math.max(0, x))

// Smooth Hermite interpolation between two edges.
function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

// Opacity + vertical drift for a beat, given global progress `p` and its window.
function beatState(p, win) {
  const fadeIn = smoothstep(win.in[0], win.in[1], p)
  const fadeOut = 1 - smoothstep(win.out[0], win.out[1], p)
  const opacity = Math.min(fadeIn, fadeOut)
  // Rises 44px -> 0 on the way in, drifts 0 -> -44px on the way out.
  const y = (1 - fadeIn) * 44 + (1 - fadeOut) * -44
  return { opacity, y }
}

/**
 * Pins the cinematic stage and ties video playback + poem reveals to scroll.
 * The footage is all-keyframe, so seeking each frame is instant and smooth.
 *
 * Returns a cleanup function.
 */
export function createScrollJourney({
  journeyEl,
  stageEl,
  videoEl,
  heroEl,
  beatEls,
  beats,
  onProgress
}) {
  const duration = () =>
    videoEl && isFinite(videoEl.duration) && videoEl.duration > 0
      ? videoEl.duration
      : 15.04

  // quickSetters avoid per-frame style-string churn.
  const setHero = heroEl
    ? {
        opacity: gsap.quickSetter(heroEl, 'opacity'),
        y: gsap.quickSetter(heroEl, 'y', 'px')
      }
    : null
  const setters = beatEls.map((el) => ({
    opacity: gsap.quickSetter(el, 'opacity'),
    y: gsap.quickSetter(el, 'y', 'px'),
    el
  }))

  let lastTime = -1

  function render(p) {
    // Drive the footage. Linear map progress -> currentTime.
    const t = p * duration()
    if (Math.abs(t - lastTime) > 0.012) {
      try {
        videoEl.currentTime = t
        lastTime = t
      } catch (e) {
        /* seek not ready yet */
      }
    }

    // Hero (the opening movement) holds, then lifts away.
    if (setHero) {
      const o = 1 - smoothstep(0.015, 0.085, p)
      setHero.opacity(o)
      setHero.y(-(1 - o) * 26)
      heroEl.style.pointerEvents = o > 0.5 ? 'auto' : 'none'
    }

    // Poem beats.
    for (let i = 0; i < setters.length; i++) {
      const { opacity, y } = beatState(p, beats[i].window)
      setters[i].opacity(opacity)
      setters[i].y(y)
      setters[i].el.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none'
    }

    if (onProgress) onProgress(p)
  }

  const trigger = ScrollTrigger.create({
    trigger: journeyEl,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.6,
    pin: stageEl,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => render(self.progress)
  })

  // Paint the initial frame.
  render(0)

  return () => {
    trigger.kill()
  }
}
