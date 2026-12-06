# 面包屑 Schema

`type: "breadcrumb"`

## JSON 配置

```json
{
  "type": "breadcrumb",
  "items": [
    {
      "label": "测试项目",
      "href": "/components"
    },
    {
      "label": "组件展台"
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
| `items` | 是 | `readonly { label: string; href?: string; }[]` |
| `separator` | 否 | `string` |
| `label` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
