import { useReducedMotion } from 'framer-motion'
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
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
  return (
    <div ref={ref} className={className}>
      {use3D && near ? <Suspense fallback={<div className="absolute inset-0 grid place-items-center">{fallback}</div>}>{children(visible)}</Suspense> : <div className="absolute inset-0 grid place-items-center">{fallback}</div>}
    </div>
  )
}
