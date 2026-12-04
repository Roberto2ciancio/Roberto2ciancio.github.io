import { useEffect, useRef } from 'react'

// Once the loader has lifted (the 'site:ready' event from src/loader.ts), the
// letters of the name rise in one after another with anime.js. Without motion
// the letters are simply visible, and the prerendered HTML holds the full name.
export function useHeroIntro<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || !document.documentElement.classList.contains('motion-ok')) return
    const chars = root.querySelectorAll<HTMLElement>('.hero-char')
    const fade = root.querySelectorAll<HTMLElement>('[data-intro]')
    const show = () => [...chars, ...fade].forEach((el) => el.classList.add('is-in'))

    let stop = () => {}
    const run = () => {
      Promise.all([import('animejs/animation'), import('animejs/utils')])
        .then(([{ animate }, { cleanInlineStyles, stagger }]) => {
          const letters = animate(chars, {
            translateY: ['105%', '0%'],
            rotateX: [-80, 0],
            opacity: [0, 1],
            duration: 1100,
            delay: stagger(45),
            ease: 'outExpo',
            onBegin: () => chars.forEach((c) => c.classList.add('is-in')),
            onComplete: () => cleanInlineStyles(letters),
          })
          const rest = animate(fade, {
            opacity: [0, 1],
            translateY: [24, 0],
            duration: 900,
            delay: stagger(110, { start: 450 }),
            ease: 'outQuart',
            onBegin: () => fade.forEach((f) => f.classList.add('is-in')),
            onComplete: () => cleanInlineStyles(rest),
          })
          stop = () => {
            letters.pause()
            rest.pause()
            show()
          }
        })
        .catch(show)
    }

    if (document.getElementById('loader')) window.addEventListener('site:ready', run, { once: true })
    else run()
    return () => {
      window.removeEventListener('site:ready', run)
      stop()
    }
  }, [])

  return ref
}
