# 步骤条 Schema

`type: "steps"`

## JSON 配置

```json
{
  "type": "steps",
  "items": [
    {
      "label": "提交",
      "description": "填写配置"
    },
    {
      "label": "验收",
      "description": "确认结果"
    },
    {
      "label": "发布",
      "disabled": true
    }
  ],
  "action": "recordControl",
  "vertical": true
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
| `items` | 是 | `readonly { label: string; description?: string; disabled?: boolean; }[]` |
| `current` | 否 | `number` |
| `action` | 否 | `string` |
| `vertical` | 否 | `boolean` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
