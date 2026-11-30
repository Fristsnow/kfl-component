# 下拉菜单 Schema

`type: "dropdown"`

## JSON 配置

```json
{
  "type": "dropdown",
  "label": "数据操作",
  "items": [
    {
      "id": "preview",
      "label": "预览"
    },
    {
      "id": "archive",
      "label": "归档"
    }
  ],
  "action": "recordControl"
}
```

在 actions 中注册 recordControl。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `items` | 是 | `readonly Omit&lt;Item, "children"&gt;[]` |
| `action` | 是 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
