import { marqueeWords } from '../data'

// The word list is rendered twice so the loop (-50%) is seamless.
export default function Marquee() {
  const words = [...marqueeWords, ...marqueeWords]
  return (
    <div className="overflow-hidden border-y border-cream/10 py-5" aria-hidden="true">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-3xl text-cream/25 md:text-5xl">
        {words.map((word, index) => (
          <span key={index} className="flex items-center gap-10">
            {word}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
