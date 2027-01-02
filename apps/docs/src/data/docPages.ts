import densityExample from '../examples/DensityExample.vue?raw'
import toolbarExample from '../examples/ToolbarExample.vue?raw'
import tabsExample from '../examples/TabsExample.vue?raw'
import passwordExample from '../examples/PasswordExample.vue?raw'
import listExample from '../examples/ListExample.vue?raw'
import statisticExample from '../examples/StatisticExample.vue?raw'
import loadingExample from '../examples/LoadingExample.vue?raw'
import resultExample from '../examples/ResultExample.vue?raw'
import uploadExample from '../examples/UploadExample.vue?raw'
import cascaderExample from '../examples/CascaderExample.vue?raw'
import collapseExample from '../examples/CollapseExample.vue?raw'
import stepsExample from '../examples/StepsExample.vue?raw'
import actionSheetExample from '../examples/ActionSheetExample.vue?raw'
import datePickerExample from '../examples/DatePickerExample.vue?raw'
import searchSelectExample from '../examples/SearchSelectExample.vue?raw'
import treeExample from '../examples/TreeExample.vue?raw'
import responsiveTableExample from '../examples/ResponsiveTableExample.vue?raw'
import textExample from '../examples/TextExample.vue?raw'
import formExample from '../examples/FormExample.vue?raw'
import numberExample from '../examples/NumberExample.vue?raw'
import descriptionsExample from '../examples/DescriptionsExample.vue?raw'

export type DocGroupId =
  | 'guide'
  | 'design'
  | 'basic'
  | 'layout'
  | 'navigation'
  | 'form'
  | 'data'
  | 'overlay'
  | 'feedback'
  | 'mobile'
  | 'desktop'
  | 'tools'

export interface ApiPropRow {
  name: string
  type: string
  default?: string
  desc: string
}

export interface ApiEventRow {
  name: string
  payload: string
  desc: string
}

export interface ApiSlotRow {
  name: string
  desc: string
}

export interface DocPageMeta {
  id: string
  title: string
  subtitle: string
  group: DocGroupId
  badge?: string
  vueNames?: string[]
  cssClasses?: string[]
  legacyAlias?: string[]
  keywords: string[]
  vueCode?: string
  htmlCode?: string
  props?: ApiPropRow[]
  events?: ApiEventRow[]
  slots?: ApiSlotRow[]
}

export const DOC_GROUPS: { id: DocGroupId; label: string }[] = [
  { id: 'guide', label: '开始使用' },
  { id: 'design', label: '设计规范' },
  { id: 'basic', label: '基础组件' },
  { id: 'layout', label: '布局组件' },
  { id: 'navigation', label: '导航组件' },
  { id: 'form', label: '表单组件' },
  { id: 'data', label: '数据展示' },
  { id: 'overlay', label: '浮层组件' },
  { id: 'feedback', label: '反馈组件' },
  { id: 'mobile', label: '移动端组件' },
  { id: 'desktop', label: '桌面与应用' },
  { id: 'tools', label: '工具与扩展' },
]

export const DOC_PAGES: DocPageMeta[] = [
  {
    id: 'density', title: '界面密度', group: 'design',
    subtitle: '通过 data-my-density 统一顶栏、标题、侧栏、预览框、控件与列表间距。可在右上角的主题与光学检查器中切换文档布局。',
    vueNames: ['MyList', 'MyButton'], cssClasses: ['.my-list', '.my-btn'], keywords: ['MyList', 'MyButton', '界面密度', '布局密度', '紧凑', '标准', '宽松', 'density'],
    vueCode: densityExample,
    props: [
      { name: 'data-my-density', type: 'compact | default | comfortable', desc: '标准控件高度依次为 32、36、44px。嵌套 default 可恢复标准值。' },
      { name: '大号顶栏 / 分组导航', type: '紧凑 · 标准 · 宽松', desc: '桌面端最小高度分别为 52 / 34、62 / 42、72 / 48px。紧凑布局仅在宽度至少 64rem 且使用精细指针时启用。' },
      { name: 'MyPreview.contentDensity', type: 'compact | default | comfortable', desc: '预览内容默认继承外层。文档站指定 default，切换布局时示例仍按标准尺寸展示。' },
      { name: '--my-row-padding', type: 'length', desc: '单侧行内边距依次为 6、10、14px。触屏建议使用宽松密度。' },
    ],
  },
  {
    id: 'toolbar', title: '自适应工具栏', group: 'layout',
    subtitle: '首尾插槽保留常用操作。中间按钮按顺序排列，放不下的操作自动收入更多菜单。',
    vueNames: ['MyToolbar'], cssClasses: ['.my-toolbar', '.my-toolbar-row'], keywords: ['MyToolbar', '自适应工具栏', 'toolbar'],
    vueCode: toolbarExample,
    props: [
      { name: 'actions', type: 'MyToolbarAction[]', desc: '每项包含唯一 id 和 label，可选 disabled、tone 与数字 priority。空间不足时优先展示数值较高的操作，默认值为 0。' },
      { name: 'label / moreLabel', type: 'string', desc: '工具栏与更多操作的无障碍名称。' },
      { name: 'sticky', type: 'boolean', desc: '固定在滚动容器底部，留出移动端安全区。' },
    ],
    events: [
      { name: 'select', payload: 'MyToolbarAction', desc: '按钮和菜单返回同一个操作对象。' },
    ],
    slots: [
      { name: 'default', desc: '左侧标题或筛选条件。' },
      { name: 'icon', desc: '通过 item 为按钮和收纳菜单提供相同图标。' },
      { name: 'end', desc: '右侧主操作。' },
    ],
  },
  {
    id: 'tabs', title: '标签页', group: 'navigation',
    subtitle: '用方向键、Home 或 End 切换内容。禁用项会被跳过，隐藏面板保留输入状态。',
    vueNames: ['MyTabs'], cssClasses: ['.my-tabs', '.my-tab-strip', '.my-tab-trigger'], keywords: ['MyTabs', '标签页', 'tabs'],
    vueCode: tabsExample,
    props: [
      { name: 'items', type: 'MyTabItem[]', desc: '每项包含唯一 id、label 和可选 disabled。' },
      { name: 'modelValue', type: 'string', desc: '当前 id，缺省或不可用时展示第一个可用面板。' },
      { name: 'label', type: 'string', desc: '标签栏的无障碍名称。' },
    ],
    events: [
      { name: 'update:modelValue', payload: 'string', desc: '用户选中的 id。' },
    ],
    slots: [
      { name: 'default', desc: '接收 item 和 active，可按需延迟渲染。' },
      { name: 'label', desc: '自定义标题，接收 item。' },
    ],
  },
  {
    id: 'password', title: '密码与组合输入', group: 'form',
    subtitle: '组合输入共用一个焦点环。密码框支持显示切换，将名称、校验和自动填充属性传给原生输入框。',
    vueNames: ['MyPasswordInput', 'MyInputGroup'], cssClasses: ['.my-field-group', '.my-password', '.my-input-group'], keywords: ['MyPasswordInput', 'MyInputGroup', '密码与组合输入', 'password'],
    vueCode: passwordExample,
    props: [
      { name: 'modelValue', type: 'string', desc: '密码值。' },
      { name: 'strength', type: 'number', desc: '外部提供的 0 到 100 分值，省略时隐藏。' },
      { name: 'disabled / invalid', type: 'boolean', desc: '禁用密码框或标记错误。组合输入也支持 invalid。' },
      { name: 'autocomplete', type: 'string', desc: '默认 current-password，注册时可传 new-password。' },
      { name: 'showLabel / hideLabel / strengthLabel', type: 'string', desc: '显示、隐藏和强度的本地化标签。' },
    ],
    events: [
      { name: 'update:modelValue', payload: 'string', desc: '密码输入变化。' },
    ],
    slots: [
      { name: 'prefix / suffix', desc: 'MyInputGroup 的前后缀，可放单位、图标或按钮。' },
      { name: 'default', desc: 'MyInputGroup 中的 MyInput 或原生 input。' },
    ],
  },
  {
    id: 'list', title: '设置列表', group: 'data',
    subtitle: '主操作和尾部控件分开响应。适合账号偏好、设备管理与设置项。',
    vueNames: ['MyList', 'MyListItem'], cssClasses: ['.my-list', '.my-list-row', '.my-list-main'], keywords: ['MyList', 'MyListItem', '设置列表', 'list'],
    vueCode: listExample,
    props: [
      { name: 'label / divided', type: 'string / boolean', desc: '列表名称和分隔线，默认显示分隔线。' },
      { name: 'title / description', type: 'string', desc: '列表项主标题和说明。' },
      { name: 'clickable / disabled / selected', type: 'boolean', desc: '主区域是否可点击、禁用或高亮。尾部控件独立管理禁用状态。' },
    ],
    events: [
      { name: 'select', payload: 'MouseEvent', desc: '点击可交互列表项的主区域。' },
    ],
    slots: [
      { name: 'default', desc: '列表中放列表项，列表项中放说明。' },
      { name: 'icon / actions', desc: '起始图标和尾部控件。' },
    ],
  },
  {
    id: 'statistic', title: '统计数值', group: 'data',
    subtitle: '按语言环境格式化数值与百分比。可在底部补充对比周期或趋势图。',
    vueNames: ['MyStatistic'], cssClasses: ['.my-statistic', '.my-stat-card', '.my-stat-value'], keywords: ['MyStatistic', '统计数值', 'statistic'],
    vueCode: statisticExample,
    props: [
      { name: 'label / value', type: 'string / number | string', desc: '指标标题与数值。字符串原样展示。' },
      { name: 'unit / locale', type: 'string', desc: '数值单位和语言区域。' },
      { name: 'format', type: 'Intl.NumberFormatOptions', desc: '设置精度、分组、货币等。' },
      { name: 'trend', type: 'number', desc: '以百分数传入，12.6 表示增长 12.6%。' },
    ],
    slots: [
      { name: 'default', desc: '自定义数值，接收 value 和 formatted。' },
      { name: 'footer', desc: '趋势旁的辅助信息。' },
    ],
  },
  {
    id: 'loading', title: '加载与骨架屏', group: 'feedback',
    subtitle: '首屏用骨架预留位置，刷新时保留内容并暂时禁止交互。全屏模式请在任务结束时解除。',
    vueNames: ['MyLoading', 'MySkeleton'], cssClasses: ['.my-loading', '.my-skeleton-group', '.my-skeleton'], keywords: ['MyLoading', 'MySkeleton', '加载与骨架屏', 'loading'],
    vueCode: loadingExample,
    props: [
      { name: 'active / fullscreen', type: 'boolean', desc: '加载默认开启，全屏默认关闭。全屏时传送至 body 并锁定滚动。' },
      { name: 'label', type: 'string', desc: '加载状态提示。' },
      { name: 'kind', type: 'text | avatar | image | card | table', desc: '骨架类型，默认文本。' },
      { name: 'rows / columns', type: 'number', desc: '文本行数与表格列数，均默认为 3。' },
      { name: 'animated', type: 'boolean', desc: '默认开启动画，遵循系统减少动态效果设置。' },
    ],
    slots: [
      { name: 'default', desc: 'MyLoading 需暂时锁定的内容，留空显示行内提示。' },
    ],
  },
  {
    id: 'result', title: '结果页', group: 'feedback',
    subtitle: '在流程结束或访问受限时说明结果，提供明确的后续操作。',
    vueNames: ['MyResult'], cssClasses: ['.my-result', '.my-result-icon'], keywords: ['MyResult', '结果页', 'result'],
    vueCode: resultExample,
    props: [
      { name: 'title / description', type: 'string', desc: '标题必填，说明可选。' },
      { name: 'status', type: 'info | success | warning | error | forbidden | 404', desc: '结果类型，默认 info。' },
    ],
    slots: [
      { name: 'icon', desc: '替换状态图标。' },
      { name: 'default', desc: '自定义说明。' },
      { name: 'actions', desc: '重试或返回等操作。' },
    ],
  },
  {
    id: 'upload', title: '文件上传', group: 'form',
    subtitle: '点击或拖入文件，逐项上传、取消和重试。示例使用本地计时器，不会发送文件。',
    vueNames: ['MyUpload'], cssClasses: ['.my-upload', '.my-upload-zone'], keywords: ['附件', '拖放', '文件', '上传', 'upload', 'file'],
    vueCode: uploadExample,
    props: [
      { name: 'modelValue', type: 'File[]', default: '[]', desc: '已选文件列表。通过模板引用调用 await submit()，等待待处理和正在上传的文件完成。用 error 事件处理失败，调用 cancel(file) 取消。' },
      { name: 'action / name', type: 'string', default: '未配置 / file', desc: '指定上传地址后，逐文件发送 multipart/form-data POST。name 为字段名。未配置上传方式时由表单提交文件。' },
      { name: 'request', type: 'MyUploadRequest', desc: '自定义异步函数 (file, { signal, onProgress })，优先于 action。监听 signal 以中止请求，进度为 0 到 100。' },
      { name: 'autoUpload / multiple', type: 'boolean', default: 'false', desc: '选中后自动开始、允许多选。单选时新文件替换当前文件。组件卸载后不会启动排队中的上传。' },
      { name: 'accept', type: 'string', desc: '扩展名或 MIME 类型，逗号分隔。服务端仍需独立校验文件。' },
      { name: 'maxSize / limit', type: 'number', desc: '单文件最大字节数与文件数量上限。' },
      { name: 'disabled / required / invalid', type: 'boolean', default: 'false', desc: '禁用、必填和错误状态。可绑定 MyFormField 的 control。' },
      { name: 'label / hint', type: 'string', desc: '选择区主文案和辅助说明。' },
    ],
    events: [
      { name: 'update:modelValue', payload: 'File[]', desc: '选择、替换或移除后更新。' },
      { name: 'reject', payload: 'File, MyUploadRejection', desc: '拒绝原因包括 type、size、limit、duplicate。' },
      { name: 'success / error', payload: 'File, unknown', desc: '上传成功时返回响应，失败时返回错误。' },
      { name: 'cancel / remove', payload: 'File', desc: '中止请求或移除列表项。' },
    ],
    slots: [{ name: 'trigger', desc: '自定义选择区内容，保留原生文件输入框。' }],
  },
  {
    id: 'cascader', title: '级联选择器', group: 'form',
    subtitle: '逐层选择目标，只在选中末级时提交。方向键上下移动，向右进入，向左返回，Esc 放弃本次选择。',
    vueNames: ['MyCascader'], cssClasses: ['.my-cascader', '.my-cascade-panel'], keywords: ['级联', '目录', '多级', '路径', 'cascader'],
    vueCode: cascaderExample,
    props: [
      { name: 'options', type: 'MyCascaderOption[]', desc: '每项包含 label、同级唯一的非空 value，可选 children 与 disabled。' },
      { name: 'modelValue', type: '(string | number)[]', default: '[]', desc: '从根节点到末级节点的完整值路径。清空时返回空数组。' },
      { name: 'name / required', type: 'string / boolean', desc: '表单按字段名提交末级值。需要完整路径时读取 v-model。' },
      { name: 'clearable / disabled / invalid', type: 'boolean', default: 'false', desc: '显示清空按钮、禁用或标记错误。' },
      { name: 'separator', type: 'string', default: ' / ', desc: '路径分隔符。' },
      { name: 'placeholder / emptyText / clearLabel / backLabel', type: 'string', desc: '占位、空列表、清空与返回文案。' },
    ],
    events: [
      { name: 'update:modelValue', payload: '(string | number)[]', desc: '选中末级或清空时更新。' },
      { name: 'select', payload: 'MyCascaderOption[]', desc: '当前路径的完整选项对象。' },
    ],
    slots: [{ name: 'default', desc: '通过 option 与从 0 起算的 depth 自定义选项内容。' }],
  },
  {
    id: 'collapse', title: '折叠面板', group: 'data',
    subtitle: '单独展开一项或同时查看多个面板。折叠保留内部控件状态，可用上下键、Home 和 End 在标题之间移动。',
    vueNames: ['MyCollapse'], cssClasses: ['.my-collapse', '.my-collapse-item'], keywords: ['折叠', '展开', '手风琴', 'collapse', 'accordion'],
    vueCode: collapseExample,
    props: [
      { name: 'items', type: 'MyCollapseItem[]', desc: '每项包含唯一 key、title，可选 content 和 disabled。' },
      { name: 'modelValue', type: '(string | number)[]', default: '[]', desc: '已展开项的键值。' },
      { name: 'accordion', type: 'boolean', default: 'false', desc: '只允许展开一项，开启时保留第一个展开项。' },
    ],
    events: [{ name: 'update:modelValue', payload: '(string | number)[]', desc: '展开或折叠后更新。' }],
    slots: [{ name: 'title / default', desc: '读取 item、open 自定义标题和面板内容。' }],
  },
  {
    id: 'steps', title: '步骤条', group: 'navigation',
    subtitle: '点击步骤或下方按钮切换进度。自动模式在容器宽度小于 30rem 时改为纵向排列。',
    vueNames: ['MySteps'], cssClasses: ['.my-steps', '.my-step'], keywords: ['步骤', '向导', '进度', 'steps', '流程'],
    vueCode: stepsExample,
    props: [
      { name: 'items', type: 'MyStepItem[]', desc: '每项包含唯一 key、title，可选 description、disabled 和 status。' },
      { name: 'modelValue', type: 'number', default: '0', desc: '当前步骤索引，从 0 开始。设为步骤数量表示全部完成。' },
      { name: 'items[].status', type: 'MyStepStatus', desc: '覆盖自动状态，可选 pending、active、done 或 error。' },
      { name: 'clickable', type: 'boolean', default: 'false', desc: '允许直接点击未禁用的步骤。' },
      { name: 'direction', type: 'auto | horizontal | vertical', default: 'auto', desc: '跟随容器宽度或固定方向。' },
      { name: 'label', type: 'string', default: '步骤', desc: '步骤列表的无障碍名称。' },
    ],
    events: [{ name: 'update:modelValue', payload: 'number', desc: '点击步骤时更新索引。' }],
    slots: [{ name: 'icon', desc: '通过 item、index 和 status 自定义标记。' }],
  },
  {
    id: 'action-sheet', title: '移动端操作面板', group: 'mobile',
    subtitle: '从屏幕底部打开操作列表。面板适配安全区，关闭后焦点回到触发按钮。',
    vueNames: ['MyActionSheet'], cssClasses: ['.my-action-sheet', '.my-action-item'], keywords: ['底部', '移动端', '操作面板', 'action sheet', '菜单'],
    vueCode: actionSheetExample,
    props: [
      { name: 'open', type: 'boolean', desc: '用 v-model:open 控制显示。' },
      { name: 'actions', type: 'MySheetAction[]', desc: '每项需要唯一 key 和 label，可选 description、disabled 与 danger。危险样式只作提示，删除前应由业务确认。' },
      { name: 'title / description', type: 'string', desc: '面板标题与补充说明。' },
      { name: 'label / cancelLabel', type: 'string', default: '选择操作 / 取消', desc: '无标题时的无障碍名称与取消按钮文字。' },
      { name: 'closeOnSelect / closeOnBackdrop / closeOnEsc', type: 'boolean', default: 'true', desc: '选择后、点击遮罩或按 Esc 时关闭。' },
      { name: 'surfaceOpacity', type: 'number', default: '0.95', desc: '传给 MyDrawer，面板不透明度范围 0 到 1。' },
    ],
    events: [
      { name: 'update:open', payload: 'boolean', desc: '同步显示状态。' },
      { name: 'select', payload: 'MySheetAction', desc: '选择可用操作。' },
      { name: 'cancel', payload: '无', desc: '点击取消、遮罩或按 Esc 关闭时触发。' },
    ],
    slots: [{ name: 'icon', desc: '按 action 自定义操作图标。' }],
  },
  {
    id: 'date-picker', title: '日期时间选择器', group: 'form',
    subtitle: '支持日期、时间和本地日期时间。打开日历后用方向键移动，PageUp 和 PageDown 切换月份，Esc 取消。',
    vueNames: ['MyDatePicker'], cssClasses: ['.my-picker', '.my-date-picker', '.my-calendar'],
    keywords: ['日历', '日期', '时间', 'datetime', 'time', 'calendar', 'date'], vueCode: datePickerExample,
    props: [
      { name: 'width', type: 'string', desc: '外层宽度。弹性行内默认提供 13rem 的基准宽度。' },
      { name: 'type', type: 'MyDatePickerType', default: 'date', desc: 'date、time 或 datetime-local。输入区使用浏览器本地格式，也可按 Alt + ↓ 打开面板。' },
      { name: 'modelValue', type: 'string', desc: '按模式传入 YYYY-MM-DD、HH:mm 或 YYYY-MM-DDTHH:mm。本地时间不含时区，空值传空字符串。' },
      { name: 'min / max', type: 'string', desc: '时间边界可带秒和毫秒，09:00 与 09:00:00 等价。time 模式下，min 晚于 max 表示跨午夜。' },
      { name: 'disabled / readonly / invalid', type: 'boolean', default: 'false', desc: '禁用、只读或错误状态。' },
      { name: 'clearable', type: 'boolean', default: 'false', desc: '显示清空按钮。' },
      { name: 'firstDayOfWeek', type: '0 | 1', desc: '周日或周一开头，优先于全局设置。' },
      { name: 'pickerLabel / clearLabel', type: 'string', desc: '选择面板、触发按钮和清空按钮的无障碍名称。' },
    ],
    events: [{ name: 'update:modelValue', payload: 'string', desc: '手动输入或确认时更新，纯日期模式点选日期即生效。' }],
  },
  {
    id: 'search-select', title: '可搜索下拉选择器', group: 'form',
    subtitle: '按名称或关键词过滤选项。用上下键移动，回车确认，Esc 放弃搜索并保留原值。',
    vueNames: ['MySearchSelect'], cssClasses: ['.my-picker', '.my-search-options'],
    keywords: ['下拉', '搜索', '筛选', '选择', 'combobox', 'search', 'select'], vueCode: searchSelectExample,
    props: [
      { name: 'options', type: 'MySearchOption[]', desc: '每项包含 label 和唯一的非空 value，可选 keywords 字符串数组和 disabled。' },
      { name: 'modelValue', type: 'string | number | null', desc: '选中的原始值，未选择传 null。' },
      { name: 'name / required', type: 'string / boolean', desc: '提交选项值，必填时只输入关键词无法通过校验。' },
      { name: 'disabled / invalid / clearable', type: 'boolean', default: 'false', desc: '禁用、错误状态与清空操作。' },
      { name: 'placeholder / emptyText / clearLabel', type: 'string', desc: '搜索占位、空结果和清空按钮文案。' },
    ],
    events: [
      { name: 'update:modelValue', payload: 'string | number | null', desc: '选中或清空后更新。' },
      { name: 'select', payload: 'MySearchOption | null', desc: '当前选项或清空。' },
    ],
    slots: [{ name: 'option / empty', desc: '通过 option 自定义选项内容，或提供无匹配时的提示。' }],
  },
  {
    id: 'tree', title: '树形组件', group: 'data',
    subtitle: '分层浏览和批量勾选。方向键移动或展开，回车选中节点，空格切换勾选。',
    vueNames: ['MyTree'], cssClasses: ['.my-tree', '.my-tree-item'],
    keywords: ['树', '层级', '目录', '半选', '联动', 'tree'], vueCode: treeExample,
    props: [
      { name: 'nodes', type: 'MyTreeNode[]', desc: '节点包含全树唯一的 key、label，可选 children 与 disabled。禁用将作用于整个分支。' },
      { name: 'modelValue', type: 'MyTreeKey | null', desc: '当前节点键值，支持字符串和数字。独立于复选状态。' },
      { name: 'expandedKeys', type: 'MyTreeKey[]', default: '[]', desc: '已展开的分支。折叠后仍记住子分支状态。' },
      { name: 'checkable / checkedKeys', type: 'boolean / MyTreeKey[]', default: 'false / []', desc: '启用勾选后，数组保存叶子节点键。父级自动显示全选或半选，批量勾选跳过禁用项。' },
      { name: 'label / emptyText', type: 'string', desc: '树的无障碍名称与空状态提示。' },
    ],
    events: [
      { name: 'select', payload: 'MyTreeNode', desc: '点击或回车选中的节点。' },
      { name: 'update:modelValue', payload: 'MyTreeKey', desc: '当前节点变化。' },
      { name: 'update:expandedKeys / update:checkedKeys', payload: 'MyTreeKey[]', desc: '通过 v-model:expanded-keys 与 v-model:checked-keys 控制。' },
    ],
    slots: [{ name: 'icon / default', desc: '读取 node 和 expanded 自定义图标和节点文案。' }, { name: 'empty', desc: '无节点时的内容。' }],
  },
  {
    id: 'responsive-table', title: '响应式表格', group: 'data',
    subtitle: '用预览区右上角的设备按钮切换宽度。表格容器窄于 40rem 时，可切换紧凑列表和卡片，勾选状态和操作保持不变。',
    vueNames: ['MyDataTable'], cssClasses: ['.my-table-responsive', '.my-table-caption'],
    keywords: ['响应式', '表格', '卡片', '手机', 'table', 'responsive'], vueCode: responsiveTableExample,
    props: [
      { name: 'responsive', type: "boolean | 'list'", default: 'false', desc: 'true 显示卡片，list 将首列作为标题并在下方列出详情，false 保留横向滚动。' },
      { name: 'actionColumn', type: 'string', desc: '紧凑列表中的操作列 key，操作靠右并可自动换行。' },
      { name: 'columns / rows', type: 'MyTableColumn[] / Record[]', desc: '卡片以列的 label 作为字段名，请为操作列也提供名称。' },
      { name: 'label', type: 'string', desc: '表格的无障碍名称。其余属性与数据表格相同。' },
    ],
    slots: [{ name: 'cell-{key}', desc: '两种布局共用同一组单元格，可通过 row、value、index 自定义内容。' }],
  },
  {
    id: 'text', title: '文字、图标与分隔线', group: 'basic',
    subtitle: '文字使用主题字号与语义色，行内图标随字号缩放。用分隔线区分同一面板中的内容。',
    vueNames: ['MyText', 'MyIcon', 'MyDivider'], cssClasses: ['.my-text', '.my-icon', '.my-separator', '.my-divider'],
    keywords: ['排版', '文字', '图标', '语义色', '分隔线', 'text', 'icon', 'divider'],
    vueCode: textExample,
    htmlCode: '<span class="my-text" data-tone="success" data-size="label">已同步</span>\n<div class="my-separator" role="separator"><span>同步记录</span></div>',
    props: [
      { name: 'MyText.as', type: 'string', default: 'span', desc: '根标签，可用 p 或 h3 等语义标签。' },
      { name: 'size', type: 'MyTextSize', default: 'body', desc: 'caption、label、body、section 或 title。' },
      { name: 'tone', type: 'MyTextTone', default: 'default', desc: 'default、muted、accent、info、success、warning 或 danger。' },
      { name: 'strong / truncate', type: 'boolean', default: 'false', desc: '加粗或限制为单行省略。' },
      { name: 'MyIcon.icon', type: 'Component', desc: 'SVG 图标组件，默认插槽优先。' },
      { name: 'MyIcon.size', type: 'number | string', default: '继承', desc: '像素数或 CSS 字号。' },
      { name: 'MyIcon.label', type: 'string', desc: '有独立含义时提供名称。装饰图标默认对读屏隐藏。' },
      { name: 'MyDivider.vertical', type: 'boolean', default: 'false', desc: '使用无文字的竖向分隔线。' },
      { name: 'MyDivider.label / align', type: 'string', desc: '水平分隔线文字，支持 start、center（默认）和 end。' },
    ],
    slots: [{ name: 'default', desc: '文字内容、SVG 图标或水平分隔线的自定义标签。' }],
  },
  {
    id: 'form', title: '表单与校验', group: 'form',
    subtitle: '试试留空提交。首个错误字段会获得焦点，修正后恢复提示。重置会清除错误并通知页面还原数据。',
    vueNames: ['MyForm', 'MyFormField'], cssClasses: ['.my-form', '.my-form-actions', '.my-field'],
    keywords: ['校验', '提交', '表单', '重置', 'form', 'validate', '错误'],
    vueCode: formExample,
    props: [
      { name: 'layout', type: 'vertical | horizontal', desc: '默认纵向。横向表单在容器不足 32rem 时自动改为纵向。' },
      { name: 'stickyActions', type: 'boolean', desc: '将操作栏吸附在滚动容器底部。' },
      { name: 'nativeValidation', type: 'boolean', default: 'false', desc: '启用时先显示浏览器约束提示，通过后仍调用 validator。默认使用字段内联错误。' },
      { name: 'validator', type: '(data: FormData) => MyFormErrors', desc: '同步返回按 name 索引的错误信息。仅处理可校验的原生输入、选择和多行文本控件，自定义消息优先于原生约束提示。' },
      { name: 'busy', type: 'boolean', default: 'false', desc: '阻止重复提交及重置。操作按钮可单独绑定 loading 或 disabled。' },
      { name: 'MyFormField.name', type: 'string', desc: '字段名，同时用于 FormData 和错误匹配。' },
      { name: 'forId', type: 'string', desc: '传入页面唯一的控件 ID，关联标签和提示文字。' },
      { name: 'label / required', type: 'string / boolean', desc: '字段标签与必填标记。绑定 control 后会启用原生必填校验。' },
      { name: 'hint / error', type: 'string', desc: '手动 error 只控制展示，优先于表单错误和提示。阻止提交请使用 validator。' },
    ],
    events: [
      { name: 'submit', payload: 'FormData, SubmitEvent', desc: '校验通过，浏览器默认提交已阻止。' },
      { name: 'invalid', payload: 'MyFormErrors', desc: '提交未通过。也可通过模板引用调用 validate() 或 clearErrors()。' },
      { name: 'reset', payload: 'Event', desc: '清空校验状态，父组件负责重置 v-model。' },
    ],
    slots: [
      { name: 'default / actions', desc: '表单内容与操作区，均可读取 errors 和 busy。' },
      { name: 'MyFormField.default', desc: '提供 control 和 error。将 v-bind="control" 传给 MyInput、MyTextarea、MySelect、MyInputNumber、MyCheckbox、MySwitch 或 MyRadioGroup。' },
    ],
  },
  {
    id: 'input-number', title: '数字输入框', group: 'form',
    subtitle: '使用加减按钮或键盘方向键按步长调整。手动输入保留原值，越界或步长不匹配时可由表单提示。',
    vueNames: ['MyInputNumber'], cssClasses: ['.my-input-number'], keywords: ['数字', '步进', '加减', 'number', 'step'],
    vueCode: numberExample,
    props: [
      { name: 'modelValue', type: 'number | null', desc: '当前数值，清空为 null。' },
      { name: 'min / max', type: 'number', desc: '原生数值上下限。' },
      { name: 'step', type: 'number', default: '1', desc: '正数步长，支持小数。' },
      { name: 'size', type: 'sm | md | lg', default: 'md', desc: '控件高度，触屏下放大点击区域。' },
      { name: 'controls', type: 'boolean', default: 'true', desc: '显示两侧步进按钮。' },
      { name: 'readonly / disabled / invalid', type: 'boolean', default: 'false', desc: '只读、禁用或错误状态。' },
      { name: 'decreaseLabel / increaseLabel', type: 'string', default: '减少 / 增加', desc: '步进按钮的无障碍名称。' },
    ],
    events: [{ name: 'update:modelValue', payload: 'number | null', desc: '输入或步进时同步数值。' }],
  },
  {
    id: 'descriptions', title: '描述列表', group: 'data',
    subtitle: '展示一条记录的多个属性。容器窄于 24rem 时改为上下排列，长路径自动换行。',
    vueNames: ['MyDescriptions'], cssClasses: ['.my-descriptions', '.my-kv-list'],
    keywords: ['详情', '属性', '键值', '描述', 'descriptions', 'dl'],
    vueCode: descriptionsExample,
    props: [
      { name: 'items', type: 'MyDescriptionItem[]', desc: '每项需要唯一的 key 和标签 label，value 可为字符串、数字或 null。' },
      { name: 'label', type: 'string', desc: '描述列表的无障碍名称。' },
      { name: 'emptyText', type: 'string', default: '—', desc: '缺失或为 null 时的占位符，保留数字 0。' },
    ],
    slots: [{ name: 'label / value', desc: '通过 item 读取当前项，自定义标签或值。使用 value 插槽时由插槽处理空值。' }],
  },
  {
    id: 'layout', title: '基础布局', group: 'layout',
    subtitle: '让卡片随可用空间换列，让工具栏和长列表在窄屏下保持可用。',
    vueNames: ['MyContainer', 'MyGrid', 'MyFlex', 'MyScrollArea'],
    cssClasses: ['.my-container', '.my-grid', '.my-flex', '.my-scroll-area'],
    keywords: ['容器', '网格', '栅格', '滚动', '对齐', 'flex', 'grid', 'scroll', '换行'],
    props: [
      { name: 'as', type: 'string', default: 'div', desc: '容器、网格和弹性布局的根元素。' },
      { name: 'MyContainer.maxWidth', type: 'string', default: '1320px', desc: '限制宽度，居中并建立容器查询上下文。' },
      { name: 'MyContainer.flush', type: 'boolean', default: 'false', desc: '移除默认的 1rem 水平内边距。' },
      { name: 'MyGrid.columns', type: 'number | { base?, sm?, md?, lg?, xl? }', desc: '正整数列数，按最近的查询容器宽度继承较小断点。对象默认从一列开始。' },
      { name: 'MyGrid.minColumnWidth', type: 'string', default: '16rem', desc: '不传 columns 时自动填充的最小列宽。' },
      { name: 'gap', type: 'none | xs | sm | md | lg | xl', default: 'Grid md / Flex sm', desc: '按默认字号分别为 0、4、8、16、20、24px。' },
      { name: 'MyFlex.direction', type: 'row | column', default: 'row', desc: '主轴方向。' },
      { name: 'MyFlex.wrap', type: 'boolean', default: 'true', desc: '允许换行。' },
      { name: 'MyFlex.align', type: 'start | center | end | stretch | baseline', desc: '交叉轴对齐方式。' },
      { name: 'MyFlex.justify', type: 'start | center | end | space-between | space-around | space-evenly', desc: '主轴对齐方式。' },
      { name: 'MyScrollArea.axis', type: 'x | y | both', default: 'y', desc: '允许滚动的方向。' },
      { name: 'MyScrollArea.maxHeight', type: 'string', desc: '滚动区最大高度，组件实例通过 viewport 暴露原生元素。' },
      { name: 'MyScrollArea.label', type: 'string', desc: '提供名称时声明为 region 区域。' },
    ],
  },
  { id: 'page-layout', title: '页面与预览', subtitle: '在同一页面组合侧栏、正文、页内导航和可调宽度的交互区域。', group: 'layout', vueNames: ['MyPageLayout','MyPreview'], keywords: ['MyPageLayout','MyPreview','页面布局','预览面板'] },
  { id: 'overview', title: '组件总览', subtitle: '按用途浏览组件和组合示例，点击名称查看用法。', group: 'guide', keywords: ['overview', '组件', '目录'] },
  { id: 'foundations', title: '设计基础', subtitle: '用统一的色彩、间距、圆角与动效，组织明暗两套界面。', group: 'design', keywords: ['tokens', '颜色', '尺寸', '动效', '间距', '圆角'] },
  { id: 'responsive', title: '响应式布局', subtitle: '页面导航跟随视口，应用窗口中的内容跟随容器。', group: 'design', keywords: ['useBreakpoint', 'breakpoints', '断点', '容器查询', '安全区'] },
  { id: 'mobile-navigation', title: '移动端导航', subtitle: '同一组导航数据，宽屏常驻展示，窄屏在独立的玻璃抽屉中打开。', group: 'mobile', vueNames: ['MyResponsiveNav'], keywords: ['MySidebar', 'MyNavList', 'MyDrawer', '适配', '移动端'] },
  {
    id: 'quickstart',
    title: '快速开始',
    subtitle: '零框架 Core CSS、Vue 3 薄封装、AI 工具链与在线效果预览的一站式入口。',
    group: 'guide',
    legacyAlias: ['home'],
    keywords: ['install', 'setup', 'quickstart', '入门', '安装', 'vue', 'core', 'playground'],
  },
  {
    id: 'optical-system',
    title: '光学材质规范',
    subtitle: '从五种界面用途选择合适的材质，控制高光、折射与内容对比度。',
    group: 'design',
    badge: '必读',
    keywords: ['glass', 'blur', 'refraction', 'chromium', 'backdrop-filter', '光学', '折射', '材质'],
  },
  {
    id: 'typography-theme',
    title: '排版与主题系统',
    subtitle: '统一控件高度标尺（26/32/36/42px）、段落排版原子类（.my-prose / .my-lead / .my-code）与双主题变量。',
    group: 'design',
    keywords: ['typography', 'prose', 'height', 'theme', 'token', '排版', '段落', '高度', '主题'],
  },
  {
    id: 'css-reference',
    title: 'CSS Class 速查',
    subtitle: '@mingyue-ui/core 全量原子类名、属性变体与常用布局原语速查表，支持筛选与一键复制 HTML。',
    group: 'tools',
    badge: 'Core',
    keywords: ['css', 'class', 'token', 'html', 'core', '速查', '类名', '原子', 'stat', 'kv', 'grid', 'stack'],
  },
  {
    id: 'icons',
    title: '图标（Lucide）',
    subtitle: 'MingYue 与本组件库统一采用 lucide-vue-next 线性图标体系，点击任意图标即可复制用法。',
    group: 'basic',
    keywords: ['lucide', 'icon', 'svg', '图标', 'lucide-vue-next'],
  },
  {
    id: 'ai-toolkit',
    title: 'AI 工具链',
    subtitle: '浏览器端实时运行 @mingyue-ui/ai/checker 护栏校验器，并提供 llms.txt 与 manifest.json。',
    group: 'tools',
    badge: 'AI',
    keywords: ['ai', 'checker', 'llms.txt', 'manifest', 'skill', '校验'],
  },

  // ─── 基础组件 ───
  {
    id: 'button',
    title: '按钮',
    subtitle: '全系统统一的胶囊按钮，6 种语义变体与 4 档等高尺寸，严格对齐输入框与分段控件。',
    group: 'basic',
    vueNames: ['MyButton'],
    cssClasses: ['.my-btn'],
    legacyAlias: ['my-button'],
    keywords: ['MyButton', 'button', 'primary', 'ghost', 'danger', '按钮'],
    vueCode: `<MyButton variant="primary">主要操作</MyButton>
<MyButton variant="secondary">次要操作</MyButton>
<MyButton variant="soft">柔和强调</MyButton>
<MyButton variant="ghost">幽灵按钮</MyButton>
<MyButton variant="danger">危险操作</MyButton>
<MyButton variant="danger-solid">确认删除</MyButton>
<MyButton variant="primary" loading>处理中</MyButton>`,
    htmlCode: `<button class="my-btn" data-variant="primary">主要操作</button>
<button class="my-btn" data-variant="secondary">次要操作</button>
<button class="my-btn" data-variant="soft">柔和强调</button>
<button class="my-btn" data-variant="ghost">幽灵按钮</button>
<button class="my-btn" data-variant="danger">危险操作</button>`,
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'soft' | 'ghost' | 'danger' | 'danger-solid'", default: "'secondary'", desc: '按钮视觉语义' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm' | 'icon-xs'", default: "'md'", desc: '对应高度 26 / 32 / 36 / 42px' },
      { name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'", desc: '原生 button type' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '禁用状态' },
      { name: 'loading', type: 'boolean', default: 'false', desc: '显示加载指示器并禁用点击' },
    ],
    events: [{ name: 'click', payload: '(event: MouseEvent)', desc: '点击触发' }],
    slots: [{ name: 'default', desc: '文字或 Lucide 图标' }],
  },
  {
    id: 'icon-tile',
    title: '图标砖与裸图标',
    subtitle: '桌面与 Dock 使用的 11 种光感方砖（.my-icon-tile）以及标题栏使用的 9 种无底色裸图标（.my-bare-icon）。',
    group: 'basic',
    vueNames: ['MySquircleIcon'],
    cssClasses: ['.my-icon-tile', '.my-bare-icon'],
    legacyAlias: ['my-squircle-icon', 'core-surfaces'],
    keywords: ['MySquircleIcon', 'icon', 'tile', 'bare', 'squircle', '图标砖', '裸图标'],
    vueCode: `<MySquircleIcon surface="blue" size="md"><Folder :size="20" /></MySquircleIcon>
<MySquircleIcon surface="amber" size="dock"><Send :size="20" /></MySquircleIcon>
<MySquircleIcon bare tone="cyan" size="sm"><Sparkles :size="18" /></MySquircleIcon>`,
    htmlCode: `<span class="my-icon-tile" data-surface="blue" style="width: 40px; height: 40px;">…</span>
<span class="my-bare-icon" data-tone="cyan">…</span>`,
    props: [
      { name: 'surface', type: 'MyIconSurface (12种)', default: "'default'", desc: 'white / silver / blue / navy / cyan / violet / emerald / amber / rose / slate / obsidian' },
      { name: 'tone', type: 'MyIconTone (9种)', default: "'sky'", desc: 'bare 模式文字与图标颜色' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'dock'", default: "'md'", desc: '对应尺寸 24 / 32 / 40 / 52 / 42px' },
      { name: 'bare', type: 'boolean', default: 'false', desc: '启用无底色裸图标模式' },
      { name: 'src / alt', type: 'string', default: "''", desc: '可选图片地址与替代文本' },
    ],
  },
  {
    id: 'avatar',
    title: '头像与头像组',
    subtitle: '实心不透明背景头像（防止时间线竖线穿透），支持姓名缩写、状态圆点与重叠 +N 溢出。',
    group: 'data',
    vueNames: ['MyAvatar', 'MyAvatarGroup'],
    cssClasses: ['.my-avatar', '.my-avatar-dot', '.my-avatar-group'],
    keywords: ['MyAvatar', 'MyAvatarGroup', 'avatar', 'timeline', '头像'],
    vueCode: `<MyAvatar name="Elan Wang" tone="blue" status="online" />
<MyAvatar name="AI Agent" tone="violet" shape="squircle" status="busy" />
<MyAvatarGroup :max="3" :items="members" />`,
    htmlCode: `<span class="my-avatar" data-tone="blue" style="width: 36px; height: 36px; font-size: 0.8125rem;">
  EW
  <span class="my-avatar-dot" data-status="online"></span>
</span>

<span class="my-avatar" data-tone="violet" data-shape="squircle" style="width: 36px; height: 36px; font-size: 0.8125rem;">
  AI
  <span class="my-avatar-dot" data-status="busy"></span>
</span>

<div class="my-avatar-group">
  <span class="my-avatar" data-tone="blue" style="width: 32px; height: 32px; font-size: 0.75rem;">EW</span>
  <span class="my-avatar" data-tone="emerald" style="width: 32px; height: 32px; font-size: 0.75rem;">MY</span>
  <span class="my-avatar" style="width: 32px; height: 32px; font-size: 0.72rem;">+2</span>
</div>`,
    props: [
      { name: 'src / name', type: 'string', default: "''", desc: '图片 URL 与回退首字母姓名' },
      { name: 'size / shape', type: "'xs'|'sm'|'md'|'lg' / 'circle'|'squircle'", default: "'md' / 'circle'", desc: '尺寸与圆角形态' },
      { name: 'tone', type: "'accent'|'blue'|'violet'|'emerald'|'amber'|'rose'|'slate'", default: '—', desc: '实心不透明底色' },
      { name: 'status', type: "'online' | 'busy' | 'offline' | ''", default: "''", desc: '右下角状态圆点' },
      { name: 'max (AvatarGroup)', type: 'number', default: '0', desc: '超过显示上限自动折叠为 +N' },
    ],
  },
  {
    id: 'badge-chip',
    title: '徽章与筛选标签',
    subtitle: '状态语义徽章（MyBadge）与等高 32px 可切换筛选标签（MyChip）。',
    group: 'data',
    vueNames: ['MyBadge', 'MyChip', 'MyChipGroup'],
    cssClasses: ['.my-badge', '.my-chip', '.my-chip-group'],
    keywords: ['MyBadge', 'MyChip', 'MyChipGroup', 'badge', 'chip', 'filter', '徽章', '标签', '筛选'],
    vueCode: `<MyBadge tone="success">运行中</MyBadge>
<MyBadge tone="warning">待处理</MyBadge>
<MyChipGroup label="应用分类">
  <MyChip v-for="c in categories" :key="c" :active="cat === c" @click="cat = c">{{ c }}</MyChip>
</MyChipGroup>`,
    htmlCode: `<span class="my-badge" data-tone="success">运行中</span>
<div class="my-chip-group" role="group" aria-label="应用分类">
  <button class="my-chip" data-active="true" aria-pressed="true">全部</button>
</div>`,
    props: [
      { name: 'tone (Badge)', type: "'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'", default: "'neutral'", desc: '徽章语义色调' },
      { name: 'label (ChipGroup)', type: 'string', default: '—', desc: '横向滚动筛选组的无障碍名称。组内按钮使用短阴影，支持 --my-chip-gap。' },
      { name: 'el (Chip)', type: 'HTMLButtonElement | null', default: '—', desc: '通过组件 ref 读取原生按钮，便于测量分类宽度或恢复焦点。' },
      { name: 'active (Chip)', type: 'boolean', default: 'false', desc: '标签选中状态' },
      { name: 'disabled (Chip)', type: 'boolean', default: 'false', desc: '禁用标签' },
    ],
    events: [{ name: 'click (Chip)', payload: '(event: MouseEvent)', desc: '点击切换筛选条件' }],
  },
  {
    id: 'segmented',
    title: '分段切换',
    subtitle: '等高 36px（支持 sm 32px）的水晶光泽选项卡，零 backdrop-filter 可安全放入滚动区域。',
    group: 'navigation',
    vueNames: ['MySegmented'],
    cssClasses: ['.my-segmented', '.my-tab'],
    legacyAlias: ['my-segmented'],
    keywords: ['MySegmented', 'tabs', 'segmented', '分段', '选项卡', '切换'],
    vueCode: `<MySegmented
  v-model="view"
  :options="[
    { value: 'overview', label: '概览' },
    { value: 'tasks', label: '任务', badge: 4 },
    { value: 'logs', label: '日志' },
  ]"
/>

<!-- 液态玻璃带图标与计数 -->
<MySegmented
  v-model="shareTab"
  responsive
  variant="glass"
  :options="[
    { value: 'smb', label: 'Samba 共享', count: 0 },
    { value: 'nfs', label: 'NFS 导出', count: 2 },
  ]"
>
  <template #item-icon="{ option }">
    <Share2 v-if="option.value === 'smb'" :size="14" style="color: #38bdf8;" />
    <Network v-else :size="14" style="color: #a78bfa;" />
  </template>
</MySegmented>`,
    htmlCode: `<div class="my-segmented" role="tablist">
  <button class="my-tab" data-active="true">概览</button>
  <button class="my-tab" data-active="false">任务</button>
</div>

<div class="my-segmented my-glass" data-my-glass role="tablist">
  <button class="my-tab" data-active="true">Samba 共享 (0)</button>
  <button class="my-tab" data-active="false">NFS 导出 (2)</button>
</div>`,
    props: [
      { name: 'modelValue', type: 'string', default: '—', desc: '当前选中项 value' },
      { name: 'responsive', type: 'boolean', default: 'false', desc: '父容器不足 384px 时压缩间距并隐藏装饰图标。纯图标模式保留图标，超长内容可横向滚动。' },
      { name: 'iconOnly', type: 'boolean', default: 'false', desc: '配合 item-icon 插槽隐藏文字。保留选项 label 作为提示，可用 ariaLabel 指定读屏名称。方向键和 Home / End 切换。' },
      { name: 'options', type: 'MySegmentedOption[]', default: '—', desc: '包含 value、label、可选 badge 与 count' },
      { name: 'variant', type: "'capsule' | 'glass'", default: "'capsule'", desc: '水晶态（滚动区安全）或悬浮液态玻璃态' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'", desc: '对应高度 32 / 36px' },
    ],
    events: [{ name: 'update:modelValue', payload: '(value: string)', desc: '切换选项卡时触发' }],
    slots: [{ name: 'item-icon', desc: '选项前置图标插槽 { option, active }' }],
  },
  {
    id: 'glass-capsule',
    title: '液态玻璃与胶囊',
    subtitle: '对比 L1 真实折射玻璃（MyGlass）、L2 零模糊水晶胶囊（MyCapsule）与 L3 低干扰面板（MyPanel）。',
    group: 'basic',
    vueNames: ['MyGlass', 'v-my-glass', 'MyCapsule', 'MyPanel'],
    cssClasses: ['.my-glass', '.my-capsule', '.my-panel', '.my-subpanel'],
    legacyAlias: ['my-glass', 'my-capsule', 'my-panel'],
    keywords: ['MyGlass', 'v-my-glass', 'MyCapsule', 'MyPanel', 'glass', 'capsule', 'panel', '玻璃', '胶囊', '面板'],
    vueCode: `<!-- L1: 仅用于悬浮条、Dock、弹窗 -->
<MyGlass pill hover style="padding: 0 1rem; height: 36px; display: inline-flex; align-items: center;">
  Liquid Glass
</MyGlass>

<!-- L2: 滚动区安全工具条胶囊（与 36px 按钮等高） -->
<MyCapsule>
  <MyButton variant="ghost">列表</MyButton>
  <MyButton variant="primary">新建</MyButton>
</MyCapsule>

<!-- L1: 悬浮玻璃动作组胶囊 -->
<MyCapsule glass>
  <MyButton variant="ghost" size="icon-sm" aria-label="刷新"><RefreshCw :size="15" /></MyButton>
  <MyButton variant="ghost" size="icon-sm" aria-label="关闭"><X :size="15" /></MyButton>
</MyCapsule>

<!-- L3: 低干扰内容工作区面板 -->
<MyPanel style="padding: 1rem;">
  <MyPanel sub style="padding: 0.75rem;">次级面板</MyPanel>
</MyPanel>`,
    htmlCode: `<div class="my-glass my-pill" data-my-glass>Liquid Glass</div>
<div class="my-capsule">
  <button class="my-btn" data-variant="ghost">列表</button>
  <button class="my-btn" data-variant="primary">新建</button>
</div>
<div class="my-glass my-pill my-capsule-glass" data-my-glass>
  <button class="my-btn" data-variant="ghost" data-size="icon-sm">↻</button>
  <button class="my-btn" data-variant="ghost" data-size="icon-sm">×</button>
</div>
<div class="my-panel"><div class="my-subpanel">次级面板</div></div>`,
    props: [
      { name: 'pill (Glass)', type: 'boolean', default: 'false', desc: '应用全圆角胶囊形态' },
      { name: 'popover (Glass)', type: 'boolean', default: 'false', desc: '应用浮层高透 tint' },
      { name: 'hover (Glass)', type: 'boolean', default: 'false', desc: '悬浮高亮反馈' },
      { name: 'label (Capsule)', type: 'string', default: '—', desc: '为按钮组提供名称和 group 语义。' },
      { name: 'glass / size / hover (Capsule)', type: "boolean / 'sm'|'md'|'lg' / boolean", default: "false / 'md' / false", desc: '开启 L1 悬浮玻璃动作组胶囊及尺寸控制' },
      { name: 'sub (Panel)', type: 'boolean', default: 'false', desc: '切换为更轻量的 .my-subpanel' },
    ],
  },

  // ─── 布局与导航 ───
  {
    id: 'navbar',
    title: '顶栏导航（Navbar）',
    subtitle: '同时覆盖一体式通栏（unified）与三段式胶囊顶栏（split，含返回+标题+中央插槽+动作胶囊）。',
    group: 'navigation',
    vueNames: ['MyNavbar'],
    cssClasses: ['.my-navbar', '.my-navbar-pill', '.my-navbar-split', '.my-navbar-segment', '.my-navbar-center'],
    keywords: ['MyNavbar', 'header', 'navbar', 'split', 'unified', '顶栏', '导航栏', '三段式'],
    vueCode: `<!-- 一体式通栏 -->
<MyNavbar variant="unified">
  <template #brand><strong>MingYue UI</strong></template>
  <a class="my-navbar-link" data-active="true">文档</a>
  <template #actions>
    <MyButton variant="ghost" size="icon-sm"><Sun :size="16" /></MyButton>
  </template>
</MyNavbar>

<!-- 三段式悬浮玻璃顶栏 -->
<MyNavbar variant="split" wrap-center title="共享管理" show-back @back="onBack">
  <template #icon><Share2 :size="16" style="color: #818cf8;" /></template>
  <template #center>
    <MySegmented v-model="tab" variant="glass" :options="tabs" />
  </template>
  <template #actions>
    <MyButton variant="ghost" size="icon-sm"><RefreshCw :size="15" /></MyButton>
    <MyButton variant="ghost" size="icon-sm"><X :size="15" /></MyButton>
  </template>
</MyNavbar>`,
    htmlCode: `<!-- 一体式通栏 -->
<header class="my-container my-navbar">
  <div class="my-glass my-pill my-navbar-pill" data-my-glass>
    <strong>MingYue UI</strong>
    <nav class="my-row"><a class="my-navbar-link" data-active="true">文档</a></nav>
    <button class="my-btn" data-variant="soft" data-size="icon-sm">⚙</button>
  </div>
</header>

<!-- 三段式悬浮玻璃顶栏 -->
<header class="my-container my-navbar">
  <div class="my-navbar-split">
    <div class="my-glass my-pill my-navbar-segment" data-my-glass data-has-back="true">
      <button class="my-btn" data-variant="ghost" data-size="icon-sm" aria-label="返回">←</button>
      <span class="my-divider"></span>
      <strong>共享管理</strong>
    </div>
    <div class="my-navbar-center">
      <label class="my-search my-glass" data-my-glass data-size="sm"><input placeholder="筛选当前目录…" /></label>
    </div>
    <div class="my-glass my-pill my-navbar-segment" data-my-glass data-compact="true">
      <button class="my-btn" data-variant="ghost" data-size="icon-sm">↻</button>
      <button class="my-btn" data-variant="ghost" data-size="icon-sm">×</button>
    </div>
  </div>
</header>`,
    props: [
      { name: 'size', type: "'md' | 'lg'", default: "'md'", desc: '统一顶栏的尺寸，lg 适用于页面级主导航。' },
      { name: 'variant', type: "'unified' | 'split'", default: "'unified'", desc: '一体式药丸通栏或左中右三段式顶栏' },
      { name: 'wrapCenter', type: 'boolean', default: 'false', desc: 'split 模式与 MyAppShell 可选。屏宽小于 640px 时中央控件独占第二行，MyAppShell 自动为内容区和顶部渐变预留 52px。' },
      { name: 'centerId', type: 'string', default: '—', desc: '将中央容器直接用作 Teleport 目标。使用元素节点包裹内容，空容器不占行。' },
      { name: 'sticky / container', type: 'boolean', default: 'true', desc: '是否启用吸顶定位与 .my-container 居中限宽' },
      { name: 'title / showBack / backLabel', type: 'string / boolean / string', default: "'' / false / '返回'", desc: 'split 模式左胶囊返回按钮与标题' },
    ],
    events: [{ name: 'back', payload: '()', desc: '点击 split 模式返回按钮触发' }],
    slots: [
      { name: 'brand / default / actions', desc: 'unified 模式品牌、导航链接与右侧操作区' },
      { name: 'left / icon / center / actions', desc: 'split 模式左胶囊、图标、中央槽与右侧动作胶囊' },
    ],
  },
  {
    id: 'nav-list',
    title: '侧边导航列表',
    subtitle: '支持分组和横向导航。收起为图标栏后，悬停或键盘聚焦可查看标题、副标题和徽标。',
    group: 'navigation',
    vueNames: ['MyNavList'],
    cssClasses: ['.my-nav-list', '.my-nav-list-header', '.my-nav-list-group', '.my-nav-list-footer', '.my-nav-item'],
    keywords: ['MyNavList', 'navlist', 'menu', 'sidebar', '侧边导航', '导航列表', '菜单', '悬停', 'tooltip', '折叠'],
    vueCode: `<MyNavList v-model="activeId" :groups="navGroups" :compact="compact"
  :tooltip="true" :tooltip-delay="60" aria-label="系统导航">
  <template v-if="!compact" #header>
    <button class="my-btn" data-variant="ghost" data-size="sm">← 返回门户桌面</button>
    <MyBadge>系统</MyBadge>
  </template>
  <template #item-icon="{ item }">
    <component :is="iconMap[item.id]" :size="15" />
  </template>
  <template v-if="!compact" #footer>
    <MyPanel sub class="my-inset-sm">juxing · 在线</MyPanel>
  </template>
</MyNavList>`,
    htmlCode: `<nav class="my-nav-list" aria-label="侧边导航">
  <div class="my-nav-list-header">
    <strong>返回门户桌面</strong>
    <span class="my-badge">系统</span>
  </div>
  <div class="my-nav-list-group">
    <div class="my-nav-group-label">系统设置</div>
    <button class="my-nav-item" data-active="true" data-accent="true">系统中心</button>
    <button class="my-nav-item" data-active="false">门户设置</button>
    <button class="my-nav-item" data-active="false">账户设置</button>
  </div>
  <div class="my-nav-list-footer">
    <span style="font-size: 0.75rem; color: var(--my-fg-subtle);">MingYue v3.0.0-dev</span>
  </div>
</nav>`,
    props: [
      { name: 'modelValue', type: 'string', default: "''", desc: '当前激活项 id' },
      { name: 'collapsible', type: 'boolean', default: 'false', desc: '折叠分组，自动展开选中项目所属分组。使用稳定的分组 id。' },
      { name: 'variant', type: "'soft' | 'solid' | 'outline'", default: "'soft'", desc: '默认柔和选中、实色选中、页内目录' },
      { name: 'item.href', type: 'string', desc: '提供链接时渲染原生锚点，支持在新标签页打开。' },
      { name: 'groups', type: 'MyNavListGroup[]', default: '[]', desc: '分组列表（每组含 label 与 items）' },
      { name: 'tooltip', type: 'boolean', default: 'true', desc: '图标栏悬停或聚焦时显示标题、副标题和徽标。已有自定义提示时设为 false，item-enter 和 item-leave 仍会触发。' },
      { name: 'tooltipDelay', type: 'number', default: '60', desc: '悬停延迟（ms）。键盘聚焦立即显示，Esc 可关闭。' },
      { name: 'tooltipPlacement', type: 'top | bottom | left | right', default: '竖向 right / 横向 top', desc: '优先显示方向，遇到视口边缘自动避让。' },
      { name: 'compact / horizontal', type: 'boolean', default: 'false', desc: '收为图标栏或横向排列。紧凑模式保留可访问名称，隐藏副标题与操作按钮。' },
      { name: 'ariaLabel', type: 'string', default: '侧边导航', desc: '同页有多个导航区时，给每组设置不同的可访问名称。' },
      { name: 'items', type: 'MyNavListItem[]', default: '[]', desc: '扁平列表。条目支持 subtitle 副标题、meta 信息和 badge 徽标。' },
      { name: 'accent', type: 'boolean', default: 'true', desc: '激活项使用强调色柔底高亮描边' },
    ],
    events: [
      { name: 'update:modelValue', payload: '(id: string)', desc: '切换激活项时触发' },
      { name: 'item-enter / item-leave', payload: '(event, item)', desc: '鼠标进入与离开、键盘聚焦与失焦。可用 event.currentTarget 定位提示。' },
      { name: 'select', payload: '(item: MyNavListItem)', desc: '点击非禁用项时触发' },
    ],
    slots: [
      { name: 'header / footer', desc: '顶部返回区与底部状态卡/版本脚注' },
      { name: 'group-icon', desc: '可折叠分组的标题图标，接收 group。' },
      { name: 'item-icon / item-extra', desc: '图标与尾部内容，两个插槽均位于导航按钮内。' },
      { name: 'item-action', desc: '与导航按钮同级的编辑或移除操作，接收 item 和 active，点击不会切换选中项。' },
    ],
  },
  {
    id: 'window-header',
    title: '应用窗口与全屏壳',
    subtitle: '应用窗口与全屏页可共享搜索框和刷新操作。顶栏和模糊背景位于同一层级，避免嵌套模糊。',
    group: 'desktop',
    vueNames: ['MyWindowModal', 'MyAppShell', 'MyHeaderPortal', 'useAppHeader'],
    cssClasses: ['.my-window-shell', '.my-window-glass-bg', '.my-window-top-scrim'],
    legacyAlias: ['my-window-modal'],
    keywords: ['MyWindowModal', 'MyAppShell', 'MyHeaderPortal', 'useAppHeader', 'header', 'window', '窗口', '标题栏'],
    vueCode: `<MyAppShell compact-title wrap-center title="文件管理器" @back="goBack">
  <template #icon><Folder :size="16" /></template>
  <FileList />
</MyAppShell>

<MyWindowModal v-model:open="open" v-model:maximized="max" title="文件管理器"
  :labels="{ close: '关闭', maximize: '最大化', restore: '还原' }" :z-index="30">
  <template #icon><Folder :size="16" /></template>
  <WindowPortalDemo />
</MyWindowModal>

<!-- 子组件投射到窗口标题栏中央并注册右上角刷新按钮 -->
<MyHeaderPortal position="center">
  <MySearchInput v-model="q" variant="glass" size="sm" />
</MyHeaderPortal>`,
    htmlCode: `<div class="my-window-shell" style="position: relative; border-radius: 1.25rem; overflow: hidden;">
  <!-- 同级模糊底板，避免破坏标题栏子玻璃的折射 -->
  <div class="my-window-glass-bg" aria-hidden="true"></div>

  <div style="position: relative; z-index: 1;">
    <header class="my-window-top-scrim" style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.625rem 0.875rem;">
      <div class="my-glass my-pill" data-my-glass style="display: inline-flex; align-items: center; gap: 0.5rem; height: 36px; padding: 0 0.875rem;">
        <strong>文件管理器</strong>
      </div>
      <label class="my-search my-glass" data-my-glass data-size="sm" style="max-width: 240px;">
        <input type="text" placeholder="搜索当前目录…" />
      </label>
      <div class="my-glass my-pill" data-my-glass style="display: inline-flex; align-items: center; padding: 2px;">
        <button class="my-btn" data-variant="ghost" data-size="icon-xs" aria-label="关闭">×</button>
      </div>
    </header>
    <main style="padding: 1rem;">窗口内容区</main>
  </div>
</div>`,
    props: [
      { name: 'compactTitle (MyAppShell)', type: 'boolean', default: 'false', desc: '标题栏不足 380px 时隐藏图标和分隔线，保留返回按钮及右侧操作。可配合 wrapCenter 使用。' },
      { name: 'open / maximized', type: 'boolean', default: 'false', desc: '窗口显隐与最大化状态（双向绑定）' },
      { name: 'title', type: 'string', default: "''", desc: '标题栏名称' },
      { name: 'labels', type: 'object', default: '{}', desc: '可分别翻译 refresh、fullscreen、maximize、restore 和 close。业务刷新标题优先。' },
      { name: 'zIndex', type: 'number', default: '100', desc: '遮罩层级。需要在窗口上方保留 Dock 时，设为低于 Dock 的层级。' },
      { name: 'minHeight / bottomInset', type: 'string', default: '500px / 5.5rem', desc: '最小高度受可用空间限制。底部留白仅对普通窗口生效。' },
      { name: 'closeOnBackdrop', type: 'boolean', default: 'false', desc: '允许点击遮罩关闭。适合应用列表等可随时退出的窗口。' },
      { name: 'closeOnEsc', type: 'boolean', default: 'true', desc: '终端需要接收 Esc 时设为 false。标题栏关闭按钮仍然可用。' },
      { name: 'showFullscreen / showMaximize', type: 'boolean', default: 'true', desc: '是否显示全屏页与最大化按钮' },
      { name: 'mobileFlex / mobileBottom (AppShell)', type: 'boolean / string', default: 'false / 1rem', desc: '在 48rem 以下锁定动态视口高度，底部预留指定空间。' },
      { name: 'refreshLabel (AppShell)', type: 'string', default: 'Refresh', desc: '未提供自定义操作标题时的刷新按钮文案。' },
      { name: 'flexContent', type: 'boolean', default: 'false', desc: '内容区启用固定高度 flex 布局' },
      { name: 'position (HeaderPortal)', type: "'center' | 'actions'", default: "'actions'", desc: '投射位置：中央或右侧操作组' },
    ],
    events: [
      { name: 'update:open / update:maximized', payload: '(val: boolean)', desc: '状态变更触发' },
      { name: 'fullscreen', payload: '()', desc: '点击全屏页按钮触发' },
    ],
  },
  {
    id: 'sidebar',
    title: '侧边栏与分栏',
    subtitle: '工作区内的常驻侧栏与紧凑导航。需要页面级悬浮面板时，请使用 MyDrawer。',
    group: 'layout',
    vueNames: ['MySplitLayout', 'MySidebar'],
    cssClasses: ['.my-split-shell', '.my-split-main', '.my-sidebar'],
    legacyAlias: ['my-sidebar'],
    keywords: ['MySplitLayout', 'MySidebar', 'sidebar', 'drawer', '侧边栏', '折叠', '分栏'],
    vueCode: `<MySplitLayout style="min-height: 200px;">
  <template #left>
    <MySidebar v-model:collapsed="collapsed" v-model:mobile-open="open" drawer-below="md" collapsed-width="60px" width="200px">…</MySidebar>
  </template>
  <main style="padding: 1rem;">主内容区</main>
</MySplitLayout>`,
    htmlCode: `<div class="my-split-shell" style="min-height: 220px;">
  <aside class="my-sidebar" data-side="left" data-collapsed="false" style="--my-sidebar-w: 220px; padding: 0.75rem;">
    <div class="my-nav-group-label">工作区</div>
    <button class="my-nav-item" data-active="true">概览</button>
    <button class="my-nav-item" data-active="false">日志</button>
  </aside>
  <main class="my-split-main" style="padding: 1rem;">
    主内容区（将 data-collapsed 改为 "true" 即可平滑折叠）
  </main>
</div>`,
    props: [
      { name: 'side', type: "'left' | 'right'", default: "'left'", desc: '停靠方向' },
      { name: 'collapsed', type: 'boolean', default: 'false', desc: '桌面端折叠状态' },
      { name: 'width', type: 'string', default: "'240px'", desc: '展开宽度 CSS 值' },
      { name: 'collapsedWidth', type: 'string', default: '0', desc: '设置折叠后的图标栏宽度，如 60px。透传属性给 aside。' },
      { name: 'drawerBelow', type: 'string', default: '—', desc: '可传 sm / md / lg / xl 或 CSS 长度。低于此宽度时在工作区内贴边展开，页面级浮层请使用 MyDrawer。' },
      { name: 'overflow / mainOverflow (SplitLayout)', type: 'CSS overflow', default: 'hidden', desc: '分别控制外层和主栏滚动，吸顶导航可使用 visible。' },
      { name: 'drawer / mobileOpen', type: 'boolean', default: 'false', desc: '移动端抽屉模式与开关' },
    ],
    events: [
      { name: 'update:collapsed', payload: '(val: boolean)', desc: '折叠状态变更' },
      { name: 'update:mobileOpen', payload: '(val: boolean)', desc: '抽屉开关变更' },
    ],
  },
  {
    id: 'dock',
    title: '底部程序坞（Dock）',
    subtitle: '应用和更多按钮的角标跟随图标移动，运行指示点保持原位。开启减少动态效果后，图标也保持静止。',
    group: 'desktop',
    vueNames: ['MyDock'],
    cssClasses: ['.my-dock', '.my-dock-item', '.my-dock-tile', '.my-dock-badge', '.my-dock-dot'],
    legacyAlias: ['my-dock'],
    keywords: ['MyDock', 'dock', 'launcher', '程序坞', '底部'],
    vueCode: `<MyDock :items="dockItems" fit more-label="更多" :max-visible="5" @select="onSelect">
  <template #item-icon="{ item }">
    <component :is="iconMap[item.id]" :size="19" />
  </template>
</MyDock>`,
    htmlCode: `<div class="my-glass my-dock" data-my-glass>
  <button class="my-dock-item" title="首页">
    <span class="my-dock-tile" style="background: linear-gradient(135deg, #334155, #0f172a);">H</span>
  </button>
  <span class="my-dock-divider" aria-hidden="true"></span>
  <button class="my-dock-item" title="文件管理器">
    <span class="my-dock-tile" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8);">F<span class="my-dock-badge">99+</span></span>
    <span class="my-dock-dot"></span>
  </button>
  <button class="my-dock-item" title="终端">
    <span class="my-dock-tile" style="background: linear-gradient(135deg, #10b981, #047857);">T</span>
  </button>
</div>`,
    props: [
      { name: 'items', type: 'MyDockItem[]', default: '—', desc: 'id、title、active、badge、background、util、dividerAfter、draggable 和 class' },
      { name: 'autoHide', type: 'boolean', default: 'false', desc: '自动隐藏并保留底部展开热区' },
      { name: 'maxVisible / fit', type: 'number / boolean', default: '0 / false', desc: '0 不限制数量。fit 按视口、图标尺寸和尾部内容为更多按钮留位，与数量上限取较小值。' },
      { name: 'inline / visible', type: 'boolean', default: 'false / 未指定', desc: 'inline 由父容器定位和唤醒。visible 可控制显隐，隐藏时禁止聚焦。' },
      { name: 'tooltip / overflowOpen', type: 'boolean', default: 'true / false', desc: '开关图标提示。v-model:overflow-open 管理溢出菜单。' },
      { name: 'ariaLabel / moreLabel / expandLabel', type: 'string', default: 'Dock / More apps / Expand Dock', desc: '导航名称、更多应用和展开入口文案。' },
    ],
    events: [
      { name: 'select', payload: '(item: MyDockItem)', desc: '点击主栏或溢出菜单中的应用时触发。' },
      { name: 'update:visible / update:overflowOpen', payload: '(value: boolean)', desc: '自动显隐请求与菜单状态变化。' },
      { name: 'item-dragstart / item-dragover / item-drop / item-dragend', payload: '(event, item)', desc: '拖拽事件。业务层决定是否允许放置，并负责保存或回滚顺序。' },
    ],
    slots: [
      { name: 'item-icon', desc: '根据 item.id 选择图标。主栏与溢出菜单共用这一插槽。' },
      { name: 'item-action / overflow-action', desc: '与应用按钮同级的独立操作，接收 item。溢出操作可使用 role="menuitem"。' },
      { name: 'overflow-icon', desc: '单独设置溢出菜单图标，默认复用 item-icon。' },
      { name: 'trailing', desc: '追加搜索按钮、连接状态等常驻内容。fit 会为它们留出空间。' },
    ],
  },
  {
    id: 'command-palette',
    title: '命令面板',
    subtitle: '按 ⌘K 或 Ctrl+K 搜索，使用方向键跨组选择。默认本地筛选，接入远程搜索时由应用负责请求、防抖和丢弃过期结果。',
    group: 'overlay',
    vueNames: ['MyCommandPalette'],
    legacyAlias: ['my-command-palette'],
    keywords: ['MyCommandPalette', 'command', 'spotlight', 'ctrl+k', '命令面板', '搜索'],
    vueCode: `<MyCommandPalette
  v-model:open="cmdOpen"
  v-model:query="query"
  :items="commands"
  :filterable="false"
  :loading="pending"
  placeholder="搜索文档页面或快捷操作…"
  @select="onCommand"
/>`,
    htmlCode: `<!-- 遮罩严禁添加 blur；快捷键与模糊筛选需通过 JS 或 Vue 的 MyCommandPalette 驱动 -->
<div class="my-modal-backdrop" style="align-items: flex-start; padding-top: 12vh;">
  <div class="my-glass my-glass-popover" data-my-glass style="width: 100%; max-width: 520px; border-radius: 1rem; overflow: hidden;">
    <div style="padding: 0.75rem; border-bottom: 1px solid var(--my-canvas-border);">
      <label class="my-search" style="width: 100%;">
        <input type="text" placeholder="搜索组件或快捷操作…" />
        <kbd class="my-kbd">ESC</kbd>
      </label>
    </div>
    <div style="padding: 0.5rem;">
      <div class="my-list-row" data-selected="true">
        <span>按钮（MyButton）</span>
        <span class="my-badge">基础组件</span>
      </div>
      <div class="my-list-row">
        <span>切换明暗主题</span>
        <span class="my-badge" data-tone="accent">操作</span>
      </div>
    </div>
  </div>
</div>`,
    props: [
      { name: 'open', type: 'boolean', default: 'false', desc: '控制面板显隐' },
      { name: 'items', type: 'MyCommandItem[]', default: '—', desc: '每项需要唯一 id 和 title，可选 subtitle、badge、keywords、group。同名组按首次出现顺序合并。' },
      { name: 'query', type: 'string', default: "''", desc: '双向绑定查询文本，关闭面板时清空' },
      { name: 'filterable', type: 'boolean', default: 'true', desc: '设为 false 时直接显示传入的搜索结果' },
      { name: 'loading / loadingText', type: 'boolean / string', default: 'false / Loading', desc: '加载期间保留已有结果，隐藏空状态。提示支持语言插件。' },
      { name: 'hotkey', type: 'boolean', default: 'true', desc: '自动监听 Cmd/Ctrl + K' },
    ],
    events: [
      { name: 'update:query', payload: '(value: string)', desc: '输入或关闭面板清空查询时触发' },
      { name: 'select', payload: '(item: MyCommandItem)', desc: '执行选中项' },
    ],
  },
  {
    id: 'breadcrumb',
    title: '面包屑路径',
    subtitle: '源自 MingYue 文件管理器的可点击路径条，支持 capsule 水晶胶囊形态与前后缀插槽。',
    group: 'navigation',
    vueNames: ['MyBreadcrumb'],
    cssClasses: ['.my-breadcrumb', '.my-breadcrumb-item'],
    keywords: ['MyBreadcrumb', 'breadcrumb', 'path', '面包屑', '路径'],
    vueCode: `<MyBreadcrumb capsule :items="crumbs" @select="onSelect">
  <template #prefix>
    <MyButton variant="ghost" size="icon-xs"><ArrowUp :size="14" /></MyButton>
  </template>
</MyBreadcrumb>`,
    htmlCode: `<nav class="my-capsule">
  <div class="my-breadcrumb">
    <button class="my-breadcrumb-item">home</button>
    <span class="my-breadcrumb-sep">/</span>
    <button class="my-breadcrumb-item" data-current="true">projects</button>
  </div>
</nav>`,
    props: [
      { name: 'items', type: 'MyBreadcrumbItem[]', default: '—', desc: '路径项数组（label、value、disabled）' },
      { name: 'capsule', type: 'boolean', default: 'false', desc: '包裹在 L2 水晶胶囊 .my-capsule 中' },
      { name: 'separator', type: 'string', default: "'/'", desc: '分隔符文本' },
    ],
    events: [{ name: 'select', payload: '(item: MyBreadcrumbItem, index: number)', desc: '点击路径项时触发' }],
    slots: [
      { name: 'prefix / suffix', desc: '前后缀操作按钮（如返回上级、收藏）' },
      { name: 'item', desc: '自定义单段渲染 { item, index, isLast }' },
    ],
  },
  {
    id: 'pagination',
    title: '分页器',
    subtitle: '等宽数字对齐（tabular-nums）的轻量分页控件，自动折叠省略号并显示总条数。',
    group: 'navigation',
    vueNames: ['MyPagination'],
    cssClasses: ['.my-pagination', '.my-page-btn'],
    keywords: ['MyPagination', 'pagination', 'page', '分页'],
    vueCode: `<MyPagination v-model:page="page" :total="186" :page-size="20"
  aria-label="分页" prev-label="上一页" next-label="下一页">
  <template #total="{ total }">共 {{ total }} 个应用</template>
  <template #prev>上一页</template>
  <template #next>下一页</template>
</MyPagination>`,
    htmlCode: `<nav class="my-pagination" aria-label="分页导航">
  <button class="my-page-btn" disabled aria-label="上一页">‹</button>
  <button class="my-page-btn" data-active="true">1</button>
  <button class="my-page-btn">2</button>
  <button class="my-page-btn">3</button>
  <span class="my-page-ellipsis">…</span>
  <button class="my-page-btn">10</button>
  <button class="my-page-btn" aria-label="下一页">›</button>
</nav>`,
    props: [
      { name: 'page / total', type: 'number', default: '—', desc: '当前页码（1-indexed）与总条数' },
      { name: 'pageSize', type: 'number', default: '20', desc: '每页条数' },
      { name: 'ariaLabel / prevLabel / nextLabel', type: 'string', default: 'Pagination / 上一页 / 下一页', desc: '导航区与翻页按钮的可访问名称，文字可用 total、prev、next 插槽定制。' },
      { name: 'siblingCount', type: 'number', default: '1', desc: '当前页两侧显示的页码数量' },
      { name: 'showTotal / disabled', type: 'boolean', default: 'true / false', desc: '是否显示总数及禁用状态' },
    ],
    events: [
      { name: 'update:page / change', payload: '(page: number)', desc: '页码变化时触发' },
    ],
  },

  // ─── 表单录入 ───
  {
    id: 'input-select',
    title: '输入框与选择器',
    subtitle: '与按钮共享 32/36/42px 等高标尺，内置 invalid 错误校验态与自适应深浅主题。',
    group: 'form',
    vueNames: ['MyInput', 'MySelect', 'MyTextarea'],
    cssClasses: ['.my-input', '.my-select', '.my-textarea', '.my-input-group'],
    legacyAlias: ['my-input'],
    keywords: ['MyInput', 'MySelect', 'MyTextarea', 'input', 'select', 'textarea', '输入框', '下拉', '文本框'],
    vueCode: `<MyInput v-model="name" placeholder="请输入名称…" />
<MyInput v-model.number="port" type="number" min="1" />
<MySelect v-model="env" :options="options" />
<MyInput v-model="bad" :invalid="true" placeholder="错误状态" />
<MyTextarea v-model="note" :rows="3" placeholder="多行备注…" />
<div class="my-capsule my-input-group">
  <MyInput v-model="image" aria-label="镜像名" />
  <MyButton @click="pull">拉取</MyButton>
</div>`,
    htmlCode: `<input class="my-input" placeholder="请输入名称…" />
<select class="my-select"><option>开发环境</option></select>
<textarea class="my-textarea" rows="3"></textarea>
<div class="my-capsule my-input-group">
  <textarea class="my-textarea" rows="1" aria-label="消息"></textarea>
  <button class="my-btn" type="button">发送</button>
</div>`,
    props: [
      { name: 'modelValue', type: 'string | number', default: '—', desc: '双向绑定值' },
      { name: 'v-model.number (Input)', type: 'number | string', default: '—', desc: '数字输入清空时返回空字符串。Input 和 Textarea 会在中文选字结束后更新模型。' },
      { name: 'size (Input)', type: "'sm' | 'md'", default: "'md'", desc: '输入框尺寸' },
      { name: 'options (Select)', type: 'MySelectOption[]', default: '[]', desc: '保留数值选项的类型。插槽中请用 :value 绑定数字。' },
      { name: 'rows (Textarea)', type: 'number', default: '3', desc: '默认文本行数' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '显示红色校验描边' },
    ],
  },
  {
    id: 'search',
    title: '搜索框',
    subtitle: '内置搜索图标、快捷键角标与一键清除，提供 surface 与 glass 双材质。',
    group: 'form',
    vueNames: ['MySearchInput'],
    cssClasses: ['.my-search'],
    legacyAlias: ['my-search-input'],
    keywords: ['MySearchInput', 'search', 'shortcut', '搜索框'],
    vueCode: `<MySearchInput v-model="q" shortcut="⌘K" placeholder="搜索组件或命令…" />
<MySearchInput v-model="q" variant="glass" size="sm" placeholder="标题栏玻璃搜索…" />`,
    htmlCode: `<label class="my-search" data-size="md"><input type="text" placeholder="搜索…" /></label>`,
    props: [
      { name: 'variant', type: "'surface' | 'glass'", default: "'surface'", desc: '内容区态或标题栏玻璃态' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: '对应高度 32 / 36 / 42px' },
      { name: 'shortcut', type: 'string', default: "''", desc: '快捷键角标（输入后自动替换为清除按钮）' },
      { name: 'clearable', type: 'boolean', default: 'true', desc: '是否允许一键清空' },
    ],
  },
  {
    id: 'path-input',
    title: '路径自动补全',
    subtitle: '支持防抖异步检索、上下键及 Tab/Enter 补全目录路径的专用输入框。',
    group: 'form',
    vueNames: ['MyPathInput'],
    legacyAlias: ['my-path-input'],
    keywords: ['MyPathInput', 'path', 'autocomplete', '路径', '目录', '补全'],
    vueCode: `<MyFormField for-id="folder" name="folder" label="项目目录" hint="输入绝对路径" required v-slot="{ control }">
  <MyPathInput v-bind="control" v-model="dirPath" :fetch-suggestions="fetchPaths" placeholder="/home/elan/" />
</MyFormField>`,
    htmlCode: `<!-- 防抖联想与键盘上下键补全需 JS 或 Vue 的 MyPathInput 实现 -->
<div style="position: relative; max-width: 320px;">
  <input class="my-input" value="/home/elan/" placeholder="输入目录路径…" />
  <div class="my-popover my-menu" style="margin-top: 0.375rem; width: 100%;">
    <div class="my-menu-label">目录建议</div>
    <button class="my-menu-item">/home/elan/projects/</button>
    <button class="my-menu-item">/home/elan/docker/</button>
  </div>
</div>`,
    props: [
      { name: 'modelValue', type: 'string', default: '—', desc: '当前路径字符串' },
      { name: 'id / name', type: 'string', default: '—', desc: '关联原生输入框的标签和表单提交字段' },
      { name: 'aria-label / aria-labelledby / aria-describedby', type: 'string', default: '—', desc: '传给原生输入框的无障碍名称、标签和说明' },
      { name: 'invalid / aria-invalid', type: 'boolean / boolean | string', default: 'false / —', desc: 'invalid 同时设置错误样式和无障碍状态' },
      { name: 'size / required / inputClass', type: 'string / boolean / string', default: 'md / false / —', desc: '原生输入框尺寸、必填校验和附加类名' },
      { name: 'fetchSuggestions', type: '(q: string) => MyPathSuggestion[]', default: '—', desc: '同步或异步补全函数' },
      { name: 'debounceMs', type: 'number', default: '150', desc: '防抖延迟（ms）' },
    ],
  },
  {
    id: 'icon-picker',
    title: '图标选择器',
    subtitle: '通用可搜索图标选择器，支持实时预览、分组网格、本地筛选与异步远程图标库扩展。',
    group: 'form',
    vueNames: ['MyIconPicker'],
    cssClasses: ['.my-icon-grid', '.my-icon-option'],
    keywords: ['MyIconPicker', 'icon', 'picker', 'lucide', '图标选择器'],
    vueCode: `<MyIconPicker v-model="selectedIcon" :options="iconOptions">
  <template #preview="{ value }">
    <MySquircleIcon surface="blue" size="md">
      <component :is="iconMap[value] || Folder" :size="18" />
    </MySquircleIcon>
  </template>
  <template #option-icon="{ item }">
    <component :is="iconMap[item.value]" :size="18" />
  </template>
</MyIconPicker>`,
    htmlCode: `<div class="my-stack" data-gap="sm" style="max-width: 360px;">
  <div class="my-row" style="flex-wrap: nowrap;">
    <span class="my-icon-tile" data-surface="blue" style="width: 40px; height: 40px; flex-shrink: 0;">F</span>
    <label class="my-search" data-size="sm" style="flex: 1;">
      <input type="text" placeholder="搜索图标名称…" />
    </label>
  </div>
  <div class="my-icon-grid">
    <button class="my-icon-option" data-selected="true"><span>F</span><small>folder</small></button>
    <button class="my-icon-option"><span>T</span><small>terminal</small></button>
    <button class="my-icon-option"><span>B</span><small>box</small></button>
    <button class="my-icon-option"><span>G</span><small>globe</small></button>
  </div>
</div>`,
    props: [
      { name: 'modelValue', type: 'string', default: '—', desc: '当前选中图标值' },
      { name: 'options', type: 'MyIconPickerItem[]', default: '[]', desc: '本地图标列表（支持 group / keywords / src）' },
      { name: 'fetchOptions', type: '(q: string) => Promise<MyIconPickerItem[]>', default: '—', desc: '可选异步搜索源（如 dashboard-icons）' },
      { name: 'compact', type: 'boolean', default: 'false', desc: '紧凑 sm 尺寸模式' },
    ],
    events: [{ name: 'update:modelValue / select', payload: '(value / item)', desc: '选择图标时触发' }],
    slots: [
      { name: 'preview / option-icon', desc: '自定义左侧预览块与网格图标渲染' },
    ],
  },
  {
    id: 'toggle',
    title: '开关与复选框',
    subtitle: '跟随系统强调色高亮的滑动开关与复选框控件。',
    group: 'form',
    vueNames: ['MySwitch', 'MyCheckbox'],
    cssClasses: ['.my-switch', '.my-checkbox'],
    legacyAlias: ['my-toggle'],
    keywords: ['MySwitch', 'MyCheckbox', 'switch', 'checkbox', 'toggle', '开关', '复选框'],
    vueCode: `<MySwitch v-model="autoHide" label="全屏时自动隐藏 Dock" />
<MyCheckbox v-model="enabled" label="启用 Chromium 透镜折射" />`,
    htmlCode: `<label class="my-switch">
  <input type="checkbox" checked />
  <span class="my-switch-track"></span>
  <span>全屏时自动隐藏 Dock</span>
</label>

<label class="my-row" style="cursor: pointer;">
  <input type="checkbox" class="my-checkbox" checked />
  <span>启用 Chromium 透镜折射</span>
</label>`,
    props: [
      { name: 'modelValue', type: 'boolean', default: 'false', desc: '开关或勾选状态' },
      { name: 'id / name / value', type: 'string / number', desc: '传给内部控件。勾选后按 name 提交 value，默认为 on。' },
      { name: 'required / invalid', type: 'boolean', default: 'false', desc: '必选约束与错误状态，支持 MyFormField 的 control 绑定。' },
      { name: 'aria-label / aria-labelledby', type: 'string', default: '—', desc: '直接为内部复选框命名，已有可见标题时可引用标题 ID。' },
      { name: 'label', type: 'string', default: "''", desc: '文字标签' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '禁用状态' },
    ],
  },
  {
    id: 'slider',
    title: '光学滑块',
    subtitle: '消除 Chrome 原生灰框的自定义滑块，自动随进度填充主题色。',
    group: 'form',
    vueNames: ['MyRange'],
    cssClasses: ['.my-range'],
    legacyAlias: ['my-range'],
    keywords: ['MyRange', 'range', 'slider', '滑块'],
    vueCode: `<MyRange v-model="blur" :min="0" :max="24" :step="1" />`,
    htmlCode: `<!-- 通过 --my-range-pct 同步轨道填充进度（可配合 input 事件更新） -->
<input
  type="range"
  class="my-range"
  min="0"
  max="24"
  step="1"
  value="8"
  style="--my-range-pct: 33%;"
  oninput="this.style.setProperty('--my-range-pct', ((this.value - this.min) / (this.max - this.min) * 100) + '%')"
/>`,
    props: [
      { name: 'modelValue', type: 'number', default: '—', desc: '当前数值' },
      { name: 'min / max / step', type: 'number', default: '0 / 100 / 1', desc: '最小值、最大值与步长' },
    ],
  },
  {
    id: 'form-radio',
    title: '表单域与单选组',
    subtitle: '标准标签/必填/提示/错误结构（MyFormField）以及支持横向与纵向描述的单选组（MyRadioGroup）。',
    group: 'form',
    vueNames: ['MyFormField', 'MyRadioGroup'],
    cssClasses: ['.my-field', '.my-radio-group', '.my-radio'],
    keywords: ['MyFormField', 'MyRadioGroup', 'radio', 'field', 'form', '表单域', '单选'],
    vueCode: `<MyFormField label="部署环境" required :error="errorMsg" hint="默认部署至测试服。">
  <MyRadioGroup
    v-model="env"
    variant="card"
    aria-label="部署环境"
    :options="[
      { value: 'dev', label: '开发环境', description: '本地热更新预览' },
      { value: 'staging', label: '测试服', description: '192.168.100.200:7071' },
    ]"
  />
</MyFormField>`,
    htmlCode: `<div class="my-field">
  <label class="my-field-label">部署环境 <span class="my-field-required">*</span></label>
  <div class="my-radio-group" data-direction="column">
    <label class="my-radio-item">
      <input type="radio" class="my-radio" name="env" value="dev" checked />
      <span>开发环境</span>
    </label>
    <label class="my-radio-item">
      <input type="radio" class="my-radio" name="env" value="staging" />
      <span>测试服</span>
    </label>
  </div>
  <span class="my-field-hint">默认部署至测试服。</span>
</div>`,
    props: [
      { name: 'name', type: 'string', desc: '关联表单校验。默认插槽提供 control 绑定和 error 文案。' },
      { name: 'label / forId / required', type: 'string / boolean', default: "'' / false", desc: '表单标签、关联 id 与必填星号' },
      { name: 'hint / error', type: 'string', default: "''", desc: '说明与错误文案（error 优先显示）' },
      { name: 'id / name / required (RadioGroup)', type: 'string / boolean', desc: 'id 指向首个可选项，name 用于整组提交，required 要求选中一项。' },
      { name: 'options (RadioGroup)', type: 'MyRadioOption[]', default: '—', desc: 'value、label、可选 description / disabled' },
      { name: 'variant (RadioGroup)', type: "'default' | 'card'", default: "'default'", desc: '单选卡片在横排下自动换行，使用 --my-radio-card-min 设置最小期望宽度，默认 9rem。' },
      { name: 'direction (RadioGroup)', type: "'row' | 'column'", default: "'row'", desc: '选项排列方向' },
    ],
    slots: [{ name: 'icon', desc: '单选项图标，接收 { option }。' }],
  },

  // ─── 反馈与浮层 ───
  {
    id: 'modal',
    title: '弹窗对话框',
    subtitle: 'Teleport 到 body 的毛玻璃弹窗，遮罩层严禁 blur 以保证对话框折射清晰。',
    group: 'overlay',
    vueNames: ['MyModal', 'MyImagePreview'],
    cssClasses: ['.my-modal-backdrop', '.my-glass-popover'],
    legacyAlias: ['my-modal'],
    keywords: ['MyModal', 'MyImagePreview', '图片预览', 'modal', 'dialog', '弹窗', '对话框'],
    vueCode: `<MyModal ref="modal" v-model:open="open" :show-close="showClose" :surface-opacity="0.94" title="编辑">
  <form :id="formId" @submit.prevent="save"><MyInput v-model="name" required /></form>
  <template #footer>
    <MyButton type="submit" :form="formId">保存</MyButton>
  </template>
</MyModal>

<MyImagePreview v-model:open="preview" :src="images[index]" :count="images.length"
  :index="index" show-original @step="delta => index = (index + delta + images.length) % images.length" />`,
    htmlCode: `<!-- 遮罩层严禁添加 blur，以免破坏子弹窗毛玻璃 -->
<div class="my-modal-backdrop" role="dialog" aria-modal="true">
  <div class="my-glass my-glass-popover my-modal-panel" data-my-glass style="--my-modal-opacity: 0.94; width: 100%; max-width: 460px; padding: 1.25rem; border-radius: 1.25rem;">
    <h3 class="my-section-title" style="margin-bottom: 0.5rem;">确认发布</h3>
    <p class="my-lead">遮罩层仅做半透明暗化，确保玻璃对话框保持清晰模糊。</p>
    <div class="my-row" style="justify-content: flex-end; margin-top: 1.25rem;">
      <button class="my-btn" data-variant="ghost">取消</button>
      <button class="my-btn" data-variant="primary">确认</button>
    </div>
  </div>
</div>`,
    props: [
      { name: 'open', type: 'boolean', default: 'false', desc: '显隐状态' },
      { name: 'title', type: 'string', default: "''", desc: '标题文案' },
      { name: 'width', type: 'string', default: "'460px'", desc: '弹窗最大宽度。长正文独立滚动，标题和页脚固定可见。' },
      { name: 'surfaceOpacity', type: 'number', default: '0.86', desc: '0 到 1，只调整底色。密集列表推荐 0.94。CSS 使用 --my-modal-opacity，减少透明效果模式下使用实底。' },
      { name: 'body / @keydown', type: 'HTMLElement | null / KeyboardEvent', default: '—', desc: '通过组件 ref 访问可滚动正文，关闭后为 null。只有顶层对话框处理按键。' },
      { name: 'MyImagePreview', type: 'src / index / count', default: '— / 0 / 1', desc: '图片地址、从零开始的序号和总数。方向键发出 step(-1 或 1)。showOriginal 显示原图链接，按钮文案可通过 prevLabel、nextLabel、originalLabel、closeLabel 传入。' },
      { name: 'showClose', type: 'boolean', default: 'true', desc: '显示右上角的关闭按钮。自定义 header 时位置不变。隐藏按钮不影响 Esc、遮罩和页脚操作。' },
      { name: 'closeLabel / closeDisabled / zIndex', type: 'string / boolean / number', default: 'Close / false / —', desc: '关闭按钮文案、锁定关闭及遮罩层级。用 data-my-autofocus 指定初始焦点。' },
      { name: 'closeOnBackdrop / closeOnEsc', type: 'boolean', default: 'true', desc: '点击遮罩或按 ESC 关闭' },
    ],
  },
  {
    id: 'drawer',
    title: '抽屉面板',
    subtitle: '从屏幕边缘滑出的内容面板，可用于展示辅助信息、设置项或扩展操作。',
    group: 'overlay',
    vueNames: ['MyDrawer'],
    cssClasses: ['.my-drawer', '.my-drawer-head', '.my-drawer-body', '.my-drawer-foot'],
    keywords: ['MyDrawer', 'drawer', 'panel', '抽屉', '侧滑'],
    vueCode: `<MyDrawer v-model:open="drawerOpen" title="实例配置" side="right" width="400px">
  <MyFormField label="端口">
    <MyInput v-model="port" />
  </MyFormField>
  <template #footer>
    <MyButton variant="ghost" @click="drawerOpen = false">取消</MyButton>
    <MyButton variant="primary" @click="drawerOpen = false">保存</MyButton>
  </template>
</MyDrawer>`,
    htmlCode: `<div class="my-modal-backdrop my-drawer-layer" data-side="right" style="justify-content: flex-end;">
  <aside class="my-glass my-glass-popover my-drawer" data-my-glass style="width: 400px;">
    <div class="my-drawer-head">
      <strong>实例配置</strong>
      <button class="my-btn" data-variant="ghost" data-size="icon-xs" aria-label="关闭">×</button>
    </div>
    <div class="my-drawer-body">
      <div class="my-field">
        <label class="my-field-label">端口</label>
        <input class="my-input" value="7071" />
      </div>
    </div>
    <div class="my-drawer-foot">
      <button class="my-btn" data-variant="ghost">取消</button>
      <button class="my-btn" data-variant="primary">保存</button>
    </div>
  </aside>
</div>`,
    props: [
      { name: 'open', type: 'boolean', default: 'false', desc: '控制抽屉显隐' },
      { name: 'title / ariaLabel', type: 'string', desc: '标题与无障碍名称。使用自定义标题时请传入 ariaLabel。' },
      { name: 'side', type: "'left' | 'right' | 'top' | 'bottom'", default: "'right'", desc: '滑出方向' },
      { name: 'width / height', type: 'string', default: '400px / auto', desc: '左右用宽度，上下用高度，最大为可用区域。' },
      { name: 'surfaceOpacity', type: 'number', default: '主题值 ≥ 0.82', desc: '面板底色不透明度，限制在 0 到 1。' },
      { name: 'showClose / closeLabel', type: 'boolean / string', default: 'true / Close', desc: '右上角关闭按钮及其无障碍名称' },
      { name: 'closeOnBackdrop / closeOnEsc', type: 'boolean', default: 'true', desc: '点击遮罩或按 Esc 关闭' },
      { name: 'contained', type: 'boolean', default: 'false', desc: '在定位容器内演示，不锁定页面或捕获全局焦点。' },
      { name: 'zIndex', type: 'number', default: '100 / 局部 1', desc: '遮罩与面板层级' },
    ],
    events: [{ name: 'update:open', payload: 'boolean', desc: '请求开关状态变更' }],
    slots: ['header', 'default', 'footer'].map((name, i) => ({ name, desc: ['自定义标题', '可滚动内容', '固定底部操作'][i]! })),
  },
  {
    id: 'confirm-dialog',
    title: '确认对话框',
    subtitle: '同时支持声明式 v-model:open 与全局 Promise 命令式调用 useConfirm().ask()、.danger() 和 .prompt()。',
    group: 'overlay',
    vueNames: ['MyConfirmDialog', 'useConfirm'],
    keywords: ['MyConfirmDialog', 'useConfirm', 'confirm', 'danger', '确认框', '删除确认'],
    vueCode: `// App.vue 根节点挂载一次
<MyConfirmDialog />

// 任意组件内异步调用
const confirm = useConfirm()
const name = await confirm.prompt({ title: '重命名', initial: '文档', placeholder: '文件名' })
// 取消、被新请求替代或宿主卸载均返回 null。提交空字符串仍是有效结果。
if (name !== null) await rename(name)

const ok = await confirm.danger('删除容器', '删除后数据将无法恢复。', '确认删除')
if (ok) {
  toast.success('已确认删除')
}`,
    htmlCode: `<!-- Promise 命令式调用请使用 Vue 的 useConfirm()；纯 HTML 可复用 .my-modal-backdrop + 危险按钮 -->
<div class="my-modal-backdrop" role="alertdialog" aria-modal="true">
  <div class="my-glass my-glass-popover" data-my-glass style="width: 100%; max-width: 420px; padding: 1.25rem; border-radius: 1.25rem;">
    <h3 class="my-section-title" style="margin-bottom: 0.5rem;">删除容器</h3>
    <p class="my-lead">删除后数据将无法恢复。</p>
    <div class="my-row" style="justify-content: flex-end; margin-top: 1.25rem;">
      <button class="my-btn" data-variant="ghost">取消</button>
      <button class="my-btn" data-variant="danger-solid">确认删除</button>
    </div>
  </div>
</div>`,
    props: [
      { name: 'open', type: 'boolean', default: 'undefined', desc: '不传时作为 useConfirm() 全局宿主运行' },
      { name: 'title / message', type: 'string', default: "''", desc: '标题与正文说明' },
      { name: 'tone', type: "'primary' | 'danger'", default: "'primary'", desc: 'danger 自动使用实心红色确认按钮' },
      { name: 'loading', type: 'boolean', default: 'false', desc: '确认按钮加载态并锁定关闭' },
      { name: 'closeLabel / zIndex', type: 'string / number', default: 'Close / —', desc: '控制关闭按钮的可访问名称和遮罩层级。确认框默认聚焦取消，输入框自动选中初值。' },
    ],
  },
  {
    id: 'popover-menu',
    title: '气泡与下拉菜单',
    subtitle: '自动锚定并避让视口边缘的浮层（MyPopover）与操作菜单（MyMenu）。',
    group: 'overlay',
    vueNames: ['MyPopover', 'MyMenu', 'MySuggestionList'],
    cssClasses: ['.my-popover', '.my-menu'],
    legacyAlias: ['my-popover'],
    keywords: ['MyPopover', 'MySuggestionList', '建议列表', 'MyMenu', 'popover', 'menu', 'dropdown', '气泡', '下拉菜单'],
    vueCode: `<MyPopover v-model:open="open" placement="bottom-start">
  <template #trigger><MyButton variant="secondary">打开气泡</MyButton></template>
  <div style="padding: 0.875rem;">浮层内容</div>
</MyPopover>

<MyMenu v-model:open="menuOpen" :items="items" @select="onSelect">
  <template #trigger><MyButton variant="soft">操作菜单</MyButton></template>
  <template #item="{ item }"><strong>{{ item.label }}</strong></template>
</MyMenu>

<input ref="editor" aria-autocomplete="list" :aria-controls="show ? 'results' : undefined"
  :aria-activedescendant="show ? 'results-' + active : undefined"
  @keydown="suggestions?.handleKeydown($event)" @input="show = true" />
<MySuggestionList id="results" ref="suggestions" label="搜索建议" :anchor="editor"
  v-model:open="show" v-model:active-index="active" :items="results" @select="choose" />`,
    htmlCode: `<div class="my-popover" style="width: 220px; padding: 0.875rem;">
  气泡浮层内容
</div>

<div class="my-popover my-menu" style="width: 196px;">
  <div class="my-menu-label">快捷操作</div>
  <button class="my-menu-item">重命名</button>
  <button class="my-menu-item">导出配置</button>
  <div class="my-menu-divider"></div>
  <button class="my-menu-item" data-tone="danger">删除</button>
</div>`,
    props: [
      { name: 'open', type: 'boolean', default: 'false', desc: '显隐状态' },
      { name: 'placement', type: "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'", default: "'bottom-start'", desc: '展开方向' },
      { name: 'anchor / flip', type: 'MyPopoverAnchor / boolean', default: '— / true', desc: '接受元素或实现 getBoundingClientRect 的虚拟锚点。浮层尺寸变化会自动定位，虚拟锚点移动后可调用 updatePosition()。' },
      { name: 'Menu 插槽', type: 'icon / item / action / default', default: '—', desc: '分别渲染图标、内容与独立次操作。完整自定义时为按钮设置 role="menuitem"。支持方向键、Home、End、Esc 和 Tab。' },
      { name: 'MySuggestionList', type: 'activeIndex / selectOnTab', default: '0 / false', desc: '焦点留在编辑器，将键盘事件转给 handleKeydown。使用上下键选择、Enter 确认，可选 Tab 确认。' },
      { name: 'items (Menu)', type: 'MyMenuItem[]', default: '—', desc: '菜单项、分组标签、分割线与危险语义' },
    ],
  },
  {
    id: 'toast',
    title: '全局通知（Toast）',
    subtitle: '在根组件挂载一次 <MyToastContainer />，即可在任意位置调用 useToast()。',
    group: 'feedback',
    vueNames: ['MyToastContainer', 'useToast'],
    cssClasses: ['.my-toast-stack', '.my-toast'],
    legacyAlias: ['my-toast'],
    keywords: ['MyToastContainer', 'useToast', 'toast', 'notification', '通知', '提示'],
    vueCode: `const toast = useToast()
toast.info('正在同步配置…')
toast.success('已保存更改')
toast.warning('请注意嵌套模糊规则')
toast.error('网络请求失败')`,
    htmlCode: `<div class="my-toast-stack" aria-live="polite">
  <!-- info 使用原始中性液态玻璃 -->
  <div class="my-glass my-glass-popover my-toast" data-my-glass role="status">
    <span>正在同步配置…</span>
  </div>
  <!-- success / warning / danger 叠加语义微染色与发光圆点 -->
  <div class="my-glass my-glass-popover my-toast" data-my-glass data-tone="success" role="status">
    <span class="my-toast-dot" data-tone="success" aria-hidden="true"></span>
    <span>已保存更改</span>
  </div>
  <div class="my-glass my-glass-popover my-toast" data-my-glass data-tone="danger" role="status">
    <span class="my-toast-dot" data-tone="danger" aria-hidden="true"></span>
    <span>网络请求失败</span>
  </div>
</div>`,
    props: [
      { name: 'toast.show(msg, tone, duration?)', type: 'function', default: '2800ms', desc: '通用通知函数' },
      { name: 'toast.info / success / warning / error', type: 'function', default: '—', desc: '快捷语义通知方法' },
    ],
  },
  {
    id: 'notification-bell',
    title: '通知中心',
    subtitle: '通知面板跟随铃铛，屏幕边缘保留 12px 和安全区。下方空间不足时可向上展开，长列表在面板内滚动。',
    group: 'feedback',
    vueNames: ['MyNotificationBell'],
    cssClasses: ['.my-notify-badge', '.my-notify-list', '.my-notify-item'],
    keywords: ['MyNotificationBell', 'notification', 'bell', 'unread', '通知中心', '铃铛'],
    vueCode: `<MyNotificationBell
  :items="notifications"
  @select="onOpenNotification"
  @mark-all-read="markAllRead"
  @clear="clearAll"
/>`,
    htmlCode: `<button class="my-btn" data-variant="ghost" data-size="icon-sm" style="position: relative;" aria-label="通知中心">
  <span>●</span>
  <span class="my-notify-badge">3</span>
</button>

<div class="my-popover" style="width: 340px; overflow: hidden;">
  <div class="my-notify-list">
    <div class="my-notify-item" data-unread="true" data-clickable="true">
      <div class="my-row" style="justify-content: space-between;">
        <span class="my-row"><span class="my-notify-dot"></span><strong>部署完成</strong></span>
        <span style="font-size: 0.7rem; color: var(--my-fg-subtle);">刚刚</span>
      </div>
      <p class="my-notify-msg">文档站已发布到测试服 192.168.100.200:7071。</p>
    </div>
  </div>
</div>`,
    props: [
      { name: 'items', type: 'MyNotificationItem[]', default: '—', desc: 'id、title、message、time、level、read、clickable' },
      { name: 'unreadCount', type: 'number', default: 'auto', desc: '未读数量（默认自动统计 items 中未读项）' },
      { name: 'variant / width', type: "'ghost'|'secondary'|'glass' / string", default: "'ghost' / '360px'", desc: '触发按钮风格与期望宽度，实际宽度受可见区域限制' },
    ],
    events: [
      { name: 'select', payload: '(item: MyNotificationItem)', desc: '点击 clickable 通知项时触发' },
      { name: 'mark-all-read / clear', payload: '()', desc: '点击全部已读或清空按钮' },
    ],
    slots: [
      { name: 'icon / footer', desc: '自定义铃铛图标与面板底部区域' },
    ],
  },
  {
    id: 'alert-progress',
    title: '提示横幅与进度',
    subtitle: '包含 MyAlert 横幅、MyProgress 进度条，以及 Core CSS 提供的 Spinner 与 Skeleton 加载占位。',
    group: 'feedback',
    vueNames: ['MyAlert', 'MyProgress'],
    cssClasses: ['.my-alert', '.my-progress', '.my-spinner', '.my-skeleton'],
    legacyAlias: ['my-feedback'],
    keywords: ['MyAlert', 'MyProgress', 'spinner', 'skeleton', 'alert', 'progress', '提示', '进度条', '骨架屏'],
    vueCode: `<MyAlert tone="info" title="提示">系统运行正常。</MyAlert>
<MyProgress :value="68" tone="accent" />
<span class="my-spinner" />
<div class="my-skeleton" style="height: 12px; width: 60%;" />`,
    htmlCode: `<div class="my-alert" data-tone="info">系统运行正常。</div>
<div class="my-alert" data-tone="warning">请注意 Chromium 嵌套模糊限制。</div>

<div class="my-progress">
  <div class="my-progress-bar" data-tone="accent" style="width: 68%;"></div>
</div>

<div class="my-row">
  <span class="my-spinner" aria-label="加载中"></span>
  <div class="my-skeleton" style="height: 12px; width: 180px;"></div>
</div>`,
    props: [
      { name: 'tone (Alert)', type: "'info' | 'success' | 'warning' | 'danger'", default: "'info'", desc: '横幅语义色' },
      { name: 'value / max (Progress)', type: 'number', default: '— / 100', desc: '进度当前值与上限' },
      { name: 'height / fill (Progress)', type: 'string', default: '—', desc: '传入 CSS 高度和背景值，支持纯色或渐变。显式 fill 优先于 tone。' },
      { name: 'tone (Progress)', type: "'accent' | 'success' | 'warning' | 'danger'", default: "'accent'", desc: '填充颜色' },
    ],
  },
  {
    id: 'tooltip',
    title: '文字提示',
    subtitle: '沉淀自 MingYue SidebarHoverPill 的毛玻璃浮层提示，自动 Teleport 至 body，支持富文本副标题与角标。',
    group: 'overlay',
    vueNames: ['MyTooltip'],
    cssClasses: ['.my-tooltip', '.my-popover'],
    keywords: ['MyTooltip', 'tooltip', 'hover', 'pill', '文字提示', '悬浮'],
    vueCode: `<MyTooltip content="刷新列表" placement="top">
  <MyButton variant="secondary" size="icon"><RefreshCw :size="15" /></MyButton>
</MyTooltip>

<MyTooltip content="AI Agents" subtitle="3 个待审批事项" :badge="3" placement="right">
  <MyButton variant="soft">富文本提示</MyButton>
</MyTooltip>`,
    htmlCode: `<!-- 悬停定位建议挂载在 body；纯样式复用 .my-popover + .my-tooltip -->
<div class="my-popover my-tooltip">刷新列表</div>

<div class="my-popover my-tooltip" data-rich="true">
  <div class="my-row" style="justify-content: space-between;">
    <strong>AI Agents</strong>
    <span class="my-badge" data-tone="accent">3</span>
  </div>
  <span style="font-size: 0.72rem; color: var(--my-fg-muted);">3 个待审批事项</span>
</div>`,
    props: [
      { name: 'anchor', type: 'HTMLElement | null', desc: '传入外部触发元素时无需包裹默认插槽，传 null 关闭。适合列表共用一个提示。' },
      { name: 'content', type: 'string', default: "''", desc: '主提示文案' },
      { name: 'subtitle / badge', type: 'string / string | number', default: "''", desc: '富文本副标题与角标（自动启用圆角卡片形态）' },
      { name: 'placement', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", desc: '弹出方位' },
      { name: 'delay / offset', type: 'number', default: '120 / 8', desc: '延迟显示（ms）与间距（px）' },
    ],
  },

  // ─── 数据与视觉 ───
  {
    id: 'card',
    title: '卡片与 Widget',
    subtitle: '内容完全自定义的通用卡片容器，支持 L3 低干扰面板与 L1 液态玻璃桌面 Widget 两种表面。',
    group: 'layout',
    vueNames: ['MyCard'],
    cssClasses: ['.my-card', '.my-card-head', '.my-card-title', '.my-card-body', '.my-card-foot'],
    keywords: ['MyCard', 'card', 'widget', 'dashboard', '卡片', '小组件', '监控'],
    vueCode: `<!-- 桌面玻璃 Widget 卡片（内容完全自定义） -->
<MyCard title="处理器与系统负载" glass hover>
  <template #icon><Cpu :size="16" style="color: #38bdf8;" /></template>
  <div style="display: flex; align-items: baseline; justify-content: space-between;">
    <span style="font-size: 1.75rem; font-weight: 700; font-variant-numeric: tabular-nums;">4.2<small style="font-size: 0.9rem; color: #38bdf8;">%</small></span>
    <span style="font-size: 0.8125rem; color: var(--my-fg-muted);">24 核心</span>
  </div>
  <MyProgress :value="14" />
  <template #footer>
    <span>系统架构: linux/amd64</span>
    <span>Load: 1.38 / 0.95 / 0.91</span>
  </template>
</MyCard>

<!-- 普通内容区 L3 面板卡片 -->
<MyCard title="服务摘要" subtitle="测试服运行状态">
  <div>任意自定义内容…</div>
</MyCard>`,
    htmlCode: `<!-- 桌面玻璃 Widget 卡片 -->
<section class="my-card my-glass my-glass-hover" data-my-glass>
  <div class="my-card-head">
    <h3 class="my-card-title">处理器与系统负载</h3>
  </div>
  <div class="my-card-body">
    <strong style="font-size: 1.75rem; font-variant-numeric: tabular-nums;">4.2%</strong>
    <div class="my-progress"><div class="my-progress-bar" style="width: 14%;"></div></div>
  </div>
  <div class="my-card-foot">
    <span>linux/amd64</span>
    <span>Load: 1.38 / 0.95</span>
  </div>
</section>

<!-- 内容区面板卡片 -->
<section class="my-card my-panel">
  <div class="my-card-head">
    <h3 class="my-card-title">服务摘要</h3>
  </div>
  <div class="my-card-body">任意自定义内容…</div>
</section>`,
    props: [
      { name: 'bodyClass', type: 'string', default: '—', desc: '正文容器类名，也可通过 --my-card-body-gap 指定间距。' },
      { name: 'title / subtitle', type: 'string', default: "''", desc: '可选标题与副标题' },
      { name: 'glass', type: 'boolean', default: 'false', desc: '切换为 L1 液态玻璃 Widget 表面（否则为 L3 .my-panel）' },
      { name: 'hover', type: 'boolean', default: 'false', desc: '启用悬浮上浮反馈' },
      { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", desc: '内边距与内部间距档位' },
      { name: 'as', type: 'string', default: "'section'", desc: '语义化根标签' },
    ],
    slots: [
      { name: 'header / icon / extra', desc: '自定义整行头部，或右侧图标/操作槽' },
      { name: 'default', desc: '完全自定义的卡片/Widget 内容体' },
      { name: 'footer', desc: '底栏元信息或操作区' },
    ],
  },
  {
    id: 'table-empty',
    title: '数据表格与空状态',
    subtitle: '薄封装支持多选框、骨架加载、固定表头与自定义单元格插槽的 MyDataTable，以及标准空状态 MyEmptyState。',
    group: 'data',
    vueNames: ['MyDataTable', 'MyEmptyState'],
    cssClasses: ['.my-table-wrap', '.my-table', '.my-empty'],
    legacyAlias: ['core-data'],
    keywords: ['MyDataTable', 'MyEmptyState', 'table', 'empty', '表格', '空状态', '多选'],
    vueCode: `<MyDataTable
  v-model:selected-keys="selected"
  :columns="columns"
  :rows="rows"
  responsive selectable range-selection preserve-selection
>
  <template #cell-status="{ value }">
    <MyBadge tone="success">{{ value }}</MyBadge>
  </template>
</MyDataTable>

<MyEmptyState title="暂无匹配项" description="尝试清空筛选条件或新建记录。">
  <template #icon><Inbox :size="20" /></template>
  <template #actions>
    <MyButton variant="primary" size="sm">新建记录</MyButton>
  </template>
</MyEmptyState>`,
    htmlCode: `<div class="my-table-wrap">
  <table class="my-table">
    <thead><tr><th>服务</th><th>状态</th></tr></thead>
    <tbody><tr><td>mingyue-docs</td><td>在线</td></tr></tbody>
  </table>
</div>
<div class="my-empty">暂无匹配的记录</div>`,
    props: [
      { name: 'responsive / label', type: "boolean | 'list' / string" , desc: '启用窄屏卡片展示并为表格提供无障碍名称。参见响应式表格。' },
      { name: 'columns / rows', type: 'MyTableColumn[] / Record[]', default: '—', desc: '列定义与行数据' },
      { name: 'rowKey / columns[].class', type: 'string | function / string', default: 'id / —', desc: '使用稳定键或 (row, index) 函数。列样式同时作用于表头和数据单元格，支持 header-{key} 和 cell-{key} 插槽。' },
      { name: 'rangeSelection / preserveSelection', type: 'boolean', default: 'false', desc: 'Shift 跨行选择、全选时保留隐藏项。用 v-model:selection-anchor 跨视图共享选择起点。' },
      { name: 'selectAllLabel / rowSelectLabel', type: 'string / function', default: '—', desc: '全选和逐行复选框的无障碍名称，逐行使用 (row, index) 函数。' },
      { name: 'selectable / selectedKeys', type: 'boolean / (string|number)[]', default: 'false / []', desc: '多选支持（支持全选/半选）' },
      { name: 'loading / maxHeight', type: 'boolean / string', default: "false / ''", desc: '骨架加载与固定表头最大高度' },
      { name: 'title / description (Empty)', type: 'string', default: "'暂无数据' / ''", desc: '空状态主标题与说明' },
    ],
    events: [
      { name: 'selection-change', payload: 'MyTableSelectionChange', desc: '提供作用范围、变更键、选中状态与原始点击事件，逐行操作包含行和索引。' },
      { name: 'update:selectedKeys', payload: '(keys: (string|number)[])', desc: '选中行变化时触发' },
      { name: 'row-click', payload: '(row, index)', desc: '点击表格行触发' },
    ],
  },
  {
    id: 'sparkline',
    title: '迷你趋势图',
    subtitle: '轻量 SVG 面积折线图，支持双序列叠加（如网络上下行流量、CPU 走势）。',
    group: 'data',
    vueNames: ['MySparkline'],
    legacyAlias: ['my-sparkline'],
    keywords: ['MySparkline', 'sparkline', 'chart', '趋势图', '折线图', '监控'],
    vueCode: `<MySparkline
  :values="[12, 24, 18, 42, 35, 60, 48, 55]"
  :secondary="[8, 12, 16, 20, 26, 22, 30, 28]"
  :height="64"
  show-grid
/>`,
    htmlCode: `<!-- 动态路径与渐变面积推荐使用 MySparkline；纯 HTML 可内嵌轻量 SVG -->
<div class="my-stat-card" style="max-width: 320px;">
  <span class="my-stat-label">网络吞吐趋势</span>
  <svg viewBox="0 0 120 40" width="100%" height="44" fill="none" aria-label="趋势图">
    <line x1="0" y1="20" x2="120" y2="20" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3" />
    <polyline points="0,34 18,26 36,30 54,14 72,18 90,6 108,12 120,8" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <polyline points="0,36 18,32 36,30 54,26 72,22 90,25 108,20 120,21" stroke="#34d399" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</div>`,
    props: [
      { name: 'values / secondary', type: 'number[]', default: '—', desc: '主序列与可选副序列' },
      { name: 'color / secondaryColor', type: 'string', default: "'#38bdf8' / '#34d399'", desc: '折线与面积渐变颜色' },
      { name: 'height', type: 'number', default: '44', desc: '图表高度（px）' },
      { name: 'showGrid', type: 'boolean', default: 'false', desc: '显示中位虚线参考' },
    ],
  },
  {
    id: 'ambient-bg',
    title: '环境壁纸背景',
    subtitle: '全局氛围背景层，内置 5 套渐变预设（Nebula / Aurora / Ocean / Sunset / Forest）。',
    group: 'layout',
    vueNames: ['MyAmbientBackground'],
    legacyAlias: ['my-ambient-background'],
    keywords: ['MyAmbientBackground', 'wallpaper', 'background', '壁纸', '背景'],
    vueCode: `<MyAmbientBackground theme="dark" wallpaper="preset:aurora" :dots="true" />`,
    htmlCode: `<!-- 纯 HTML 通过 .my-root 与 html.light / [data-my-theme="light"] 切换背景氛围；
     内置 5 套预设壁纸与光斑层可使用 Vue 的 MyAmbientBackground -->
<body class="my-root" data-my-theme="dark" style="min-height: 100dvh;">
  <main class="my-container">页面内容</main>
</body>`,
    props: [
      { name: 'theme', type: "'dark' | 'light'", default: "'dark'", desc: '跟随当前主题' },
      { name: 'wallpaper', type: 'string', default: "''", desc: '预设 ID 或自定义图片 URL' },
      { name: 'blur / dim / dots', type: 'number / boolean', default: '0 / 35 / true', desc: '图片模糊、暗化遮罩与点阵纹理' },
    ],
  },
  {
    id: 'code-block',
    title: '代码块',
    subtitle: '固定深底（.keep-light-text）的代码展示块，自带标题栏、语言标签与一键复制。',
    group: 'data',
    vueNames: ['MyCodeBlock'],
    cssClasses: ['.my-code-block', '.my-code-block-head', '.my-code-block-pre'],
    keywords: ['MyCodeBlock', 'code', 'copy', '代码块', '复制'],
    vueCode: `<MyCodeBlock
  title="install.sh"
  language="bash"
  code="npm install @mingyue-ui/core @mingyue-ui/vue"
/>`,
    htmlCode: `<div class="my-code-block keep-light-text">
  <div class="my-code-block-head">
    <div class="my-row">
      <strong style="color: #e4e4e7;">install.sh</strong>
      <span class="my-badge" style="font-family: var(--my-font-mono);">bash</span>
    </div>
    <button class="my-btn" data-variant="ghost" data-size="xs">复制</button>
  </div>
  <pre class="my-code-block-pre"><code>npm install @mingyue-ui/core @mingyue-ui/vue</code></pre>
</div>`,
    props: [
      { name: 'code', type: 'string', default: '—', desc: '待展示的代码文本' },
      { name: 'title / language', type: 'string', default: "''", desc: '顶部标题与语言角标' },
      { name: 'copyable / showHeader', type: 'boolean', default: 'true', desc: '是否显示复制按钮及头部栏' },
      { name: 'maxHeight', type: 'string', default: "''", desc: '可选最大高度（超出纵向滚动）' },
    ],
    events: [{ name: 'copy', payload: '(code: string)', desc: '点击复制后触发' }],
    slots: [{ name: 'actions', desc: '头部右侧附加按钮插槽' }],
  },
]

export const DOC_HOME_ID = 'quickstart'

export function resolvePageId(raw: string): string {
  const clean = raw.replace(/^#\/?/, '').trim()
  if (!clean) return DOC_HOME_ID
  const direct = DOC_PAGES.find((p) => p.id === clean)
  if (direct) return direct.id
  const aliased = DOC_PAGES.find((p) => p.legacyAlias?.includes(clean))
  return aliased?.id ?? DOC_HOME_ID
}

export function getDocPage(id: string): DocPageMeta {
  return DOC_PAGES.find((p) => p.id === id) ?? DOC_PAGES[0]!
}

// Group order drives navigation, search and next/previous links.
const PAGE_ORDER = [
  'quickstart', 'overview',
  'foundations', 'optical-system', 'typography-theme', 'density', 'responsive',
  'button', 'text', 'glass-capsule', 'icon-tile', 'icons',
  'layout', 'page-layout', 'card', 'toolbar', 'sidebar', 'ambient-bg',
  'navbar', 'nav-list', 'tabs', 'segmented', 'breadcrumb', 'steps', 'pagination',
  'form', 'input-select', 'password', 'input-number', 'date-picker', 'search-select', 'cascader', 'upload', 'search', 'path-input', 'icon-picker', 'toggle', 'slider', 'form-radio',
  'table-empty', 'responsive-table', 'tree', 'collapse', 'list', 'descriptions', 'avatar', 'badge-chip', 'statistic', 'sparkline', 'code-block',
  'modal', 'drawer', 'confirm-dialog', 'command-palette', 'popover-menu', 'tooltip',
  'loading', 'result', 'toast', 'notification-bell', 'alert-progress',
  'mobile-navigation', 'action-sheet',
  'window-header', 'dock',
  'css-reference', 'ai-toolkit',
]
DOC_PAGES.sort((a, b) => PAGE_ORDER.indexOf(a.id) - PAGE_ORDER.indexOf(b.id))
