
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

// Prevent duplicate initialization
const existing = (window as Window & {
  __lenis?: Lenis
}).__lenis

if (!existing) {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    anchors: true,
  })

  // Make Lenis globally accessible if needed
  ;(window as Window & { __lenis?: Lenis }).__lenis = lenis

  // Synchronize Lenis and ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update)

  // GSAP ticker drives Lenis
  const update = (time: number) => {
    lenis.raf(time * 1000)
  }

  gsap.ticker.add(update)

  // Prevent lag smoothing
  gsap.ticker.lagSmoothing(0)
}

// Refresh ScrollTrigger after page content is ready
const refreshScroll = () => {
  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
  })
}

window.addEventListener('load', refreshScroll, { once: true })

// Support Astro client-side navigation
document.addEventListener('astro:page-load', refreshScroll)
