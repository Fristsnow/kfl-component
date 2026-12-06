# 排版文本 Schema

`type: "typography"`

## JSON 配置

```json
{
  "type": "typography",
  "as": "strong",
  "text": "按计划交付"
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `text` | 是 | `string` |
| `as` | 否 | `"p" \| "h2" \| "h3" \| "strong" \| "small" \| "code"` |
| `tone` | 否 | `Tone` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
