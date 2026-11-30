# 过渡 Schema

`type: "transition"`

## JSON 配置

```json
{
  "type": "transition",
  "showFrom": "detailsOpen",
  "effect": "collapse",
  "duration": 240,
  "children": "详情内容"
}
```

在 data 中提供 detailsOpen。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `effect` | 否 | `"collapse" \| "fade" \| "slide"` |
| `duration` | 否 | `number` |
| `show` | 否 | `boolean` |
| `showFrom` | 否 | `string` |
| `children` | 是 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
