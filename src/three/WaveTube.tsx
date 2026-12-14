import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { wavePoints } from '../lib/wave'
import { toonRamp } from './toon'

type Props = {
  /** ref-like getter so the parent can drive tuning every frame without re-rendering */
  getMess: () => number
  color: string
  depthColor: string
  dotColor?: string
  width?: number
  height?: number
  radius?: number
}

function buildCurve(mess: number, width: number, height: number) {
  const pts = wavePoints(mess, 90).map(([x, y], i, arr) => {
    const t = i / (arr.length - 1)
    return new THREE.Vector3((x - 0.5) * width, y * height * 0.5, Math.sin(t * Math.PI * 1.5) * 0.35)
  })
  return new THREE.CatmullRomCurve3(pts, false, 'centripetal')
}

/**
 * The tuning wave in 3D: a chunky tube that goes from messy zigzag to one smooth wave
 * and lands on the answer dot. Its solid depth copy sits straight below it.
 */
export function WaveTube({ getMess, color, depthColor, dotColor = '#1D1B3A', width = 5.2, height = 1.9, radius = 0.15 }: Props) {
  const front = useRef<THREE.Mesh>(null)
  const back = useRef<THREE.Mesh>(null)
  const startCap = useRef<THREE.Group>(null)
  const endDot = useRef<THREE.Group>(null)
  const lastMess = useRef(-1)

  const ramp = toonRamp()
  const mat = useMemo(() => new THREE.MeshToonMaterial({ color, gradientMap: ramp }), [color, ramp])
  const depthMat = useMemo(() => new THREE.MeshBasicMaterial({ color: depthColor }), [depthColor])
  const dotMat = useMemo(() => new THREE.MeshBasicMaterial({ color: dotColor }), [dotColor])
  const capGeo = useMemo(() => new THREE.SphereGeometry(radius, 20, 16), [radius])

  useEffect(
    () => () => {
      front.current?.geometry.dispose()
      back.current?.geometry.dispose()
      mat.dispose()
      depthMat.dispose()
      dotMat.dispose()
      capGeo.dispose()
    },
    [mat, depthMat, dotMat, capGeo],
  )

  useFrame(() => {
    const m = getMess()
    if (Math.abs(m - lastMess.current) < 0.004) return
    lastMess.current = m
    const full = buildCurve(m, width, height)
    const b = full.getPoint(1)
    // Like the logo, the line stops where it meets the answer ring: it never runs into the dot's centre.
    const trim = radius * 1.95
    let lo = 0.6
    let hi = 1
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2
      if (full.getPoint(mid).distanceTo(b) > trim) lo = mid
      else hi = mid
    }
    const pts = Array.from({ length: 161 }, (_, i) => full.getPoint((lo * i) / 160))
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal')
    const geo = new THREE.TubeGeometry(curve, 220, radius, 14, false)
    if (front.current) {
      front.current.geometry.dispose()
      front.current.geometry = geo
    }
    if (back.current) {
      back.current.geometry.dispose()
      back.current.geometry = geo.clone()
    }
    const a = curve.getPoint(0)
    startCap.current?.position.copy(a)
    endDot.current?.position.copy(b)
  })

  return (
    <group>
      {/* solid depth: straight down, never blurred */}
      <group position={[0, -0.13, -0.08]}>
        <mesh ref={back} material={depthMat} />
      </group>
      <mesh ref={front} material={mat} />
      <group ref={startCap}>
        <mesh geometry={capGeo} material={mat} />
        <mesh geometry={capGeo} material={depthMat} position={[0, -0.13, -0.08]} />
      </group>
      {/* the answer dot */}
      <group ref={endDot}>
        <mesh position={[0, -0.13, -0.08]} rotation={[Math.PI / 2, 0, 0]} material={depthMat}>
          <cylinderGeometry args={[radius * 2.15, radius * 2.15, radius * 2 + 0.06, 48]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mat}>
          <cylinderGeometry args={[radius * 2.15, radius * 2.15, radius * 2 + 0.06, 48]} />
        </mesh>
        <mesh position={[0, 0, radius + 0.04]} rotation={[Math.PI / 2, 0, 0]} material={dotMat}>
          <cylinderGeometry args={[radius * 1.2, radius * 1.2, 0.02, 40]} />
        </mesh>
      </group>
    </group>
  )
}
