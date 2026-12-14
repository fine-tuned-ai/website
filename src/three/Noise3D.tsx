import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { C, toonRamp } from './toon'

/** Merge a core sphere with cone spikes pointing out from an icosahedron's vertices. */
function spikyGeometry() {
  const ico = new THREE.IcosahedronGeometry(1, 1)
  const pos = ico.getAttribute('position')
  const seen = new Set<string>()
  const dirs: THREE.Vector3[] = []
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i).normalize()
    const k = `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`
    if (!seen.has(k)) {
      seen.add(k)
      dirs.push(v)
    }
  }
  ico.dispose()
  return dirs
}

/**
 * Noise in 3D: a spiky navy ball with slit eyes and a smirk. Sneaks around,
 * never scary. `caught` makes it jump and widen its eyes.
 */
export function Noise3D({ getPointer, caught = false, groundColor = '#E6E2EA', rim = C.night }: { getPointer?: () => { x: number; y: number }; caught?: boolean; groundColor?: string; rim?: string }) {
  const root = useRef<THREE.Group>(null)
  const ball = useRef<THREE.Group>(null)
  const pupils = useRef<THREE.Group>(null)
  const ramp = toonRamp()

  const dirs = useMemo(() => spikyGeometry(), [])
  const m = useMemo(
    () => ({
      navy: new THREE.MeshToonMaterial({ color: '#2A2752', gradientMap: ramp }),
      white: new THREE.MeshBasicMaterial({ color: '#FFFFFF' }),
      pupil: new THREE.MeshBasicMaterial({ color: C.night }),
      legs: new THREE.MeshBasicMaterial({ color: C.night }),
      ground: new THREE.MeshBasicMaterial({ color: groundColor }),
      scribble: new THREE.MeshBasicMaterial({ color: '#5D5A78' }),
      hull: new THREE.MeshBasicMaterial({ color: rim, side: THREE.BackSide }),
    }),
    [ramp, groundColor, rim],
  )
  const g = useMemo(
    () => ({
      core: new THREE.SphereGeometry(0.78, 32, 24),
      spike: new THREE.ConeGeometry(0.2, 0.42, 10),
      slit: new THREE.CapsuleGeometry(0.075, 0.2, 6, 12),
      pupil: new THREE.SphereGeometry(0.05, 12, 10),
      smirk: new THREE.TorusGeometry(0.24, 0.032, 8, 28, Math.PI * 0.7),
      leg: new THREE.CylinderGeometry(0.028, 0.028, 0.6, 8),
      foot: new THREE.CapsuleGeometry(0.03, 0.12, 4, 8),
    }),
    [],
  )
  useEffect(
    () => () => {
      Object.values(m).forEach((x) => x.dispose())
      Object.values(g).forEach((x) => x.dispose())
    },
    [m, g],
  )

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const p = getPointer?.() ?? { x: 0, y: 0 }
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, p.x * 0.5, 4, dt)
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -p.y * 0.18, 4, dt)
    }
    if (ball.current) {
      // sneaky sway, or a startled hop when caught
      ball.current.position.y = caught ? Math.abs(Math.sin(t * 7)) * 0.18 : Math.sin(t * 1.4) * 0.05
      ball.current.rotation.z = caught ? 0 : Math.sin(t * 0.9) * 0.08
      ball.current.rotation.y += dt * 0.15
    }
    if (pupils.current) pupils.current.position.x = THREE.MathUtils.damp(pupils.current.position.x, p.x * 0.05, 6, dt)
  })

  return (
    <group ref={root}>
      <mesh position={[0, -1.3, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.4, 1]} material={m.ground}>
        <circleGeometry args={[0.85, 40]} />
      </mesh>
      {/* legs */}
      {[-0.22, 0.22].map((x) => (
        <group key={x} position={[x, -0.95, 0]}>
          <mesh geometry={g.leg} material={m.legs} rotation={[0, 0, x > 0 ? -0.08 : 0.08]} />
          <mesh geometry={g.foot} material={m.legs} position={[x > 0 ? 0.08 : -0.08, -0.3, 0]} rotation={[0, 0, Math.PI / 2]} />
        </group>
      ))}
      <group ref={ball}>
        <group>
          <mesh geometry={g.core} material={m.navy} />
          <mesh geometry={g.core} material={m.hull} scale={1.05} />
          {dirs.map((d, i) => {
            const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d)
            const len = 0.86 + (i % 3) * 0.04
            return <mesh key={i} geometry={g.spike} material={m.navy} position={d.clone().multiplyScalar(len)} quaternion={q} />
          })}
        </group>
      </group>
      {/* face stays toward the viewer */}
      <group position={[0, 0.05, 0.86]}>
        {caught ? (
          <>
            {[-0.22, 0.22].map((x) => (
              <mesh key={x} position={[x, 0.08, 0]} material={m.white}>
                <circleGeometry args={[0.13, 24]} />
              </mesh>
            ))}
            <group ref={pupils}>
              {[-0.22, 0.22].map((x) => (
                <mesh key={x} geometry={g.pupil} material={m.pupil} position={[x, 0.08, 0.03]} />
              ))}
            </group>
          </>
        ) : (
          <>
            {[-0.22, 0.22].map((x) => (
              <mesh key={x} geometry={g.slit} material={m.white} position={[x, 0.08, 0]} rotation={[0, 0, Math.PI / 2]} />
            ))}
            <group ref={pupils}>
              {[-0.18, 0.26].map((x) => (
                <mesh key={x} geometry={g.pupil} material={m.pupil} position={[x, 0.08, 0.06]} />
              ))}
            </group>
            <mesh geometry={g.smirk} material={m.white} position={[0.02, -0.12, 0]} rotation={[0, 0, Math.PI * 1.12]} />
          </>
        )}
      </group>
    </group>
  )
}
