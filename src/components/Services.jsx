import { services } from '../data'
import SectionHeading from './SectionHeading'
import CountUp from './CountUp'

export default function Services({ profile }) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow={services.eyebrow} title={services.title} />
      <div className="grid gap-6 md:grid-cols-3">
        {services.items.map((item, index) => (
          <article
            key={item.title}
            data-reveal
            data-reveal-delay={index * 0.12}
            className="group rounded-2xl border border-cream/10 bg-panel p-8 transition-colors hover:border-gold/60"
          >
            {/* The lift-on-hover is on an inner div so GSAP (which moves the <article>) is not disturbed */}
            <div className="transition-transform duration-300 group-hover:-translate-y-2">
              <h3 className="font-display text-3xl">{item.title}</h3>
              <p className="mt-3 text-cream/70">{item.description}</p>
              <p className="mt-8 text-sm text-cream/50">From</p>
              <p className="font-display text-3xl text-gold">
                <CountUp value={item.price} reducedMotion={profile.reducedMotion} />
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
