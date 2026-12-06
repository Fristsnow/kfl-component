# 页内锚点 Schema

`type: "anchor"`

## JSON 配置

```json
{
  "type": "anchor",
  "items": [
    {
      "id": "component-calendar",
      "label": "跳到日历"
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
| `label` | 否 | `string` |
| `items` | 是 | `readonly { id: string; label: string; }[]` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
