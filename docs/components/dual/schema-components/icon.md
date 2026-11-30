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
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `name` | 是 | `"info" \| "warning" \| "check" \| "close" \| "add" \| "remove" \| "left" \| "right" \| "up" \| "down" \| "more"` |
| `label` | 否 | `string` |
| `size` | 否 | `number` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
