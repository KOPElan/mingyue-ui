# MingYue UI 0.3.5

- 通知面板跟随铃铛，在屏幕边缘为安全区留出空间。窄屏与横屏下列表可独立滚动，背景更清晰。
- Dock 的应用角标和更多计数随图标一起移动，运行指示点保持原位。减少动态效果时停用图标位移。纯 HTML 可将 `.my-dock-badge` 放进 `.my-dock-tile`。
- `MyCommandPalette` 支持 `v-model:query`、外部筛选、加载提示与按 `group` 分组。异步结果到达时按条目 ID 保留当前选择，默认仍使用本地筛选。
- 降低暗色玻璃表面跟随鼠标的高光强度，浅色主题保持不变。
- Core、Vue 和 AI 包同步至 0.3.5。升级时一起更新 Core 和 Vue，以使用新的角标样式。

# MingYue UI 0.3.4

- `MyPathInput` 将 `id`、`name` 和标签、描述、校验相关的 ARIA 属性传给原生输入框。配合 `MyFormField` 可点击标签聚焦、关联提示和错误信息，并用 `FormData` 读取路径。布局类和样式仍应用于外层。
- `my-prose` 在 CSS 重置后保留普通列表的项目符号和编号。嵌入 `MyCodeBlock` 时只显示一层边框，普通 `pre` 的排版不变。
- 三种布局密度统一控制桌面顶栏、侧栏、页面标题和预览区的间距。文档站默认使用紧凑布局，框架默认值仍为标准。新增 `MyPreview.contentDensity`，可单独指定示例内容的密度。
- Core、Vue、AI、文档站和 Playground 同步更新至 0.3.4。

# MingYue UI 0.3.3

- `MyUpload` 卸载后不再启动排队中的自动上传。调用 `await submit()` 会等待已开始的请求完成，避免重复上传或提前关闭表单。
- `MyDatePicker` 按毫秒比较时间边界，`09:00` 和 `09:00:00` 等价。跨午夜区间和日期时间切换使用相同的比较规则。
- Core、Vue、AI 包与文档同步至 0.3.3，现有调用方式保持兼容。

# MingYue UI 0.3.2

- `MySegmented responsive` 随父容器收紧间距，优先显示文字，保留纯图标模式和横向滚动。
- `MyAppShell compactTitle` 在标题栏不足 380px 时隐藏装饰图标和分隔线，保留返回、标题和操作。
- `MyRadioGroup variant="card"` 支持自动换行的单选卡片、描述和 `icon` 插槽。保留原生单选、禁用和校验。
- 三项能力均需显式开启。同步更新 Core、Vue、文档示例与 AI 清单。

# MingYue UI 0.3.1

- MyDataTable 新增 `responsive="list"` 和 `actionColumn`。窄屏展示紧凑记录，原有布尔属性保留卡片模式，桌面布局和勾选事件不变。
- MyToolbar 支持数字 priority 和共享 icon 插槽，按优先级保留按钮，菜单与按钮沿用原始顺序。
- MyDatePicker 在弹性布局中保留默认宽度，可用 width 设置外层宽度，表单属性仍传给 input。
- MyForm 可开启 nativeValidation。浏览器先检查输入约束，通过后仍运行自定义校验。
- createMingYueLocale 接受响应式语言或 getter，已挂载组件的默认文案、日历和数值格式随语言更新，显式标签优先。

# MingYue UI 0.3.0

## 从 0.2.5 升级

1. Vue 项目需要 Vue ^3.5.13。旧版类型声明在 Vue 3.4 和早期 3.5 下存在泛型兼容问题。纯 HTML 仍可独立使用 Core。
2. 将 @mingyue-ui/core、@mingyue-ui/vue 和可选的 @mingyue-ui/ai 一起升级到 0.3.0。继续在入口先后导入 Core CSS 和 Vue CSS。
3. MyNavList 的 compact 模式自带悬停与键盘提示。删除重复的业务提示，或传入 `:tooltip="false"`。MyResponsiveNav 默认在 lg 以下打开抽屉。MyDrawer 默认挂载到 body，contained 仅用于局部非模态场景。
4. MyDataTable 的 responsive 需要显式开启。表单默认仍为纵向，layout="horizontal" 在容器小于 32rem 时回到纵向。
5. 语言配置与密度均为可选项。用 `app.use(createMingYueLocale({ locale: 'zh-CN' }))` 设置语言。需要覆盖全局浮层时将 data-my-density 设在 html 上。

## 新增能力

- 从 51 个 Vue 组件扩展到 82 个。新增响应式布局、抽屉、页面导航、表单校验、日期时间、搜索选择、上传、级联、树形、折叠、步骤条和移动端操作面板。
- 增加 MyLoading、MySkeleton、MyResult、MyTabs、MyToolbar、MyList、MyListItem、MyInputGroup、MyPasswordInput 和 MyStatistic。
- 新增简中、繁中和英文文案、每周起始日、三档密度、移动端安全区及底部吸附操作。复用 Core 样式，支持键盘焦点与减少动效。
- 文档分为 12 类，包含交互示例、设计规范、响应式预览与 CSS 索引。AI 清单、组件类型和消费端测试同步更新。
