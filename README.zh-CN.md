<a href="https://mingyue.pidanlabs.com/ui/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/brand/mingyue.svg">
    <img src="apps/brand/mingyue-light.svg" width="112" alt="MingYue">
  </picture>
</a>

# MingYue UI

[English](README.md) · 简体中文

[中文文档](https://mingyue.pidanlabs.com/ui/) · [Vue 交互演练场](https://mingyue.pidanlabs.com/ui/playground/) · [纯 HTML 示例](https://mingyue.pidanlabs.com/ui/html/) · [明月官网](https://mingyue.pidanlabs.com/)

MingYue UI 源自[明月](https://github.com/KOPElan/mingyue)的液态玻璃界面。纯 HTML 项目可以直接使用基础样式和光学折射引擎。Vue 3 项目还可以使用 **82 个组件**，搭建响应式导航、表单、数据表格和多窗口桌面。

## 与明月的关系

明月是一套以单个二进制文件交付的 Linux 服务器管理工具和私人云门户。MingYue UI 最初从明月的桌面、应用窗口和 Dock 中提取，现在明月通过 npm 使用 `@mingyue-ui/*`。通用样式、组件和 Chromium 玻璃渲染检查规则在这里维护，明月业务专用的布局留在应用仓库。

## 项目结构

| 包或应用 | 状态 | 用途 |
| --- | --- | --- |
| [`@mingyue-ui/core`](packages/core) | **v0.3.5** | 提供 `my-*` 基础样式、深浅主题变量、四档控件高度（26、32、36、42 px）、8 套强调色、5 套壁纸、Chromium SVG 折射引擎和纯 HTML 可用的全局脚本。可通过 `attachLiquidGlass` 或 `observeLiquidGlass` 启用折射。 |
| [`@mingyue-ui/vue`](packages/vue) | **v0.3.5** | 提供 82 个 Vue 3 组件，涵盖布局、导航、表单、数据展示、浮层和桌面窗口，另有 `v-my-glass` 指令及 `useToast()`、`useConfirm()`、`useAppHeader()` 等组合式函数。 |
| [`@mingyue-ui/ai`](packages/ai) | **v0.3.5** | 提供 `llms.txt`、包含 82 个组件的 `manifest.json`、适用于编程助手的 `SKILL.md`、静态检查函数 `checkSource` 和 `mingyue-ui` 命令行工具。 |
| [`@mingyue-ui/docs`](apps/docs) | **v0.3.5** | 中英文文档站，分为 12 类，包含设计指南、交互示例、CSS 速查和组件 API。 |
| [`@mingyue-ui/playground`](apps/playground) | **v0.3.5** | 中英文 Vue 3 交互演练场，可体验组件和多窗口联动。 |
| [`apps/demo-html`](apps/demo-html) | **v0.3.5** | 无需框架的中英文 HTML 示例。 |
| `@mingyue-ui/react` | 规划中 | 计划提供 React 18 和 19 组件、`useLiquidGlass` Hook 和基于 `createPortal` 的浮层。 |

## 快速开始

### 纯 HTML

直接引入 Core 的 CSS 和全局脚本即可，无需安装 Vue 或 Tailwind CSS。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mingyue-ui/core@0.3.5/dist/mingyue-ui.css" />
<script src="https://cdn.jsdelivr.net/npm/@mingyue-ui/core@0.3.5/dist/index.global.js"></script>
<script>
  const ui = MingYueUI.initMingYueUI({ defaultMode: 'dark', defaultAccent: 'blue' })
</script>

<div class="my-glass my-pill" data-my-glass>
  <button class="my-btn" data-variant="primary" data-size="sm">主要操作</button>
  <button class="my-btn" data-variant="ghost" data-size="sm">次要操作</button>
</div>
```

### Vue 3

```bash
npm install vue@^3.5.13 @mingyue-ui/core@0.3.5 @mingyue-ui/vue@0.3.5
```

```ts
import '@mingyue-ui/core/css'
import '@mingyue-ui/vue/css'
import { createApp } from 'vue'
import { createMingYueLocale, MingYueUIPlugin, ensureLiquidDefsRoot } from '@mingyue-ui/vue'
import App from './App.vue'

ensureLiquidDefsRoot()
createApp(App)
  .use(createMingYueLocale({ locale: 'zh-CN' }))
  .use(MingYueUIPlugin)
  .mount('#app')
```

组件内置文案和日历支持简体中文（`zh-CN`）、繁体中文（`zh-TW`）和英文（`en`）。给 `locale` 传入 ref 或 getter 即可在运行时切换语言。

## 四层玻璃材质的使用规则

在 Chromium 中，嵌套使用 `backdrop-filter` 可能导致内层模糊失效。请按元素所在位置选择材质。

1. **悬浮玻璃**。悬浮胶囊、Dock、弹出菜单和对话框使用 `.my-glass`，通过 `[data-my-glass]` 或 `v-my-glass` 开启 SVG 折射。
2. **内容区胶囊**。滚动区域内的按钮组和分段控件使用 `.my-capsule`，用 CSS 高光表现层次，无需背景模糊。
3. **工作区面板**。半透明内容区使用 `.my-panel`、`.my-subpanel` 或 `.my-card`。窗口背景 `.my-window-glass-bg` 和窗口内容放在同一级，背景置于内容下方。
4. **浮层遮罩**。`.my-modal-backdrop` 和 `.my-sidebar-backdrop` 仅使用半透明底色，避免在遮罩上设置 `backdrop-filter`，让弹窗自身保留模糊效果。

自定义 CSS 中，请将 `-webkit-backdrop-filter` 写在 `backdrop-filter` 前面。

## AI 工具链（`@mingyue-ui/ai`）

```bash
# 将组件使用规范安装到项目中，目标可选 agents、claude 或 cursor
npx @mingyue-ui/ai init --target agents

# 检查 CSS、Vue、HTML 和 JSX 文件中的玻璃材质与模糊规则
npx @mingyue-ui/ai check src/

# 输出给大模型的速查文档或机器可读的组件清单
npx @mingyue-ui/ai llms
npx @mingyue-ui/ai llms --manifest
```

## 本地开发

```bash
npm install
npm run typecheck
npm test
npm run ai:check
npm run build
npm run test:packages  # 使用 NodeNext 和 Bundler 验证打包后的类型声明
npm run check:docs     # 检查文档样式、类型和英文翻译
npm run dev:docs       # 中文 http://localhost:5179/ 和英文 http://localhost:5179/en/
npm run dev:playground # Vue 交互演练场 http://localhost:5180/
npm run build:docs     # 将双语文档、示例和 AI 规范构建到 apps/demo-html/dist
npm run dev:demo       # 纯 HTML 示例 http://localhost:5178/
```

构建后的站点以 `/` 为中文入口，`/en/` 为英文入口。两种语言共用页面和示例源码。修改中文文案时，请同步更新[英文词条](apps/i18n/en.json)，并运行 `npm run check:docs`。如有漏译，检查会列出原文和文件路径。

## 升级与验证 0.3.5

请同时升级 Core 和 Vue。Dock 角标随图标移动，通知面板避开屏幕边缘，暗色玻璃的鼠标高光更柔和。接入远程搜索时，在 `MyCommandPalette` 上绑定 `v-model:query`，设置 `:filterable="false"`，传入 `loading` 和带 `group` 的条目。默认仍为本地筛选。

请查看[更新日志](CHANGELOG.md)，了解 Vue `^3.5.13` 的版本要求以及导航、语言和布局密度选项。

依次执行 `npm ci` 和 `npm run test:release`，可以构建完整站点、校验公开类型、运行测试并检查 AI 规则。类型检查覆盖锁定的 Vue 版本和最低支持版本，后者会下载到临时目录。

浏览器回归测试需要 Python Playwright 和 Chromium。用静态服务器将 `apps/demo-html/dist` 发布到本机 7071 端口，再运行 `python scripts/test-docs.py`。可通过 `DOCS_URL`、`BROWSER` 和 `BROWSER_PATH` 指定站点地址、浏览器引擎和可执行文件路径。

## 0.3.2 引入的窄屏布局

- 在宽度受限的父容器中启用 `MySegmented responsive`。当容器宽度小于 384 px 时，组件收起装饰图标并缩小标签内边距。纯图标标签会保留图标，长标签可以横向滚动。
- 启用 `MyAppShell compactTitle`，可在宽度小于 380 px 时隐藏图标和分隔线。配合 `wrapCenter` 可将中间的控件移到第二行。
- 带说明文字的单选项可以使用 `MyRadioGroup variant="card"`，并为选项组设置无障碍名称。可选的 `icon` 插槽接收 `option`。横向卡片根据 `--my-radio-card-min` 换行，默认值为 `9rem`。

## 许可证

MIT © KOPElan
