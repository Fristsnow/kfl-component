# 快速开始

本节将介绍如何在项目中使用 KFL-UI。

## 用法

### 完整引入

```js
import { createApp } from 'vue'
import App from './App.vue'
import KFLUI from 'kfl-ui'
import 'kfl-ui/dist/index.css'

const app = createApp(App)
app.use(KFLUI)
app.mount('#app')

```

### 按需引入

```js
import { createApp } from 'vue'
import App from './App.vue'
import { KflButton, KflIcon } from 'kfl-ui'
import 'kfl-ui/dist/index.css'

const app = createApp(App)
app.component('KflButton', KflButton)
app.component('KflIcon', KflIcon)
// ...
app.mount('#app')

```

## 配置页面路由

在 Vite 项目中，创建 `src/views/reports/index.vue` 或 `src/views/reports/index.tsx`，接入路由工具后就能通过 `/reports` 访问该页面。可以在 `src/routes.json` 中覆盖它的元信息并配置入口重定向。

```json
{
  "routes": [
    { "path": "/start", "redirect": "/reports" },
    { "path": "/reports", "meta": { "title": "报表" } }
  ]
}
```

Vue 使用 `createVueRouter`，React 使用 `createReactRouter`。入口传入页面组件的 glob 和 `routes.json`，页面目录只需提供组件。两端的安装命令、完整接入示例和迁移步骤见 [JSON 路由与自动页面发现](/components/router/index)。
