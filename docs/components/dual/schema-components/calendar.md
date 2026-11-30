# 日历 Schema

`type: "calendar"`

## JSON 配置

```json
{
  "type": "calendar",
  "anchorId": "component-calendar",
  "label": "交付日期",
  "defaultValue": "2026-11-30",
  "changeAction": "recordControl"
}
```

日期格式为 YYYY-MM-DD。changeAction 收到日期字符串。

在 actions 中注册 recordControl。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `value` | 否 | `string` |
| `defaultValue` | 否 | `string` |
| `min` | 否 | `string` |
| `max` | 否 | `string` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
