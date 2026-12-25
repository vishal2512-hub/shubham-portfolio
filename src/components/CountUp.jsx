import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

// Counts a price up from 0 when it scrolls into view. Pass the final text, e.g. "₹35,000".
// GSAP writes the number straight into this <span>; nothing else animates it.
export default function CountUp({ value, reducedMotion }) {
  const spanRef = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion) return
    const prefix = value.replace(/[0-9,]/g, '') // e.g. "₹"
    const target = Number(value.replace(/[^0-9]/g, ''))
    const counter = { amount: 0 }

    const context = gsap.context(() => {
      gsap.to(counter, {
        amount: target,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: spanRef.current, start: 'top 90%', once: true },
        onUpdate: () => {
          spanRef.current.textContent = prefix + Math.round(counter.amount).toLocaleString('en-IN')
        },
      })
    })
    spanRef.current.textContent = prefix + '0'
    return () => context.revert()
  }, [value, reducedMotion])

  return <span ref={spanRef}>{value}</span>
}
