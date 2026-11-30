# 轮播 Schema

`type: "carousel"`

## JSON 配置

```json
{
  "type": "carousel",
  "label": "项目阶段",
  "loop": true,
  "changeAction": "recordControl",
  "items": [
    {
      "id": "plan",
      "label": "计划",
      "content": {
        "type": "alert",
        "title": "计划阶段",
        "tone": "info"
      }
    },
    {
      "id": "check",
      "label": "验收",
      "content": {
        "type": "alert",
        "title": "验收阶段",
        "tone": "success"
      }
    }
  ]
}
```

在 actions 中注册 recordControl。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `items` | 是 | `readonly { id: string; label: string; content: SchemaContent; }[]` |
| `index` | 否 | `number` |
| `defaultIndex` | 否 | `number` |
| `loop` | 否 | `boolean` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
