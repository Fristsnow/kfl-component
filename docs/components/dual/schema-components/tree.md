# 树 Schema

`type: "tree"`

## JSON 配置

```json
{
  "type": "tree",
  "label": "目录",
  "defaultExpanded": [
    "root"
  ],
  "items": [
    {
      "id": "root",
      "label": "项目",
      "children": [
        {
          "id": "docs",
          "label": "文档"
        }
      ]
    }
  ],
  "changeAction": "selectNode"
}
```

在 actions 中注册 selectNode。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `items` | 是 | `readonly Item[]` |
| `selected` | 否 | `string` |
| `defaultSelected` | 否 | `string` |
| `defaultExpanded` | 否 | `readonly string[]` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
