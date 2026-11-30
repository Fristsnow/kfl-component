# 选项卡 Schema

`type: "tabs"`

## JSON 配置

```json
{
  "type": "tabs",
  "defaultActiveId": "intro",
  "items": [
    {
      "id": "intro",
      "label": "概览",
      "content": "任务概览"
    },
    {
      "id": "detail",
      "label": "详情",
      "content": {
        "type": "slot",
        "name": "details"
      }
    }
  ]
}
```

每项 content 支持文本、Schema 或插槽节点。切换时 changeAction 收到当前选项 ID。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `items` | 是 | `readonly { id: string; label: string; disabled?: boolean; content?: SchemaContent; }[]` |
| `activeIdFrom` | 否 | `string` |
| `defaultActiveId` | 否 | `string` |
| `changeAction` | 否 | `string` |
| `panelSlot` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
