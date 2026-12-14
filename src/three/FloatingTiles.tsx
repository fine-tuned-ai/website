import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { toonRamp } from './toon'

export type Tile = { pos: [number, number, number]; size: number; color: string; depth: string; speed?: number }

/** Chunky raised season tiles drifting in the background, each with its solid depth. */
export function FloatingTiles({ tiles, getPointer }: { tiles: Tile[]; getPointer?: () => { x: number; y: number } }) {
  const group = useRef<THREE.Group>(null)
  const refs = useRef<(THREE.Group | null)[]>([])
  const ramp = toonRamp()
  const mats = useMemo(
    () =>
      tiles.map((t) => ({
        face: new THREE.MeshToonMaterial({ color: t.color, gradientMap: ramp }),
        depth: new THREE.MeshBasicMaterial({ color: t.depth }),
      })),
    [tiles, ramp],
  )

  useFrame((state, dt) => {
    const time = state.clock.elapsedTime
    const p = getPointer?.() ?? { x: 0, y: 0 }
    if (group.current) {
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, p.x * 0.25, 3, dt)
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, p.y * 0.15, 3, dt)
    }
    refs.current.forEach((g, i) => {
      if (!g) return
      const s = tiles[i].speed ?? 1
      g.position.y = tiles[i].pos[1] + Math.sin(time * 0.9 * s + i * 1.7) * 0.14
      g.rotation.x = Math.sin(time * 0.5 * s + i) * 0.22
      g.rotation.y = Math.cos(time * 0.4 * s + i * 2) * 0.3
    })
  })

  return (
    <group ref={group}>
      {tiles.map((t, i) => (
        <group key={i} ref={(el) => (refs.current[i] = el)} position={t.pos}>
          <RoundedBox args={[t.size, t.size, t.size * 0.32]} radius={t.size * 0.2} smoothness={4} material={mats[i].depth} position={[0, -t.size * 0.12, -0.02]} />
          <RoundedBox args={[t.size, t.size, t.size * 0.32]} radius={t.size * 0.2} smoothness={4} material={mats[i].face} />
        </group>
      ))}
    </group>
  )
}
