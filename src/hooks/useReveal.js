import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'

// GSAP scroll reveal. Any element with data-reveal fades up when it enters the screen.
// Elements with data-line grow like a drawn line.
// Optional data-reveal-delay="0.2" (seconds) staggers neighbours.
// RULE: only plain wrapper elements get data-reveal. Framer Motion elements must never have it.
export function useReveal(containerRef, reducedMotion) {
  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container || reducedMotion) return

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          delay: Number(element.dataset.revealDelay ?? 0),
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })

      // Thin gold lines draw themselves from left to right
      gsap.utils.toArray('[data-line]').forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: line, start: 'top 90%', once: true },
        })
      })
    }, container)

    // When the page height changes (e.g. gallery filter), trigger positions must be recalculated
    let timer
    const observer = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(() => ScrollTrigger.refresh(), 300)
    })
    observer.observe(container)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
      context.revert()
    }
  }, [containerRef, reducedMotion])
}
