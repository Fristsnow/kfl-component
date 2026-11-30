# 按钮 Schema

`type: "button"`

## JSON 配置

```json
{
  "type": "button",
  "label": "刷新",
  "action": "refresh"
}
```

在 actions 中注册 refresh。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `label` | 是 | `string` |
| `action` | 是 | `string` |
| `disabled` | 否 | `boolean` |
| `disabledFrom` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
