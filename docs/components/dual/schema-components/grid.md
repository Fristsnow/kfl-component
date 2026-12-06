# 网格布局 Schema

`type: "grid"`

## JSON 配置

```json
{
  "type": "grid",
  "minWidth": 220,
  "gap": 16,
  "children": [
    {
      "type": "text",
      "text": "第一列"
    },
    {
      "type": "text",
      "text": "第二列"
    }
  ]
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `children` | 是 | `readonly SchemaContent[]` |
| `minWidth` | 否 | `number` |
| `gap` | 否 | `number` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
