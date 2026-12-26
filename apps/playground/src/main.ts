import '@mingyue-ui/core/css'
import { createApp } from 'vue'
import { MingYueUIPlugin, ensureLiquidDefsRoot } from '@mingyue-ui/vue'
import App from './App.vue'

ensureLiquidDefsRoot()
createApp(App).use(MingYueUIPlugin).mount('#app')
