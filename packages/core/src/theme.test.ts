import { describe, expect, it } from 'vitest'
import {
  applyAccent,
  applyGlassVars,
  applyTheme,
  initTheme,
  isImageWallpaper,
  normalizeAccentColor,
  normalizeThemeMode,
} from './theme'

describe('theme utilities', () => {
  it('normalizes theme modes with dark fallback', () => {
    expect(normalizeThemeMode('light')).toBe('light')
    expect(normalizeThemeMode('dark')).toBe('dark')
    expect(normalizeThemeMode('system')).toBe('system')
    expect(normalizeThemeMode('unknown')).toBe('dark')
  })

  it('toggles html dark/light classes and data-my-theme cleanly', () => {
    expect(applyTheme('light', { persist: false })).toBe('light')
    expect(document.documentElement.classList.contains('light')).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(document.documentElement.dataset.myTheme).toBe('light')

    expect(applyTheme('dark', { persist: false })).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.documentElement.classList.contains('light')).toBe(false)
    expect(document.documentElement.dataset.myTheme).toBe('dark')
  })

  it('distinguishes image wallpapers from preset identifiers', () => {
    expect(isImageWallpaper('/wallpaper.jpg')).toBe(true)
    expect(isImageWallpaper('https://example.com/bg.jpg')).toBe(true)
    expect(isImageWallpaper('preset:aurora')).toBe(false)
    expect(isImageWallpaper('')).toBe(false)
  })

  it('normalizes accent colors and writes --my-accent-* variables to root', () => {
    expect(normalizeAccentColor('emerald')).toBe('emerald')
    expect(normalizeAccentColor('rose')).toBe('rose')
    expect(normalizeAccentColor('invalid')).toBe('blue')

    applyAccent('violet', 'dark', { persist: false })
    expect(document.documentElement.style.getPropertyValue('--my-accent-top')).toBe('#8b5cf6')

    applyAccent('violet', 'light', { persist: false })
    expect(document.documentElement.style.getPropertyValue('--my-accent-top')).toBe('#7c3aed')
  })

  it('writes and clamps Liquid Glass CSS variables cleanly', () => {
    const applied = applyGlassVars({ blur: 4, opacity: 16, refraction: 22, chroma: 30 }, { persist: false })
    expect(applied).toEqual({ blur: 4, opacity: 16, refraction: 22, chroma: 30 })
    expect(document.documentElement.style.getPropertyValue('--my-lg-blur')).toBe('4px')
    expect(document.documentElement.style.getPropertyValue('--my-lg-tint-alpha')).toBe('0.160')
    expect(document.documentElement.style.getPropertyValue('--my-lg-popover-alpha')).toBe('0.500')

    const clamped = applyGlassVars({ blur: 99, opacity: -5, refraction: 100, chroma: 150 }, { persist: false })
    expect(clamped).toEqual({ blur: 24, opacity: 0, refraction: 44, chroma: 100 })
    expect(document.documentElement.style.getPropertyValue('--my-lg-blur')).toBe('24px')
    expect(document.documentElement.style.getPropertyValue('--my-lg-tint-alpha')).toBe('0.000')
    expect(document.documentElement.style.getPropertyValue('--my-lg-popover-alpha')).toBe('0.340')
  })

  it('initializes theme state cleanly without localStorage persistence', () => {
    const state = initTheme({
      persist: false,
      defaultMode: 'light',
      defaultAccent: 'teal',
      defaultGlass: { blur: 6, opacity: 20 },
    })
    expect(state.resolved).toBe('light')
    expect(state.accent).toBe('teal')
    expect(state.glass.blur).toBe(6)
    expect(document.documentElement.dataset.myTheme).toBe('light')
  })
})
