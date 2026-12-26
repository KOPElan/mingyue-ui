import { describe, expect, it } from 'vitest'
import {
  attachLiquidGlass,
  computeDisplacementMapPixels,
  ensureLiquidDefsRoot,
  observeLiquidGlass,
  populateLiquidFilter,
} from './liquidGlass'

describe('liquidGlass optical & DOM helpers', () => {
  it('encodes inward convex lens normals along edges and neutral 128 in the flat center', () => {
    const { cw, ch, data } = computeDisplacementMapPixels(160, 120, 22)
    expect(cw).toBe(160)
    expect(ch).toBe(120)

    const px = (x: number, y: number) => {
      const i = (y * cw + x) * 4
      return { r: data[i]!, g: data[i + 1]!, b: data[i + 2]!, a: data[i + 3]! }
    }

    const center = px(Math.floor(cw / 2), Math.floor(ch / 2))
    expect(center.r).toBe(128)
    expect(center.g).toBe(128)
    expect(center.a).toBe(255)

    expect(px(0, Math.floor(ch / 2)).r).toBeGreaterThan(200)
    expect(px(cw - 1, Math.floor(ch / 2)).r).toBeLessThan(60)
    expect(px(Math.floor(cw / 2), 0).g).toBeGreaterThan(200)
    expect(px(Math.floor(cw / 2), ch - 1).g).toBeLessThan(60)
  })

  it('uses explicit numeric pixel dimensions on feImage instead of percentages', () => {
    const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter')
    populateLiquidFilter(filter, 320, 148, 'data:image/png;base64,AA==', {
      blur: 4,
      refraction: 22,
      chroma: 30,
    })

    const feImage = filter.querySelector('feImage')
    expect(feImage).not.toBeNull()
    expect(feImage?.getAttribute('width')).toBe('320')
    expect(feImage?.getAttribute('height')).toBe('148')
    expect(filter.querySelector('feGaussianBlur')).not.toBeNull()

    const dispMaps = filter.querySelectorAll('feDisplacementMap')
    expect(dispMaps.length).toBe(3)
    dispMaps.forEach((dm) => {
      expect(dm.getAttribute('in')).toBe('blurred')
    })
  })

  it('skips feGaussianBlur when blur <= 0.05 and caps scale on small elements', () => {
    const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter')
    populateLiquidFilter(filter, 40, 40, 'data:image/png;base64,AA==', {
      blur: 0,
      refraction: 44,
      chroma: 0,
    })

    expect(filter.querySelector('feGaussianBlur')).toBeNull()
    const disp = filter.querySelector('feDisplacementMap')
    expect(disp).not.toBeNull()
    expect(disp?.getAttribute('in')).toBe('SourceGraphic')
    expect(disp?.getAttribute('scale')).toBe('14.00')
  })

  it('lazily mounts a single hidden SVG defs root on document.body', () => {
    document.body.innerHTML = ''
    const defs1 = ensureLiquidDefsRoot()
    const defs2 = ensureLiquidDefsRoot()
    expect(defs1).not.toBeNull()
    expect(defs1).toBe(defs2)
    expect(document.querySelectorAll('svg[data-my-liquid-defs]').length).toBe(1)
  })

  it('updates pointer sheen CSS variables and detaches cleanly', () => {
    const el = document.createElement('div')
    el.getBoundingClientRect = () =>
      ({
        left: 100,
        top: 50,
        width: 200,
        height: 100,
        right: 300,
        bottom: 150,
        x: 100,
        y: 50,
        toJSON: () => ({}),
      }) as DOMRect
    document.body.appendChild(el)

    const detach = attachLiquidGlass(el)
    const ev = new Event('pointermove') as PointerEvent
    Object.defineProperty(ev, 'clientX', { value: 200 })
    Object.defineProperty(ev, 'clientY', { value: 100 })
    el.dispatchEvent(ev)

    expect(el.style.getPropertyValue('--my-lg-mx')).toBe('50.0%')
    expect(el.style.getPropertyValue('--my-lg-my')).toBe('50.0%')

    detach()
    const ev2 = new Event('pointermove') as PointerEvent
    Object.defineProperty(ev2, 'clientX', { value: 100 })
    Object.defineProperty(ev2, 'clientY', { value: 50 })
    el.dispatchEvent(ev2)
    expect(el.style.getPropertyValue('--my-lg-mx')).toBe('50.0%')
    el.remove()
  })

  it('auto-attaches dynamically added [data-my-glass] nodes via MutationObserver', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const stop = observeLiquidGlass(container)

    const dynamic = document.createElement('div')
    dynamic.setAttribute('data-my-glass', '')
    dynamic.getBoundingClientRect = () =>
      ({
        left: 0,
        top: 0,
        width: 100,
        height: 100,
        right: 100,
        bottom: 100,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }) as DOMRect
    container.appendChild(dynamic)

    await Promise.resolve()
    const ev = new Event('pointermove') as PointerEvent
    Object.defineProperty(ev, 'clientX', { value: 25 })
    Object.defineProperty(ev, 'clientY', { value: 75 })
    dynamic.dispatchEvent(ev)
    expect(dynamic.style.getPropertyValue('--my-lg-mx')).toBe('25.0%')
    expect(dynamic.style.getPropertyValue('--my-lg-my')).toBe('75.0%')

    stop()
    container.remove()
  })
})
