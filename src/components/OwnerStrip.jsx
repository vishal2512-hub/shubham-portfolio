import { ownerPhotos } from '../data'
import SmartImage from './SmartImage'

// Endless strip of Shubham's photos (CSS animation, see index.css). Pauses on hover.
// The list is rendered twice for a seamless loop; the second copy is hidden from screen readers.
export default function OwnerStrip() {
  const copies = [0, 1]
  return (
    <div className="marquee overflow-hidden py-10">
      <div className="marquee-track flex w-max gap-5" style={{ animationDuration: '50s' }}>
        {copies.map((copy) =>
          ownerPhotos.map((photo, index) => (
            <SmartImage
              key={`${copy}-${photo.src}`}
              src={photo.src}
              alt={copy === 0 ? photo.alt : ''}
              aria-hidden={copy === 1}
              loading="lazy"
              decoding="async"
              className={`h-64 w-48 shrink-0 rounded-2xl object-cover object-top md:h-80 md:w-60 ${index % 2 ? 'mt-8' : ''}`}
            />
          )),
        )}
      </div>
    </div>
  )
}
