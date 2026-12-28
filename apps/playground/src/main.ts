import '@mingyue-ui/core/css'
import '@mingyue-ui/vue/css'
import '../../brand/mark.css'
import { createApp } from 'vue'
import { MingYueUIPlugin, ensureLiquidDefsRoot } from '@mingyue-ui/vue'
import App from './App.vue'

ensureLiquidDefsRoot()
createApp(App).use(MingYueUIPlugin).mount('#app')
