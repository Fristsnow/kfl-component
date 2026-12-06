<script setup>
import DualDemo from '../../.vitepress/demos/DualDemo.vue'
</script>

# Table 表格

适合展示结构一致的数据。提供横向滚动、列标题、空状态和自定义单元格。

## 在线示例

<DualDemo demo="table" />

## Vue

```vue
<script setup lang="ts">
import { Table } from 'kfl-ui/vue'
import 'kfl-ui/styles.css'
const rows = [{ id: 1, name: '任务 A', done: true }]
const columns = [{ key: 'name', title: '任务' }, { key: 'done', title: '状态' }] as const
</script>

<template>
  <Table :rows="rows" :columns="columns" :row-key="row => row.id" caption="任务列表">
    <template #cell="{ row, column }">
      <strong v-if="column.key === 'done'">{{ row.done ? '已完成' : '待处理' }}</strong>
      <span v-else>{{ row.name }}</span>
    </template>
  </Table>
</template>
```

## React

```tsx
import { Table } from 'kfl-ui/react'
import 'kfl-ui/styles.css'

const rows = [{ id: 1, name: '任务 A', done: true }]
const columns = [{ key: 'name', title: '任务' }, { key: 'done', title: '状态' }] as const

export default function Example() {
  return <Table rows={rows} columns={columns} rowKey={row => row.id} caption="任务列表"
    renderCell={(row, column) => column.key === 'done'
      ? <strong>{row.done ? '已完成' : '待处理'}</strong>
      : row.name}
  />
}
```

## API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `rows` | `readonly Row[]` | 数据行，必填 |
| `columns` | `readonly TableColumn<Row>[]` | 列定义，必填。包含 `key`、`title` 和可选 CSS 宽度 `width` |
| `rowKey` | `(row) => string \| number` | 必填，返回稳定且唯一的行 ID |
| `caption` | `string` | 表格标题 |
| `emptyText` | `string` | 默认「暂无数据」 |
| `renderCell` | `(row, column) => 内容` | 自定义单元格。Vue 也可使用 `#cell="{ row, column }"` |

默认按列的 `key` 取值并转成文本，空值显示为空白。分页和排序可在应用中完成，再将当前结果传给 `rows`。


## 排序、分页与操作列

- 列配置添加 `sortable: true` 后，可点击列标题切换排序。
- 设置 `pageSize` 后显示分页，排序作用于全量数据。
- `actions` 配置操作列按钮，`actionsTitle` 设置列名。独立使用 Table 时用 `onAction(id, row)` 接收操作，JSON 配置用动作名称绑定到 `Schema` 的动作映射。

完整配置见 [JSON 配置渲染](./schema)。

## 固定表头、列和虚拟滚动

```json
{
  "type": "table",
  "rowsFrom": "tasks",
  "rowKey": "id",
  "height": 368,
  "scrollWidth": 740,
  "fixedHeader": true,
  "virtual": { "rowHeight": 48, "overscan": 4 },
  "selectable": true,
  "selectionAction": "setSelection",
  "columns": [
    { "key": "title", "title": "任务", "width": "240px", "fixed": "left", "sortable": true },
    { "key": "done", "title": "状态", "filters": [{ "label": "已完成", "value": "true" }] }
  ]
}
```

- `height` 是滚动区最大高度，单位 px。启用 `virtual` 时仅渲染可视行和缓冲行，默认行高 48 px，缓冲 4 行。虚拟模式下，自定义单元格应适应固定行高。
- `scrollWidth` 设置表格最小宽度，可启用横向滚动。固定列的宽度用 px 指定，左固定列放在可配置列的前面，右固定列放在后面。
- 筛选比较字段的字符串值。选择框支持单行和当前页全选，`selectionAction` 会收到所选行键数组。
- 配置可通过 `headerSlot`、`cellSlot`、`emptySlot`、`footerSlot`、`expandedSlot` 定制内容。展开行用于普通滚动模式。Vue 直用 Table 时可使用 `header`、`cell`、`empty`、`footer`、`expanded` 插槽，React 可提供对应的 `renderHeader`、`renderCell`、`renderEmpty`、`renderFooter`、`renderExpanded`。

<!-- Schema component example -->
## Schema 配置示例

```json
{
  "type": "table",
  "rowKey": "id",
  "rows": [
    {
      "id": 1,
      "task": "检查配置"
    }
  ],
  "columns": [
    {
      "key": "task",
      "title": "任务",
      "sortable": true
    }
  ],
  "fixedHeader": true,
  "height": 300,
  "virtual": {
    "rowHeight": 48
  },
  "actions": [
    {
      "id": "edit",
      "label": "编辑",
      "action": "editTask"
    }
  ]
}
```

 [完整 Schema 字段](./schema-components/table)。
