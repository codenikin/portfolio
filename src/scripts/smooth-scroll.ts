import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

// Initialize Lenis
const lenis = new Lenis({
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  anchors: true,
})

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update)

// Use GSAP ticker to update Lenis
const update = (time: number) => {
  lenis.raf(time * 1000)
}

gsap.ticker.add(update)

// Disable GSAP lag smoothing
gsap.ticker.lagSmoothing(0)

// Refresh ScrollTrigger after page loads
window.addEventListener('load', () => {
  ScrollTrigger.refresh()
})