import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, Sparkles } from '@react-three/drei'
import CameraModel from './CameraModel'

export default function CameraScene({ progress, profile, active }) {
  const lite = profile.tier === 'lite'

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={lite ? [1, 1.25] : [1, 2]}
      gl={{ antialias: !lite, alpha: true }}
      camera={{ position: [0, 0.3, 7], fov: 35 }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} color="#fff1dc" />
      <directionalLight position={[-4, 1, -3]} intensity={2} color="#e0a458" />

      {/* Local light panels so the metal has something to reflect (no network download) */}
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2.5} position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[-5, 0, 2]} scale={[2, 6, 1]} />
      </Environment>

      <CameraModel progress={progress} reducedMotion={profile.reducedMotion} />

      {!lite && <Sparkles count={30} scale={[7, 5, 5]} size={2.5} speed={profile.reducedMotion ? 0 : 0.25} opacity={0.4} color="#e0a458" />}
    </Canvas>
  )
}
