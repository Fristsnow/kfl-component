# Vue 与 React 组件

这组组件提供 Vue 3.5+ 和 React 18/19 入口，使用同一份 CSS。Vue 支持插槽，React 支持 children 和渲染函数。

单行挂载、配置操作列和插槽接入方式见 [JSON 配置渲染](./schema)。

## 本地安装

在仓库根目录执行：

```sh
pnpm install
pnpm build:components
pnpm pack
```

将生成的 tgz 安装到应用中，例如 `pnpm add ./kfl-ui-1.0.3.tgz`。在工作区开发时也可使用工作区依赖。下面的入口供本次构建使用。

```ts
// Vue 项目
import { Table, Tabs } from 'kfl-ui/vue'
import 'kfl-ui/styles.css'
```

```tsx
// React 项目
import { Table, Tabs } from 'kfl-ui/react'
import 'kfl-ui/styles.css'
```

## 组件

- [Table 表格](./table)
- [Form 表单](./form)
- [Overlay 弹窗与抽屉](./overlay)
- [Image 图片](./image)
- [AsyncButton 异步按钮](./async-button)
- [Waterfall 瀑布流](./waterfall)
- [Tabs 选项卡](./tabs)


## 自研组件与 Sass

- [Transition 过渡](./transition)
- [组件覆盖清单](./coverage)

默认直接引入 `kfl-ui/styles.css`。需要定制时，在项目的 Sass 入口加载 `styles.scss` 并传入主题变量。

```scss
@use 'kfl-ui/styles.scss' with (
  $primary: #255f73,
  $primary-dark: #326d81
);
```

支持覆盖 `$primary`、`$surface`、`$text`、`$danger` 及相应的 `-dark` 变量。修改本仓库主题源文件后，通过 `pnpm build:styles` 生成 CSS。
