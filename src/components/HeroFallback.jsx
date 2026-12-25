// 2D version of the hero photos. Used when WebGL is missing, while the 3D scene loads, or if it crashes.
export default function HeroFallback({ photos }) {
  return (
    <div className="absolute inset-x-0 top-24 flex justify-center gap-3 overflow-hidden px-4 md:top-28">
      {photos.slice(0, 5).map((photo, index) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.title}
          loading="lazy"
          decoding="async"
          style={{ transform: `rotate(${(index - 2) * 3}deg) translateY(${Math.abs(index - 2) * 12}px)` }}
          className="h-44 w-32 shrink-0 rounded-lg object-cover shadow-xl md:h-72 md:w-56"
        />
      ))}
    </div>
  )
}
