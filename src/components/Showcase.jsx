import { lazy, Suspense, useRef } from 'react'
import { useInView } from '../hooks/useInView'
import { photos, showcase } from '../data'
import SectionHeading from './SectionHeading'
import HeroFallback from './HeroFallback'
import SceneBoundary from './SceneBoundary'

// The 3D scene (and three.js) is only downloaded when this section is near the screen
const PhotoRingScene = lazy(() => import('../three/HeroScene'))

export default function Showcase({ profile }) {
  const boxRef = useRef(null)
  const nearScreen = useInView(boxRef, '300px')
  const onScreen = useInView(boxRef)

  const fallback = (
    <div className="relative h-full">
      <HeroFallback photos={photos} />
    </div>
  )
  const canShow3D = profile.tier !== 'none' && nearScreen

  return (
    <section id="showreel" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} />
      </div>

      <div ref={boxRef} className="relative h-[65vh] min-h-[420px]">
        {canShow3D ? (
          <SceneBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <PhotoRingScene photos={photos} profile={profile} active={onScreen} />
            </Suspense>
          </SceneBoundary>
        ) : (
          fallback
        )}
        {profile.tier !== 'none' && (
          <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-xs uppercase tracking-[0.3em] text-cream/40">
            ← {showcase.hint} →
          </p>
        )}
      </div>
    </section>
  )
}
