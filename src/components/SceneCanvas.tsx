import { useEffect, useRef } from 'react'
import { finishLoader, startLoader } from '../loader'

const hasWebGL = () => {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

// Fixed full-screen canvas behind the page. The Three.js scene is loaded lazily;
// the loader in index.html stays up only while that download is in flight.
export default function SceneCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const animate = document.documentElement.classList.contains('motion-ok')
    if (!hasWebGL()) {
      finishLoader()
      return
    }
    startLoader()

    let cancelled = false
    let cleanup = () => {}
    import('../scene/networkScene')
      .then(({ createNetworkScene }) => {
        if (cancelled) return
        const scene = createNetworkScene(canvas, { animate })
        const onScroll = () => {
          const max = document.documentElement.scrollHeight - window.innerHeight
          const p = max > 0 ? window.scrollY / max : 0
          scene.setProgress(p)
          // Step back behind the text once the hero has scrolled away.
          canvas.style.opacity = String(1 - Math.min(window.scrollY / window.innerHeight, 1) * 0.55)
        }
        const onPointer = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return
          scene.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
        }
        canvas.classList.add('is-ready')
        requestAnimationFrame(onScroll)
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('pointermove', onPointer, { passive: true })
        finishLoader()
        cleanup = () => {
          window.removeEventListener('scroll', onScroll)
          window.removeEventListener('pointermove', onPointer)
          scene.dispose()
        }
      })
      .catch(finishLoader)

    return () => {
      cancelled = true
      cleanup()
    }
  }, [])

  return <canvas className="scene" ref={ref} aria-hidden="true" />
}
