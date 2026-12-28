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
