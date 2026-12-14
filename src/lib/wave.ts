/**
 * The finetuned wave: a messy line that turns smooth and lands on one clear point.
 *
 * `mess` 1 = untrained (zigzag start, like the logo), 0 = fully tuned (one clean wave).
 * Returns points in a unit box: x 0..1, y -1..1 (positive = up).
 */
export type Pt = [number, number]

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** Deterministic zigzag: a triangle wave whose amplitude fades out along x. */
function zig(x: number, freq: number) {
  const p = (x * freq) % 1
  return p < 0.5 ? p * 4 - 1 : 3 - p * 4
}

export function wavePoints(mess: number, samples = 96): Pt[] {
  const m = clamp01(mess)
  const pts: Pt[] = []
  for (let i = 0; i <= samples; i++) {
    const x = i / samples
    // Smooth part: one big hump, then the dip that rises into the answer dot.
    const smooth = Math.sin((x * 2.4 - 0.33) * Math.PI) * 0.8
    // Messy part lives mostly at the start of the line, like the logo.
    const fade = Math.pow(Math.max(0, 1 - x / 0.52), 1.15)
    const z = zig(x + 0.06, 9) * 0.62 * fade * m
    // While untrained, the big hump is flatter and noisier.
    const y = smooth * (1 - 0.45 * m * fade) + z
    pts.push([x, y])
  }
  return pts
}

/** SVG path for the wave inside a w×h box (y grows down), with padding. */
export function wavePath(mess: number, w: number, h: number, pad = 0, samples = 72): string {
  const pts = wavePoints(mess, samples)
  const sx = (x: number) => pad + x * (w - pad * 2)
  const sy = (y: number) => h / 2 - y * (h / 2 - pad)
  let d = `M${sx(pts[0][0]).toFixed(2)} ${sy(pts[0][1]).toFixed(2)}`
  for (let i = 1; i < pts.length; i++) d += ` L${sx(pts[i][0]).toFixed(2)} ${sy(pts[i][1]).toFixed(2)}`
  return d
}

/** Where the line ends: the answer dot sits here. */
export function waveEnd(mess: number, w: number, h: number, pad = 0): Pt {
  const pts = wavePoints(mess, 72)
  const [x, y] = pts[pts.length - 1]
  return [pad + x * (w - pad * 2), h / 2 - y * (h / 2 - pad)]
}
