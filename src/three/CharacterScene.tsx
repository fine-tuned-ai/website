import { Canvas } from '@react-three/fiber'
import type { MutableRefObject } from 'react'
import { Noise3D } from './Noise3D'
import { LIGHT } from './toon'
import { Tuni3D } from './Tuni3D'
import { usePointerRef } from './usePointer'

/** One character on its own stage: used on the Cast, Safety and 404 pages. */
export default function CharacterScene({
  who,
  active,
  tune,
  caught = false,
  ground = '#E6E2EA',
  rim,
}: {
  who: 'tuni' | 'noise'
  active: boolean
  tune?: MutableRefObject<number>
  caught?: boolean
  ground?: string
  rim?: string
}) {
  const pointer = usePointerRef()
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.1, 7.4], fov: 30 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden
    >
      <ambientLight intensity={LIGHT.ambient} />
      <directionalLight position={[2.5, 6, 5]} intensity={LIGHT.directional} />
      {who === 'tuni' ? (
        <group position={[0, -0.15, 0]}>
          <Tuni3D getTune={() => tune?.current ?? 1} getPointer={() => pointer.current} groundColor={ground} />
        </group>
      ) : (
        <group position={[0, 0.05, 0]}>
          <Noise3D getPointer={() => pointer.current} caught={caught} groundColor={ground} rim={rim} />
        </group>
      )}
    </Canvas>
  )
}
