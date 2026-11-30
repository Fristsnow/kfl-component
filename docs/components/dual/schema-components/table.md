# 表格 Schema

`type: "table"`

## JSON 配置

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

行操作回调收到 row 和 action。配置 cellSlot 可收到 row 和 column。虚拟滚动使用固定行高。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `rows` | 否 | `readonly Record&lt;string, unknown&gt;[]` |
| `rowsFrom` | 否 | `string` |
| `columns` | 是 | `readonly TableColumn&lt;Record&lt;string, unknown&gt;&gt;[]` |
| `rowKey` | 是 | `string` |
| `caption` | 否 | `string` |
| `emptyText` | 否 | `string` |
| `cellSlot` | 否 | `string` |
| `headerSlot` | 否 | `string` |
| `emptySlot` | 否 | `string` |
| `footerSlot` | 否 | `string` |
| `expandedSlot` | 否 | `string` |
| `actionsTitle` | 否 | `string` |
| `selectable` | 否 | `boolean` |
| `selectionAction` | 否 | `string` |
| `pageSize` | 否 | `number` |
| `height` | 否 | `number` |
| `scrollWidth` | 否 | `number` |
| `fixedHeader` | 否 | `boolean` |
| `virtual` | 否 | `boolean \| { rowHeight?: number; overscan?: number; }` |
| `actions` | 否 | `readonly (TableAction & { action?: string; })[]` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
