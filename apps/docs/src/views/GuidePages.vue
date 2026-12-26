<template>
  <!-- ─── 快速开始 ─── -->
  <div v-if="pageId === 'quickstart'" class="my-stack" data-gap="lg">
    <div class="my-grid-3">
      <a class="my-card-link" href="./playground/" target="_blank" rel="noopener">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <MySquircleIcon surface="blue" size="sm"><Play :size="16" /></MySquircleIcon>
          <ExternalLink :size="14" style="color: var(--my-fg-subtle);" />
        </div>
        <strong style="font-size: 0.9375rem;">Vue 3 Playground</strong>
        <span style="font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.55;">
          保留原始交互演练场，集中预览全部 48 个组件与多窗口联动效果（<code class="my-code">/playground/</code>）。
        </span>
      </a>

      <a class="my-card-link" href="./html/" target="_blank" rel="noopener">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <MySquircleIcon surface="amber" size="sm"><FileCode2 :size="16" /></MySquircleIcon>
          <ExternalLink :size="14" style="color: var(--my-fg-subtle);" />
        </div>
        <strong style="font-size: 0.9375rem;">纯 HTML Demo</strong>
        <span style="font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.55;">
          零构建、零框架依赖的原生 CSS + global JS 演示页（<code class="my-code">/html/</code>）。
        </span>
      </a>

      <button type="button" class="my-card-link" style="text-align: left;" @click="$emit('navigate', 'ai-toolkit')">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <MySquircleIcon surface="violet" size="sm"><Sparkles :size="16" /></MySquircleIcon>
          <ArrowRight :size="14" style="color: var(--my-fg-subtle);" />
        </div>
        <strong style="font-size: 0.9375rem;">AI 原生工具链</strong>
        <span style="font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.55;">
          在线体验静态护栏检查器，获取 <code class="my-code">llms.txt</code> 与 <code class="my-code">manifest.json</code>。
        </span>
      </button>
    </div>

    <MyAlert tone="success" title="本文档站由 100% 纯 MingYue UI 构建">
      已彻底移除 <code>docs.css</code>（0 行站点自定义样式表），全部布局、导航栏、抽屉、代码块、表格、检查器与提示框均直接消费 <code>@mingyue-ui/core</code> 与 <code>@mingyue-ui/vue</code>。
    </MyAlert>

    <div class="my-prose">
      <h2>体系组成与当前阶段</h2>
      <p>
        <strong>MingYue UI</strong> 从 MingYue 桌面沉淀而来，现阶段聚焦打磨 <strong>Core CSS</strong>、<strong>Vue 3 薄封装组件</strong> 与 <strong>AI 规范工具链</strong>；<code class="my-code">@mingyue-ui/react</code> 已规划为未来 Roadmap。
      </p>
      <ul>
        <li><strong>@mingyue-ui/core</strong>（v0.2.0）：零框架原子样式（<code class="my-code">my-*</code>）、双主题 Token、等高标尺、排版工具类与 Chromium 透镜折射引擎。</li>
        <li><strong>@mingyue-ui/vue</strong>（v0.2.0）：48 个 Vue 3 组件、<code class="my-code">v-my-glass</code> 指令、<code class="my-code">useToast()</code>、<code class="my-code">useConfirm()</code> 与 <code class="my-code">useAppHeader()</code>。</li>
        <li><strong>lucide-vue-next</strong>：MingYue 与文档站统一选用的线性图标库，点击左侧「图标（Lucide）」即可检索复制。</li>
      </ul>
    </div>

    <DocDemoCard
      title="快速接入代码"
      description="消费 @mingyue-ui/vue 时请同时引入 Core CSS 与 Vue CSS，并在应用挂载前初始化折射 SVG 根节点。"
      :vue-code="vueInstallCode"
      :html-code="htmlInstallCode"
    >
      <div class="my-row">
        <MyButton variant="primary" @click="$emit('navigate', 'button')">
          <Compass :size="15" />
          <span>从「按钮」开始浏览</span>
        </MyButton>
        <MyButton variant="secondary" @click="$emit('navigate', 'icons')">
          <Sparkles :size="15" />
          <span>浏览 Lucide 图标</span>
        </MyButton>
        <MyButton variant="ghost" @click="$emit('navigate', 'typography-theme')">
          <span>查看高度与排版规范</span>
        </MyButton>
      </div>
    </DocDemoCard>
  </div>

  <!-- ─── 光学材质规范 ─── -->
  <div v-else-if="pageId === 'optical-system'" style="display: flex; flex-direction: column; gap: 1.5rem;">
    <MyAlert tone="warning" title="Chromium 合成器硬约束">
      任何祖先元素一旦拥有 <code class="my-code">backdrop-filter</code> 或位于 <code class="my-code">overflow-y: auto</code> 滚动容器内，子元素的 <code class="my-code">backdrop-filter</code> 都会被静默丢弃。请严格按以下四层分工使用。
    </MyAlert>

    <div class="my-grid-2">
      <MyPanel style="padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem;">
        <div class="my-row" style="justify-content: space-between;">
          <strong>Floating Glass</strong>
          <MyBadge tone="accent">Layer 1</MyBadge>
        </div>
        <p style="margin: 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.6;">
          真实 <code class="my-code">backdrop-filter</code> + SVG 透镜折射。仅用于悬浮顶栏、Dock、弹窗本体与下拉浮层。
        </p>
        <div>
          <MyGlass pill style="display: inline-flex; align-items: center; gap: 0.5rem; height: 36px; padding: 0 1rem; font-size: 0.8125rem;">
            <Sparkles :size="14" />
            <span>实时折射玻璃条</span>
          </MyGlass>
        </div>
      </MyPanel>

      <MyPanel style="padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem;">
        <div class="my-row" style="justify-content: space-between;">
          <strong>Crystal Capsule</strong>
          <MyBadge tone="success">Layer 2</MyBadge>
        </div>
        <p style="margin: 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.6;">
          纯 CSS 高光渐变，<strong>零 backdrop-filter</strong>。可安全放置于滚动容器和卡片内部。
        </p>
        <div>
          <MyCapsule>
            <MyButton variant="ghost">筛选</MyButton>
            <MyButton variant="ghost">排序</MyButton>
            <MyButton variant="primary">新建</MyButton>
          </MyCapsule>
        </div>
      </MyPanel>

      <MyPanel style="padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem;">
        <div class="my-row" style="justify-content: space-between;">
          <strong>Calm Canvas</strong>
          <MyBadge tone="info">Layer 3</MyBadge>
        </div>
        <p style="margin: 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.6;">
          低干扰的半透明内容工作区，确保表格、表单与长文档长时间阅读不疲劳。
        </p>
        <MyPanel sub style="padding: 0.625rem 0.875rem; font-size: 0.8125rem; color: var(--my-fg-muted);">
          次级面板（.my-subpanel）
        </MyPanel>
      </MyPanel>

      <MyPanel style="padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem;">
        <div class="my-row" style="justify-content: space-between;">
          <strong>Overlay Scrim</strong>
          <MyBadge tone="danger">Layer 4</MyBadge>
        </div>
        <p style="margin: 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.6;">
          纯半透明暗色遮罩，<strong>严禁</strong>在此层添加 <code class="my-code">backdrop-blur-*</code>，以免子弹窗失去模糊。
        </p>
        <div style="height: 36px; border-radius: 0.5rem; background: rgba(0, 0, 0, 0.48); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #e2e8f0;">
          仅暗化 · 零 blur
        </div>
      </MyPanel>
    </div>

    <div class="my-prose">
      <h3>自定义 CSS 声明顺序要求</h3>
      <pre><code>/* ✅ 正确：-webkit-backdrop-filter 必须在标准属性之前 */
.custom-glass {
  -webkit-backdrop-filter: blur(var(--my-lg-blur)) saturate(160%);
  backdrop-filter: blur(var(--my-lg-blur)) saturate(160%);
}</code></pre>
    </div>
  </div>

  <!-- ─── 排版与主题系统 ─── -->
  <div v-else-if="pageId === 'typography-theme'" style="display: flex; flex-direction: column; gap: 1.5rem;">
    <DocDemoCard
      title="统一控件高度标尺（Baseline Alignment）"
      description="本次在 Core CSS 中新增了 --my-h-xs / sm / md / lg 四个高度 Token，所有按钮变体、输入框、下拉选择器、搜索框、分段切换与胶囊均严格对齐同一基线。"
      :html-code="heightAlignHtml"
    >
      <div style="display: flex; flex-direction: column; gap: 0.875rem;">
        <div style="font-size: 0.75rem; font-weight: 600; color: var(--my-fg-subtle);">MD 默认档（36px — 同一行严格等高）</div>
        <div class="my-row">
          <MyButton variant="primary">主要按钮</MyButton>
          <MyButton variant="secondary">次要按钮</MyButton>
          <MyButton variant="soft">柔和按钮</MyButton>
          <MyCapsule>
            <MyButton variant="ghost">列表</MyButton>
            <MyButton variant="ghost">网格</MyButton>
          </MyCapsule>
          <MySegmented v-model="alignSeg" :options="[{ value: 'a', label: '概览' }, { value: 'b', label: '详情' }]" />
          <MyInput model-value="输入框 36px" style="width: 140px;" />
          <MySelect model-value="1" :options="[{ value: '1', label: '选择器 36px' }]" style="width: 136px;" />
          <MySearchInput model-value="" placeholder="搜索 36px…" style="width: 150px;" />
        </div>
        <div style="font-size: 0.75rem; font-weight: 600; color: var(--my-fg-subtle); margin-top: 0.25rem;">SM 紧凑档（32px）</div>
        <div class="my-row">
          <MyButton variant="primary" size="sm">主要</MyButton>
          <MyButton variant="secondary" size="sm">次要</MyButton>
          <MyChip :active="true">筛选标签</MyChip>
          <div class="my-segmented" data-size="sm">
            <button type="button" class="my-tab" data-active="true">Vue</button>
            <button type="button" class="my-tab" data-active="false">HTML</button>
          </div>
          <MySearchInput model-value="" size="sm" placeholder="搜索 32px…" style="width: 150px;" />
        </div>
      </div>
    </DocDemoCard>

    <div class="my-table-wrap">
      <table class="my-table">
        <thead>
          <tr>
            <th style="width: 24%;">CSS Token</th>
            <th style="width: 18%;">值（px）</th>
            <th>适用控件</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code class="my-code">--my-h-xs</code></td>
            <td><code>1.625rem</code> (26px)</td>
            <td style="color: var(--my-fg-muted);">超紧凑操作按钮、行内图标按钮（icon-xs）</td>
          </tr>
          <tr>
            <td><code class="my-code">--my-h-sm</code></td>
            <td><code>2rem</code> (32px)</td>
            <td style="color: var(--my-fg-muted);">标题栏/工具栏按钮、筛选标签（MyChip）、sm 分段切换、sm 输入/搜索</td>
          </tr>
          <tr>
            <td><code class="my-code">--my-h-md</code></td>
            <td><code>2.25rem</code> (36px)</td>
            <td style="color: var(--my-fg-muted);">全系统默认基准：所有按钮变体、输入框、下拉框、搜索框、分段切换、胶囊</td>
          </tr>
          <tr>
            <td><code class="my-code">--my-h-lg</code></td>
            <td><code>2.625rem</code> (42px)</td>
            <td style="color: var(--my-fg-muted);">登录/主操作大按钮、强调搜索栏、大尺寸表单输入</td>
          </tr>
        </tbody>
      </table>
    </div>

    <DocDemoCard
      title="段落与文章排版（.my-prose / .my-lead / .my-code）"
      description="组件库已吸收并增强了文档与长文本排版样式，未来 MingYue 内的说明文档、Agent 回复与更新日志也可直接复用。"
      :html-code="proseHtml"
    >
      <MyPanel style="padding: 1.25rem;">
        <article class="my-prose">
          <h2>设计原则：秩序与通透并存</h2>
          <p class="my-lead">
            视觉特效应当退居容器边缘与交互焦点，把清晰、安静、对齐的阅读空间还给内容本身。
          </p>
          <p>
            在日常使用中，推荐搭配 <code class="my-code">.my-panel</code> 与 <code class="my-code">.my-prose</code> 承载正文段落；当需要强调重要约束时，可使用引用块：
          </p>
          <blockquote>
            所有可交互控件在默认尺寸下必须保持 <strong>36px</strong> 等高，避免同行按钮或输入框参差不齐。
          </blockquote>
          <ul>
            <li><strong>明暗双主题</strong>：所有语义色与文字色自动跟随 <code class="my-code">html.light</code> 与深色默认态。</li>
            <li><strong>渐进吸纳</strong>：文档站率先沉淀的新原子类，会按需持续反哺到 <code class="my-code">@mingyue-ui/core</code>。</li>
          </ul>
        </article>
      </MyPanel>
    </DocDemoCard>

    <DocDemoCard
      title="新增基础样式：统计卡、键值对列表与表单域"
      description="Core CSS 新增 .my-stat-card、.my-kv-list、.my-field 与 .my-stack / .my-row / .my-grid-2|3，减少业务与文档页中的重复内联样式。"
      :html-code="basePrimitivesHtml"
    >
      <div class="my-stack">
        <div class="my-grid-3">
          <div class="my-stat-card">
            <span class="my-stat-label">Vue 组件总数</span>
            <span class="my-stat-value">48</span>
            <span class="my-stat-sub">含 P0–P3 完整组件集</span>
          </div>
          <div class="my-stat-card">
            <span class="my-stat-label">光学规范检查</span>
            <span class="my-stat-value">0</span>
            <span class="my-stat-sub">0 errors · 0 warnings</span>
          </div>
          <div class="my-stat-card">
            <span class="my-stat-label">默认控件高度</span>
            <span class="my-stat-value">36px</span>
            <span class="my-stat-sub">--my-h-md 统一基准线</span>
          </div>
        </div>

        <div class="my-grid-2">
          <div class="my-kv-list">
            <div class="my-kv-row">
              <span class="my-kv-key">样式前缀</span>
              <span class="my-kv-val"><code>my-</code></span>
            </div>
            <div class="my-kv-row">
              <span class="my-kv-key">图标体系</span>
              <span class="my-kv-val"><code>lucide-vue-next</code></span>
            </div>
            <div class="my-kv-row">
              <span class="my-kv-key">开源协议</span>
              <span class="my-kv-val">MIT</span>
            </div>
          </div>

          <div class="my-field">
            <label class="my-field-label">
              <span>服务名称</span>
              <span class="my-field-required">*</span>
            </label>
            <MyInput model-value="mingyue-ui-docs" placeholder="输入服务名称…" />
            <span class="my-field-hint">用于区分测试服中的多套预览实例。</span>
          </div>
        </div>
      </div>
    </DocDemoCard>
  </div>

  <!-- ─── CSS Class 速查 ─── -->
  <CssReferencePage
    v-else-if="pageId === 'css-reference'"
    @navigate="$emit('navigate', $event)"
  />

  <!-- ─── 图标（Lucide） ─── -->
  <div v-else-if="pageId === 'icons'" style="display: flex; flex-direction: column; gap: 1.5rem;">
    <MyAlert tone="info" title="MingYue 使用的图标库：lucide-vue-next">
      MingYue 主项目（<code>web/package.json</code>）与本文档站统一采用 <strong>Lucide</strong>（<code class="my-code">lucide-vue-next</code>）线性图标集。推荐常规尺寸 <code class="my-code">:size="16"</code>（工具栏/菜单）与 <code class="my-code">:size="18–20"</code>（Dock/方砖）。
    </MyAlert>

    <div class="my-prose">
      <pre style="margin-top: 0;"><code>npm install lucide-vue-next</code></pre>
    </div>

    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem;">
      <MySearchInput v-model="iconQuery" placeholder="筛选常用图标（如 folder、terminal、bell）…" style="max-width: 340px;" />
      <span style="font-size: 0.8125rem; color: var(--my-fg-muted);">共 {{ filteredIcons.length }} 个常用示例 · 点击复制标签</span>
    </div>

    <div class="my-icon-grid" style="grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));">
      <button
        v-for="item in filteredIcons"
        :key="item.name"
        type="button"
        class="my-icon-option"
        style="padding: 0.875rem 0.5rem; gap: 0.5rem;"
        @click="copyIconTag(item.name)"
      >
        <component :is="item.comp" :size="20" />
        <span style="font-size: 0.72rem; font-family: var(--my-font-mono); color: var(--my-fg-muted);">{{ item.name }}</span>
      </button>
    </div>

    <DocDemoCard
      title="与按钮和图标砖搭配使用"
      description="Lucide 图标继承 currentColor，可直接放入 MyButton 与 MySquircleIcon 中。"
      :vue-code="iconPairCode"
    >
      <div class="my-row">
        <MyButton variant="primary">
          <Upload :size="15" />
          <span>上传文件</span>
        </MyButton>
        <MyButton variant="secondary">
          <Download :size="15" />
          <span>导出备份</span>
        </MyButton>
        <MyButton variant="danger">
          <Trash2 :size="15" />
          <span>删除</span>
        </MyButton>
        <MySquircleIcon surface="amber" size="dock"><Folder :size="20" /></MySquircleIcon>
        <MySquircleIcon surface="violet" size="dock"><Send :size="20" /></MySquircleIcon>
        <MySquircleIcon surface="cyan" size="dock"><Box :size="20" /></MySquircleIcon>
        <MySquircleIcon surface="obsidian" size="dock"><Terminal :size="20" /></MySquircleIcon>
        <MySquircleIcon surface="rose" size="dock"><Activity :size="20" /></MySquircleIcon>
      </div>
    </DocDemoCard>
  </div>

  <!-- ─── AI 工具链 ─── -->
  <div v-else-if="pageId === 'ai-toolkit'" style="display: flex; flex-direction: column; gap: 1.5rem;">
    <section class="my-stage">
      <div class="my-stage-head">
        <div>
          <h3 class="my-section-title" style="font-size: 0.9375rem;">实时光学护栏检查器（Browser-side）</h3>
          <p style="margin: 0.2rem 0 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.5;">
            调用 <code class="my-code">@mingyue-ui/ai/checker</code> 中的同构函数 <code class="my-code">checkSource()</code>，零后端依赖实时扫描。
          </p>
        </div>
        <div class="my-row">
          <MyChip :active="activePreset === 'clean'" @click="applySnippet('clean')">合规示例</MyChip>
          <MyChip :active="activePreset === 'nested'" @click="applySnippet('nested')">嵌套玻璃</MyChip>
          <MyChip :active="activePreset === 'backdrop'" @click="applySnippet('backdrop')">遮罩模糊</MyChip>
          <MyChip :active="activePreset === 'webkit'" @click="applySnippet('webkit')">属性顺序</MyChip>
        </div>
      </div>

      <div style="padding: 1.25rem; display: flex; flex-direction: column; gap: 0.875rem;">
        <MyTextarea
          v-model="checkerCode"
          :rows="7"
          style="font-family: var(--my-font-mono); font-size: 0.8rem;"
        />

        <MyAlert
          v-if="diagnostics.length === 0"
          tone="success"
          title="校验通过（0 errors, 0 warnings）"
        >
          当前代码符合四层光学材质与 Chromium 合成器约束。
        </MyAlert>

        <div v-else style="display: flex; flex-direction: column; gap: 0.5rem;">
          <MyAlert
            v-for="(d, idx) in diagnostics"
            :key="`${d.ruleId}-${d.line}-${idx}`"
            :tone="d.severity === 'error' ? 'danger' : 'warning'"
            :title="`[${d.severity.toUpperCase()}] 第 ${d.line} 行 · ${d.ruleId}`"
          >
            <div>{{ d.message }}</div>
            <div style="margin-top: 0.25rem; opacity: 0.9;">建议修复：{{ d.fix }}</div>
          </MyAlert>
        </div>
      </div>
    </section>

    <div class="my-prose">
      <h3 style="margin-top: 0;">CLI 接入与机器可读规范</h3>
      <pre><code># 将 SKILL.md 护栏规则写入你的项目（支持 agents | claude | cursor）
npx @mingyue-ui/ai init --target agents

# 扫描 CSS / Vue / HTML / JSX 文件
npx @mingyue-ui/ai check src/

# 输出 LLM 速查摘要或结构化清单
npx @mingyue-ui/ai llms --manifest</code></pre>
    </div>

    <div class="my-row">
      <a class="my-btn" data-variant="soft" href="./llms.txt" target="_blank" rel="noopener">
        <FileText :size="15" />
        <span>打开 /llms.txt</span>
      </a>
      <a class="my-btn" data-variant="soft" href="./manifest.json" target="_blank" rel="noopener">
        <Braces :size="15" />
        <span>打开 /manifest.json</span>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  Activity,
  ArrowRight,
  Bell,
  Bot,
  Box,
  Braces,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  Folder,
  Globe,
  HardDrive,
  Home,
  LayoutGrid,
  LayoutList,
  Lock,
  Play,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Trash2,
  Upload,
} from 'lucide-vue-next'
import { computed, ref, type Component } from 'vue'
import { checkSource } from '@mingyue-ui/ai/checker'
import {
  MyAlert,
  MyBadge,
  MyButton,
  MyCapsule,
  MyChip,
  MyGlass,
  MyInput,
  MyPanel,
  MySearchInput,
  MySegmented,
  MySelect,
  MySquircleIcon,
  MyTextarea,
  useToast,
} from '@mingyue-ui/vue'
import CssReferencePage from '../components/CssReferencePage.vue'
import DocDemoCard from '../components/DocDemoCard.vue'
import { AI_CHECKER_PRESETS, type AiPresetKey } from '../data/aiPresets'

defineProps<{
  pageId: string
}>()

defineEmits<{
  navigate: [id: string]
}>()

const toast = useToast()
const alignSeg = ref('a')

const vueInstallCode = `// main.ts
import '@mingyue-ui/core/css'
import '@mingyue-ui/vue/css'
import { createApp } from 'vue'
import { MingYueUIPlugin, ensureLiquidDefsRoot } from '@mingyue-ui/vue'
import App from './App.vue'

ensureLiquidDefsRoot()
createApp(App).use(MingYueUIPlugin).mount('#app')`

const htmlInstallCode = `<link rel="stylesheet" href="@mingyue-ui/core/css" />
<script src="@mingyue-ui/core/global"><\/script>
<script>
  MingYueUI.initMingYueUI({ defaultMode: 'dark', defaultAccent: 'blue' })
<\/script>

<button class="my-btn" data-variant="primary">开始使用</button>`

const heightAlignHtml = `<button class="my-btn" data-variant="primary">主要按钮</button>
<button class="my-btn" data-variant="secondary">次要按钮</button>
<input class="my-input" placeholder="36px 输入框" />
<select class="my-select"><option>36px 选择器</option></select>
<label class="my-search"><input placeholder="36px 搜索…" /></label>`

const proseHtml = `<article class="my-prose">
  <h2>设计原则</h2>
  <p class="my-lead">清晰、安静、对齐的阅读空间。</p>
  <p>搭配 <code class="my-code">.my-panel</code> 承载正文段落。</p>
  <blockquote>所有交互控件默认保持 36px 等高。</blockquote>
</article>`

const basePrimitivesHtml = `<div class="my-grid-3">
  <div class="my-stat-card">
    <span class="my-stat-label">Vue 组件总数</span>
    <span class="my-stat-value">45</span>
  </div>
</div>
<div class="my-kv-list">
  <div class="my-kv-row">
    <span class="my-kv-key">样式前缀</span>
    <span class="my-kv-val">my-</span>
  </div>
</div>
<div class="my-field">
  <label class="my-field-label">服务名称 <span class="my-field-required">*</span></label>
  <input class="my-input" placeholder="输入服务名称…" />
  <span class="my-field-hint">用于区分不同实例。</span>
</div>`

const iconPairCode = `import { Folder, Upload, Download, Trash2 } from 'lucide-vue-next'

<MyButton variant="primary">
  <Upload :size="15" />
  <span>上传文件</span>
</MyButton>
<MySquircleIcon surface="amber" size="dock">
  <Folder :size="20" />
</MySquircleIcon>`

const iconCatalog: { name: string; comp: Component }[] = [
  { name: 'Folder', comp: Folder },
  { name: 'FileText', comp: FileText },
  { name: 'Send', comp: Send },
  { name: 'Box', comp: Box },
  { name: 'Terminal', comp: Terminal },
  { name: 'Activity', comp: Activity },
  { name: 'Bot', comp: Bot },
  { name: 'Settings', comp: Settings },
  { name: 'Search', comp: Search },
  { name: 'Plus', comp: Plus },
  { name: 'Upload', comp: Upload },
  { name: 'Download', comp: Download },
  { name: 'Trash2', comp: Trash2 },
  { name: 'RefreshCw', comp: RefreshCw },
  { name: 'Bell', comp: Bell },
  { name: 'SlidersHorizontal', comp: SlidersHorizontal },
  { name: 'LayoutGrid', comp: LayoutGrid },
  { name: 'LayoutList', comp: LayoutList },
  { name: 'Home', comp: Home },
  { name: 'HardDrive', comp: HardDrive },
  { name: 'Globe', comp: Globe },
  { name: 'Lock', comp: Lock },
  { name: 'ShieldCheck', comp: ShieldCheck },
  { name: 'CheckCircle2', comp: CheckCircle2 },
]

const iconQuery = ref('')
const filteredIcons = computed(() => {
  const q = iconQuery.value.trim().toLowerCase()
  if (!q) return iconCatalog
  return iconCatalog.filter((i) => i.name.toLowerCase().includes(q))
})

async function copyIconTag(name: string) {
  const snippet = `<${name} :size="16" />`
  try {
    await navigator.clipboard.writeText(snippet)
    toast.success(`已复制 ${snippet}`)
  } catch {
    toast.info(`组件名：${name}`)
  }
}

const activePreset = ref<AiPresetKey>('clean')
const checkerCode = ref(AI_CHECKER_PRESETS.clean)

function applySnippet(key: AiPresetKey) {
  activePreset.value = key
  checkerCode.value = AI_CHECKER_PRESETS[key]
}

const diagnostics = computed(() => checkSource('Example.vue', checkerCode.value))
</script>
