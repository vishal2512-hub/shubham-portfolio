import { process } from '../data'
import SectionHeading from './SectionHeading'

export default function Process() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow={process.eyebrow} title={process.title} />
      <ol className="grid gap-8 md:grid-cols-4">
        {process.steps.map((step, index) => (
          <li key={step.title}>
            {/* Each step's line draws itself, one after another (GSAP, see useReveal) */}
            <span data-line className="block h-px bg-gold/60" />
            <div data-reveal data-reveal-delay={index * 0.12} className="pt-6">
              <span className="font-display text-5xl text-gold/80">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 font-display text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm text-cream/60">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
