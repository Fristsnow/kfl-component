# JSON 配置渲染

`Schema` 读取 JSON 配置、运行时数据和动作映射。七种组件可以在同一份配置内嵌套。测试项目的完整配置位于 `play/src/json`。

## 一行挂载

```vue
<script setup lang="ts">
import { Schema, type SchemaNode, type SchemaActions } from 'kfl-ui/vue'
import 'kfl-ui/styles.css'
import raw from './task-table.json'

const config = raw as SchemaNode
const data = { tasks: [{ id: 1, title: '发布文档' }, { id: 2, title: '设计评审' }] }
const actions: SchemaActions = { editTask: ({ row }) => console.log('编辑', row?.id) }
</script>

<template>
  <Schema :config="config" :data="data" :actions="actions" />
</template>
```

```tsx
import { Schema, type SchemaActions, type SchemaNode } from 'kfl-ui/react'
import 'kfl-ui/styles.css'
import raw from './task-table.json'

const config = raw as SchemaNode
const data = { tasks: [{ id: 1, title: '发布文档' }, { id: 2, title: '设计评审' }] }
const actions: SchemaActions = { editTask: ({ row }) => console.log('编辑', row?.id) }

export default function TaskTable() {
  return <Schema config={config} data={data} actions={actions} />
}
```

对应的 `task-table.json`：

```json
{
  "type": "table",
  "caption": "任务列表",
  "rowsFrom": "tasks",
  "rowKey": "id",
  "pageSize": 10,
  "columns": [
    { "key": "title", "title": "任务", "sortable": true }
  ],
  "actionsTitle": "操作",
  "actions": [
    { "id": "edit", "label": "编辑", "variant": "primary", "action": "editTask" }
  ]
}
```

点击可排序列可在升序与降序间切换。数字按数值比较，文本按本地顺序比较，空值排在末尾。开启分页时先对全量数据排序再分页，重新排序会回到第一页。每条数据用 `rowKey` 指定的字段提供稳定且唯一的 ID。操作列由组件渲染，动作函数会收到 `{ row, action, node, data }`。按钮可配置 `id`、`label`、`variant`（`default`、`primary`、`danger`）、`disabled` 和动作名称 `action`。省略 `action` 时使用 `id` 查找动作。

## 配置节点

| `type` | 配置 |
| --- | --- |
| `table` | `columns`、`rowKey`、`rows` 或 `rowsFrom`、`pageSize`、`caption`、`emptyText`、`actions`、`actionsTitle`、`cellSlot` |
| `form` | `fields`、`values`、`valuesFrom`、`changeAction`、`submitAction`、`submitText`。省略 `valuesFrom` 时由 Schema 保存编辑值，`values` 用作初始值 |
| `overlay` | `title`、`titleFrom`、`variant`、`open` 或 `openFrom`、`changeAction`、`closeOnBackdrop`、`children`、`footer` |
| `image` | `src`、`alt`、`fallbackSrc`、`width`、`height`、`fit`、`loading` |
| `asyncButton` | `label`、`action`、`errorAction`、`pendingText`、`errorText`、`disabled` 或 `disabledFrom` |
| `waterfall` | `children`、`minColumnWidth`、`gap` |
| `tabs` | `items`、`defaultActiveId`、`activeIdFrom`、`changeAction`、`panelSlot`。选项的 `content` 可嵌套其他节点 |
| `group` | `children` 节点数组，`layout` 可取 `stack` 或 `inline` |
| `button` | `label`、`action`、`disabled` 或 `disabledFrom` |
| `text` | `text`、`bind` |
| `slot` | `name`、`fallback` |

组件配置可用 `key` 标识。会增删或重新排序的列表节点应提供稳定的 `key`。带 `From` 的属性以及 `text.bind` 通过名称读取 `data` 的顶层字段。JSON 里用字符串引用动作，JavaScript 或 TypeScript 中用 `actions` 注册函数。表单编辑、提交、弹窗开关和 Tabs 切换的结果通过动作上下文中的 `value` 传递。应用可用接收到的值更新自己的响应式状态。异步操作应返回 Promise，失败时让 Promise 拒绝，组件会显示错误提示。

## 插槽

`table.cellSlot` 的参数包含 `row` 和 `column`，`tabs.panelSlot` 的参数包含当前面板 `id`。通用 `slot` 节点可以放到弹窗正文、页脚、Tabs 面板或瀑布流里。所有插槽都能读取 `node` 和 `data`。

例如给表格 JSON 加上 `"cellSlot": "taskCell"` 后，可以在 Vue 中声明同名插槽：

```vue
<Schema :config="config" :data="data" :actions="actions">
  <template #taskCell="{ row, column }">
    <strong>{{ row[column.key] }}</strong>
  </template>
</Schema>
```

React 使用 `slots` 对象；有自定义内容时仍可只挂载一行：

```tsx
const slots = {
  taskCell: ({ row, column }: SchemaSlotContext) =>
    row && column ? <strong>{String(row[column.key] ?? '')}</strong> : null,
}
return <Schema config={config} data={data} actions={actions} slots={slots} />
```

`SchemaSlotContext` 可从 `kfl-ui/react` 或 `kfl-ui/vue` 导入。


## 高级配置

- 表格滚动、固定列和插槽参见 [Table 表格](./table#固定表头-列和虚拟滚动)。
- 瀑布流使用 `loadAction`、`pageSize`、`itemSlot` 加载分页数据，参见 [Waterfall 瀑布流](./waterfall)。
- 使用 `transition` 节点包裹任意内容，参见 [Transition 过渡](./transition)。
- 测试项目的 240 条任务和分页卡片由本地 mock 生成，无需启动后端。


查看 [配置组件](./config-components) 获取基础布局、展示反馈、导航、输入控件和树形选择的配置字段。测试项目的「组件展台」包含可直接操作的 JSON 示例。


每个节点可通过 `className` 声明语义类名，样式规则和主题变量写在外部 CSS 或 Sass 中。见 [样式作用域](./schema-styles)。
