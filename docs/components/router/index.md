# JSON 路由与自动页面发现

Vue 3 和 React 可以共用一份 `routes.json`。路由工具从 Vite 的组件 glob 识别页面，再应用 JSON 中的配置。路径调整、嵌套、重定向和元信息都集中在 JSON 中。

## 自动识别页面

在 `/src/views` 下创建 `index.vue`（Vue）或 `index.tsx` / `index.jsx`（React），就能生成对应目录的路由。例如，`views/index.vue` 对应 `/`，`views/reports/index.vue` 对应 `/reports`。React 也支持加入组件 glob 的 `index.ts` 和 `index.js`。自动发现的页面默认是顶层路由，在 JSON 中使用 `children` 配置嵌套。

只使用默认路径的页面，只需创建组件。需要自定义标题、图标或权限标记的页面，可以在 JSON 的 `meta` 中设置 `title`、`icon` 或 `requiresAuth`。应用的导航守卫或权限逻辑可以读取这些元信息。

## 配置 routes.json

下例将自动识别的 `/reports` 移到 `/workspace/reports`，由工作台组件渲染它。工作台的组件文件可以用项目自己的命名。两套前端都使用这份 JSON 时，各自的组件 glob 需要覆盖对应的文件，且两边都需要能发现 `/reports`。

```json
{
  "routes": [
    {
      "path": "/workspace",
      "component": {
        "vue": "/src/views/layouts/Workspace.vue",
        "react": "/src/views/layouts/Workspace.tsx"
      },
      "redirect": "/workspace/reports",
      "children": [
        {
          "path": "reports",
          "from": "/reports",
          "name": "workspace-reports",
          "meta": { "title": "报表" }
        }
      ]
    },
    { "path": "/portal", "redirect": "/workspace" }
  ]
}
```

| 字段 | 用法 |
| --- | --- |
| `path` | 顶层路径以 `/` 开头。子路径相对于父级，支持 `:id` 参数，空字符串表示默认子页。 |
| `name` | 自定义路由名称。Vue 可用于命名导航，React 可从 `handle.name` 读取。 |
| `component` | 组件 glob 中的文件键。可填写字符串，或用 `vue`、`react` 分别指定实现。省略时使用已发现的组件，填 `null` 可清除。 |
| `from` | 按自动发现的原路径复用页面，并注册到当前配置的路径。 |
| `meta` | 路由元信息，例如页面标题和权限标记。 |
| `redirect` | 站内目标路径。父路由的重定向只在直接访问父路径时触发。 |
| `children` | 嵌套子路由。Vue 父组件放置 `<RouterView />`，React 父组件放置 `<Outlet />`。 |
| `enabled` | `false` 可以停用指定的自动路由。 |

要覆盖同一路径下的自动路由，直接在 JSON 中写 `path` 即可。没有在 JSON 中配置的页面继续自动注册。父级可以用 `redirect` 跳转到其他路由，也可以用 `path: ""` 的子路由渲染默认页，两种写法择其一。

## 安装路由工具

路由工具属于 `@kfl-ui/utils`。要使用本仓库中的版本，在仓库根目录构建并打包。

```sh
pnpm --filter @kfl-ui/utils build
pnpm -C packages/utils pack
```

在使用路由的应用中运行 `pnpm add`，传入打包命令输出的 `.tgz` 文件路径。已经通过包仓库安装工具的项目可以使用包含下文两个入口的版本。

## Vue 3 接入

```sh
pnpm add vue-router@4
```

```ts
import { createApp } from 'vue'
import { createVueRouter } from '@kfl-ui/utils/autoRouter'
import App from './App.vue'
import config from './routes.json'

const components = import.meta.glob('/src/views/**/*.vue')
const router = createVueRouter({ config, components })

createApp(App).use(router).mount('#app')
```

在 `App.vue` 中放置 `<RouterView />` 来渲染当前页面。带子路由的布局组件也需要自己的 `<RouterView />`。

## React 接入

```sh
pnpm add 'react-router-dom@^6.30.1'
```

```tsx
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { createReactRouter } from '@kfl-ui/utils/react-router'
import config from './routes.json'

const components = import.meta.glob('/src/views/**/*.{tsx,jsx}')
const router = createReactRouter({ config, components })

createRoot(document.getElementById('root')!).render(<RouterProvider router={router} />)
```

React 页面文件通过 `export default` 导出页面组件。布局组件用 `<Outlet />` 渲染子路由，可以通过 `useMatches()` 读取匹配路由的 `handle.meta`。

## 迁移已有的 Vue 自动路由

1. 将 `page.ts` 或 `page.js` 中的 `redirect`、`children` 和 `meta` 移到 `src/routes.json` 的对应路由。原先写在顶层的 `title`、`icon` 和 `requiresAuth` 也放进该路由的 `meta`。
2. 将 `createRouterFromGlobs(pages, components, base)` 替换为 `createVueRouter({ config, components, base })`。入口只导入 JSON 和组件 glob。如果 JSON 指定了组件文件，确认它在组件 glob 的范围内。
3. 删除业务目录中的路由配置文件和对应的 glob。原来通过文件名规则注册的页面继续自动发现。

## 部署路径与自定义目录

两个创建函数都接受 `base` 作为部署路径前缀。可用 `viewsDir` 指定自动扫描的目录，并同步调整 glob。只想注册显式列在 JSON 中的路径时，可以传入 `discoverIndex: false`，并为页面填写 `component`。需要将路由接入已有的 history 或测试环境时，可使用 `createVueRoutes` 或 `createReactRoutes` 获取对应框架的路由记录。
