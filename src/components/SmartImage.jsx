import { useEffect, useRef, useState } from 'react'

// <img> that starts blurred and sharpens when it has loaded (styles: .smart-img in index.css).
export default function SmartImage({ className = '', alt, ...props }) {
  const imageRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  // A cached image can finish loading before React attaches onLoad, so check once on mount
  useEffect(() => {
    if (imageRef.current?.complete) setLoaded(true)
  }, [])

  return (
    <img
      ref={imageRef}
      alt={alt}
      data-loaded={loaded}
      onLoad={() => setLoaded(true)}
      className={`smart-img ${className}`}
      {...props}
    />
  )
}
