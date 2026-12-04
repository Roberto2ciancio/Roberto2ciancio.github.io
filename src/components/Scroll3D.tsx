import { useEffect, useRef, useState, type ReactNode } from 'react'
import { m, useScroll, useTransform } from 'motion/react'

interface Scroll3DProps {
  children: ReactNode
  className?: string
  id?: string
}

// Wraps a section so it tilts back in 3D while it scrolls into view, sits flat in
// the middle of the screen and tips forward as it leaves. The effect is tied to
// scroll position, so scrolling back reverses it. Transforms are only applied
// after mount and when motion is allowed, so the prerendered HTML stays flat.
export default function Scroll3D({ children, className, id }: Scroll3DProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [active, setActive] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotateX = useTransform(scrollYProgress, [0, 0.3, 0.75, 1], [22, 0, 0, -10])
  const y = useTransform(scrollYProgress, [0, 0.3], [90, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.75, 1], [0.92, 1, 1, 0.96])
  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.85, 1], [0.15, 1, 1, 0.35])

  useEffect(() => {
    setActive(document.documentElement.classList.contains('motion-ok'))
  }, [])

  return (
    <section className={`s3d ${className ?? ''}`} id={id} ref={ref}>
      <m.div
        className="s3d-inner"
        style={active ? { rotateX, y, scale, opacity, transformPerspective: 1100, transformOrigin: '50% 0%' } : undefined}
      >
        {children}
      </m.div>
    </section>
  )
}
