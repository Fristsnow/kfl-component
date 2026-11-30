# 复选框 Schema

`type: "checkbox"`

## JSON 配置

```json
{
  "type": "checkbox",
  "label": "接收发布提醒",
  "defaultChecked": true,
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
| `checked` | 否 | `boolean` |
| `defaultChecked` | 否 | `boolean` |
| `disabled` | 否 | `boolean` |
| `indeterminate` | 否 | `boolean` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
