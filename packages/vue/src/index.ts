import type { App, Plugin } from 'vue'
import MyAlert from './components/MyAlert.vue'
import MyAmbientBackground from './components/MyAmbientBackground.vue'
import MyAppShell from './components/MyAppShell.vue'
import MyAvatar from './components/MyAvatar.vue'
import MyAvatarGroup from './components/MyAvatarGroup.vue'
import MyBadge from './components/MyBadge.vue'
import MyBreadcrumb from './components/MyBreadcrumb.vue'
import MyButton from './components/MyButton.vue'
import MyCapsule from './components/MyCapsule.vue'
import MyCard from './components/MyCard.vue'
import MyCheckbox from './components/MyCheckbox.vue'
import MyChip from './components/MyChip.vue'
import MyChipGroup from './components/MyChipGroup.vue'
import MyCodeBlock from './components/MyCodeBlock.vue'
import MyCommandPalette from './components/MyCommandPalette.vue'
import MyConfirmDialog from './components/MyConfirmDialog.vue'
import MySearchSelect from './components/MySearchSelect.vue'
import MyActionSheet from './components/MyActionSheet.vue'
import MyCascader from './components/MyCascader.vue'
import MyCollapse from './components/MyCollapse.vue'
import MySteps from './components/MySteps.vue'
import MyUpload from './components/MyUpload.vue'
import MyLoading from './components/MyLoading.vue'
import MySkeleton from './components/MySkeleton.vue'
import MyResult from './components/MyResult.vue'
import MyTabs from './components/MyTabs.vue'
import MyToolbar from './components/MyToolbar.vue'
import MyList from './components/MyList.vue'
import MyListItem from './components/MyListItem.vue'
import MyInputGroup from './components/MyInputGroup.vue'
import MyPasswordInput from './components/MyPasswordInput.vue'
import MyStatistic from './components/MyStatistic.vue'
import MyDatePicker from './components/MyDatePicker.vue'
import MyTree from './components/MyTree.vue'
import MyDataTable from './components/MyDataTable.vue'
import MyDock from './components/MyDock.vue'
import MyDrawer from './components/MyDrawer.vue'
import MyEmptyState from './components/MyEmptyState.vue'
import MyDescriptions from './components/MyDescriptions.vue'
import MyDivider from './components/MyDivider.vue'
import MyForm from './components/MyForm.vue'
import MyIcon from './components/MyIcon.vue'
import MyInputNumber from './components/MyInputNumber.vue'
import MyText from './components/MyText.vue'
import MyFormField from './components/MyFormField.vue'
import MyGlass from './components/MyGlass.vue'
import MyHeaderPortal from './components/MyHeaderPortal.vue'
import MyIconPicker from './components/MyIconPicker.vue'
import MyImagePreview from './components/MyImagePreview.vue'
import MyInput from './components/MyInput.vue'
import MyMenu from './components/MyMenu.vue'
import MyModal from './components/MyModal.vue'
import MyNavbar from './components/MyNavbar.vue'
import MyContainer from './components/MyContainer.vue'
import MyGrid from './components/MyGrid.vue'
import MyFlex from './components/MyFlex.vue'
import MyScrollArea from './components/MyScrollArea.vue'
import MyResponsiveNav from './components/MyResponsiveNav.vue'
import MyPageLayout from './components/MyPageLayout.vue'
import MyPreview from './components/MyPreview.vue'
import MyNavList from './components/MyNavList.vue'
import MyNotificationBell from './components/MyNotificationBell.vue'
import MyPagination from './components/MyPagination.vue'
import MyPanel from './components/MyPanel.vue'
import MyPathInput from './components/MyPathInput.vue'
import MyPopover from './components/MyPopover.vue'
import MyProgress from './components/MyProgress.vue'
import MyRadioGroup from './components/MyRadioGroup.vue'
import MyRange from './components/MyRange.vue'
import MySearchInput from './components/MySearchInput.vue'
import MySegmented from './components/MySegmented.vue'
import MySelect from './components/MySelect.vue'
import MySidebar from './components/MySidebar.vue'
import MySparkline from './components/MySparkline.vue'
import MySplitLayout from './components/MySplitLayout.vue'
import MySquircleIcon from './components/MySquircleIcon.vue'
import MySuggestionList from './components/MySuggestionList.vue'
import MySwitch from './components/MySwitch.vue'
import MyTextarea from './components/MyTextarea.vue'
import MyToastContainer from './components/MyToastContainer.vue'
import MyTooltip from './components/MyTooltip.vue'
import MyWindowModal from './components/MyWindowModal.vue'
import { vMyGlass } from './directives/vMyGlass'
import { useConfirm } from './composables/useConfirm'
import { useToast } from './composables/useToast'
import {
  getAppHeaderCenterTargetId,
  getAppHeaderTargetId,
  isAppHeaderTargetMounted,
  registerAppHeaderTarget,
  useAppHeader,
  useAppHeaderSlot,
} from './composables/useAppHeader'

export {
  MyAlert,
  MyAmbientBackground,
  MyAppShell,
  MyAvatar,
  MyAvatarGroup,
  MyBadge,
  MyBreadcrumb,
  MyButton,
  MyCapsule,
  MyCard,
  MyCheckbox,
  MyChip,
  MyChipGroup,
  MyCodeBlock,
  MyCommandPalette,
  MyConfirmDialog,
  MySearchSelect,
  MyActionSheet,
  MyCascader,
  MyCollapse,
  MySteps,
  MyUpload,
  MyLoading,
  MySkeleton,
  MyResult,
  MyTabs,
  MyToolbar,
  MyList,
  MyListItem,
  MyInputGroup,
  MyPasswordInput,
  MyStatistic,
  MyDatePicker,
  MyTree,
  MyDataTable,
  MyDock,
  MyDrawer,
  MyEmptyState,
  MyDescriptions,
  MyDivider,
  MyForm,
  MyIcon,
  MyInputNumber,
  MyText,
  MyFormField,
  MyGlass,
  MyHeaderPortal,
  MyIconPicker,
  MyImagePreview,
  MyInput,
  MyMenu,
  MyModal,
  MyNavbar,
  MyContainer,
  MyGrid,
  MyFlex,
  MyScrollArea,
  MyResponsiveNav,
  MyPageLayout,
  MyPreview,
  MyNavList,
  MyNotificationBell,
  MyPagination,
  MyPanel,
  MyPathInput,
  MyPopover,
  MyProgress,
  MyRadioGroup,
  MyRange,
  MySearchInput,
  MySegmented,
  MySelect,
  MySidebar,
  MySparkline,
  MySplitLayout,
  MySquircleIcon,
  MySuggestionList,
  MySwitch,
  MyTextarea,
  MyToastContainer,
  MyTooltip,
  MyWindowModal,
  vMyGlass,
  useConfirm,
  useToast,
  useAppHeader,
  useAppHeaderSlot,
  registerAppHeaderTarget,
  isAppHeaderTargetMounted,
  getAppHeaderTargetId,
  getAppHeaderCenterTargetId,
}

export type { MyLayoutGap } from './components/MyFlex.vue'
export type { MyGridColumns } from './components/MyGrid.vue'
export type { MyAlertTone } from './components/MyAlert.vue'
export type { MyAvatarSize, MyAvatarStatus, MyAvatarTone } from './components/MyAvatar.vue'
export type { MyAvatarGroupItem } from './components/MyAvatarGroup.vue'
export type { MyBadgeTone } from './components/MyBadge.vue'
export type { MyBreadcrumbItem } from './components/MyBreadcrumb.vue'
export type { MyButtonSize, MyButtonVariant } from './components/MyButton.vue'
export type { MyCapsuleSize } from './components/MyCapsule.vue'
export type { MyCardPadding } from './components/MyCard.vue'
export type { MyCommandItem } from './components/MyCommandPalette.vue'
export type { MyConfirmOptions, MyConfirmTone, MyPromptOptions } from './composables/useConfirm'
export type { MyTreeNode, MyTreeKey } from './components/MyTree.vue'
export type { MySheetAction } from './components/MyActionSheet.vue'
export type { MyCascaderOption } from './components/MyCascader.vue'
export type { MyCollapseItem } from './components/MyCollapse.vue'
export type { MyStepItem, MyStepStatus } from './components/MySteps.vue'
export type { MyUploadContext, MyUploadRequest, MyUploadRejection } from './components/MyUpload.vue'
export type { MyDatePickerType } from './components/MyDatePicker.vue'
export type { MySearchOption } from './components/MySearchSelect.vue'
export type { MyTableColumn, MyTableSelectionChange } from './components/MyDataTable.vue'
export type { MyDockItem } from './components/MyDock.vue'
export type { MyDrawerSide } from './components/MyDrawer.vue'
export type { MyIconPickerItem } from './components/MyIconPicker.vue'
export type { MyMenuItem } from './components/MyMenu.vue'
export type { MyTextTone, MyTextSize } from './components/MyText.vue'
export type { MyDescriptionItem } from './components/MyDescriptions.vue'
export type { MyFormErrors } from './composables/formContext'
export type { MyNavbarVariant } from './components/MyNavbar.vue'
export type { MyNavListGroup, MyNavListItem } from './components/MyNavList.vue'
export type { MyNotificationItem, MyNotificationLevel } from './components/MyNotificationBell.vue'
export type { MyPathSuggestion } from './components/MyPathInput.vue'
export type { MyPopoverPlacement, MyPopoverAnchor } from './components/MyPopover.vue'
export type { MyRadioOption } from './components/MyRadioGroup.vue'
export type { MySegmentedOption, MySegmentedSize, MySegmentedVariant } from './components/MySegmented.vue'
export type { MySelectOption } from './components/MySelect.vue'
export type { MyIconSize, MyIconSurface, MyIconTone } from './components/MySquircleIcon.vue'
export type { MyTooltipPlacement } from './components/MyTooltip.vue'
export type { MyToastItem, MyToastTone } from './composables/useToast'
export type { AppHeaderRefreshConfig, AppHeaderTarget, UseAppHeaderReturn } from './composables/useAppHeader'

// A runtime export-star forces esbuild to retain the entire plugin when Core
// is external. Keep the value exports explicit and check parity in the packed test.
export type * from '@mingyue-ui/core'
export {
  ACCENT_PALETTES, DEFAULT_LIQUID_GLASS, WALLPAPER_PRESETS,
  applyAccent, applyGlassVars, applyLiquidGlassParams, applyTheme, attachLiquidGlass,
  computeDisplacementMapPixels, ensureLiquidDefsRoot, getLiquidGlassParams, getWallpaperPreset,
  initMingYueUI, initTheme, isChromiumRefractionSupported, isImageWallpaper, normalizeAccentColor,
  normalizeThemeMode, observeLiquidGlass, populateLiquidFilter, refreshAllLiquidGlass,
  registerLiquidDefsRoot, resolveTheme,
} from '@mingyue-ui/core'

export const MingYueUIPlugin: Plugin = {
  install(app: App) {
    app.directive('my-glass', vMyGlass)
    const components = {
      MyAlert,
      MyAmbientBackground,
      MyAppShell,
      MyAvatar,
      MyAvatarGroup,
      MyBadge,
      MyBreadcrumb,
      MyButton,
      MyCapsule,
      MyCard,
      MyCheckbox,
      MyChip,
      MyChipGroup,
      MyCodeBlock,
      MyCommandPalette,
      MyConfirmDialog,
      MySearchSelect,
      MyActionSheet,
      MyCascader,
      MyCollapse,
      MySteps,
      MyUpload,
      MyLoading,
      MySkeleton,
      MyResult,
      MyTabs,
      MyToolbar,
      MyList,
      MyListItem,
      MyInputGroup,
      MyPasswordInput,
      MyStatistic,
      MyDatePicker,
      MyTree,
      MyDataTable,
      MyDock,
      MyDrawer,
      MyEmptyState,
      MyDescriptions,
      MyDivider,
      MyForm,
      MyIcon,
      MyInputNumber,
      MyText,
      MyFormField,
      MyGlass,
      MyHeaderPortal,
      MyIconPicker,
      MyImagePreview,
      MyInput,
      MyMenu,
      MyModal,
      MyNavbar,
      MyContainer,
      MyGrid,
      MyFlex,
      MyScrollArea,
      MyResponsiveNav,
      MyPageLayout,
      MyPreview,
      MyNavList,
      MyNotificationBell,
      MyPagination,
      MyPanel,
      MyPathInput,
      MyPopover,
      MyProgress,
      MyRadioGroup,
      MyRange,
      MySearchInput,
      MySegmented,
      MySelect,
      MySidebar,
      MySparkline,
      MySplitLayout,
      MySquircleIcon,
      MySuggestionList,
      MySwitch,
      MyTextarea,
      MyToastContainer,
      MyTooltip,
      MyWindowModal,
    }
    for (const [name, comp] of Object.entries(components)) {
      app.component(name, comp)
    }
  },
}

export { useBreakpoint, breakpoints, type Breakpoint } from './composables/useBreakpoint'
export { useScrollLock } from './composables/useScrollLock'
export { createMingYueLocale, useMingYueLocale, type MyLocaleOptions, type MyMessages } from './composables/locale'
export type { MyTabItem } from './components/MyTabs.vue'
export type { MyToolbarAction } from './components/MyToolbar.vue'
export type { MyResultStatus } from './components/MyResult.vue'
