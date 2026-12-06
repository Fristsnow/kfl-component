# KFL-UI Vue 示例

在仓库根目录安装依赖并启动示例，访问终端输出的本地地址。

```sh
pnpm install
pnpm dev
```

## 示例路由

| 路径 | 页面 |
| --- | --- |
| `/` | 跳转到 `/components` |
| `/components` | 组件展台 |
| `/tools` | 工具页，与组件展台共用首页布局 |
| `/hhh` | 独立示例页 |

路由配置集中在 [src/routes.json](src/routes.json)。[src/main.ts](src/main.ts) 加载 JSON 和页面组件，[src/views/index.vue](src/views/index.vue) 提供首页布局及子路由的渲染出口。

例如，在 `src/views/about/index.vue` 添加一个页面后，可以直接访问 `/about`。需要调整它的路径、标题或嵌套关系时，修改 `src/routes.json`。使用方式见 [Vue 和 React 路由指南](../docs/components/router/index.md)。

## 验证

在仓库根目录运行以下命令，检查路由行为并构建示例。

```sh
pnpm --filter @kfl-ui/utils test
pnpm -C play build
```
