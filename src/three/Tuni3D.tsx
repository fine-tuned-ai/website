import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { wavePoints } from '../lib/wave'
import { C, toonRamp } from './toon'

type Props = {
  /** 0 untrained … 1 tuned; read every frame */
  getTune: () => number
  /** pointer in -1..1, read every frame */
  getPointer?: () => { x: number; y: number }
  groundColor?: string
  outline?: string
}

const tube = (pts: [number, number, number][], r: number) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 24, r, 10, false)

/**
 * Tuni in 3D: orange rounded body with a navy outline, solid eyes, wave antenna
 * that smooths out as Tuni gets tuned. Looks at the pointer, waves, blinks.
 */
export function Tuni3D({ getTune, getPointer, groundColor = '#E6E2EA', outline = C.night }: Props) {
  const root = useRef<THREE.Group>(null)
  const body = useRef<THREE.Group>(null)
  const arm = useRef<THREE.Group>(null)
  const eyes = useRef<THREE.Group>(null)
  const antenna = useRef<THREE.Mesh>(null)
  const antDot = useRef<THREE.Group>(null)
  const smile = useRef<THREE.Mesh>(null)
  const happy = useRef<THREE.Group>(null)
  const badge = useRef<THREE.Group>(null)
  const lastTune = useRef(-1)

  const ramp = toonRamp()
  const m = useMemo(
    () => ({
      orange: new THREE.MeshToonMaterial({ color: C.orange, gradientMap: ramp }),
      navy: new THREE.MeshBasicMaterial({ color: C.night }),
      green: new THREE.MeshToonMaterial({ color: '#2CCB8A', gradientMap: ramp }),
      ground: new THREE.MeshBasicMaterial({ color: groundColor }),
      hull: new THREE.MeshBasicMaterial({ color: outline, side: THREE.BackSide }),
    }),
    [ramp, groundColor, outline],
  )

  const geo = useMemo(
    () => ({
      armL: tube(
        [
          [0.05, 0, 0],
          [-0.3, 0.08, 0],
          [-0.46, 0.44, 0],
        ],
        0.055,
      ),
      armR: tube(
        [
          [-0.05, 0, 0],
          [0.32, -0.06, 0],
          [0.4, -0.44, 0],
        ],
        0.055,
      ),
      stem: new THREE.CylinderGeometry(0.035, 0.035, 0.34, 10),
      eye: new THREE.CapsuleGeometry(0.062, 0.09, 6, 12),
      smile: new THREE.TorusGeometry(0.15, 0.032, 10, 32, Math.PI * 0.9),
      happyEye: new THREE.TorusGeometry(0.075, 0.03, 8, 20, Math.PI),
      dot: new THREE.SphereGeometry(0.085, 20, 16),
      check: tube(
        [
          [-0.1, 0, 0],
          [-0.03, -0.07, 0],
          [0.11, 0.09, 0],
        ],
        0.028,
      ),
    }),
    [],
  )

  useEffect(
    () => () => {
      Object.values(m).forEach((x) => x.dispose())
      Object.values(geo).forEach((x) => x.dispose())
      antenna.current?.geometry.dispose()
    },
    [m, geo],
  )

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const tune = getTune()
    const p = getPointer?.() ?? { x: 0, y: 0 }

    // look at the pointer, bob gently
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, p.x * 0.55, 5, dt)
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -p.y * 0.22, 5, dt)
    }
    if (body.current) body.current.position.y = Math.sin(t * 1.8) * 0.05
    // wave hello every few seconds
    if (arm.current) {
      const w = (t % 5) / 5
      arm.current.rotation.z = w < 0.3 ? Math.sin(w * Math.PI * 10) * 0.35 : THREE.MathUtils.damp(arm.current.rotation.z, 0, 6, dt)
    }
    // blink
    if (eyes.current) {
      const b = t % 4.2
      eyes.current.scale.y = b > 3.95 && b < 4.1 ? 0.12 : 1
    }

    // expressions: tuned enough → "Got it!"
    const gotIt = tune > 0.92
    if (eyes.current) eyes.current.visible = !gotIt
    if (happy.current) happy.current.visible = gotIt
    if (badge.current) {
      const target = gotIt ? 1 : 0
      const s = THREE.MathUtils.damp(badge.current.scale.x, target, 9, dt)
      badge.current.scale.setScalar(s)
      badge.current.rotation.z = Math.sin(t * 3) * 0.08
    }
    if (smile.current) {
      const s = THREE.MathUtils.lerp(0.7, 1.15, tune)
      smile.current.scale.set(s, s, 1)
    }

    // antenna smooths as tune rises
    if (Math.abs(tune - lastTune.current) > 0.006 && antenna.current) {
      lastTune.current = tune
      const pts = wavePoints(1 - tune, 60).map(([x, y]) => new THREE.Vector3((x - 0.5) * 1.05, y * 0.2, 0))
      const curve = new THREE.CatmullRomCurve3(pts)
      antenna.current.geometry.dispose()
      antenna.current.geometry = new THREE.TubeGeometry(curve, 120, 0.034, 8, false)
      antDot.current?.position.copy(curve.getPoint(1))
    }
  })

  return (
    <group ref={root}>
      {/* flat ground shadow */}
      <mesh position={[0, -1.32, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.42, 1]} material={m.ground}>
        <circleGeometry args={[0.95, 48]} />
      </mesh>

      <group ref={body}>
        {/* legs */}
        {[-0.3, 0.3].map((x) => (
          <RoundedBox key={x} args={[0.3, 0.5, 0.32]} radius={0.12} smoothness={4} position={[x, -0.98, 0]} material={m.navy} />
        ))}

        {/* body */}
        <RoundedBox args={[1.7, 1.6, 1.25]} radius={0.42} smoothness={6} material={m.orange} />
        {/* navy outline: inverted hull */}
        <RoundedBox args={[1.79, 1.69, 1.34]} radius={0.465} smoothness={6} material={m.hull} />

        {/* eyes */}
        <group ref={eyes} position={[0, 0.08, 0.63]}>
          <mesh geometry={geo.eye} material={m.navy} position={[-0.29, 0, 0]} />
          <mesh geometry={geo.eye} material={m.navy} position={[0.29, 0, 0]} />
        </group>
        {/* happy closed eyes for "Got it!" */}
        <group ref={happy} position={[0, 0.06, 0.63]} visible={false}>
          <mesh geometry={geo.happyEye} material={m.navy} position={[-0.29, 0, 0]} />
          <mesh geometry={geo.happyEye} material={m.navy} position={[0.29, 0, 0]} />
        </group>
        {/* smile */}
        <mesh ref={smile} geometry={geo.smile} material={m.navy} position={[0, -0.16, 0.63]} rotation={[0, 0, Math.PI * 1.05]} />

        {/* arms */}
        <group ref={arm} position={[-0.78, 0.02, 0]}>
          <mesh geometry={geo.armL} material={m.navy} />
        </group>
        <group position={[0.78, -0.06, 0]}>
          <mesh geometry={geo.armR} material={m.navy} />
        </group>

        {/* antenna */}
        <mesh geometry={geo.stem} material={m.navy} position={[0, 0.96, 0]} />
        <group position={[0.02, 1.3, 0]}>
          <mesh ref={antenna} material={m.navy} />
          <group ref={antDot}>
            <mesh geometry={geo.dot} material={m.orange} />
            <mesh geometry={geo.dot} material={m.hull} scale={1.35} />
          </group>
        </group>

        {/* "Got it!" badge */}
        <group ref={badge} position={[1.02, 0.92, 0.3]} scale={0}>
          <RoundedBox args={[0.42, 0.42, 0.14]} radius={0.08} material={m.green} />
          <RoundedBox args={[0.48, 0.48, 0.2]} radius={0.1} material={m.hull} />
          <mesh geometry={geo.check} material={m.navy} position={[0, 0, 0.08]} />
        </group>
      </group>
    </group>
  )
}
