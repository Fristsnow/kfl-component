# 弹性布局 Schema

`type: "flex"`

## JSON 配置

```json
{
  "type": "flex",
  "gap": 12,
  "wrap": true,
  "children": [
    {
      "type": "tag",
      "label": "待处理"
    },
    {
      "type": "tag",
      "label": "已完成"
    }
  ]
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `children` | 是 | `readonly SchemaContent[]` |
| `gap` | 否 | `number` |
| `direction` | 否 | `"row" \| "column"` |
| `wrap` | 否 | `boolean` |
| `justify` | 否 | `"start" \| "center" \| "end" \| "between"` |
| `align` | 否 | `"start" \| "center" \| "end" \| "stretch"` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
