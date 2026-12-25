import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

const RING_RADIUS = 5
const CARD_HEIGHT = 2.7
const CARD_WIDTH_RATIO = 0.8 // 4:5 portrait photo
const AUTO_SPIN_SPEED = 0.0025
const DRAG_SENSITIVITY = 0.006

// Each photo is a slice of one big cylinder, so the photos curve around the ring.
function RingCard({ texture, index, step, reducedMotion }) {
  const meshRef = useRef()

  const geometry = useMemo(() => {
    const arc = Math.min((CARD_HEIGHT * CARD_WIDTH_RATIO) / RING_RADIUS, step * 0.9)
    // open-ended cylinder slice centred on the +z axis
    return new THREE.CylinderGeometry(RING_RADIUS, RING_RADIUS, CARD_HEIGHT, 20, 1, true, -arc / 2, arc)
  }, [step])

  useEffect(() => () => geometry.dispose(), [geometry])

  // Gentle floating, each card slightly out of sync
  useFrame(({ clock }) => {
    if (reducedMotion || !meshRef.current) return
    meshRef.current.position.y = Math.sin(clock.elapsedTime * 0.8 + index) * 0.08
  })

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[0, index * step, 0]}>
      <meshStandardMaterial map={texture} side={THREE.DoubleSide} roughness={0.85} />
    </mesh>
  )
}

export default function PhotoRing({ photos, lite, reducedMotion }) {
  const tiltRef = useRef() // follows the mouse
  const spinRef = useRef() // rotates with drag
  const spin = useRef({ velocity: 0, dragging: false, lastX: 0 })
  const gl = useThree((state) => state.gl)

  const textures = useTexture(photos.map((photo) => photo.src))
  const step = (Math.PI * 2) / photos.length

  // Crop each photo to fill the 4:5 card (like CSS object-fit: cover) so landscape photos are not stretched
  useLayoutEffect(() => {
    textures.forEach((texture) => {
      const photoRatio = texture.image.width / texture.image.height
      if (photoRatio > CARD_WIDTH_RATIO) {
        texture.repeat.set(CARD_WIDTH_RATIO / photoRatio, 1) // too wide: crop the sides
        texture.offset.set((1 - CARD_WIDTH_RATIO / photoRatio) / 2, 0)
      } else {
        texture.repeat.set(1, photoRatio / CARD_WIDTH_RATIO) // too tall: crop top/bottom
        texture.offset.set(0, (1 - photoRatio / CARD_WIDTH_RATIO) / 2)
      }
    })
  }, [textures])

  // Drag to rotate. Listeners are on the canvas element so the page can still scroll vertically.
  useEffect(() => {
    const element = gl.domElement
    const state = spin.current
    element.style.cursor = 'grab'

    const onDown = (event) => {
      state.dragging = true
      state.lastX = event.clientX
      element.setPointerCapture(event.pointerId)
      element.style.cursor = 'grabbing'
    }
    const onMove = (event) => {
      if (!state.dragging) return
      const deltaX = event.clientX - state.lastX
      state.lastX = event.clientX
      state.velocity = deltaX * DRAG_SENSITIVITY
      spinRef.current.rotation.y += state.velocity
    }
    const onUp = () => {
      state.dragging = false
      element.style.cursor = 'grab'
    }

    element.addEventListener('pointerdown', onDown)
    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerup', onUp)
    element.addEventListener('pointercancel', onUp)
    return () => {
      element.removeEventListener('pointerdown', onDown)
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerup', onUp)
      element.removeEventListener('pointercancel', onUp)
    }
  }, [gl])

  useFrame((frameState) => {
    const state = spin.current

    if (!state.dragging) {
      // Inertia after a drag, then a slow idle spin (not for reduced motion)
      spinRef.current.rotation.y += state.velocity + (reducedMotion ? 0 : AUTO_SPIN_SPEED)
      state.velocity = reducedMotion ? 0 : state.velocity * 0.95
    }

    // Slight mouse follow, only on full-quality desktop
    if (!lite && !reducedMotion) {
      const { pointer } = frameState
      tiltRef.current.rotation.x = THREE.MathUtils.lerp(tiltRef.current.rotation.x, -pointer.y * 0.12, 0.05)
      tiltRef.current.position.x = THREE.MathUtils.lerp(tiltRef.current.position.x, pointer.x * 0.5, 0.05)
    }
  })

  return (
    <group ref={tiltRef} position={[0, 1, 0]}>
      <group ref={spinRef}>
        {textures.map((texture, index) => (
          <RingCard key={photos[index].id} texture={texture} index={index} step={step} reducedMotion={reducedMotion} />
        ))}
      </group>
    </group>
  )
}
