# 日期时间选择 Schema

`type: "dateTimePicker"`

## JSON 配置

```json
{
  "type": "dateTimePicker",
  "label": "计划发布时间",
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
| `value` | 否 | `string` |
| `defaultValue` | 否 | `string` |
| `min` | 否 | `string` |
| `max` | 否 | `string` |
| `disabled` | 否 | `boolean` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
