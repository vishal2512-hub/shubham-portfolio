import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import SmartImage from './SmartImage'

// Outer <motion.li> = enter/exit/layout animation when filtering.
// Inner <motion.button> = 3D tilt on hover. Two different elements, so nothing fights.
// `ref` is passed through so AnimatePresence (popLayout mode) can measure this card.
export default function GalleryCard({ photo, tiltEnabled, onOpen, ref }) {
  const mouseX = useMotionValue(0) // -0.5 .. 0.5 across the card
  const mouseY = useMotionValue(0)
  const spring = { stiffness: 200, damping: 20 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), spring)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), spring)

  const handleMove = (event) => {
    if (!tiltEnabled) return
    const box = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - box.left) / box.width - 0.5)
    mouseY.set((event.clientY - box.top) / box.height - 0.5)
  }
  const resetTilt = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35 }}
      style={{ perspective: 900 }}
    >
      <motion.button
        type="button"
        onClick={onOpen}
        onPointerMove={handleMove}
        onPointerLeave={resetTilt}
        style={tiltEnabled ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        whileTap={{ scale: 0.98 }}
        className="group relative block w-full overflow-hidden rounded-xl bg-panel text-left shadow-lg shadow-black/40"
        aria-label={`Open ${photo.title}`}
      >
        <SmartImage
          src={photo.src}
          alt={`${photo.title} (${photo.category})`}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full object-cover group-hover:scale-110"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 [transform:translateZ(40px)]">
          <p className="font-display text-lg">{photo.title}</p>
          <p className="text-xs uppercase tracking-widest text-gold">{photo.category}</p>
        </div>
      </motion.button>
    </motion.li>
  )
}
