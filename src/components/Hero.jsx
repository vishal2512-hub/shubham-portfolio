import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '../lib/gsap'
import { hero, ownerPhotos } from '../data'
import Button from './Button'

// Where each floating card sits around the portrait (Tailwind classes)
const cardPositions = [
  '-left-14 bottom-16 h-36 w-28 -rotate-6 lg:-left-24 lg:h-44 lg:w-32',
  '-right-10 top-24 h-32 w-24 rotate-6 lg:-right-20 lg:h-40 lg:w-28',
  '-right-6 bottom-6 h-28 w-24 -rotate-3 lg:-right-16 lg:h-36 lg:w-28',
]

export default function Hero({ profile }) {
  const sectionRef = useRef(null)

  // GSAP: letter-by-letter title reveal, then tagline, buttons and the portrait frame.
  // It animates letters and wrapper divs only. Framer elements inside are never targeted.
  useLayoutEffect(() => {
    if (profile.reducedMotion) return
    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero-letter', { yPercent: 110, duration: 1.1, stagger: 0.04 })
        .from('.hero-tagline', { y: 24, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero-buttons', { y: 24, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero-portrait', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'power3.inOut' }, 0.2)
        .from('.hero-card', { scale: 0, opacity: 0, duration: 0.9, stagger: 0.2, ease: 'back.out(1.7)' }, 1.0)
        .from('.hero-frame-line', { scale: 0.85, opacity: 0, duration: 1.2 }, 0.6)
    }, sectionRef)

    // Scrolling away: the content drifts up and fades (scrubbed to the scroll bar).
    // Targets the outer wrapper only, so it never touches the intro animation above.
    const scrollContext = gsap.context(() => {
      gsap.to('.hero-content', {
        yPercent: -12,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, sectionRef)

    return () => {
      context.revert()
      scrollContext.revert()
    }
  }, [profile.reducedMotion])

  return (
    <section id="top" ref={sectionRef} className="relative min-h-screen overflow-hidden">
      {/* soft golden glow behind the portrait */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(224,164,88,0.22),transparent_60%)]" />

      <div className="hero-content mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-6 pb-16 pt-28 md:grid-cols-2">
        {/* Left: name, tagline, buttons */}
        <div className="order-2 md:order-1">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">{hero.eyebrow}</p>
          <h1 className="font-display text-5xl leading-none sm:text-6xl lg:text-8xl" aria-label={hero.title}>
            {hero.title.split(' ').map((word, wordIndex) => (
              <span key={wordIndex} aria-hidden="true" className="block overflow-hidden pb-2">
                {word.split('').map((letter, letterIndex) => (
                  <span key={letterIndex} className="hero-letter inline-block">
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-tagline mt-5 max-w-md text-lg text-cream/70">{hero.tagline}</p>
          <div className="hero-buttons mt-8 flex flex-wrap gap-4">
            <Button href={hero.primaryButton.href}>{hero.primaryButton.label}</Button>
            <Button href={hero.secondaryButton.href} variant="outline">
              {hero.secondaryButton.label}
            </Button>
          </div>
        </div>

        {/* Right: Shubham's portrait in an arch frame */}
        <div className="order-1 flex justify-center md:order-2">
          <div className="relative w-64 sm:w-72 lg:w-96">
            {/* offset gold outline (GSAP) */}
            <div className="hero-frame-line absolute -right-4 -top-4 h-full w-full rounded-t-full border border-gold/60" />
            {/* clip-reveal wrapper (GSAP) */}
            <div className="hero-portrait relative overflow-hidden rounded-t-full bg-panel">
              {/* slow floating movement (Framer Motion, separate element from the GSAP wrapper) */}
              <motion.img
                src={hero.portrait}
                alt={hero.portraitAlt}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="aspect-[3/4.2] w-full scale-110 object-cover object-top"
              />
            </div>

            {/* Small cards of Shubham floating around the portrait. GSAP pops in the wrapper, Framer floats the image. */}
            {hero.floatingPhotos.map((photoIndex, position) => (
              <div key={photoIndex} className={`hero-card absolute hidden sm:block ${cardPositions[position]}`}>
                <motion.img
                  src={ownerPhotos[photoIndex].src}
                  alt={ownerPhotos[photoIndex].alt}
                  animate={{ y: [0, position % 2 ? 12 : -12, 0] }}
                  transition={{ duration: 4 + position, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-full rounded-xl border-2 border-ink object-cover object-top shadow-2xl"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Framer Motion: bouncing scroll hint */}
      <motion.a
        href="#showreel"
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-cream/50 md:flex"
      >
        Scroll
        <span className="h-10 w-px bg-gold" />
      </motion.a>
    </section>
  )
}
