# 分割面板 Schema

`type: "splitter"`

## JSON 配置

```json
{
  "type": "splitter",
  "label": "第一面板宽度",
  "defaultValue": 45,
  "first": {
    "type": "text",
    "text": "面板一"
  },
  "second": {
    "type": "text",
    "text": "面板二"
  },
  "changeAction": "recordControl"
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
| `first` | 是 | `SchemaContent` |
| `second` | 是 | `SchemaContent` |
| `value` | 否 | `number` |
| `defaultValue` | 否 | `number` |
| `min` | 否 | `number` |
| `max` | 否 | `number` |
| `vertical` | 否 | `boolean` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
