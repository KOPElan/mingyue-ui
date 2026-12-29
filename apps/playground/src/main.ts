import '@mingyue-ui/core/css'
import '@mingyue-ui/vue/css'
import '../../brand/mark.css'
import { createApp } from 'vue'
import { createMingYueLocale, MingYueUIPlugin, ensureLiquidDefsRoot } from '@mingyue-ui/vue'
import { locale } from '../../i18n/site'
import App from './App.vue'

ensureLiquidDefsRoot()
createApp(App).use(createMingYueLocale({ locale })).use(MingYueUIPlugin).mount('#app')
