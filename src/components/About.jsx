import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useInView } from '../hooks/useInView'
import { about, site } from '../data'
import SectionHeading from './SectionHeading'
import CameraFallback from './CameraFallback'
import SceneBoundary from './SceneBoundary'

const CameraScene = lazy(() => import('../three/CameraScene'))

export default function About({ profile }) {
  const sectionRef = useRef(null)
  const sceneBoxRef = useRef(null)
  const cameraProgress = useRef({ value: 0 }) // GSAP animates this plain object; the 3D camera reads it

  // Load the 3D scene shortly before it scrolls into view, and pause it when it leaves
  const nearScreen = useInView(sceneBoxRef, '300px')
  const onScreen = useInView(sceneBoxRef)

  // GSAP (scrubbed to scroll): the intro words light up, and the 3D camera swings around
  useLayoutEffect(() => {
    if (profile.reducedMotion) return
    const context = gsap.context(() => {
      // Each word of the intro text lights up while you scroll
      gsap.from('.about-word', {
        opacity: 0.15,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: '.about-text', start: 'top 80%', end: 'bottom 55%', scrub: true },
      })
      gsap.to(cameraProgress.current, {
        value: 1,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, sectionRef)
    return () => context.revert()
  }, [profile.reducedMotion, profile.tier])

  const fallback = <CameraFallback />
  const canShow3D = profile.tier !== 'none' && nearScreen

  return (
    <section id="about" ref={sectionRef} className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 md:grid-cols-2">
      <div>
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />
        <p className="about-text max-w-md text-lg leading-relaxed text-cream/80">
          {about.text.split(' ').map((word, index) => (
            <span key={index} className="about-word inline-block">
              {word}&nbsp;
            </span>
          ))}
        </p>
        <div data-reveal className="mt-8 flex items-center gap-4">
          <img
            src={about.image}
            alt={about.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-20 w-20 rounded-full border-2 border-gold/60 object-cover"
          />
          <div>
            <p className="font-display text-xl">{site.name}</p>
            <p className="text-sm text-cream/50">Photographer</p>
          </div>
        </div>
      </div>

      <div ref={sceneBoxRef} className="h-[360px] md:h-[460px]">
        {canShow3D ? (
          <SceneBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <CameraScene progress={cameraProgress} profile={profile} active={onScreen} />
            </Suspense>
          </SceneBoundary>
        ) : (
          fallback
        )}
      </div>
    </section>
  )
}
