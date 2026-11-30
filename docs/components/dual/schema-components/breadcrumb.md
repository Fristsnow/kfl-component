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
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `items` | 是 | `readonly { label: string; href?: string; }[]` |
| `separator` | 否 | `string` |
| `label` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
