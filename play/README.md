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
| `/tools/reports/summary` | 自动识别的三级页面，在菜单「工具 → 报表 → 汇总」中打开 |
| `/hhh` | 独立示例页 |

路由配置集中在 [src/routes.json](src/routes.json)。[src/router.ts](src/router.ts) 从 JSON 和页面组件生成路由与菜单，[src/views/index.vue](src/views/index.vue) 渲染菜单和子路由。

例如，在 `src/views/about/team/index.vue` 添加页面后，可以访问 `/about/team`，菜单也会按目录自动分组。在 `src/routes.json` 中可以自定义标题、重定向或布局。使用方式见 [Vue 和 React 路由指南](../docs/components/router/index.md)。

## 验证

在仓库根目录运行以下命令，检查路由行为并构建示例。

```sh
pnpm --filter @kfl-ui/utils test
pnpm -C play build
```
