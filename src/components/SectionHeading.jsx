// data-reveal => GSAP fades this wrapper in on scroll (see useReveal)
// data-line   => GSAP draws the gold line under the title
export default function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-12">
      <div data-reveal>
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
        <h2 className="font-display text-4xl md:text-5xl">{title}</h2>
      </div>
      <span data-line className="mt-5 block h-px w-24 bg-gold" />
    </div>
  )
}
