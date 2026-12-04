import { useEffect, useRef } from 'react'

// Hero intro with anime.js: the title words rise in one after another and the
// stat numbers count up from zero. The prerendered HTML already holds the final
// words and numbers; this only runs in the browser when motion is allowed.
// anime.js is imported lazily to keep it out of the initial bundle.
export function useHeroIntro<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || !document.documentElement.classList.contains('motion-ok')) return

    const words = root.querySelectorAll<HTMLElement>('.hero-word')
    const counters = [...root.querySelectorAll<HTMLElement>('[data-count]')]
    const showFinal = () => {
      words.forEach((w) => w.classList.add('is-in'))
      counters.forEach((el) => { el.textContent = el.dataset.count ?? '' })
    }

    let cancelled = false
    let cleanup = showFinal
    Promise.all([import('animejs/animation'), import('animejs/utils')])
      .then(([{ animate }, { cleanInlineStyles, round, stagger }]) => {
        if (cancelled) return
        const title = animate(words, {
          opacity: [0, 1],
          translateY: ['0.45em', '0em'],
          filter: ['blur(6px)', 'blur(0px)'],
          duration: 900,
          delay: stagger(70, { start: 100 }),
          ease: 'outExpo',
          onComplete: () => {
            words.forEach((w) => w.classList.add('is-in'))
            cleanInlineStyles(title)
          },
        })
        const counts = counters.map((el, i) => {
          const value = { n: 0 }
          el.textContent = '0'
          return animate(value, {
            n: Number(el.dataset.count),
            modifier: round(0),
            duration: 1400,
            delay: 500 + i * 120,
            ease: 'outQuart',
            onUpdate: () => { el.textContent = String(value.n) },
          })
        })
        cleanup = () => {
          title.pause()
          counts.forEach((c) => c.pause())
          showFinal()
        }
      })
      .catch(showFinal)
    return () => {
      cancelled = true
      cleanup()
    }
  }, [])

  return ref
}
