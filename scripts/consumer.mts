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
const preview: InstanceType<typeof MyPreview>['$props'] = { maxWidth: '375px', image: 'wallpaper.webp' }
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

import { MyForm, MyInputNumber, MyDescriptions, MyText, MyDivider, MyIcon,
  type MyFormErrors, type MyDescriptionItem, type MyTextTone, type MyTextSize } from '@mingyue-ui/vue'
const form: InstanceType<typeof MyForm>['$props'] = {
  validator: (data: FormData): MyFormErrors => data.has('name') ? {} : { name: 'Required' },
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
