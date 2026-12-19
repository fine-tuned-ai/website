import { useReducedMotion } from 'framer-motion'
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'

// Probed once per page load; the probe's context is released straight away.
let webgl: boolean | undefined
function hasWebGL() {
  if (webgl !== undefined) return webgl
  try {
    const c = document.createElement('canvas')
    const gl = (c.getContext('webgl2') || c.getContext('webgl')) as WebGLRenderingContext | null
    webgl = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webgl = false
  }
  return webgl
}

/** If the 3D scene fails (lost context, a chunk that won't load...), show the 2D fallback instead. */
class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/**
 * Mounts a 3D scene only when it is near the viewport, pauses it when it scrolls away,
 * and shows the 2D fallback when WebGL is missing or the visitor prefers reduced motion.
 * Give it a position class (relative/absolute) and a size.
 */
export function Stage3D({
  fallback,
  className = '',
  children,
}: {
  fallback: ReactNode
  className?: string
  children: (active: boolean) => ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [supported] = useState(() => (typeof window === 'undefined' ? false : hasWebGL()))
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting)
        if (e.isIntersecting) setNear(true)
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const use3D = supported && !reduce
  const flat = <div className="absolute inset-0 grid place-items-center">{fallback}</div>
  return (
    <div ref={ref} className={className}>
      {use3D && near ? (
        <SceneBoundary fallback={flat}>
          <Suspense fallback={flat}>{children(visible)}</Suspense>
        </SceneBoundary>
      ) : (
        flat
      )}
    </div>
  )
}
