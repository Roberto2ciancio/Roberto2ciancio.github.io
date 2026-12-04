// Drives the loading screen that lives in index.html (outside the React root).
// It only exists visually when the head script set .motion-ok, and CSS hides it
// on its own after a few seconds if this code never runs.

const MIN_VISIBLE_MS = 650
let started = 0
let counter: { pause(): void } | undefined
let finished = false

const el = () => document.getElementById('loader')

export function startLoader() {
  const loader = el()
  if (!loader || started) return
  started = performance.now()
  const count = loader.querySelector<HTMLElement>('.loader-count')
  import('animejs/animation').then(({ animate }) => {
    if (finished || !count) return
    const value = { n: 0 }
    // Creeps towards 90 while the scene downloads; finishLoader runs the rest.
    counter = animate(value, {
      n: 90,
      duration: 2400,
      ease: 'outCubic',
      onUpdate: () => { count.textContent = String(Math.round(value.n)).padStart(2, '0') },
    })
  })
}

export function finishLoader() {
  if (finished) return
  finished = true
  const loader = el()
  const reveal = () => window.dispatchEvent(new Event('site:ready'))
  if (!loader || !started) {
    loader?.remove()
    reveal()
    return
  }
  const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - started))
  window.setTimeout(() => {
    counter?.pause()
    import('animejs/animation')
      .then(({ animate }) => {
        const count = loader.querySelector<HTMLElement>('.loader-count')
        if (count) count.textContent = '100'
        animate(loader, {
          translateY: ['0%', '-100%'],
          duration: 800,
          delay: 120,
          ease: 'inOutQuart',
          onBegin: reveal,
          onComplete: () => loader.remove(),
        })
      })
      .catch(() => {
        loader.remove()
        reveal()
      })
  }, wait)
}
