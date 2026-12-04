import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from 'three'

// A network of nodes and cables that changes shape as the page scrolls:
// patch panel -> loose network -> globe -> helix -> ring.
// Scroll sets the target shape, the pointer tilts the whole thing.

export interface NetworkScene {
  setProgress(p: number): void
  setPointer(x: number, y: number): void
  dispose(): void
}

const PAPER = new Color('#ede9df')
const ACCENT = new Color('#ff5b1f')

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function buildFormations(count: number): Float32Array[] {
  const rand = seeded(7)
  const panel = new Float32Array(count * 3)
  const cluster = new Float32Array(count * 3)
  const globe = new Float32Array(count * 3)
  const helix = new Float32Array(count * 3)
  const ring = new Float32Array(count * 3)

  const layers = 4
  const perLayer = Math.ceil(count / layers)
  const cols = Math.ceil(Math.sqrt(perLayer * 2.4))
  const rows = Math.ceil(perLayer / cols)
  const golden = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    const o = i * 3

    // Patch panel: rows of ports on stacked layers.
    const layer = Math.floor(i / perLayer)
    const j = i % perLayer
    panel[o] = ((j % cols) / (cols - 1) - 0.5) * 6
    panel[o + 1] = (Math.floor(j / cols) / Math.max(rows - 1, 1) - 0.5) * 2.6
    panel[o + 2] = (layer / (layers - 1) - 0.5) * 2.4

    // Loose network: a lumpy cloud, denser in the middle.
    const r = 2.9 * Math.cbrt(rand())
    const theta = rand() * Math.PI * 2
    const phi = Math.acos(2 * rand() - 1)
    cluster[o] = r * Math.sin(phi) * Math.cos(theta) * 1.25
    cluster[o + 1] = r * Math.cos(phi) * 0.85
    cluster[o + 2] = r * Math.sin(phi) * Math.sin(theta)

    // Globe: evenly spread points on a sphere.
    const y = 1 - (i / (count - 1)) * 2
    const rr = Math.sqrt(1 - y * y)
    globe[o] = Math.cos(golden * i) * rr * 2.7
    globe[o + 1] = y * 2.7
    globe[o + 2] = Math.sin(golden * i) * rr * 2.7

    // Double helix.
    const t = i / count
    const a = t * Math.PI * 12 + (i % 2) * Math.PI
    helix[o] = Math.cos(a) * 1.5
    helix[o + 1] = (t - 0.5) * 7
    helix[o + 2] = Math.sin(a) * 1.5

    // Ring.
    const b = (i / count) * Math.PI * 2
    const tube = 0.25 * (rand() - 0.5)
    ring[o] = Math.cos(b) * (2.6 + tube)
    ring[o + 1] = (rand() - 0.5) * 0.35
    ring[o + 2] = Math.sin(b) * (2.6 + tube)
  }
  return [panel, cluster, globe, helix, ring]
}

// Cables: link each node to its nearest neighbours within one shape. Every shape
// gets its own set, and the two around the current scroll position cross-fade.
function buildLinks(base: Float32Array, count: number, perNode: number, maxDist: number) {
  const pairs: number[] = []
  const max2 = maxDist * maxDist
  for (let i = 0; i < count; i++) {
    const best: [number, number][] = []
    for (let j = i + 1; j < count; j++) {
      const dx = base[i * 3] - base[j * 3]
      const dy = base[i * 3 + 1] - base[j * 3 + 1]
      const dz = base[i * 3 + 2] - base[j * 3 + 2]
      const d = dx * dx + dy * dy + dz * dz
      if (d > max2) continue
      best.push([d, j])
    }
    best.sort((p, q) => p[0] - q[0])
    for (const [, j] of best.slice(0, perNode)) pairs.push(i, j)
  }
  return new Uint32Array(pairs)
}

function dotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  g.beginPath()
  g.arc(32, 32, 28, 0, Math.PI * 2)
  g.fillStyle = '#fff'
  g.fill()
  return new CanvasTexture(c)
}

const smooth = (t: number) => t * t * (3 - 2 * t)

export function createNetworkScene(canvas: HTMLCanvasElement, opts: { animate: boolean }): NetworkScene {
  const small = window.innerWidth < 720
  const count = small ? 320 : 640

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new Scene()
  const camera = new PerspectiveCamera(42, 1, 0.1, 100)
  camera.position.set(0, 0, 10)

  const formations = buildFormations(count)
  const current = new Float32Array(formations[0])

  const colors = new Float32Array(count * 3)
  const rand = seeded(42)
  for (let i = 0; i < count; i++) (rand() < 0.07 ? ACCENT : PAPER).toArray(colors, i * 3)

  const pointGeo = new BufferGeometry()
  pointGeo.setAttribute('position', new BufferAttribute(current, 3))
  pointGeo.setAttribute('color', new BufferAttribute(colors, 3))
  const dot = dotTexture()
  const pointMat = new PointsMaterial({
    size: small ? 0.07 : 0.06,
    map: dot,
    vertexColors: true,
    transparent: true,
    alphaTest: 0.4,
    depthWrite: false,
  })
  const points = new Points(pointGeo, pointMat)

  const reach = small ? 1.1 : 0.85
  const cables = formations.map((shape) => {
    const links = buildLinks(shape, count, 2, reach)
    const positions = new Float32Array(links.length * 3)
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(positions, 3))
    const material = new LineBasicMaterial({ color: PAPER, transparent: true, opacity: 0, depthWrite: false })
    const lines = new LineSegments(geometry, material)
    lines.visible = false
    return { links, positions, geometry, material, lines }
  })

  const group = new Group()
  group.add(points, ...cables.map((c) => c.lines))
  scene.add(group)

  let target = 0
  let progress = 0
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let width = 0
  let height = 0

  const resize = () => {
    width = canvas.clientWidth
    height = canvas.clientHeight
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.position.z = width < 720 ? 16 : 10
    camera.updateProjectionMatrix()
  }

  const update = (time: number) => {
    progress += (target - progress) * (opts.animate ? 0.06 : 1)
    pointer.x += (pointer.tx - pointer.x) * 0.05
    pointer.y += (pointer.ty - pointer.y) * 0.05

    const segs = formations.length - 1
    const f = Math.min(progress * segs, segs - 1e-6)
    const k = Math.floor(f)
    const mix = smooth(f - k)
    const from = formations[k]
    const to = formations[k + 1]
    for (let i = 0; i < current.length; i++) current[i] = from[i] + (to[i] - from[i]) * mix
    pointGeo.attributes.position.needsUpdate = true

    cables.forEach((c, idx) => {
      const weight = idx === k ? 1 - mix : idx === k + 1 ? mix : 0
      c.lines.visible = weight > 0.01
      if (!c.lines.visible) return
      c.material.opacity = 0.17 * weight
      for (let p = 0; p < c.links.length; p++) {
        const src = c.links[p] * 3
        c.positions[p * 3] = current[src]
        c.positions[p * 3 + 1] = current[src + 1]
        c.positions[p * 3 + 2] = current[src + 2]
      }
      c.geometry.attributes.position.needsUpdate = true
    })

    const drift = opts.animate ? time * 0.00004 : 0
    group.rotation.y = progress * Math.PI * 1.6 + drift + pointer.x * 0.5
    group.rotation.x = 0.15 + pointer.y * 0.35 + Math.sin(progress * Math.PI) * 0.25
    // Sit to the right of the text on wide screens; on phones, above the name.
    const wide = width >= 960
    group.position.x = wide ? 2.4 * (1 - Math.sin(progress * Math.PI) * 0.6) : 0
    group.position.y = wide ? 0 : 3.2 * Math.max(0, 1 - progress * 6)
    renderer.render(scene, camera)
  }

  let raf = 0
  const loop = (time: number) => {
    update(time)
    raf = requestAnimationFrame(loop)
  }
  const onVisibility = () => {
    cancelAnimationFrame(raf)
    if (!document.hidden && opts.animate) raf = requestAnimationFrame(loop)
  }

  resize()
  update(0)
  window.addEventListener('resize', resize)
  if (opts.animate) {
    raf = requestAnimationFrame(loop)
    document.addEventListener('visibilitychange', onVisibility)
  }

  return {
    setProgress(p) {
      target = Math.min(Math.max(p, 0), 1)
      if (!opts.animate) update(0)
    },
    setPointer(x, y) {
      pointer.tx = x
      pointer.ty = y
    },
    dispose() {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      pointGeo.dispose()
      pointMat.dispose()
      cables.forEach((c) => {
        c.geometry.dispose()
        c.material.dispose()
      })
      dot.dispose()
      renderer.dispose()
    },
  }
}
