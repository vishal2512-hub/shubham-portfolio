import { useEffect, useState } from 'react'

// tier "full": all 3D effects. "lite": fewer effects (phones, weak devices).
// "none": no WebGL, so we show the 2D fallback.

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext() // free the test context
    return true
  } catch {
    return false
  }
}

function readProfile() {
  const isMobile = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // deviceMemory only exists in Chromium; when missing we assume the device is fine
  const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4 || (navigator.deviceMemory ?? 8) <= 4

  let tier = 'full'
  if (!hasWebGL()) tier = 'none'
  else if (isMobile || lowPower) tier = 'lite'

  return { tier, isMobile, reducedMotion }
}

export function useDeviceProfile() {
  const [profile, setProfile] = useState(readProfile)

  // The reduced-motion setting can change while the page is open
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setProfile((old) => ({ ...old, reducedMotion: query.matches }))
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return profile
}
