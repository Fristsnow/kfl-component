<!--
 * @Author: FirstsnowLucky firstsnow1119@163.com
 * @Date: 2025-05-13 11:26:16
 * @LastEditors: FirstsnowLucky firstsnow1119@163.com
 * @LastEditTime: 2025-05-13 11:26:20
 * @FilePath: \kfl-component\README.md
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
# KFL-UI 组件库

## 简介

KFL-UI 是一个基于 Vue 3 的轻量级组件库，提供了一系列易用、美观的UI组件，帮助开发者快速构建现代化的Web应用界面。

## 特性

- 🚀 基于 Vue 3 和 TypeScript 开发
- 📦 提供丰富的基础组件
- 🎨 可定制的主题
- 📚 详细的文档和示例

## 组件

目前包含的组件：

- 基础组件
  - Icon 图标
- 数据展示
  - Tree 树形控件
- 表单组件
  - Checkbox 复选框
- 特殊组件
  - html-preview 代码预览

## 安装

```bash
npm install kfl-ui
# 或
yarn add kfl-ui
# 或
pnpm add kfl-ui
```

## 快速开始

```js
import { createApp } from 'vue'
import App from './App.vue'
import KflUI from 'kfl-ui'
import 'kfl-ui/dist/style.css'

const app = createApp(App)
app.use(KflUI)
app.mount('#app')
```

## 文档

访问我们的[文档网站](https://github.com/Fristsnow/kfl-component)获取更多信息。

## 许可证

[MIT](LICENSE)
## Vue 与 React 组件

新增 Table 表格、Form 表单、Overlay 弹窗与抽屉、Image 图片、AsyncButton 异步按钮、Waterfall 瀑布流和 Tabs 选项卡。Vue 3.5+ 从 `kfl-ui/vue` 导入，React 18/19 从 `kfl-ui/react` 导入，浏览器构建会自动加载默认样式。

组件源码位于 [packages/components/dual](packages/components/dual)。运行 `pnpm build:components` 生成组件包，运行 `pnpm devC` 启动文档站。安装方式、API 和双端示例请参阅 [Vue 与 React 组件文档](docs/components/dual/index.md)。

双端组件按目录组织。每个组件通过自身的 `index.ts` 导出类型和实现，`src/view.ts` 放视图，`src/types.ts` 放组件类型。支持独立导入的组件在各自目录提供 `vue.ts` 与 `react.ts`。Schema 有独立的配置时，将转换逻辑放在该组件的 `src/schema.ts`。JSON 样式只用 `className` 声明语义类名，具体规则写在应用样式表。
