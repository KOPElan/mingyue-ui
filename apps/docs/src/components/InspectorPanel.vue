<template>
  <div class="my-stack" data-gap="lg">
    <div class="my-row my-between" v-if="showHeader">
      <strong class="my-sm">主题与光学检查器</strong>
      <MyButton variant="ghost" size="xs" @click="$emit('reset')">重置</MyButton>
    </div>

    <div class="my-field">
      <span class="my-field-label my-muted my-xs">外观模式</span>
      <MySegmented
        :model-value="resolvedTheme"
        :options="[
          { value: 'dark', label: '深色' },
          { value: 'light', label: '浅色' },
        ]"
        @update:model-value="$emit('update:theme', $event)"
      />
    </div>

    <div class="my-field">
      <span class="my-field-label my-muted my-xs">文档布局密度</span>
      <MySegmented
        aria-label="文档布局密度"
        :model-value="density"
        :options="[
          { value: 'compact', label: '紧凑' },
          { value: 'default', label: '标准' },
          { value: 'comfortable', label: '宽松' },
        ]"
        @update:model-value="$emit('update:density', $event)"
      />
      <small class="my-xs my-muted">示例保持原始尺寸。窄屏和触屏会保留更大的点击区域。</small>
    </div>

    <div class="my-field">
      <span class="my-field-label my-muted my-xs">强调色（8 套）</span>
      <div class="my-swatch-grid">
        <button
          v-for="p in ACCENT_PALETTES"
          :key="p.id"
          type="button"
          class="my-swatch"
          :data-active="accent === p.id ? 'true' : 'false'"
          :style="{ background: p.swatch }"
          :title="p.label"
          :aria-label="p.label"
          @click="$emit('update:accent', p.id)"
        />
      </div>
    </div>

    <div class="my-field">
      <span class="my-field-label my-muted my-xs">背景预设（5 套）</span>
      <div class="my-row">
        <MyChip
          v-for="w in WALLPAPER_PRESETS"
          :key="w.id || 'nebula'"
          :active="wallpaper === w.id"
          @click="$emit('update:wallpaper', w.id)"
        >
          {{ w.label }}
        </MyChip>
      </div>
    </div>

    <div class="my-stack" data-gap="sm">
      <span class="my-field-label my-muted my-xs">液态玻璃参数</span>
      <label class="my-field my-xs">
        <span class="my-row my-between">
          <span>模糊半径</span>
          <code class="my-code">{{ glass.blur }}px</code>
        </span>
        <MyRange :model-value="glass.blur" :min="0" :max="24" @update:model-value="$emit('update:glass', 'blur', $event)" />
      </label>
      <label class="my-field my-xs">
        <span class="my-row my-between">
          <span>不透明度</span>
          <code class="my-code">{{ glass.opacity }}%</code>
        </span>
        <MyRange :model-value="glass.opacity" :min="0" :max="60" @update:model-value="$emit('update:glass', 'opacity', $event)" />
      </label>
      <label class="my-field my-xs">
        <span class="my-row my-between">
          <span>折射强度</span>
          <code class="my-code">{{ glass.refraction }}</code>
        </span>
        <MyRange :model-value="glass.refraction" :min="0" :max="44" @update:model-value="$emit('update:glass', 'refraction', $event)" />
      </label>
      <label class="my-field my-xs">
        <span class="my-row my-between">
          <span>色散程度</span>
          <code class="my-code">{{ glass.chroma }}</code>
        </span>
        <MyRange :model-value="glass.chroma" :min="0" :max="100" @update:model-value="$emit('update:glass', 'chroma', $event)" />
      </label>
    </div>

    <div class="my-hr my-offset" />

    <div class="my-stack" data-gap="sm">
      <MySwitch :model-value="dockPinned" label="常驻底部 Dock" @update:model-value="$emit('update:dockPinned', $event)" />
      <MySwitch :model-value="dockAutoHide" label="Dock 自动隐藏" @update:model-value="$emit('update:dockAutoHide', $event)" />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  ACCENT_PALETTES,
  MyButton,
  MyChip,
  MyRange,
  MySegmented,
  MySwitch,
  WALLPAPER_PRESETS,
  type AccentColor,
  type MyDensity,
  type LiquidGlassParams,
  type ResolvedTheme,
} from '@mingyue-ui/vue'

withDefaults(
  defineProps<{
    density: MyDensity
    resolvedTheme: ResolvedTheme
    accent: AccentColor
    wallpaper: string
    glass: LiquidGlassParams
    dockPinned: boolean
    dockAutoHide: boolean
    showHeader?: boolean
  }>(),
  {
    showHeader: true,
  },
)

defineEmits<{
  reset: []
  'update:density': [density: string]
  'update:theme': [mode: string]
  'update:accent': [accent: AccentColor]
  'update:wallpaper': [id: string]
  'update:glass': [key: 'blur' | 'opacity' | 'refraction' | 'chroma', val: number]
  'update:dockPinned': [val: boolean]
  'update:dockAutoHide': [val: boolean]
}>()
</script>
