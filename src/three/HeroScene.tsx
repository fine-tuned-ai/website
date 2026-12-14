import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { FloatingTiles, type Tile } from './FloatingTiles'
import { LIGHT } from './toon'
import { Tuni3D } from './Tuni3D'
import { usePointerRef } from './usePointer'
import { WaveTube } from './WaveTube'

const TILES: Tile[] = [
  { pos: [-2.15, 0.35, -0.6], size: 0.52, color: '#2AA8F2', depth: '#1786C9', speed: 1.1 },
  { pos: [2.2, 0.15, -0.4], size: 0.46, color: '#FFC83D', depth: '#E0A513', speed: 0.9 },
  { pos: [-1.9, -1.55, 0.2], size: 0.4, color: '#2CCB8A', depth: '#1F9E69', speed: 1.3 },
  { pos: [2.05, -1.45, 0.3], size: 0.56, color: '#7B5CFF', depth: '#5B3EDB', speed: 0.8 },
  { pos: [1.55, 2.3, -1.2], size: 0.34, color: '#FF4B6E', depth: '#D6304F', speed: 1.2 },
]

/** Keeps the composition framed on any aspect ratio: phone portrait to ultrawide. */
function Framing() {
  const { camera, size } = useThree()
  useFrame(() => {
    const aspect = size.width / size.height
    const cam = camera as THREE.PerspectiveCamera
    // the scene is ~5.4 units wide and ~5.6 tall; fit whichever is tighter
    const fitH = 5.9
    const fitW = 5.8
    const dist = Math.max(fitH / (2 * Math.tan((cam.fov * Math.PI) / 360)), fitW / aspect / (2 * Math.tan((cam.fov * Math.PI) / 360)))
    cam.position.z = THREE.MathUtils.damp(cam.position.z, dist, 4, 1 / 60)
    cam.updateProjectionMatrix()
  })
  return null
}

function Rig({ children, pointer }: { children: React.ReactNode; pointer: MutableRefObject<{ x: number; y: number }> }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (!g.current) return
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, pointer.current.x * 0.12, 3, dt)
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -pointer.current.y * 0.06, 3, dt)
  })
  return <group ref={g}>{children}</group>
}

export default function HeroScene({ tune, dark, active }: { tune: MutableRefObject<number>; dark: boolean; active: boolean }) {
  const pointer = usePointerRef()
  const getPointer = () => pointer.current
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 10], fov: 32 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden
    >
      <ambientLight intensity={LIGHT.ambient} />
      <directionalLight position={[2.5, 6, 5]} intensity={LIGHT.directional} />
      <Framing />
      <Rig pointer={pointer}>
        <group position={[0, 1.6, 0.4]}>
          <WaveTube
            getMess={() => 1 - tune.current}
            color={dark ? '#FF6B1A' : '#FFFFFF'}
            depthColor={dark ? '#0F0D22' : '#D9530A'}
            dotColor={dark ? '#3A2B3A' : '#1D1B3A'}
            width={4.6}
            height={1.25}
            radius={0.13}
          />
        </group>
        <group position={[0, -0.95, 0.6]} scale={0.98}>
          <Tuni3D getTune={() => tune.current} getPointer={getPointer} groundColor={dark ? '#D2CDE6' : '#E8743A'} />
        </group>
        <FloatingTiles tiles={TILES} getPointer={getPointer} />
      </Rig>
    </Canvas>
  )
}
