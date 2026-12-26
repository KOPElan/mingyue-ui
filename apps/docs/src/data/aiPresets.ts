export type AiPresetKey = 'clean' | 'nested' | 'backdrop' | 'webkit'

export const AI_CHECKER_PRESETS: Record<AiPresetKey, string> = {
  clean: `<template>
  <MyGlass pill>悬浮玻璃条</MyGlass>
  <div class="overflow-y-auto">
    <MyCapsule>滚动区安全胶囊</MyCapsule>
  </div>
</template>
<style>
.custom {
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
</style>`,
  nested: `<template>
  <div class="my-glass">
    <MyGlass pill>错误的嵌套玻璃</MyGlass>
  </div>
</template>`,
  backdrop: `<template>
  <div class="my-modal-backdrop backdrop-blur-md">
    <MyGlass>模糊会失效</MyGlass>
  </div>
</template>`,
  webkit: `<style>
.custom {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
</style>`,
}
