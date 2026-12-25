import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { galleryFilters, photos } from '../data'
import SectionHeading from './SectionHeading'
import GalleryCard from './GalleryCard'
import Lightbox from './Lightbox'

export default function Gallery({ profile }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [openIndex, setOpenIndex] = useState(null) // index inside visiblePhotos, or null

  // A filter with no photos yet (e.g. Events) is hidden instead of showing an empty grid
  const availableFilters = galleryFilters.filter(
    (filter) => filter === 'All' || photos.some((photo) => photo.category === filter),
  )
  const visiblePhotos = activeFilter === 'All' ? photos : photos.filter((photo) => photo.category === activeFilter)
  // Tilt needs a real mouse; phones and reduced-motion users get a flat card
  const tiltEnabled = !profile.isMobile && !profile.reducedMotion

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="Work" title="Selected photographs" />

      <div data-reveal className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
        {availableFilters.map((filter) => (
          <motion.button
            key={filter}
            whileTap={{ scale: 0.94 }}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
            className="relative rounded-full px-5 py-2 text-sm"
          >
            {activeFilter === filter && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-gold" />
            )}
            <span className={`relative ${activeFilter === filter ? 'text-ink' : 'text-cream/70'}`}>{filter}</span>
          </motion.button>
        ))}
      </div>

      <ul className="gallery-grid grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        <AnimatePresence mode="popLayout">
          {visiblePhotos.map((photo, index) => (
            <GalleryCard key={photo.id} photo={photo} tiltEnabled={tiltEnabled} onOpen={() => setOpenIndex(index)} />
          ))}
        </AnimatePresence>
      </ul>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox photos={visiblePhotos} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
