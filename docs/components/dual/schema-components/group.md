# 分组 Schema

`type: "group"`

## JSON 配置

```json
{
  "type": "group",
  "layout": "inline",
  "children": [
    {
      "type": "text",
      "text": "当前状态"
    },
    {
      "type": "tag",
      "label": "完成",
      "tone": "success"
    }
  ]
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `children` | 是 | `readonly SchemaNode[]` |
| `layout` | 否 | `"stack" \| "inline"` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
