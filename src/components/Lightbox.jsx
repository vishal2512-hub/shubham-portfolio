import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Click the photo to zoom in; move the mouse to look around; click again to zoom out.
// It is rendered with key={photo.id}, so zoom resets whenever the photo changes.
function ZoomableImage({ photo }) {
  const [zoomPoint, setZoomPoint] = useState(null) // {x, y} in percent while zoomed, else null

  const pointInside = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    return {
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    }
  }

  return (
    <div
      className={`overflow-hidden rounded-lg ${zoomPoint ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
      onClick={(event) => setZoomPoint(zoomPoint ? null : pointInside(event))}
      onPointerMove={(event) => zoomPoint && setZoomPoint(pointInside(event))}
    >
      <motion.img
        src={photo.src}
        alt={`${photo.title} (${photo.category})`}
        animate={{ scale: zoomPoint ? 2.2 : 1 }}
        transition={{ duration: 0.35 }}
        style={{ transformOrigin: zoomPoint ? `${zoomPoint.x}% ${zoomPoint.y}%` : '50% 50%' }}
        className="h-[72vh] w-auto max-w-full object-contain"
      />
    </div>
  )
}

// Full-screen viewer. Keyboard: Esc closes, left/right arrows change photo.
export default function Lightbox({ photos, index, onClose, onChange }) {
  const closeButtonRef = useRef(null)
  const photo = photos[index]

  const showPrevious = () => onChange((index - 1 + photos.length) % photos.length)
  const showNext = () => onChange((index + 1) % photos.length)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  useEffect(() => {
    document.body.style.overflow = 'hidden' // stop the page scrolling behind the lightbox
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        ref={closeButtonRef}
        onClick={onClose}
        className="absolute right-5 top-5 rounded-full border border-cream/30 px-4 py-2 text-sm hover:border-gold"
      >
        Close
      </button>

      <button
        onClick={(event) => { event.stopPropagation(); showPrevious() }}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-cream/30 px-4 py-3 hover:border-gold"
        aria-label="Previous photo"
      >
        ‹
      </button>
      <button
        onClick={(event) => { event.stopPropagation(); showNext() }}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-cream/30 px-4 py-3 hover:border-gold"
        aria-label="Next photo"
      >
        ›
      </button>

      <AnimatePresence mode="wait">
        <motion.figure
          key={photo.id}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.25 }}
          className="max-h-full max-w-4xl"
          onClick={(event) => event.stopPropagation()}
        >
          <ZoomableImage photo={photo} />
          <figcaption className="mt-3 text-center">
            <span className="font-display text-xl">{photo.title}</span>
            <span className="ml-3 text-xs uppercase tracking-widest text-gold">{photo.category}</span>
            <span className="ml-3 text-xs text-cream/40">Click photo to zoom</span>
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>
  )
}
