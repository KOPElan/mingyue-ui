<template>
  <div class="my-stack my-flow">
    <DocDemoCard
      title="交互预览"
      :vue-code="meta.vueCode"
      :html-code="meta.htmlCode"
    >
      <!-- 按钮 -->
      <template v-if="meta.id === 'button'">
        <div class="my-row">
          <MyButton variant="primary" @click="toast.success('点击了 Primary')">主要操作</MyButton>
          <MyButton variant="secondary">次要操作</MyButton>
          <MyButton variant="soft">柔和强调</MyButton>
          <MyButton variant="ghost">幽灵按钮</MyButton>
          <MyButton variant="danger">危险操作</MyButton>
          <MyButton variant="danger-solid">确认删除</MyButton>
        </div>
        <div class="my-row">
          <MyButton variant="primary" size="xs">XS 26px</MyButton>
          <MyButton variant="primary" size="sm">SM 32px</MyButton>
          <MyButton variant="primary" size="md">MD 36px</MyButton>
          <MyButton variant="primary" size="lg">LG 42px</MyButton>
          <MyButton variant="secondary" size="icon" aria-label="刷新" @click="toast.info('已刷新')">
            <RefreshCw :size="15" />
          </MyButton>
          <MyButton variant="primary" loading>加载中</MyButton>
          <MyButton variant="secondary" disabled>已禁用</MyButton>
        </div>
      </template>

      <!-- 图标砖与裸图标 -->
      <template v-else-if="meta.id === 'icon-tile'">
        <div class="my-row">
          <div class="my-field my-center"
            v-for="item in tileExamples"
            :key="item.surface"
          >
            <MySquircleIcon :surface="item.surface" size="md">
              <component :is="item.icon" :size="18" />
            </MySquircleIcon>
            <code class="my-muted my-xs">{{ item.surface }}</code>
          </div>
        </div>
        <div class="my-row">
          <MySquircleIcon v-for="tone in bareTones" :key="tone" bare :tone="tone" size="sm">
            <Sparkles :size="16" />
          </MySquircleIcon>
        </div>
      </template>

      <!-- 头像与头像组 -->
      <template v-else-if="meta.id === 'avatar'">
        <div class="my-stack">
          <div class="my-row" data-gap="md">
            <MyAvatar name="Elan" size="xs" tone="blue" />
            <MyAvatar name="MingYue" size="sm" tone="violet" status="online" />
            <MyAvatar name="Agent" size="md" tone="emerald" shape="squircle" status="busy" />
            <MyAvatar name="Core UI" size="lg" tone="amber" />
            <MyAvatarGroup :max="3" :items="avatarMembers" size="sm" />
          </div>
          <!-- Verify zero transparency bleed over vertical timeline lines -->
          <div class="my-stack my-thread">
            <div class="my-thread-line" aria-hidden="true" />
            <div class="my-row">
              <MyAvatar name="A" size="sm" tone="blue" />
              <span class="my-muted my-sm">@agent · 不透明实心底色，竖线不会穿透头像</span>
            </div>
            <div class="my-row">
              <MyAvatar name="E" size="sm" tone="slate" />
              <span class="my-muted my-sm">@elan · 回复了该任务</span>
            </div>
          </div>
        </div>
      </template>

      <!-- 徽章与筛选标签 -->
      <template v-else-if="meta.id === 'badge-chip'">
        <div class="my-row">
          <MyBadge tone="neutral">默认</MyBadge>
          <MyBadge tone="info">信息</MyBadge>
          <MyBadge tone="accent">强调</MyBadge>
          <MyBadge tone="success">运行中</MyBadge>
          <MyBadge tone="warning">待审批</MyBadge>
          <MyBadge tone="danger">异常</MyBadge>
        </div>
        <MyChipGroup label="应用分类">
          <MyChip v-for="c in chipItems" :key="c" :active="activeChip === c" @click="activeChip = c">
            {{ c }}
          </MyChip>
        </MyChipGroup>
      </template>

      <!-- 分段切换 -->
      <template v-else-if="meta.id === 'segmented'">
        <div class="my-stack" data-gap="md">
          <div class="my-row">
            <MySegmented v-model="segVal" :options="segOptions" />
            <MySegmented v-model="viewMode" icon-only aria-label="显示方式" :options="[{value: 'list', label: '列表'}, {value: 'grid', label: '网格'}]">
              <template #item-icon="{ option }">
                <component :is="option.value === 'list' ? LayoutList : LayoutGrid" :size="15" />
              </template>
            </MySegmented>
            <MySegmented v-model="segVal" size="sm" :options="[{ value: 'overview', label: '紧凑' }, { value: 'tasks', label: '模式' }]" />
          </div>
          <label class="my-stack" data-gap="sm">
            <span>容器最大宽度 {{ segmentWidth }}px · 小于 384px 时收起图标</span>
            <MyRange v-model="segmentWidth" :min="200" :max="520" />
          </label>
          <div class="my-row" :style="{ maxWidth: segmentWidth + 'px' }">
            <MySegmented v-model="shareTab" responsive aria-label="共享类型" variant="glass" :options="shareSegOptions">
              <template #item-icon="{ option }">
                <Share2 class="my-accent-text" v-if="option.value === 'smb'" :size="14" />
                <Network class="my-accent-text" v-else :size="14" />
              </template>
            </MySegmented>
          </div>
        </div>
      </template>

      <!-- 液态玻璃与胶囊 -->
      <template v-else-if="isGlassDemo">
        <div class="my-row">
          <MyGlass class="my-row my-pill-content" pill hover>
            <Sparkles :size="14" />
            <span class="my-sm">L1 折射玻璃</span>
          </MyGlass>
          <MyCapsule>
            <MyButton variant="ghost"><LayoutList :size="14" /><span>列表</span></MyButton>
            <MyButton variant="ghost"><LayoutGrid :size="14" /><span>网格</span></MyButton>
            <MyButton variant="primary"><Plus :size="14" /><span>新建</span></MyButton>
          </MyCapsule>
          <MyCapsule glass label="窗口操作">
            <MyButton variant="secondary" size="icon-sm" aria-label="刷新" @click="toast.info('刷新')"><RefreshCw :size="15" /></MyButton>
            <MyButton variant="ghost" size="icon-sm" aria-label="新窗口"><ExternalLink :size="14" /></MyButton>
            <MyButton variant="ghost" size="icon-sm" aria-label="全屏"><Maximize2 :size="14" /></MyButton>
            <MyButton variant="ghost" size="icon-sm" aria-label="关闭"><X :size="15" /></MyButton>
          </MyCapsule>
        </div>
        <MyPanel class="my-inset">
          <div class="my-semibold my-sm">L3 主工作区面板 (.my-panel)</div>
          <MyPanel class="my-muted my-sm my-inset-sm my-offset" sub>
            次级内嵌面板 (.my-subpanel)
          </MyPanel>
        </MyPanel>
      </template>

      <!-- 顶栏导航（Header） -->
      <template v-else-if="meta.id === 'navbar'">
        <div class="my-stack" data-gap="md">
          <div class="my-muted my-semibold my-xs">一体式通栏（variant="unified"）</div>
          <MyNavbar variant="unified" :sticky="false" :container="false">
            <template #brand>
              <div class="my-row my-nowrap">
                <BrandMark :theme="theme" :size="26" />
                <strong class="my-sm">MingYue UI</strong>
                <MyBadge tone="accent">v0.3.4</MyBadge>
              </div>
            </template>
            <a href="#/overview" class="my-navbar-link" data-active="true">文档</a>
            <a href="#/css-reference" class="my-navbar-link">Class 速查</a>
            <a :href="links.playground" target="_blank" rel="noopener" class="my-navbar-link">Playground</a>
            <template #actions>
              <MyButton variant="ghost" size="icon-sm" aria-label="切换主题" @click="$emit('toggle-theme')"><Sun :size="15" /></MyButton>
              <MyButton variant="soft" size="icon-sm" aria-label="设置" @click="$emit('open-inspector')"><Settings :size="15" /></MyButton>
            </template>
          </MyNavbar>

          <div class="my-muted my-semibold my-xs my-offset">三段式悬浮顶栏（variant="split"）</div>
          <MyNavbar
            variant="split"
            wrap-center
            :sticky="false"
            :container="false"
            title="共享管理"
            show-back
            @back="toast.info('触发 @back 返回门户桌面')"
          >
            <template #icon>
              <Share2 class="my-accent-text" :size="16" />
            </template>
            <template #center>
              <MySegmented v-model="shareTab" variant="glass" :options="shareSegOptions">
                <template #item-icon="{ option }">
                  <Share2 class="my-accent-text" v-if="option.value === 'smb'" :size="14" />
                  <Network class="my-accent-text" v-else :size="14" />
                </template>
              </MySegmented>
            </template>
            <template #actions>
              <MyButton variant="ghost" size="icon-sm" aria-label="刷新" @click="toast.info('刷新')"><RefreshCw :size="15" /></MyButton>
              <MyButton variant="ghost" size="icon-sm" aria-label="新窗口"><ExternalLink :size="14" /></MyButton>
              <MyButton variant="ghost" size="icon-sm" aria-label="最大化"><Maximize2 :size="14" /></MyButton>
              <MyButton variant="ghost" size="icon-sm" aria-label="关闭"><X :size="15" /></MyButton>
            </template>
          </MyNavbar>
        </div>
      </template>

      <!-- 侧边导航列表 -->
      <template v-else-if="meta.id === 'nav-list'">
        <MyFlex align="center" gap="md">
          <MySwitch v-model="demoNavCompact" label="收起为图标栏" />
          <MySwitch v-model="demoNavTooltip" label="图标提示" :disabled="!demoNavCompact" />
          <MySwitch v-model="demoNavHorizontal" label="横向导航" />
          <MySwitch v-model="demoNavAccent" label="选中项使用强调色" />
        </MyFlex>
        <MyFlex align="start" gap="lg">
          <MyPanel class="my-inset-sm" :class="{ 'my-rail-width': !demoNavCompact && !demoNavHorizontal }">
            <MyNavList
              v-model="demoNavActive"
              :groups="demoNavGroups"
              :accent="demoNavAccent"
              :compact="demoNavCompact"
              :tooltip="demoNavTooltip"
              :horizontal="demoNavHorizontal"
              aria-label="系统导航示例"
              :class="{ 'my-compact-rail': demoNavCompact && !demoNavHorizontal }"
            >
              <template v-if="!demoNavHorizontal && !demoNavCompact" #header>
                <button
                  type="button"
                  class="my-btn my-ink"
                  data-variant="ghost"
                  data-size="xs"
                  @click="toast.info('返回门户桌面')"
                >
                  <span>← 返回门户桌面</span>
                </button>
                <MyBadge>系统</MyBadge>
              </template>
              <template #item-icon="{ item }">
                <component :is="demoNavIcons[item.id]" :size="15" />
              </template>
              <template v-if="!demoNavCompact" #item-action="{ item }">
                <MyButton
                  v-if="item.id === 'agent'"
                  variant="ghost" size="icon-xs" aria-label="查看 Agent Hub 详情"
                  @click="toast.info('查看 Agent Hub 详情，当前选中项保持不变')"
                >
                  <ExternalLink :size="14" />
                </MyButton>
              </template>
              <template v-if="!demoNavHorizontal && !demoNavCompact" #footer>
                <MyPanel class="my-field my-inset-sm" sub>
                  <div class="my-row my-between my-xs">
                    <strong class="my-ink">juxing</strong>
                    <span class="my-positive">● 在线</span>
                  </div>
                  <div class="my-row my-between my-muted my-xs">
                    <span>CPU 5%</span>
                    <span>内存 (16%)</span>
                  </div>
                </MyPanel>
                <div class="my-row my-between my-muted my-xs">
                  <span>MingYue</span>
                  <span>v3.0.0-dev</span>
                </div>
              </template>
            </MyNavList>
          </MyPanel>
          <MyCard class="my-flexible" padding="sm">
            <MyFlex direction="column" gap="md">
              <MySquircleIcon surface="blue" size="md"><component :is="demoNavIcons[demoNavActive]" :size="22" /></MySquircleIcon>
              <strong aria-live="polite">{{ demoNavGroups[0]?.items.find(item => item.id === demoNavActive)?.label }}</strong>
              <span class="my-muted my-sm" v-if="demoNavCompact && demoNavTooltip">
                悬停或按 Tab 聚焦图标可查看标题。试试机器人图标，提示中还会显示副标题和徽标。
              </span>
              <span v-else class="my-muted my-sm">选择导航项切换栏目，收起后可开启图标提示。</span>
            </MyFlex>
          </MyCard>
        </MyFlex>
      </template>

      <!-- 卡片与 Widget -->
      <template v-else-if="meta.id === 'card'">
        <div class="my-stack" data-gap="md">
          <div class="my-grid-2">
            <MyCard title="处理器与系统负载" glass hover>
              <template #icon><Cpu class="my-accent-text" :size="16" /></template>
              <div class="my-row my-between">
                <span class="my-numeric my-stat-value">
                  4.2<small class="my-accent-text">%</small>
                </span>
                <span class="my-muted my-sm">24 核心</span>
              </div>
              <MyProgress :value="14" />
              <template #footer>
                <span>系统架构: linux/amd64</span>
                <span>Load: 1.38 / 0.95 / 0.91</span>
              </template>
            </MyCard>

            <MyCard title="物理内存与主存储" glass hover>
              <template #icon><HardDrive class="my-accent-text" :size="16" /></template>
              <div class="my-stack" data-gap="sm">
                <div class="my-row my-between my-xs">
                  <span>内存 (16%)</span>
                  <span class="my-muted my-numeric">4.8 GB / 30.6 GB</span>
                </div>
                <MyProgress :value="16" />
                <div class="my-row my-between my-xs my-offset">
                  <span>磁盘 / (47%)</span>
                  <span class="my-muted my-numeric">175.7 GB / 392.7 GB</span>
                </div>
                <MyProgress :value="47" tone="success" />
              </div>
            </MyCard>
          </div>

          <MyCard title="普通内容区面板卡片（默认 L3）" subtitle="不开启 glass 时自动使用低干扰 .my-panel">
            <template #extra><MyBadge tone="success">运行中</MyBadge></template>
            <span class="my-muted my-sm">
              所有内部区域均为自定义插槽，可放入表格、趋势图、快捷操作或表单内容。
            </span>
          </MyCard>
        </div>
      </template>

      <!-- 窗口与标题栏（Header） -->
      <template v-else-if="meta.id === 'window-header'">
        <div class="my-row">
          <MyButton variant="primary" @click="windowDemoOpen = true">
            <AppWindow :size="15" />
            <span>打开应用窗口（含 HeaderPortal）</span>
          </MyButton>
          <MySwitch v-model="windowDemoMax" label="最大化" />
          <MySwitch v-model="windowBackdrop" label="点击遮罩关闭" />
          <MySwitch v-model="windowEsc" label="按 Esc 关闭" />
        </div>
        <label class="my-stack" data-gap="sm">
          <span>全屏标题栏最大宽度 {{ shellWidth }}px · 小于 380px 时收起图标</span>
          <MyRange v-model="shellWidth" :min="260" :max="600" />
        </label>
        <MyPreview :max-width="shellWidth + 'px'" height="74px">
          <MyAppShell compact-title wrap-center title="文件管理器" @back="toast.info('返回上一级')">
            <template #icon><Folder :size="16" /></template>
            <template #actions><MyButton variant="ghost" size="icon-sm" aria-label="刷新" @click="toast.info('刷新列表')"><RefreshCw :size="15" /></MyButton></template>
          </MyAppShell>
        </MyPreview>
        <MyWindowModal
          v-model:open="windowDemoOpen"
          v-model:maximized="windowDemoMax"
          :close-on-backdrop="windowBackdrop"
          :close-on-esc="windowEsc"
          title="文件管理器示例"
          :labels="{ refresh: '刷新', fullscreen: '全屏打开', maximize: '最大化', restore: '还原', close: '关闭' }"
          @fullscreen="toast.info('已触发 @fullscreen 事件')"
        >
          <template #icon>
            <MySquircleIcon bare tone="amber" size="xs">
              <Folder :size="16" />
            </MySquircleIcon>
          </template>
          <WindowPortalDemo />
        </MyWindowModal>
      </template>

      <!-- 侧边栏与分栏 -->
      <template v-else-if="meta.id === 'sidebar'">
        <div class="my-row">
          <MyButton variant="secondary" size="sm" @click="demoLeftCollapsed = !demoLeftCollapsed">
            {{ demoLeftCollapsed ? '展开左侧栏' : '折叠左侧栏' }}
          </MyButton>
          <MyButton variant="secondary" size="sm" @click="demoRightCollapsed = !demoRightCollapsed">
            {{ demoRightCollapsed ? '展开右侧栏' : '折叠右侧栏' }}
          </MyButton>
        </div>
        <MySplitLayout class="my-subpanel my-split-frame">
          <template #left>
            <MySidebar v-model:collapsed="demoLeftCollapsed" side="left" width="160px" collapsed-width="48px">
              <div class="my-muted my-xs my-inset-sm">{{ demoLeftCollapsed ? '⚙' : '左侧导航区' }}</div>
            </MySidebar>
          </template>
          <div class="my-sm my-inset">
            <strong>主内容区 (.my-split-main)</strong>
            <p class="my-muted my-offset">由 v-model:collapsed 驱动平滑展开/收起。</p>
          </div>
          <template #right>
            <MySidebar v-model:collapsed="demoRightCollapsed" side="right" width="170px">
              <div class="my-muted my-xs my-inset-sm">右侧检查器</div>
            </MySidebar>
          </template>
        </MySplitLayout>
      </template>

      <!-- 底部程序坞 -->
      <template v-else-if="meta.id === 'dock'">
        <div class="my-row">
          <MyBadge tone="success">底部 Dock 已启用</MyBadge>
          <span class="my-muted">点击窗口图标打开应用窗口示例，在“更多”中切换到侧边导航。</span>
          <MySwitch
            :model-value="dockAutoHide"
            label="自动隐藏（悬停屏幕底部热区展开）"
            @update:model-value="(v) => $emit('update-dock-auto-hide', v)"
          />
        </div>
      </template>

      <!-- 命令面板 -->
      <template v-else-if="meta.id === 'command-palette'">
        <div class="my-row">
          <MyButton variant="primary" @click="$emit('open-command')">
            <Search :size="15" />
            <span>呼出命令面板（⌘K / Ctrl+K）</span>
          </MyButton>
        </div>
      </template>

      <!-- 面包屑路径 -->
      <template v-else-if="meta.id === 'breadcrumb'">
        <div class="my-stack">
          <MyBreadcrumb :items="crumbs" @select="onCrumbSelect" />
          <MyBreadcrumb capsule :items="crumbs" @select="onCrumbSelect">
            <template #prefix>
              <MyButton variant="ghost" size="icon-xs" aria-label="返回上级" @click="onCrumbUp">
                <ArrowUp :size="14" />
              </MyButton>
              <span class="my-divider" />
            </template>
            <template #suffix>
              <span class="my-divider" />
              <MyButton variant="ghost" size="icon-xs" aria-label="收藏目录" @click="toast.success('已收藏当前路径')">
                <Star :size="14" />
              </MyButton>
            </template>
          </MyBreadcrumb>
        </div>
      </template>

      <!-- 输入框与选择器 -->
      <DensityExample v-else-if="meta.id === 'density'" />
      <ToolbarExample v-else-if="meta.id === 'toolbar'" />
      <TabsExample v-else-if="meta.id === 'tabs'" />
      <PasswordExample v-else-if="meta.id === 'password'" />
      <ListExample v-else-if="meta.id === 'list'" />
      <StatisticExample v-else-if="meta.id === 'statistic'" />
      <LoadingExample v-else-if="meta.id === 'loading'" />
      <ResultExample v-else-if="meta.id === 'result'" />
      <UploadExample v-else-if="meta.id === 'upload'" />
      <CascaderExample v-else-if="meta.id === 'cascader'" />
      <CollapseExample v-else-if="meta.id === 'collapse'" />
      <StepsExample v-else-if="meta.id === 'steps'" />
      <ActionSheetExample v-else-if="meta.id === 'action-sheet'" />
      <DatePickerExample v-else-if="meta.id === 'date-picker'" />
      <SearchSelectExample v-else-if="meta.id === 'search-select'" />
      <TreeExample v-else-if="meta.id === 'tree'" />
      <ResponsiveTableExample v-else-if="meta.id === 'responsive-table'" />
      <TextExample v-else-if="meta.id === 'text'" />
      <FormExample v-else-if="meta.id === 'form'" />
      <NumberExample v-else-if="meta.id === 'input-number'" />
      <DescriptionsExample v-else-if="meta.id === 'descriptions'" />
      <template v-else-if="meta.id === 'input-select'">
        <div class="my-grid-2">
          <MyInput v-model="demoText" placeholder="默认 36px 输入框…" />
          <MySelect v-model="demoSelect" :options="selectOptions" />
          <MyInput v-model="demoBadText" :invalid="true" placeholder="校验错误状态" />
          <MyInput model-value="禁用状态" disabled />
        </div>
        <MyTextarea v-model="demoTextarea" :rows="2" placeholder="输入多行描述…" />
        <div class="my-grid-2">
          <div class="my-capsule my-input-group my-input-prefix">
            <MyInput v-model="demoImage" size="sm" aria-label="镜像名" placeholder="nginx:alpine" />
            <MyButton size="sm" :disabled="!demoImage" @click="demoImage = ''">清空</MyButton>
          </div>
          <div class="my-capsule my-input-group my-input-prefix">
            <MyTextarea v-model="demoMessage" :rows="1" aria-label="消息" placeholder="输入消息…" />
            <MyButton size="sm" :disabled="!demoMessage" @click="demoMessage = ''">清空</MyButton>
          </div>
        </div>
      </template>

      <!-- 搜索框 -->
      <template v-else-if="meta.id === 'search'">
        <div class="my-grid-2">
          <MySearchInput v-model="demoSearch" size="sm" placeholder="紧凑 32px 搜索框…" />
          <MySearchInput v-model="demoSearch" size="md" shortcut="⌘K" placeholder="默认 36px 搜索框…" />
        </div>
        <div class="my-field-width">
          <MySearchInput v-model="demoSearch" variant="glass" size="lg" placeholder="玻璃态 42px 搜索框…" />
        </div>
      </template>

      <!-- 路径自动补全 -->
      <template v-else-if="meta.id === 'path-input'">
        <MyFormField class="my-field-width" :for-id="pathId" name="folder" label="项目目录"
          hint="支持键盘上下键与 Tab / Enter 自动补全目录。" required v-slot="{ control }">
          <MyPathInput
            v-bind="control"
            v-model="demoPath"
            :fetch-suggestions="fetchDemoPaths"
            placeholder="/home/elan/"
            @select="(item) => toast.info(`已选中：${item.path}`)"
          />
        </MyFormField>
      </template>

      <!-- 图标选择器 -->
      <template v-else-if="meta.id === 'icon-picker'">
        <div class="my-field-width">
          <MyIconPicker v-model="pickedIcon" :options="pickerOptions" placeholder="搜索或选择 Lucide 图标…">
            <template #preview="{ value }">
              <MySquircleIcon surface="blue" size="md">
                <component :is="pickerIconMap[value] || Folder" :size="18" />
              </MySquircleIcon>
            </template>
            <template #option-icon="{ item }">
              <component :is="pickerIconMap[item.value] || Folder" :size="18" />
            </template>
          </MyIconPicker>
        </div>
        <span class="my-muted my-xs">当前选中：<code class="my-code">{{ pickedIcon }}</code></span>
      </template>

      <!-- 开关与复选框 -->
      <template v-else-if="meta.id === 'toggle'">
        <div class="my-row">
          <MySwitch v-model="demoSwitch" label="全屏时自动隐藏 Dock" />
          <MyCheckbox v-model="demoCheck" label="启用 Chromium SVG 透镜折射" />
        </div>
      </template>

      <!-- 光学滑块 -->
      <template v-else-if="meta.id === 'slider'">
        <div class="my-stack my-field-width">
          <div class="my-row my-between my-sm">
            <span>模拟折射强度</span>
            <code class="my-code">{{ demoRange }}%</code>
          </div>
          <MyRange v-model="demoRange" :min="0" :max="100" />
        </div>
      </template>

      <!-- 表单域与单选组 -->
      <template v-else-if="meta.id === 'form-radio'">
        <div class="my-grid-2">
          <MyFormField
            label="服务名称"
            for-id="demo-service-name"
            required
            hint="仅限小写字母与短横线。"
            :error="demoFieldInvalid ? '服务名称不能为空' : ''"
          >
            <MyInput id="demo-service-name" v-model="demoServiceName" :invalid="demoFieldInvalid" placeholder="mingyue-ui" />
          </MyFormField>

          <MyFormField label="部署目标" hint="选择发布后的预览环境。">
            <MyRadioGroup
              v-model="demoRadioEnv"
              variant="card"
              aria-label="部署目标"
              :options="radioEnvOptions"
            />
          </MyFormField>
        </div>
        <div class="my-row">
          <MySwitch v-model="demoFieldInvalid" label="切换校验错误态" />
          <MyRadioGroup v-model="demoRadioMode" :options="[{ value: 'fast', label: '快速' }, { value: 'safe', label: '稳健' }]" />
        </div>
      </template>

      <!-- 弹窗对话框 -->
      <template v-else-if="meta.id === 'modal'">
        <div class="my-row" data-gap="md">
          <MyButton variant="primary" @click="modalOpen = true">打开毛玻璃弹窗</MyButton>
          <MySwitch v-model="modalShowClose" label="显示右上角关闭按钮" />
        </div>
        <MyModal v-model:open="modalOpen" :show-close="modalShowClose" close-label="关闭" :surface-opacity="modalAlpha / 100" title="确认发布文档站">
          <label class="my-stack">
            <span>背景不透明度 {{ modalAlpha }}%</span>
            <MyRange v-model="modalAlpha" :min="0" :max="100" />
          </label>
          <p class="my-lead my-sm">
            遮罩层仅使用半透明暗底（零 blur），对话框主体保持清晰的折射模糊。
          </p>
          <template #footer>
            <MyButton variant="ghost" @click="modalOpen = false">取消</MyButton>
            <MyButton variant="primary" @click="confirmModal">确认发布</MyButton>
          </template>
        </MyModal>
      </template>


      <!-- 确认对话框 -->
      <template v-else-if="meta.id === 'confirm-dialog'">
        <div class="my-row">
          <MyButton variant="primary" @click="triggerConfirmPrimary">命令式常规确认</MyButton>
          <MyButton @click="triggerPrompt">输入文件名</MyButton>
          <MyButton variant="danger" @click="triggerConfirmDanger">命令式危险删除确认</MyButton>
        </div>
      </template>

      <!-- 气泡与下拉菜单 -->
      <template v-else-if="meta.id === 'popover-menu'">
        <div class="my-row">
          <MyPopover v-model:open="popoverOpen" placement="bottom-start">
            <template #trigger>
              <MyButton variant="secondary">打开气泡浮层</MyButton>
            </template>
            <div class="my-field my-menu-width my-inset-sm">
              <strong class="my-sm">毛玻璃浮层</strong>
              <span class="my-muted my-xs">透明度跟随右侧检查器实时调节。</span>
            </div>
          </MyPopover>
          <MyMenu
            v-model:open="menuOpen"
            label="操作菜单"
            :items="demoMenuItems"
            @select="(item) => toast.info(`点击菜单：${item.label}`)"
          >
            <template #trigger>
              <MyButton variant="soft">操作菜单</MyButton>
            </template>
            <template #item="{ item }"><strong>{{ item.label }}</strong></template>
          </MyMenu>
        </div>
      </template>

      <!-- 全局通知 -->
      <template v-else-if="meta.id === 'toast'">
        <div class="my-row">
          <MyButton variant="soft" @click="toast.info('正在同步索引…')">信息通知</MyButton>
          <MyButton variant="primary" @click="toast.success('保存成功！')">成功通知</MyButton>
          <MyButton variant="secondary" @click="toast.warning('请注意模糊嵌套规则')">警告通知</MyButton>
          <MyButton variant="danger" @click="toast.error('连接超时，请重试')">错误通知</MyButton>
        </div>
      </template>

      <!-- 通知中心 -->
      <template v-else-if="meta.id === 'notification-bell'">
        <div class="my-row" data-gap="md">
          <MyNotificationBell
            variant="secondary"
            :items="demoNotifications"
            @select="onNotifySelect"
            @mark-all-read="markAllDemoRead"
            @clear="demoNotifications = []"
          >
            <template #icon><Bell :size="16" /></template>
            <template #footer="{ close }">
              <span class="my-muted">点击任意可跳转消息试试</span>
              <MyButton variant="ghost" size="xs" @click="close">关闭</MyButton>
            </template>
          </MyNotificationBell>
          <MyButton variant="ghost" size="sm" @click="resetDemoNotifications">恢复示例通知</MyButton>
        </div>
      </template>

      <!-- 提示横幅与进度 -->
      <template v-else-if="meta.id === 'alert-progress'">
        <div class="my-grid-2">
          <MyAlert tone="info" title="提示">服务已就绪。</MyAlert>
          <MyAlert tone="success" title="成功">测试服部署完成。</MyAlert>
        </div>
        <div class="my-stack">
          <MyProgress :value="38" height="6px" fill="linear-gradient(90deg, #38bdf8, #67e8f9)" aria-label="CPU" />
          <MyProgress :value="74" tone="success" />
        </div>
        <div class="my-row">
          <span class="my-spinner" data-size="sm" />
          <span class="my-spinner" />
          <div class="my-field my-grow my-rail-width">
            <div class="my-skeleton my-line" />
            <div class="my-skeleton my-line-short" />
          </div>
        </div>
      </template>

      <!-- 文字提示 -->
      <template v-else-if="meta.id === 'tooltip'">
        <div class="my-row" data-gap="md">
          <MyTooltip content="上方提示" placement="top">
            <MyButton variant="secondary" size="sm">Top</MyButton>
          </MyTooltip>
          <MyTooltip content="下方提示" placement="bottom">
            <MyButton variant="secondary" size="sm">Bottom</MyButton>
          </MyTooltip>
          <MyTooltip content="左侧提示" placement="left">
            <MyButton variant="secondary" size="sm">Left</MyButton>
          </MyTooltip>
          <MyTooltip content="右侧提示" placement="right">
            <MyButton variant="secondary" size="sm">Right</MyButton>
          </MyTooltip>
          <MyTooltip content="AI Agents" subtitle="3 个待审批事项" :badge="3" placement="top">
            <MyButton variant="soft" size="sm">富文本悬浮卡</MyButton>
          </MyTooltip>
        </div>
      </template>

      <!-- 分页器 -->
      <template v-else-if="meta.id === 'pagination'">
        <div class="my-stack">
          <MyPagination v-model:page="demoPage" :total="186" :page-size="20" />
          <span class="my-muted my-xs">当前页码：<code class="my-code">{{ demoPage }}</code></span>
        </div>
      </template>

      <!-- 表格与空状态 -->
      <template v-else-if="meta.id === 'table-empty'">
        <div class="my-stack">
          <div class="my-row my-pill-content">
            <template v-if="tableSelected.length > 0">
              <MyCapsule>
                <span class="my-xs">已选 {{ tableSelected.length }} 项</span>
                <MyButton variant="danger" size="xs" @click="tableSelected = []">清除选择</MyButton>
              </MyCapsule>
            </template>
            <template v-else>
              <span class="my-muted my-sm">勾选一行，再按住 Shift 勾选另一行即可连续选择</span>
            </template>
            <MySwitch v-model="tableEmptyMode" label="预览空状态" />
          </div>

          <MyDataTable
            v-model:selected-keys="tableSelected"
            :columns="tableColumns"
            :rows="tableEmptyMode ? [] : tableRows"
            responsive selectable range-selection preserve-selection
            empty-title="没有匹配的服务"
            empty-description="切换上方开关即可恢复示例数据。"
          >
            <template #cell-status="{ value }">
              <MyBadge :tone="value === '在线' ? 'success' : 'accent'">{{ value }}</MyBadge>
            </template>
            <template #empty>
              <MyEmptyState title="暂无匹配的服务" description="尝试重置筛选条件或新建一个实例。">
                <template #icon><Inbox :size="20" /></template>
                <template #actions>
                  <MyButton variant="primary" size="sm" @click="tableEmptyMode = false">恢复数据</MyButton>
                </template>
              </MyEmptyState>
            </template>
          </MyDataTable>

          <MyPagination v-model:page="demoPage" :total="tableEmptyMode ? 0 : 120" :page-size="20" />
        </div>
      </template>

      <!-- 迷你趋势图 -->
      <template v-else-if="meta.id === 'sparkline'">
        <MyPanel class="my-inset">
          <div class="my-row my-between my-xs">
            <span class="my-semibold">实时网络吞吐量</span>
            <span class="my-muted">↓ 42 MB/s · ↑ 18 MB/s</span>
          </div>
          <MySparkline
            :values="[12, 24, 18, 42, 35, 62, 48, 55, 38, 66]"
            :secondary="[6, 12, 14, 18, 22, 16, 28, 24, 20, 30]"
            :height="68"
            show-grid
          />
        </MyPanel>
      </template>

      <!-- 环境壁纸背景 -->
      <template v-else-if="meta.id === 'ambient-bg'">
        <div class="my-muted my-sm">点击预设即可实时切换背景氛围：</div>
        <div class="my-row">
          <MyChip
            v-for="p in WALLPAPER_PRESETS"
            :key="p.id || 'nebula'"
            :active="currentWallpaper === p.id"
            @click="$emit('update-wallpaper', p.id)"
          >
            {{ p.label }}
          </MyChip>
        </div>
      </template>

      <!-- 代码块 -->
      <template v-else-if="meta.id === 'code-block'">
        <MyCodeBlock
          title="install.sh"
          language="bash"
          :code="sampleCodeBlock"
          @copy="() => toast.success('已复制安装命令')"
        />
      </template>
    </DocDemoCard>

    <DocApiTable :props="meta.props" :events="meta.events" :slots="meta.slots" />
  </div>
</template>

<script setup lang="ts">
import { links } from '../../../i18n/site'
import BrandMark from '../components/BrandMark.vue'
import {
  Activity,
  AppWindow,
  ArrowUp,
  Bell,
  Bot,
  Box,
  Cpu,
  ExternalLink,
  Folder,
  Globe,
  HardDrive,
  Image,
  Inbox,
  LayoutGrid,
  LayoutList,
  Maximize2,
  Network,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Sun,
  Terminal,
  UserCog,
  X,
} from 'lucide-vue-next'
import { computed, ref, useId, type Component } from 'vue'
import {
  MyAlert,
  MyAvatar,
  MyAvatarGroup,
  MyBadge,
  MyAppShell,
  MyBreadcrumb,
  MyButton,
  MyCapsule,
  MyCard,
  MyCheckbox,
  MyChip,
  MyChipGroup,
  MyCodeBlock,
  MyDataTable,
  MyEmptyState,
  MyFormField,
  MyGlass,
  MyIconPicker,
  MyInput,
  MyMenu,
  MyModal,
  MyNavbar,
  MyFlex,
  MyNavList,
  MyNotificationBell,
  MyPagination,
  MyPanel,
  MyPathInput,
  MyPopover,
  MyProgress,
  MyPreview,
  MyRadioGroup,
  MyRange,
  MySearchInput,
  MySegmented,
  MySelect,
  MySidebar,
  MySparkline,
  MySplitLayout,
  MySquircleIcon,
  MySwitch,
  MyTextarea,
  MyTooltip,
  MyWindowModal,
  WALLPAPER_PRESETS,
  useConfirm,
  useToast,
  type MyAvatarGroupItem,
  type MyBreadcrumbItem,
  type MyIconPickerItem,
  type MyIconSurface,
  type MyIconTone,
  type MyMenuItem,
  type MyNavListGroup,
  type MyNotificationItem,
  type MyPathSuggestion,
  type MyRadioOption,
  type MyTableColumn,
} from '@mingyue-ui/vue'
import type { DocPageMeta } from '../data/docPages'
import DocApiTable from '../components/DocApiTable.vue'
import DocDemoCard from '../components/DocDemoCard.vue'
import DensityExample from '../examples/DensityExample.vue'
import ToolbarExample from '../examples/ToolbarExample.vue'
import TabsExample from '../examples/TabsExample.vue'
import PasswordExample from '../examples/PasswordExample.vue'
import ListExample from '../examples/ListExample.vue'
import StatisticExample from '../examples/StatisticExample.vue'
import LoadingExample from '../examples/LoadingExample.vue'
import ResultExample from '../examples/ResultExample.vue'
import UploadExample from '../examples/UploadExample.vue'
import CascaderExample from '../examples/CascaderExample.vue'
import CollapseExample from '../examples/CollapseExample.vue'
import StepsExample from '../examples/StepsExample.vue'
import ActionSheetExample from '../examples/ActionSheetExample.vue'
import DatePickerExample from '../examples/DatePickerExample.vue'
import SearchSelectExample from '../examples/SearchSelectExample.vue'
import TreeExample from '../examples/TreeExample.vue'
import ResponsiveTableExample from '../examples/ResponsiveTableExample.vue'
import TextExample from '../examples/TextExample.vue'
import FormExample from '../examples/FormExample.vue'
import NumberExample from '../examples/NumberExample.vue'
import DescriptionsExample from '../examples/DescriptionsExample.vue'
import WindowPortalDemo from '../components/WindowPortalDemo.vue'

const props = defineProps<{
  theme: string
  meta: DocPageMeta
  currentWallpaper: string
  dockAutoHide: boolean
}>()

defineEmits<{
  'update-wallpaper': [id: string]
  'update-dock-auto-hide': [val: boolean]
  'open-command': []
  'open-inspector': []
  'toggle-theme': []
}>()

const toast = useToast()
const confirmApi = useConfirm()
const isGlassDemo = computed(() => props.meta.id === 'glass-capsule')

const tileExamples: { surface: MyIconSurface; icon: Component }[] = [
  { surface: 'amber', icon: Folder },
  { surface: 'violet', icon: Send },
  { surface: 'cyan', icon: Box },
  { surface: 'blue', icon: Settings },
  { surface: 'emerald', icon: Bot },
  { surface: 'rose', icon: Activity },
  { surface: 'obsidian', icon: Terminal },
]
const bareTones: MyIconTone[] = ['sky', 'indigo', 'cyan', 'teal', 'violet', 'emerald', 'amber', 'rose', 'slate']

const demoLeftCollapsed = ref(false)
const demoRightCollapsed = ref(false)
const windowDemoOpen = ref(false)
const windowDemoMax = ref(false)
const windowBackdrop = ref(false)
const windowEsc = ref(true)

const segmentWidth = ref(440)
const shellWidth = ref(480)
const segVal = ref('overview')
const segOptions = [
  { value: 'overview', label: '概览' },
  { value: 'tasks', label: '任务', badge: 4 },
  { value: 'logs', label: '日志' },
]
const shareTab = ref('smb')
const shareSegOptions = [
  { value: 'smb', label: 'Samba 共享', count: 0 },
  { value: 'nfs', label: 'NFS 导出', count: 0 },
]

const demoNavAccent = ref(true)
const demoNavCompact = ref(true)
const demoNavTooltip = ref(true)
const demoNavHorizontal = ref(false)
const demoNavActive = ref('system')
const demoNavGroups: MyNavListGroup[] = [
  {
    label: '系统设置',
    items: [
      { id: 'system', label: '系统中心' },
      { id: 'portal', label: '门户设置' },
      { id: 'account', label: '账户设置' },
      { id: 'apps', label: '应用设置' },
      { id: 'agent', label: 'Agent Hub 设置', subtitle: '任务与审批', badge: 3, badgeTone: 'accent' },
      { id: 'icons', label: '图标设置' },
      { id: 'store', label: '商店设置' },
    ],
  },
]
const demoNavIcons: Record<string, Component> = {
  system: ShieldCheck,
  portal: LayoutGrid,
  account: UserCog,
  apps: Settings,
  agent: Bot,
  icons: Image,
  store: Store,
}

const chipItems = ['全部', '基础组件', '布局与导航', '表单录入']
const activeChip = ref('全部')

const demoText = ref('')
const demoBadText = ref('invalid-value')
const demoSelect = ref('dev')
const selectOptions = [
  { value: 'dev', label: '开发环境' },
  { value: 'staging', label: '测试服' },
  { value: 'prod', label: '生产环境' },
]
const demoTextarea = ref('')
const demoImage = ref('')
const demoMessage = ref('')
const demoRange = ref(64)
const demoCheck = ref(true)
const demoSwitch = ref(true)
const demoSearch = ref('')
const pathId = useId()
const demoPath = ref('/home/elan/')

const modalOpen = ref(false)
const modalShowClose = ref(true)
const modalAlpha = ref(86)
const viewMode = ref('list')
const demoServiceName = ref('mingyue-ui-docs')
const demoFieldInvalid = ref(false)
const demoRadioEnv = ref('staging')
const demoRadioMode = ref('fast')
const radioEnvOptions: MyRadioOption[] = [
  { value: 'dev', label: '开发环境', description: '本地热更新预览' },
  { value: 'staging', label: '测试服', description: '192.168.100.200:7071' },
  { value: 'prod', label: '生产环境', description: '只读示例', disabled: true },
]
const popoverOpen = ref(false)


async function triggerConfirmPrimary() {
  const ok = await confirmApi.ask({
    title: '重新构建文档站',
    message: '将同步 Core、Vue、Playground 与 AI 规范文件。',
    confirmText: '开始构建',
  })
  if (ok) toast.success('用户点击了「开始构建」')
  else toast.info('已取消操作')
}

async function triggerPrompt() {
  const name = await confirmApi.prompt({ title: '重命名', initial: '文档', placeholder: '文件名' })
  if (name !== null) toast.success(`已输入「${name}」`)
}

async function triggerConfirmDanger() {
  const ok = await confirmApi.danger('删除测试容器', '该操作将移除本地预览实例且不可恢复。', '确认删除')
  if (ok) toast.warning('用户确认了危险删除操作')
  else toast.info('已取消删除')
}
const menuOpen = ref(false)

const demoMenuItems: MyMenuItem[] = [
  { id: 'lbl', sectionLabel: '常用操作' },
  { id: 'rename', label: '重命名', shortcut: 'F2' },
  { id: 'copy', label: '复制路径', shortcut: '⌘C' },
  { id: 'div', divider: true },
  { id: 'delete', label: '删除项目', tone: 'danger', shortcut: '⌫' },
]

function confirmModal() {
  modalOpen.value = false
  toast.success('已确认操作')
}

const DEMO_FS: MyPathSuggestion[] = [
  { label: 'packages', path: '/home/elan/packages', isDir: true, hint: '目录' },
  { label: 'apps', path: '/home/elan/apps', isDir: true, hint: '目录' },
  { label: 'mingyue-ui', path: '/home/elan/mingyue-ui', isDir: true, hint: '目录' },
  { label: 'README.md', path: '/home/elan/README.md', isDir: false, hint: '3.4 KB' },
]

function fetchDemoPaths(query: string): MyPathSuggestion[] {
  const q = query.trim().toLowerCase()
  if (!q) return DEMO_FS
  return DEMO_FS.filter((item) => item.path.toLowerCase().includes(q) || item.label.toLowerCase().includes(q))
}

const crumbs: MyBreadcrumbItem[] = [
  { label: 'home', value: '/home' },
  { label: 'elan', value: '/home/elan' },
  { label: 'projects', value: '/home/elan/projects' },
  { label: 'mingyue-ui', value: '/home/elan/projects/mingyue-ui' },
]

function onCrumbSelect(item: MyBreadcrumbItem) {
  toast.info(`跳转目录：${item.value}`)
}

function onCrumbUp() {
  toast.info('返回上级目录：/home/elan/projects')
}

const sampleCodeBlock = `npm install @mingyue-ui/core @mingyue-ui/vue lucide-vue-next
npx @mingyue-ui/ai init --target agents
npx @mingyue-ui/ai check src/`

const demoPage = ref(1)
const tableSelected = ref<Array<string | number>>([])
const tableEmptyMode = ref(false)
const tableColumns: MyTableColumn[] = [
  { key: 'name', label: '服务名称' },
  { key: 'status', label: '状态', width: '100px' },
  { key: 'path', label: '访问路径' },
]
const tableRows = [
  { id: 'docs', name: 'MingYue UI 文档站', status: '在线', path: '/' },
  { id: 'pg', name: 'Vue 3 Playground', status: '在线', path: '/playground/' },
  { id: 'html', name: '纯 HTML Demo', status: '演示', path: '/html/' },
]

const avatarMembers: MyAvatarGroupItem[] = [
  { id: 1, name: 'Elan', tone: 'blue', status: 'online' },
  { id: 2, name: 'Agent', tone: 'violet', status: 'busy' },
  { id: 3, name: 'Core', tone: 'emerald' },
  { id: 4, name: 'Vue', tone: 'amber' },
  { id: 5, name: 'AI', tone: 'rose' },
]

// P3 IconPicker demo
const pickedIcon = ref('folder')
const pickerIconMap: Record<string, Component> = {
  folder: Folder,
  send: Send,
  box: Box,
  terminal: Terminal,
  activity: Activity,
  bot: Bot,
  settings: Settings,
  harddrive: HardDrive,
  globe: Globe,
  bell: Bell,
  shield: ShieldCheck,
  sparkles: Sparkles,
}
const pickerOptions: MyIconPickerItem[] = [
  { value: 'folder', label: '文件', group: '系统应用', keywords: ['files', 'dir'] },
  { value: 'send', label: '快传', group: '系统应用', keywords: ['anydrop'] },
  { value: 'box', label: '容器', group: '系统应用', keywords: ['docker'] },
  { value: 'terminal', label: '终端', group: '系统应用', keywords: ['ssh'] },
  { value: 'activity', label: '运维', group: '系统应用', keywords: ['ops'] },
  { value: 'bot', label: 'Agent', group: '系统应用', keywords: ['ai'] },
  { value: 'settings', label: '设置', group: '通用图标', keywords: ['config'] },
  { value: 'harddrive', label: '磁盘', group: '通用图标', keywords: ['disk'] },
  { value: 'globe', label: '网络', group: '通用图标', keywords: ['web'] },
  { value: 'bell', label: '通知', group: '通用图标', keywords: ['notify'] },
  { value: 'shield', label: '安全', group: '通用图标', keywords: ['auth'] },
  { value: 'sparkles', label: '光学', group: '通用图标', keywords: ['glass'] },
]

// P3 NotificationBell demo
function createSampleNotifications(): MyNotificationItem[] {
  return [
    {
      id: 1,
      title: 'AI Agents 待审批',
      message: '任务「重构 Docker 镜像清理页」请求执行部署，点击查看摘要与改动差异。',
      time: '2m 前',
      level: 'info',
      read: false,
      clickable: true,
    },
    {
      id: 2,
      title: 'CPU 使用率偏高',
      message: '节点 192.168.100.200 过去 5 分钟均值 88%，请排查后台任务。',
      time: '12m 前',
      level: 'warning',
      read: false,
      clickable: true,
    },
    {
      id: 3,
      title: '测试服部署成功',
      message: 'MingYue UI 文档站与双演练场已更新至最新构建。',
      time: '1h 前',
      level: 'success',
      read: true,
    },
  ]
}
const demoNotifications = ref<MyNotificationItem[]>(createSampleNotifications())
function markAllDemoRead() {
  demoNotifications.value = demoNotifications.value.map((n) => ({ ...n, read: true }))
  toast.success('已全部标为已读')
}
function resetDemoNotifications() {
  demoNotifications.value = createSampleNotifications()
}
function onNotifySelect(item: MyNotificationItem) {
  demoNotifications.value = demoNotifications.value.map((n) => (n.id === item.id ? { ...n, read: true } : n))
  toast.info(`跳转处理通知：${item.title}`)
}
</script>
