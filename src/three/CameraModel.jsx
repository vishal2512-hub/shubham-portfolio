import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const BLACK = { color: '#34343a', metalness: 0.55, roughness: 0.4 }
const SILVER = { color: '#cfcfd4', metalness: 0.9, roughness: 0.3 }

// A DSLR built from simple shapes. The lens points along +z.
// `progress.current.value` goes 0 -> 1 while the About section scrolls past (driven by GSAP).
export default function CameraModel({ progress, reducedMotion }) {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    const group = groupRef.current
    if (reducedMotion) {
      group.rotation.y = 0.5
      return
    }
    // Swing from left to right around the FRONT (lens side) so the lens is always visible
    const targetRotation = -1.1 + progress.current.value * 2.2
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotation, 0.08) // smooth catch-up
    group.position.y = Math.sin(clock.elapsedTime) * 0.06
  })

  return (
    <group ref={groupRef} scale={1.1} rotation={[0.12, 0, 0]}>
      {/* body, top plate, viewfinder hump and grip */}
      <RoundedBox args={[2.6, 1.5, 1.1]} radius={0.12} smoothness={4}>
        <meshStandardMaterial {...BLACK} />
      </RoundedBox>
      <RoundedBox args={[2.6, 0.22, 1.1]} radius={0.06} position={[0, 0.86, 0]}>
        <meshStandardMaterial {...SILVER} />
      </RoundedBox>
      <RoundedBox args={[0.9, 0.42, 0.8]} radius={0.08} position={[0, 1.14, -0.05]}>
        <meshStandardMaterial {...BLACK} />
      </RoundedBox>
      <RoundedBox args={[0.55, 1.4, 0.7]} radius={0.12} position={[-1.1, -0.05, 0.45]}>
        <meshStandardMaterial color="#232327" roughness={0.9} metalness={0.1} />
      </RoundedBox>

      {/* lens: mount ring, barrel, front ring and glass */}
      <group position={[0.1, 0, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.66, 0.66, 0.3, 40]} />
          <meshStandardMaterial {...SILVER} />
        </mesh>
        <mesh position={[0, 0.65, 0]}>
          <cylinderGeometry args={[0.52, 0.56, 0.8, 40]} />
          <meshStandardMaterial {...BLACK} />
        </mesh>
        <mesh position={[0, 1.1, 0]}>
          <cylinderGeometry args={[0.58, 0.58, 0.12, 40]} />
          <meshStandardMaterial {...SILVER} />
        </mesh>
        <mesh position={[0, 1.14, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.06, 40]} />
          <meshPhysicalMaterial color="#1d2c4a" metalness={0.9} roughness={0.05} clearcoat={1} />
        </mesh>
      </group>

      {/* shutter button and mode dial */}
      <mesh position={[0.85, 1.05, 0.1]}>
        <cylinderGeometry args={[0.12, 0.12, 0.14, 24]} />
        <meshStandardMaterial color="#c0392b" roughness={0.4} />
      </mesh>
      <mesh position={[-0.65, 1.05, 0.05]}>
        <cylinderGeometry args={[0.22, 0.22, 0.12, 32]} />
        <meshStandardMaterial {...SILVER} />
      </mesh>
    </group>
  )
}
