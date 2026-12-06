import { createApp } from 'vue'
import App from './App.vue'
import Icon from '@kfl-ui/components/icon'
import KflTree from '@kfl-ui/components/tree'
import KflCheckbox from '@kfl-ui/components/checkbox'
import KflHtmlPreview from '@kfl-ui/components/html-preview'
import { createVueRouter } from '@kfl-ui/utils/autoRouter'
import config from './routes.json'

const app = createApp(App)

const plugins = [Icon, KflTree, KflCheckbox, KflHtmlPreview]

plugins.forEach((plugin) => app.use(plugin))

const components = import.meta.glob('/src/views/**/*.vue')
const router = createVueRouter({ config, components })

app.use(router)

app.mount('#app')
