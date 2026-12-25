import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import PhotoRing from './PhotoRing'

// Moves the camera back on tall (phone) screens so the whole ring fits
function ResponsiveCamera() {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)

  useEffect(() => {
    camera.position.set(0, 1.6, size.width / size.height < 0.9 ? 22 : 11)
    camera.lookAt(0, 0.6, 0)
    camera.updateProjectionMatrix()
  }, [camera, size])

  return null
}

export default function HeroScene({ photos, profile, active }) {
  const lite = profile.tier === 'lite'

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'} // stop rendering when scrolled out of view
      dpr={lite ? [1, 1.25] : [1, 2]}
      gl={{ antialias: !lite, powerPreference: lite ? 'low-power' : 'high-performance' }}
      camera={{ fov: 35, position: [0, 1.6, 11] }}
      style={{ touchAction: 'pan-y' }}
    >
      <fog attach="fog" args={['#0b0b0c', 11, 24]} />
      <ResponsiveCamera />

      {/* Soft lighting: warm key light from the front, cool light from behind */}
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 8]} intensity={1.6} color="#fff1dc" />
      <directionalLight position={[-6, 2, -6]} intensity={0.6} color="#9db4ff" />

      <PhotoRing photos={photos} lite={lite} reducedMotion={profile.reducedMotion} />

      {/* Depth particles: skipped on weaker devices */}
      {!lite && (
        <Sparkles count={70} scale={[18, 9, 12]} size={3} speed={profile.reducedMotion ? 0 : 0.3} opacity={0.5} color="#e0a458" />
      )}
    </Canvas>
  )
}
