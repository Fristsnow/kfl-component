# 图标 Schema

`type: "icon"`

## JSON 配置

```json
{
  "type": "icon",
  "name": "check",
  "label": "完成",
  "size": 24
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `name` | 是 | `"info" \| "warning" \| "check" \| "close" \| "add" \| "remove" \| "left" \| "right" \| "up" \| "down" \| "more"` |
| `label` | 否 | `string` |
| `size` | 否 | `number` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
