# KFL-UI 组件库

KFL-UI 支持 Vue 3.5+ 和 React 18／19。两端共用 TypeScript 类型、默认主题和 JSON Schema。通过一个 `Schema` 可以组合表格、表单、弹窗、菜单和其他组件，动态数据、业务动作和自定义内容由应用提供。

## 安装与构建

本仓库使用 pnpm 10。在仓库根目录执行：

```sh
pnpm install
pnpm build:components
pnpm pack
```

把生成的 `.tgz` 安装到使用组件的应用中。当前包名为 `kfl-ui`。Vue 应用需要 Vue 3.5+，React 应用需要 React 和 React DOM 18 或 19。两端入口可分别使用。

## 用 JSON 渲染

将下列配置保存为 `menu.json`。菜单的 `layout` 可以设为 `horizontal` 或 `vertical`，省略时默认垂直。

```json
{
  "type": "menu",
  "label": "工作区导航",
  "layout": "horizontal",
  "defaultSelected": "overview",
  "className": "workspace-menu",
  "changeAction": "selectSection",
  "items": [
    { "id": "overview", "label": "概览" },
    { "id": "reports", "label": "报告" }
  ]
}
```

### Vue

```vue
<script setup lang="ts">
import { Schema, type SchemaActions, type SchemaNode } from 'kfl-ui/vue'
import menu from './menu.json'

const config = menu as SchemaNode
const actions: SchemaActions = {
  selectSection: ({ value }) => console.log(value),
}
</script>

<template>
  <Schema :config="config" :actions="actions" />
</template>
```

### React

```tsx
import { Schema, type SchemaActions, type SchemaNode } from 'kfl-ui/react'
import menu from './menu.json'

const config = menu as SchemaNode
const actions: SchemaActions = {
  selectSection: ({ value }) => console.log(value),
}

export default function App() {
  return <Schema config={config} actions={actions} />
}
```

通过 `data` 传入运行时数据，通过 `actions` 注册配置引用的动作。自定义内容使用 Vue 具名插槽或 React 的 `slots` 渲染函数。表格、表单、弹窗、图片、异步按钮、瀑布流、过渡组件和 Tabs 也可从对应框架入口独立导入。

## JSON 路由与自动页面识别

路由工具由 `@kfl-ui/utils` 提供。Vue 3 和 React 可以共用 `routes.json`，集中配置路径、页面组件、嵌套、重定向和元信息。`src/views` 中符合约定的页面组件仍会自动注册。[Vue 和 React 路由接入指南](docs/components/router/index.md)

本仓库的 Vue 示例将首页重定向到 `/components`，并配置了 `/tools` 子路由。对应的配置和入口见 [routes.json](play/src/routes.json) 和 [main.ts](play/src/main.ts)。

## 默认样式与定制

默认主题参考 Naive UI 的视觉风格。识别浏览器导出条件的构建器会随组件加载默认样式。若构建器使用服务端入口，可在客户端入口显式导入 `kfl-ui/styles.css`。

JSON 的 `className` 只声明语义类名，具体样式写在外部 CSS 或 Sass：

```css
.workspace-menu {
  --kfl-theme-primary: #365b94;
}
```

自行编译主题时，从 `kfl-ui/vue/unstyled` 或 `kfl-ui/react/unstyled` 导入组件，再加载 `kfl-ui/styles.scss`。[样式覆盖指南](docs/components/dual/schema-styles.md)

## 本地开发

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 启动组件测试项目 |
| `pnpm devC` | 启动 VitePress 文档站 |
| `pnpm build:styles` | 从 Sass 生成默认 CSS |
| `pnpm build:components` | 构建组件包、样式和类型声明 |
| `pnpm build` | 构建组件包、测试项目和文档 |
| `pnpm --filter @kfl-ui/utils test` | 验证 Vue 和 React 路由 |

测试项目打开后，进入「组件展台」可体验组件。表格与瀑布流示例使用本地 mock 数据。[本地示例与路由说明](play/README.md)

## 目录与文档

- [组件源码](packages/components/dual)按组件分目录维护。各组件的 `index.ts` 为模块入口，`src/` 存放视图、类型和配置转换。
- [测试项目 JSON](play/src/json)按功能拆分，由 `index.ts` 组合。
- [组件索引](docs/components/dual/config-components.md)提供各组件的独立 JSON 示例和字段说明。
- [Schema 渲染指南](docs/components/dual/schema.md)介绍配置组合、动作和插槽。
- [Word 配置手册](docs/handbook/kfl-ui-schema.docx)可离线查阅。
