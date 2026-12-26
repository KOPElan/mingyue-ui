/**
 * @mingyue-ui/core — Framework-agnostic Liquid Glass optical refraction engine.
 * Generates inward convex-lens SVG displacement maps with optional RGB chromatic
 * dispersion for Chromium while keeping graceful CSS backdrop-filter fallback elsewhere.
 */

export interface LiquidGlassParams {
  blur: number
  opacity: number
  refraction: number
  chroma: number
}

const SVG_NS = 'http://www.w3.org/2000/svg'
const MAX_MAP_CACHE = 64
const MAX_MAP_DIM = 420
const DEFAULT_SELECTOR = '[data-my-glass], [data-liquid-glass]'

let params: LiquidGlassParams = {
  blur: 4,
  opacity: 16,
  refraction: 22,
  chroma: 30,
}

let defsRoot: SVGDefsElement | null = null
let ownsDefsSvg = false
let rafPending = false
let cachedSupport: boolean | null = null

const mapCache = new Map<string, string>()
const activeElements = new Set<HTMLElement>()
const cleanupMap = new WeakMap<HTMLElement, () => void>()

function isLightMode(): boolean {
  if (typeof document === 'undefined') return false
  const html = document.documentElement
  return html.classList.contains('light') || html.dataset.myTheme === 'light'
}

/** Detects whether Chromium SVG backdrop-filter URL refraction is supported. */
export function isChromiumRefractionSupported(): boolean {
  if (cachedSupport !== null) return cachedSupport
  if (typeof window === 'undefined' || typeof CSS === 'undefined' || typeof navigator === 'undefined') {
    return false
  }
  const ua = navigator.userAgent || ''
  const isFirefox = /Firefox\//i.test(ua)
  const navWithUAD = navigator as Navigator & {
    userAgentData?: { brands?: Array<{ brand: string }> }
  }
  const isChromium =
    Boolean(
      navWithUAD.userAgentData?.brands?.some((b) =>
        /Chromium|Google Chrome|Microsoft Edge/i.test(b.brand),
      ),
    ) ||
    (/Chrome|Chromium|Edg\//i.test(ua) && !isFirefox)
  cachedSupport = isChromium && CSS.supports('backdrop-filter', 'url(#my-lg-probe)')
  return cachedSupport
}

/** Registers a custom `<defs>` element to host generated SVG refraction filters. */
export function registerLiquidDefsRoot(el: SVGDefsElement | null) {
  defsRoot = el
  ownsDefsSvg = false
  if (el) {
    refreshAllLiquidGlass()
  }
}

/**
 * Lazily mounts a hidden 0x0 `<svg><defs></defs></svg>` element on `document.body`
 * when no custom `<defs>` root has been registered.
 */
export function ensureLiquidDefsRoot(): SVGDefsElement | null {
  if (typeof document === 'undefined') return null
  if (defsRoot && defsRoot.isConnected) return defsRoot
  const existing = document.querySelector('svg[data-my-liquid-defs] defs') as SVGDefsElement | null
  if (existing) {
    defsRoot = existing
    return defsRoot
  }
  if (!document.body) return null
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('data-my-liquid-defs', '')
  svg.setAttribute('aria-hidden', 'true')
  svg.style.position = 'fixed'
  svg.style.width = '0'
  svg.style.height = '0'
  svg.style.pointerEvents = 'none'
  svg.style.overflow = 'hidden'
  const defs = document.createElementNS(SVG_NS, 'defs')
  svg.appendChild(defs)
  document.body.appendChild(svg)
  defsRoot = defs
  ownsDefsSvg = true
  return defs
}

/** Returns a shallow copy of current global Liquid Glass optical parameters. */
export function getLiquidGlassParams(): LiquidGlassParams {
  return { ...params }
}

/** Updates global Liquid Glass optical parameters (clamped) and refreshes active elements. */
export function applyLiquidGlassParams(next: Partial<LiquidGlassParams>) {
  params = {
    blur: typeof next.blur === 'number' ? Math.max(0, Math.min(24, next.blur)) : params.blur,
    opacity: typeof next.opacity === 'number' ? Math.max(0, Math.min(60, next.opacity)) : params.opacity,
    refraction:
      typeof next.refraction === 'number'
        ? Math.max(0, Math.min(44, next.refraction))
        : params.refraction,
    chroma:
      typeof next.chroma === 'number' ? Math.max(0, Math.min(100, next.chroma)) : params.chroma,
  }
  refreshAllLiquidGlass()
}

function createSvgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number>,
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag)
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v))
  }
  return el
}

/** Computes RGBA displacement map pixels encoding inward convex-lens normals. */
export function computeDisplacementMapPixels(
  w: number,
  h: number,
  radius: number,
): { cw: number; ch: number; data: Uint8ClampedArray } {
  const scaleDown = Math.min(1, MAX_MAP_DIM / Math.max(w, h, 1))
  const cw = Math.max(24, Math.round(w * scaleDown))
  const ch = Math.max(24, Math.round(h * scaleDown))
  const r = Math.max(4, Math.min(radius * scaleDown, cw * 0.5, ch * 0.5))
  const bezel = Math.min(r * 0.92, Math.min(cw, ch) * 0.42, 26 * scaleDown)

  const data = new Uint8ClampedArray(cw * ch * 4)
  const cx = cw * 0.5
  const cy = ch * 0.5
  const innerX = cw * 0.5 - r
  const innerY = ch * 0.5 - r

  for (let y = 0; y < ch; y++) {
    const dy = y + 0.5 - cy
    const signY = dy >= 0 ? 1 : -1
    const py = Math.abs(dy) - innerY

    for (let x = 0; x < cw; x++) {
      const dx = x + 0.5 - cx
      const signX = dx >= 0 ? 1 : -1
      const px = Math.abs(dx) - innerX

      const qx = Math.max(px, 0)
      const qy = Math.max(py, 0)
      const distOut = Math.hypot(qx, qy)
      const sd = distOut + Math.min(Math.max(px, py), 0) - r
      const dIn = Math.max(0, -sd)

      const idx = (y * cw + x) * 4
      if (bezel > 0 && dIn < bezel) {
        let nx = 0
        let ny = 0
        if (qx > 0 || qy > 0) {
          const len = distOut || 1
          nx = (qx / len) * signX
          ny = (qy / len) * signY
        } else if (px > py) {
          nx = signX
        } else {
          ny = signY
        }
        // Inward convex lens normals (-nx, -ny) keep every displaced sample strictly inside [0..pw, 0..ph].
        const t = Math.min(1, dIn / bezel)
        const mag = Math.pow(1 - t, 2.0)
        data[idx] = Math.max(0, Math.min(255, Math.round(128 - nx * mag * 127)))
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 - ny * mag * 127)))
      } else {
        data[idx] = 128
        data[idx + 1] = 128
      }
      data[idx + 2] = 128
      data[idx + 3] = 255
    }
  }

  return { cw, ch, data }
}

function buildDisplacementDataUrl(w: number, h: number, radius: number): string {
  const pw = Math.max(24, Math.ceil(w))
  const ph = Math.max(24, Math.ceil(h))
  const pr = Math.max(4, Math.min(Math.round(radius), Math.floor(Math.min(pw, ph) / 2)))
  const key = `${pw}x${ph}r${pr}`
  const hit = mapCache.get(key)
  if (hit) return hit

  const { cw, ch, data } = computeDisplacementMapPixels(pw, ph, pr)
  const canvas = document.createElement('canvas')
  canvas.width = cw
  canvas.height = ch
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const img = ctx.createImageData(cw, ch)
  img.data.set(data)
  ctx.putImageData(img, 0, 0)
  const url = canvas.toDataURL('image/png')
  if (mapCache.size >= MAX_MAP_CACHE) {
    const oldest = mapCache.keys().next().value
    if (oldest) mapCache.delete(oldest)
  }
  mapCache.set(key, url)
  return url
}

/** Populates an `<svg><filter>` node with blur, displacement map, and optional chromatic split. */
export function populateLiquidFilter(
  filter: SVGFilterElement,
  pw: number,
  ph: number,
  dataUrl: string,
  p: Pick<LiquidGlassParams, 'blur' | 'refraction' | 'chroma'>,
) {
  filter.textContent = ''

  const blurStd = (p.blur * 0.55).toFixed(2)
  const baseScale = Math.min(p.refraction, Math.min(pw, ph) * 0.35)
  const caFactor = (p.chroma / 100) * 0.28

  let dispInput = 'SourceGraphic'
  if (p.blur > 0.05) {
    filter.appendChild(
      createSvgEl('feGaussianBlur', {
        in: 'SourceGraphic',
        stdDeviation: blurStd,
        edgeMode: 'duplicate',
        result: 'blurred',
      }),
    )
    dispInput = 'blurred'
  }

  // Always use explicit numeric CSS pixel dimensions here (NEVER "100%"):
  // inside filterUnits="objectBoundingBox" with default primitiveUnits="userSpaceOnUse",
  // Chromium resolves "%" against the 0x0 hidden <svg> viewport, producing an empty dispMap.
  filter.appendChild(
    createSvgEl('feImage', {
      href: dataUrl,
      x: '0',
      y: '0',
      width: pw,
      height: ph,
      preserveAspectRatio: 'none',
      result: 'dispMap',
    }),
  )

  if (caFactor > 0.005) {
    const sR = (baseScale * (1 + caFactor)).toFixed(2)
    const sG = baseScale.toFixed(2)
    const sB = (baseScale * (1 - caFactor)).toFixed(2)

    filter.appendChild(
      createSvgEl('feDisplacementMap', {
        in: dispInput,
        in2: 'dispMap',
        scale: sR,
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: 'dispR',
      }),
    )
    filter.appendChild(
      createSvgEl('feColorMatrix', {
        in: 'dispR',
        type: 'matrix',
        result: 'onlyR',
        values: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',
      }),
    )

    filter.appendChild(
      createSvgEl('feDisplacementMap', {
        in: dispInput,
        in2: 'dispMap',
        scale: sG,
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: 'dispG',
      }),
    )
    filter.appendChild(
      createSvgEl('feColorMatrix', {
        in: 'dispG',
        type: 'matrix',
        result: 'onlyG',
        values: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0',
      }),
    )

    filter.appendChild(
      createSvgEl('feDisplacementMap', {
        in: dispInput,
        in2: 'dispMap',
        scale: sB,
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: 'dispB',
      }),
    )
    filter.appendChild(
      createSvgEl('feColorMatrix', {
        in: 'dispB',
        type: 'matrix',
        result: 'onlyB',
        values: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0',
      }),
    )

    filter.appendChild(
      createSvgEl('feBlend', {
        in: 'onlyR',
        in2: 'onlyG',
        mode: 'screen',
        result: 'rg',
      }),
    )
    filter.appendChild(
      createSvgEl('feBlend', {
        in: 'rg',
        in2: 'onlyB',
        mode: 'screen',
      }),
    )
  } else {
    filter.appendChild(
      createSvgEl('feDisplacementMap', {
        in: dispInput,
        in2: 'dispMap',
        scale: baseScale.toFixed(2),
        xChannelSelector: 'R',
        yChannelSelector: 'G',
      }),
    )
  }
}

function getOrBuildFilter(w: number, h: number, radius: number): string | null {
  const root = defsRoot ?? ensureLiquidDefsRoot()
  if (!root) return null
  const pw = Math.max(24, Math.ceil(w))
  const ph = Math.max(24, Math.ceil(h))
  const pr = Math.max(4, Math.min(Math.round(radius), Math.floor(Math.min(pw, ph) / 2)))
  const id = `my-lg-f-${pw}x${ph}-r${pr}`
  const sig = `${params.blur.toFixed(1)}:${params.refraction}:${params.chroma}`

  let filter = root.querySelector(`#${id}`) as SVGFilterElement | null
  if (filter && filter.dataset.sig === sig) {
    return id
  }

  const dataUrl = buildDisplacementDataUrl(pw, ph, pr)
  if (!dataUrl) return null

  if (!filter) {
    filter = createSvgEl('filter', {
      id,
      x: '0',
      y: '0',
      width: '1',
      height: '1',
      filterUnits: 'objectBoundingBox',
      'color-interpolation-filters': 'sRGB',
    })
    root.appendChild(filter)
  }
  filter.dataset.sig = sig
  populateLiquidFilter(filter, pw, ph, dataUrl, params)
  return id
}

function updateElement(el: HTMLElement) {
  if (!el.isConnected) return
  if (!isChromiumRefractionSupported() || params.refraction <= 0 || !(defsRoot ?? ensureLiquidDefsRoot())) {
    el.style.backdropFilter = ''
    el.style.setProperty('-webkit-backdrop-filter', '')
    return
  }

  const rect = el.getBoundingClientRect()
  const w = el.offsetWidth > 0 ? el.offsetWidth + 1 : rect.width
  const h = el.offsetHeight > 0 ? el.offsetHeight + 1 : rect.height
  if (w < 12 || h < 12) return

  const cs = getComputedStyle(el)
  const rawR = parseFloat(cs.borderTopLeftRadius) || 16
  const radius = Math.min(rawR, w * 0.5, h * 0.5)
  const filterId = getOrBuildFilter(w, h, radius)
  if (!filterId) return

  const light = isLightMode()
  const sat = light ? '175%' : '165%'
  const bright = light ? '1.02' : '1.04'
  el.style.setProperty('-webkit-backdrop-filter', '')
  el.style.backdropFilter = `url(#${filterId}) saturate(${sat}) brightness(${bright})`
}

/** Schedules a rAF-coalesced refresh of every attached Liquid Glass element. */
export function refreshAllLiquidGlass() {
  if (typeof window === 'undefined' || rafPending) return
  rafPending = true
  window.requestAnimationFrame(() => {
    rafPending = false
    activeElements.forEach((el) => updateElement(el))
  })
}

/**
 * Attaches Liquid Glass refraction & pointer-tracking sheen to an element.
 * Returns an idempotent `detach()` cleanup callback.
 */
export function attachLiquidGlass(el: HTMLElement): () => void {
  if (typeof window === 'undefined') return () => {}

  const existing = cleanupMap.get(el)
  if (existing) return existing

  ensureLiquidDefsRoot()
  activeElements.add(el)

  const ro =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          refreshAllLiquidGlass()
        })
      : null
  ro?.observe(el)

  const onPointerMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    if (r.width <= 0 || r.height <= 0) return
    const x = (((e.clientX - r.left) / r.width) * 100).toFixed(1)
    const y = (((e.clientY - r.top) / r.height) * 100).toFixed(1)
    el.style.setProperty('--my-lg-mx', `${x}%`)
    el.style.setProperty('--my-lg-my', `${y}%`)
  }
  el.addEventListener('pointermove', onPointerMove, { passive: true })

  updateElement(el)

  let detached = false
  const detach = () => {
    if (detached) return
    detached = true
    activeElements.delete(el)
    cleanupMap.delete(el)
    ro?.disconnect()
    el.removeEventListener('pointermove', onPointerMove)
    el.style.backdropFilter = ''
    el.style.setProperty('-webkit-backdrop-filter', '')
  }

  cleanupMap.set(el, detach)
  return detach
}

/**
 * Automatically attaches Liquid Glass behavior to all matching elements inside `root`
 * and watches DOM additions/removals via `MutationObserver`.
 */
export function observeLiquidGlass(
  root: ParentNode = typeof document !== 'undefined' ? document : ({} as ParentNode),
  selector = DEFAULT_SELECTOR,
): () => void {
  if (typeof window === 'undefined' || typeof MutationObserver === 'undefined') {
    return () => {}
  }

  ensureLiquidDefsRoot()
  const attached = new Map<HTMLElement, () => void>()

  const scanAdd = (node: Node) => {
    if (!(node instanceof Element)) return
    if (node instanceof HTMLElement && node.matches(selector) && !attached.has(node)) {
      attached.set(node, attachLiquidGlass(node))
    }
    node.querySelectorAll(selector).forEach((child) => {
      if (child instanceof HTMLElement && !attached.has(child)) {
        attached.set(child, attachLiquidGlass(child))
      }
    })
  }

  const scanRemove = (node: Node) => {
    if (!(node instanceof Element)) return
    if (node instanceof HTMLElement) {
      const detach = attached.get(node)
      if (detach) {
        detach()
        attached.delete(node)
      }
    }
    node.querySelectorAll(selector).forEach((child) => {
      if (child instanceof HTMLElement) {
        const detach = attached.get(child)
        if (detach) {
          detach()
          attached.delete(child)
        }
      }
    })
  }

  if (root instanceof Element && root instanceof HTMLElement && root.matches(selector)) {
    attached.set(root, attachLiquidGlass(root))
  }
  root.querySelectorAll?.(selector).forEach((el) => {
    if (el instanceof HTMLElement && !attached.has(el)) {
      attached.set(el, attachLiquidGlass(el))
    }
  })

  const observerTarget = root instanceof Document ? root.documentElement : root
  const mo = new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach(scanAdd)
      m.removedNodes.forEach(scanRemove)
    }
  })
  mo.observe(observerTarget, { childList: true, subtree: true })

  return () => {
    mo.disconnect()
    attached.forEach((detach) => detach())
    attached.clear()
    if (ownsDefsSvg && defsRoot?.parentElement?.hasAttribute('data-my-liquid-defs')) {
      defsRoot.parentElement.remove()
      defsRoot = null
      ownsDefsSvg = false
    }
  }
}
