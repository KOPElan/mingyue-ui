<template>
  <div
    class="my-ambient-bg"
    :style="{ backgroundColor: isLight ? '#edf2f8' : '#07080d' }"
    aria-hidden="true"
  >
    <!-- 1. Custom image wallpaper -->
    <template v-if="hasImage">
      <div class="my-ambient-layer" :style="imageLayerStyle" />
      <div class="my-ambient-layer" :style="veilLayerStyle" />
    </template>

    <!-- 2. Curated gradient preset -->
    <template v-else-if="activePreset">
      <div
        class="my-ambient-layer"
        :style="{ background: isLight ? activePreset.lightBg : activePreset.darkBg }"
      />
      <div v-if="dots" class="my-ambient-layer" :style="dotLayerStyle" />
    </template>

    <!-- 3. Default Nebula atmospheric orbs -->
    <template v-else>
      <div
        class="my-ambient-layer"
        :style="{
          background: isLight
            ? 'linear-gradient(135deg, #dcebff 0%, #eef3fb 55%, #e2e7f7 100%)'
            : 'linear-gradient(135deg, #101322 0%, #090a10 55%, #05060a 100%)',
        }"
      />
      <div
        class="my-ambient-orb"
        :style="{
          top: '-16%',
          left: '-10%',
          width: '58vw',
          height: '58vw',
          background: isLight
            ? 'radial-gradient(circle, rgba(56,189,248,0.42), rgba(129,140,248,0.24) 55%, transparent 72%)'
            : 'radial-gradient(circle, rgba(14,165,233,0.26), rgba(79,70,229,0.14) 55%, transparent 72%)',
        }"
      />
      <div
        class="my-ambient-orb"
        :style="{
          bottom: '-20%',
          right: '-8%',
          width: '62vw',
          height: '62vw',
          background: isLight
            ? 'radial-gradient(circle, rgba(34,211,238,0.34), rgba(167,139,250,0.26) 55%, transparent 72%)'
            : 'radial-gradient(circle, rgba(6,182,212,0.2), rgba(124,58,237,0.14) 55%, transparent 72%)',
        }"
      />
      <div v-if="dots" class="my-ambient-layer" :style="dotLayerStyle" />
    </template>

    <!-- 4. Optional vibrant refraction orbs for floating Liquid Glass headers -->
    <template v-if="orbs">
      <div
        class="my-refraction-orb"
        :style="{
          width: '340px',
          height: '340px',
          top: '4%',
          left: '8%',
          opacity: isLight ? 0.34 : 0.46,
          background: 'radial-gradient(circle, #38bdf8 0%, #6366f1 65%, transparent 100%)',
        }"
      />
      <div
        class="my-refraction-orb"
        :style="{
          width: '380px',
          height: '380px',
          bottom: '6%',
          right: '8%',
          opacity: isLight ? 0.34 : 0.46,
          background: 'radial-gradient(circle, #ec4899 0%, #8b5cf6 65%, transparent 100%)',
        }"
      />
      <div
        class="my-refraction-orb"
        :style="{
          width: '280px',
          height: '280px',
          top: '40%',
          right: '22%',
          opacity: isLight ? 0.34 : 0.46,
          background: 'radial-gradient(circle, #10b981 0%, #06b6d4 65%, transparent 100%)',
        }"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getWallpaperPreset, isImageWallpaper, type ResolvedTheme } from '@mingyue-ui/core'

const props = withDefaults(
  defineProps<{
    theme?: ResolvedTheme
    wallpaper?: string
    blur?: number
    dim?: number
    dots?: boolean
    orbs?: boolean
  }>(),
  {
    theme: 'dark',
    wallpaper: '',
    blur: 0,
    dim: 35,
    dots: true,
    orbs: false,
  },
)

const isLight = computed(() => props.theme === 'light')
const trimmed = computed(() => props.wallpaper.trim())
const hasImage = computed(() => isImageWallpaper(trimmed.value))
const activePreset = computed(() => {
  if (!trimmed.value.startsWith('preset:')) return null
  return getWallpaperPreset(trimmed.value)
})

const imageLayerStyle = computed(() => {
  const b = Math.max(0, Math.min(24, props.blur))
  return {
    backgroundImage: `url("${trimmed.value.replace(/"/g, '\\"')}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    filter: b > 0 ? `blur(${b}px)` : 'none',
    transform: b > 0 ? 'scale(1.06)' : 'scale(1)',
  }
})

const veilLayerStyle = computed(() => {
  const alpha = (Math.max(0, Math.min(80, props.dim)) / 100).toFixed(2)
  return {
    backgroundColor: isLight.value ? `rgba(241, 245, 249, ${alpha})` : `rgba(6, 8, 15, ${alpha})`,
  }
})

const dotLayerStyle = computed(() => ({
  opacity: isLight.value ? 0.07 : 0.12,
  backgroundImage: isLight.value
    ? 'radial-gradient(rgba(15, 23, 42, 0.35) 1px, transparent 1px)'
    : 'radial-gradient(rgba(255, 255, 255, 0.22) 1px, transparent 1px)',
  backgroundSize: '44px 44px',
}))
</script>

<style scoped>
.my-ambient-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  transition: background-color 0.3s ease;
}
.my-ambient-layer {
  position: absolute;
  inset: 0;
  transition: all 0.35s ease;
}
.my-ambient-orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(80px);
  pointer-events: none;
}
.my-refraction-orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(22px);
  pointer-events: none;
}
</style>
