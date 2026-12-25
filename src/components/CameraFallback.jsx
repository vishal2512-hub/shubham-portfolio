// Flat camera drawing shown instead of the 3D camera (no WebGL / still loading / crashed)
export default function CameraFallback() {
  return (
    <div className="flex h-full items-center justify-center">
      <svg viewBox="0 0 120 90" className="w-2/3 max-w-xs text-cream/80" role="img" aria-label="Camera illustration">
        <rect x="8" y="22" width="104" height="60" rx="8" fill="#1a1a1c" stroke="currentColor" strokeWidth="2" />
        <rect x="40" y="10" width="40" height="14" rx="4" fill="#1a1a1c" stroke="currentColor" strokeWidth="2" />
        <circle cx="60" cy="52" r="22" fill="#1d2c4a" stroke="currentColor" strokeWidth="3" />
        <circle cx="60" cy="52" r="12" fill="none" stroke="#6b7fb0" strokeWidth="2" />
        <circle cx="98" cy="32" r="4" fill="#c0392b" />
      </svg>
    </div>
  )
}
