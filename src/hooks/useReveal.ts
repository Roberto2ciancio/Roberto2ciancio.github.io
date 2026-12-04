import { useEffect, useRef } from 'react'

const motionAllowed = () => document.documentElement.classList.contains('motion-ok')

// Reveals the container and its [data-reveal] descendants with a staggered Motion
// spring the first time it scrolls into view. The hidden start state lives in CSS
// (.motion-ok [data-reveal]), so the prerendered HTML stays readable without JS.
// Motion is imported lazily to keep it out of the initial bundle.
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = [
      ...(el.hasAttribute('data-reveal') ? [el] : []),
      ...el.querySelectorAll<HTMLElement>('[data-reveal]'),
    ]
    const finish = () => {
      for (const t of targets) {
        t.classList.add('is-in')
        // Hand transform/opacity back to CSS so hover effects keep working.
        t.style.removeProperty('transform')
        t.style.removeProperty('opacity')
      }
    }
    if (!motionAllowed() || !('IntersectionObserver' in window)) {
      finish()
      return
    }

    let cancelled = false
    let cleanup = () => {}
    import('motion')
      .then(({ animate, inView, stagger }) => {
        if (cancelled) return
        let controls: ReturnType<typeof animate> | undefined
        const stop = inView(
          el,
          () => {
            controls = animate(
              targets,
              { opacity: [0, 1], y: [28, 0] },
              { type: 'spring', visualDuration: 0.7, bounce: 0.18, delay: stagger(0.07) },
            )
            controls.then(finish)
          },
          { margin: '0px 0px -10% 0px', amount: 0.1 },
        )
        cleanup = () => {
          stop()
          controls?.stop()
        }
      })
      .catch(finish)
    return () => {
      cancelled = true
      cleanup()
    }
  }, [])

  return ref
}
