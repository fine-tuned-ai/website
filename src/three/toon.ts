import * as THREE from 'three'

/**
 * Two-step toon ramp: lit faces show the exact brand colour, faces turned away
 * drop to a darker shade. Hard step, never a smooth gradient.
 */
let ramp: THREE.DataTexture | null = null
export function toonRamp() {
  if (ramp) return ramp
  const data = new Uint8Array([90, 90, 90, 255, 255, 255, 255, 255])
  ramp = new THREE.DataTexture(data, 2, 1, THREE.RGBAFormat)
  ramp.minFilter = THREE.NearestFilter
  ramp.magFilter = THREE.NearestFilter
  ramp.generateMipmaps = false
  ramp.needsUpdate = true
  return ramp
}

/**
 * Light rig tuned so that (ambient + directional) / π = 1 on lit faces,
 * and shaded faces land near the guide's depth shades (#FF6B1A → ~#D9530A).
 */
// lit = (a + d)/π = 1 ; shaded = (a + 0.353·d)/π ≈ 0.65  →  d ≈ 0.541π, a ≈ 0.459π
export const LIGHT = {
  ambient: Math.PI * 0.459,
  directional: Math.PI * 0.541,
}

export const C = {
  orange: '#FF6B1A',
  depth: '#D9530A',
  night: '#1D1B3A',
  nightDepth: '#0F0D22',
  cream: '#FFF4EA',
  white: '#FFFFFF',
}
