# 列表 Schema

`type: "list"`

## JSON 配置

```json
{
  "type": "list",
  "label": "变更记录",
  "items": [
    {
      "id": "a",
      "title": "更新组件",
      "description": "通过 JSON 增加输入控件。"
    },
    {
      "id": "b",
      "title": "验证体验",
      "description": "覆盖键盘及鼠标操作。"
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
| `label` | 是 | `string` |
| `items` | 是 | `readonly { id: string; title: string; description?: string; content?: SchemaContent; }[]` |
| `emptyText` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
