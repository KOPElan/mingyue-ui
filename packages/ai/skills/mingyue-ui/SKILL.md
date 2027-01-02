---
name: mingyue-ui
description: Design and implement Liquid Glass UIs using @mingyue-ui/core and @mingyue-ui/vue while enforcing Chromium compositor rules (zero nested backdrop-filter, webkit prefix ordering, dark/light contrast parity).
---

# MingYue UI Agent Skill

Use this skill whenever creating or editing UI templates, stylesheets, or components built on **MingYue UI** (`@mingyue-ui/core`, `@mingyue-ui/vue`).

## 1. Pick the Right Optical Layer

1. **Floating chrome (`<MyGlass>` / `.my-glass`)**: Topbars, Dock, popovers, and modal dialog cards. Uses real `backdrop-filter` and SVG lens refraction in Chromium.
2. **In-canvas controls (`<MyCapsule>` / `.my-capsule`, `<MySegmented>`, `<MyChip>`)**: Button groups and filter bars inside canvases or scrolling containers. **Zero `backdrop-filter`** — safe everywhere.
3. **Calm workspace (`<MyPanel>` / `.my-panel`, `<MyPanel sub>` / `.my-subpanel`, `<MySidebar>`)**: Main cards, tables, forms, sidebars.
4. **Dimming scrims (`.my-modal-backdrop`, `.my-sidebar-backdrop`)**: Pure semi-transparent tint only — **never** add `backdrop-filter` or `backdrop-blur-*`.

## 2. Chromium Compositor Hard Rules

- **Zero nested `backdrop-filter`**: Never put `.my-glass` / `<MyGlass>` / `v-my-glass` inside another glass container or an `overflow-y: auto` scrolling container. Use `<Teleport to="body">` (built into `MyModal`, `MyPopover`, `MyMenu`, `MyCommandPalette`, `MyPathInput`, `MyToastContainer`) or `.my-capsule`.
- **Declare `-webkit-backdrop-filter` first**: Whenever writing custom CSS with `backdrop-filter`, put `-webkit-backdrop-filter` immediately above standard `backdrop-filter` so LightningCSS preserves both.
- **Sibling window blur**: Keep `.my-window-glass-bg` as a sibling behind window contents inside `.my-window-shell` (never on the wrapper itself).
- **Dark & Light theme parity**: Avoid hardcoded `bg-white/10 backdrop-blur-*` utilities. Use `.my-panel`, `.my-subpanel`, `.my-popover`, and mark fixed dark code/terminal islands with `.keep-light-text`.

## 3. Proven MingYue Page Patterns

- **3-Pane Split Workbench**: `<MySplitLayout>` with collapsible left navigation `<MySidebar side="left">`, scrolling center main panel, and collapsible right summary/inspector `<MySidebar side="right">`.
- **Locked Toolbar + Independent Scroll**: Keep page toolbars outside the scrolling table viewport so rows never jump on selection.
- **Floating Icon-Only Action Capsule**: For compact document/task views, mount a single `position: absolute` capsule in the outer non-scrolling container with icon-only `MyButton` controls.
- **App Window + Portal Header**: Render apps inside `<MyWindowModal>` (or `<MyAppShell>` fullscreen), projecting centered search via `<MyHeaderPortal position="center">` and registering refresh via `useAppHeader({ refresh })`.

## 4. Mandatory Verification Step

After editing UI files, run the static guardrail checker before finishing:

```bash
npx @mingyue-ui/ai check src/
```

Fix every `error` diagnostic (use `<!-- mingyue-ui-disable-next-line -->` or `/* mingyue-ui-disable-next-line */` only for documented exceptions).

## Interaction patterns

- Keep fixed footer submits associated with the body form via matching `form` and `id`. Scroll the exposed `MyModal.body` for logs. Use `MyImagePreview` for galleries and update the zero-based index on `step`.
- Use `MyMenu` with icon, item and separate action slots. Mark custom action buttons with `role="menuitem"`. For autocomplete keep focus in the editor, forward its keydown to `MySuggestionList.handleKeydown`, and set aria-activedescendant to the list id plus a hyphen and active index. Anchor to an element or virtual rectangle.
- Supply stable row keys and column classes to `MyDataTable`. Opt in to `rangeSelection` and `preserveSelection` when selection spans filtered rows.

## Grouped controls and workspaces

- Place horizontally scrolling MyChip filters in MyChipGroup. Use a named MyCapsule for related actions. For icon-only MySegmented, supply labels and an item-icon slot.
- MyModal includes a top-right close button even with a custom header. Set :show-close="false" to hide just the button. Use closeDisabled to lock dismissal.
- MyModal surfaceOpacity accepts 0 to 1 and changes only the tint. Use 0.94 for dense content. Keep the backdrop unblurred.
- MySidebar collapsedWidth keeps a compact rail. drawerBelow accepts a CSS length and switches to a focus-managed drawer within MySplitLayout. Bind mobileOpen and reset transient hover state on breakpoint.
- MyAppShell mobileFlex and mobileBottom keep the composer above a mobile dock. Set refreshLabel for localization. Use MyCard bodyClass or --my-card-body-gap for spacing.

## Responsive layout (0.3)
- useBreakpoint('lg') is true below 64rem. Thresholds sm, md, lg, xl use 40, 48, 64, 80rem. Use .my-responsive > .my-auto-grid for container-based layout inside resizable windows.
- MyNavList compact mode shows the label, subtitle and badge on hover or focus. Set :tooltip="false" when supplying a custom hint through item-enter and item-leave.
- Use MyPageLayout for content pages. The rail appears at 64rem and the aside at 75rem. Use MyNavList with collapsible groups and href links for navigation, and variant="outline" for in-page links.
- Set MyPreview content-density="default" to keep a live example at standard size inside a compact layout. Omit content-density to inherit the layout density.
- Use MyPreview to constrain a live example with maxWidth. Keep actions and footer outside the viewport. Set image for a wallpaper behind a contained drawer.
- Keep MySidebar for workspace rails. Use MyResponsiveNav for page navigation. Its default lg breakpoint checks the viewport. Put a separate trigger outside a hidden rail and use externalTrigger with v-model:open. Selection closes the drawer.
- Put MyGrid in MyContainer to size columns by container width. Pass minColumnWidth for auto-fit, or columns as a positive integer or a map with base, sm, md, lg and xl. Use MyFlex for actions and MyScrollArea with label and maxHeight for long lists.
- MyDrawer supports left/right (width) and top/bottom (height), surfaceOpacity in [0,1], showClose, closeLabel and ariaLabel. Give every dialog a title or an accessible label. A normal drawer teleports to body, locks scrolling and restores focus. Only use contained in a positioned non-modal region.
- For custom overlays use useScrollLock(open). Apply .my-safe-area and .my-touch-target where appropriate. Respect reduced motion.

## Forms and display
- MyForm validates enabled native controls and accepts a synchronous validator from FormData to MyFormErrors keyed by control name. Handle submit with FormData and reset the model in @reset. Use busy to block duplicate submissions.
- Give MyFormField a name and a unique for-id. Pass v-bind="control" from its default slot to MyInput, MyInputNumber, MySelect, MyTextarea, MyCheckbox, MySwitch or MyRadioGroup to associate labels, hints and errors. Use a number or null for MyInputNumber.
- Use MyText for theme-aware typography, MyIcon for inline SVG and MyDivider for separators. Give meaningful icons a label. Use MyDescriptions for one record with key, label and value per item. The list stacks below 24rem of available width.
- MyDatePicker uses date, time or datetime-local. Bind local strings. Time limits accept optional seconds and milliseconds. For time ranges crossing midnight, set min later than max. The empty value is an empty string.
- MySearchSelect commits one option value or null. Provide unique nonempty values, labels and optional keywords. Both pickers accept MyFormField control bindings.
- MyTree separates the active key from expandedKeys and checkedKeys. Give each node a unique key. In checkable mode, bind checkedKeys to leaf keys. Disabled branches are skipped.
- Opt into MyDataTable responsive mode for cards below 40rem of container width. Supply a label for every column. Keep existing cell slots and selection bindings.
- Bind MyUpload to File[]. Set action for multipart POST or pass a request(file, { signal, onProgress }) promise. Without either, files remain local until the parent submits the form. Await submit() to include in-flight requests and handle failures through the error event. Enforce limits server-side.
- MyCascader commits a value path only at a leaf. FormData stores the final value. Each level needs distinct nonempty values.
- Use MyCollapse with an array of expanded keys and optional accordion mode. MySteps uses a zero-based index and switches to a vertical layout below 30rem by default.
- MyActionSheet uses v-model:open and actions with key and label. Handle select and cancel separately. Confirm destructive operations in application code.

## 0.3.5 application defaults

- Use Vue ^3.5.13. Install createMingYueLocale({ locale: 'zh-CN' }) once per app for localized labels. Also supports zh-TW, en, custom messages and firstDayOfWeek (0 or 1).
- Set data-my-density on html for teleported surfaces or a local wrapper for compact, default or comfortable controls.
- MyTabs pairs tab buttons with panels. MyToolbar keeps primary actions in #end and collapses the actions array into MyMenu by available width.
- Pair MyList and MyListItem for settings. Put independent controls in #actions. MyStatistic accepts trend in percentage points.
- Use MyInputGroup for units, MyPasswordInput for password visibility, and a caller-supplied strength from 0 to 100 when available.
- Use MySkeleton during initial loading, MyLoading for a busy region, and MyResult with #actions after completion.

## Responsive integration in 0.3.5

- For a server-backed `MyCommandPalette`, bind `v-model:query`, pass `:filterable="false"` and `:loading="pending"`, and supply items with stable unique IDs. Use `group` for section headings. The caller debounces requests and discards stale responses. Closing clears the query.
- Put `.my-dock-badge` inside `.my-dock-tile` so the count moves with the icon. Keep `.my-dock-dot` next to the tile. `MyDock` handles both automatically.
- `MyNotificationBell` constrains the panel to the viewport and safe area. Use its `width` prop for the preferred size and avoid overriding the teleported panel position.

- Use MyDataTable responsive="list" for compact rows below 40rem. Put the title first and set actionColumn to the actions key. Boolean responsive still renders cards.
- Give important MyToolbar actions a higher numeric priority. Reuse #icon with item in both buttons and overflow. Keep mandatory controls in #end.
- Set MyDatePicker width on the component to size the root. Native attributes target its input.
- Bind the MyFormField control slot props to MyPathInput with v-bind="control". Set for-id on the field to link the label and hint to the input, and name for native form submission.
- MyForm nativeValidation runs browser constraints before the component validator. Leave it off for inline field errors.
- Pass a ref or getter as the locale option to createMingYueLocale for live updates. Explicit labels, messages and firstDayOfWeek take precedence.

## Narrow layouts in 0.3.2

- Opt into `MySegmented responsive` inside a width-constrained parent. Below 384px, decorative icons collapse and tab padding shrinks. Icon-only tabs retain their icons. Long labels scroll horizontally.
- Use `MyAppShell compactTitle` to hide the icon and divider below 380px. Combine with `wrapCenter` for a second row of controls.
- For a single choice with descriptions use `MyRadioGroup variant="card"` with an accessible group name. The optional `icon` slot receives `option`. Row cards wrap at `--my-radio-card-min` (9rem by default).
