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
  const y = (1 - fadeIn) * 44 + (1 - fadeOut) * -44
  return { opacity, y }
}

/**
 * Pins the cinematic stage and ties video playback + poem reveals to scroll.
 *
 * Smoothness: scrubbing a 1080p clip needs a freshly decoded frame per position.
 * The earlier version set `currentTime` on every scroll event, which queued seeks
 * faster than the decoder could satisfy them — that backlog is the "lag". Here we
 * COALESCE: if a seek is already in flight (`video.seeking`) we just remember the
 * latest target and apply it when the current seek finishes (`seeked` event). So
 * the decoder is always working toward the freshest frame and never falls behind.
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

  // ~0.8 frame at 24fps — ignore sub-frame moves.
  const SEEK_EPS = 0.034
  let pendingTime = null

  function commitSeek(t) {
    if (Math.abs(t - videoEl.currentTime) > SEEK_EPS) {
      try {
        videoEl.currentTime = t
      } catch (e) {
        /* not seekable yet */
      }
    }
  }

  function seekTo(t) {
    if (!videoEl) return
    // If a seek is in flight, remember the freshest target and bail; the
    // `seeked` handler will pick it up. This paces seeks to the decoder.
    if (videoEl.seeking) {
      pendingTime = t
      return
    }
    commitSeek(t)
  }

  function onSeeked() {
    if (pendingTime == null) return
    const t = pendingTime
    pendingTime = null
    commitSeek(t)
  }

  if (videoEl) videoEl.addEventListener('seeked', onSeeked)

  function render(p) {
    seekTo(clamp01(p) * duration())

    if (setHero) {
      const o = 1 - smoothstep(0.015, 0.085, p)
      setHero.opacity(o)
      setHero.y(-(1 - o) * 26)
      heroEl.style.pointerEvents = o > 0.5 ? 'auto' : 'none'
    }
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
    scrub: 0.5,
    pin: stageEl,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => render(self.progress)
  })

  render(0)

  return () => {
    if (videoEl) videoEl.removeEventListener('seeked', onSeeked)
    trigger.kill()
  }
}
