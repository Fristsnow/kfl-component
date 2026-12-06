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
```

```tsx
// React 项目
import { Table, Tabs } from 'kfl-ui/react'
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

Vite 等识别浏览器导出条件的构建器会随组件自动加载默认样式。若构建器走服务端入口，可在客户端入口显式引入 `kfl-ui/styles.css`。需要自行编译 Sass 主题时，组件从 `kfl-ui/vue/unstyled` 或 `kfl-ui/react/unstyled` 导入，再在 Sass 入口配置主题变量。

```scss
@use 'kfl-ui/styles.scss' with (
  $primary: #255f73,
  $primary-dark: #326d81
);
```

支持覆盖 `$primary`、`$surface`、`$text`、`$danger` 及相应的 `-dark` 变量。修改本仓库主题源文件后，通过 `pnpm build:styles` 生成 CSS。
