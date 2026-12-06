import { createApp } from 'vue'
import App from './App.vue'
import Icon from '@kfl-ui/components/icon'
import KflTree from '@kfl-ui/components/tree'
import KflCheckbox from '@kfl-ui/components/checkbox'
import KflHtmlPreview from '@kfl-ui/components/html-preview'
import { router } from './router'

const app = createApp(App)

const plugins = [Icon, KflTree, KflCheckbox, KflHtmlPreview]

plugins.forEach((plugin) => app.use(plugin))

app.use(router)

app.mount('#app')
