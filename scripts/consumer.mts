import { checkSource, type CheckDiagnostic } from '@mingyue-ui/ai'
import { checkSource as checkInBrowser } from '@mingyue-ui/ai/checker'
import { initMingYueUI, type ThemeMode } from '@mingyue-ui/core'
import { MyButton, MyModal, useToast } from '@mingyue-ui/vue'

const diagnostics: CheckDiagnostic[] = checkSource('app.css', '')
checkInBrowser('app.css', '')
const { theme } = initMingYueUI({ defaultMode: 'dark', defaultGlass: { blur: 10 } })
const mode: ThemeMode = theme.mode
const props: InstanceType<typeof MyModal>['$props'] = { open: true, showClose: false }
useToast().info(mode + diagnostics.length + props.open)

// Guard against unresolved component types silently degrading to any.
// @ts-expect-error unsupported button variant
const variant: InstanceType<typeof MyButton>['$props']['variant'] = 'unknown'

import { MyDrawer, useBreakpoint, useScrollLock, type MyDrawerSide } from '@mingyue-ui/vue'
const side: MyDrawerSide = 'bottom'
const sheet: InstanceType<typeof MyDrawer>['$props'] = { open: true, side, height: '40dvh', surfaceOpacity: 0.9 }
useScrollLock(useBreakpoint('lg'))
// @ts-expect-error unsupported direction
const badSide: MyDrawerSide = 'center'

import { MyNavList, MyPageLayout, MyPreview } from '@mingyue-ui/vue'
const layout: InstanceType<typeof MyPageLayout>['$props'] = { title: 'Guide' }
const preview: InstanceType<typeof MyPreview>['$props'] = { maxWidth: '375px', image: 'wallpaper.webp', contentDensity: 'default' }
const links: InstanceType<typeof MyNavList>['$props'] = {
  variant: 'solid', collapsible: true,
  groups: [{ label: 'Guide', items: [{ id: 'home', label: 'Home', href: '#/home' }] }],
}
// @ts-expect-error unsupported navigation variant
const badVariant: InstanceType<typeof MyNavList>['$props']['variant'] = 'large'

import { MyContainer, MyGrid, MyFlex, MyScrollArea, MyResponsiveNav, type MyGridColumns, type MyLayoutGap } from '@mingyue-ui/vue'
const gridTracks: MyGridColumns = { base: 1, sm: 2, lg: 4 }
const gap: MyLayoutGap = 'lg'
const container: InstanceType<typeof MyContainer>['$props'] = { maxWidth: '72rem', flush: true }
const grid: InstanceType<typeof MyGrid>['$props'] = { columns: gridTracks, gap }
const flex: InstanceType<typeof MyFlex>['$props'] = { justify: 'space-between', gap }
const scroll: InstanceType<typeof MyScrollArea>['$props'] = { axis: 'both', label: 'Results' }
const nav: InstanceType<typeof MyResponsiveNav>['$props'] = { drawerBelow: 'lg', groups: links.groups }
// @ts-expect-error grid breakpoint keys are shared with useBreakpoint
const invalidTracks: MyGridColumns = { tablet: 2 }

import { MyForm, MyPathInput, MyInputNumber, MyDescriptions, MyText, MyDivider, MyIcon,
  type MyFormErrors, type MyDescriptionItem, type MyTextTone, type MyTextSize } from '@mingyue-ui/vue'
const form: InstanceType<typeof MyForm>['$props'] = {
  validator: (data: FormData): MyFormErrors => data.has('name') ? {} : { name: 'Required' },
}
const pathInput: InstanceType<typeof MyPathInput>['$props'] = {
  modelValue: '/srv', id: 'project', name: 'path', ariaDescribedby: 'project-message', ariaInvalid: 'true',
}
const count: InstanceType<typeof MyInputNumber>['$props'] = { modelValue: null, step: 0.25 }
const items: MyDescriptionItem[] = [{ key: 'id', label: 'ID', value: 0 }]
const list: InstanceType<typeof MyDescriptions>['$props'] = { items }
const tone: MyTextTone = 'muted'
const size: MyTextSize = 'caption'
const label: InstanceType<typeof MyText>['$props'] = { tone, size }
const divider: InstanceType<typeof MyDivider>['$props'] = { vertical: true }
const icon: InstanceType<typeof MyIcon>['$props'] = { label: 'Home', size: 16 }
// @ts-expect-error numeric models exclude strings
const invalidCount: InstanceType<typeof MyInputNumber>['$props'] = { modelValue: '1' }

import { MyDatePicker, MySearchSelect, MyTree, MyDataTable, type MyDatePickerType, type MySearchOption,
  type MyTreeKey, type MyTreeNode } from '@mingyue-ui/vue'
const dateMode: MyDatePickerType = 'datetime-local'
const picker: InstanceType<typeof MyDatePicker>['$props'] = { type: dateMode, modelValue: '2028-02-29T12:00' }
const option: MySearchOption = { value: 0, label: 'Home', keywords: ['nas'] }
const search: InstanceType<typeof MySearchSelect>['$props'] = { options: [option], modelValue: null }
const leafKey: MyTreeKey = 0
const leaf: MyTreeNode = { key: leafKey, label: 'Home' }
const tree: InstanceType<typeof MyTree>['$props'] = { nodes: [leaf], checkedKeys: [leafKey] }
const responsive: InstanceType<typeof MyDataTable>['$props'] = { responsive: true, columns: [], rows: [] }
// @ts-expect-error picker accepts local date, time and datetime-local only
const unsupportedDate: MyDatePickerType = 'utc'

import { MyUpload, MyCascader, MyCollapse, MySteps, MyActionSheet, type MyUploadRequest, type MyUploadContext,
  type MyUploadRejection, type MyCascaderOption, type MyCollapseItem, type MyStepItem, type MyStepStatus,
  type MySheetAction } from '@mingyue-ui/vue'
const uploadRequest: MyUploadRequest = async (file, context: MyUploadContext) => context.onProgress(100)
const upload: InstanceType<typeof MyUpload>['$props'] = { request: uploadRequest, modelValue: [] }
const rejection: MyUploadRejection = 'size'
const directory: MyCascaderOption = { value: 'home', label: 'Home' }
const cascade: InstanceType<typeof MyCascader>['$props'] = { options: [directory], modelValue: ['home'] }
const section: MyCollapseItem = { key: 0, title: 'Section' }
const collapse: InstanceType<typeof MyCollapse>['$props'] = { items: [section], modelValue: [0] }
const status: MyStepStatus = 'active'
const step: MyStepItem = { key: 'first', title: 'First', status }
const steps: InstanceType<typeof MySteps>['$props'] = { items: [step], modelValue: 0 }
const action: MySheetAction = { key: 0, label: 'Copy' }
const sheetActions: InstanceType<typeof MyActionSheet>['$props'] = { open: false, actions: [action] }
// @ts-expect-error unsupported direction
const unsupportedSteps: InstanceType<typeof MySteps>['$props']['direction'] = 'grid'

import { MyTabs, MyToolbar, MyList, MyListItem, MyLoading, MySkeleton, MyResult, MyStatistic,
  MyInputGroup, MyPasswordInput, createMingYueLocale, type MyTabItem, type MyToolbarAction,
  type MyResultStatus, type MyLocaleOptions } from '@mingyue-ui/vue'
const language: MyLocaleOptions = { locale: 'en', messages: { close: 'Dismiss' }, firstDayOfWeek: 1 }
createMingYueLocale(language)
const tab: MyTabItem = { id: 'overview', label: 'Overview' }
const buttonAction: MyToolbarAction = { id: 'save', label: 'Save' }
const tabProps: InstanceType<typeof MyTabs>['$props'] = { items: [tab], modelValue: tab.id }
const toolbarProps: InstanceType<typeof MyToolbar>['$props'] = { actions: [buttonAction], sticky: true }
const listProps: InstanceType<typeof MyList>['$props'] = { divided: true }
const itemProps: InstanceType<typeof MyListItem>['$props'] = { title: 'Storage', clickable: true }
const busyProps: InstanceType<typeof MyLoading>['$props'] = { fullscreen: true }
const skeletonProps: InstanceType<typeof MySkeleton>['$props'] = { kind: 'table', columns: 4 }
const resultStatus: MyResultStatus = 'success'
const resultProps: InstanceType<typeof MyResult>['$props'] = { status: resultStatus, title: 'Done' }
const statProps: InstanceType<typeof MyStatistic>['$props'] = { label: 'Storage', value: 123, unit: 'GB' }
const groupProps: InstanceType<typeof MyInputGroup>['$props'] = { invalid: false }
const passwordProps: InstanceType<typeof MyPasswordInput>['$props'] = { modelValue: '', strength: 0 }
// @ts-expect-error unsupported locale
createMingYueLocale({ locale: 'unknown' })
// @ts-expect-error password input is a string
const badPassword: InstanceType<typeof MyPasswordInput>['$props'] = { modelValue: 23 }

import { MyCommandPalette, type MyCommandItem } from '@mingyue-ui/vue'
const result: MyCommandItem = { id: 'file:1', title: 'Notes', group: 'Files' }
const palette: InstanceType<typeof MyCommandPalette>['$props'] = {
  open: true, query: 'notes', filterable: false, items: [result],
  loading: true, loadingText: 'Searching', 'onUpdate:query': (value: string) => value.trim(),
}
// @ts-expect-error command groups use display names
const invalidGroup: MyCommandItem['group'] = 42
