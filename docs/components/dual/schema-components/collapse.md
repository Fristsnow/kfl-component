# 折叠面板 Schema

`type: "collapse"`

## JSON 配置

```json
{
  "type": "collapse",
  "accordion": true,
  "defaultOpen": [
    "overview"
  ],
  "changeAction": "recordControl",
  "items": [
    {
      "id": "overview",
      "label": "概览摘要",
      "content": "折叠面板支持 JSON 内容与插槽。"
    },
    {
      "id": "details",
      "label": "更多详情",
      "content": {
        "type": "slot",
        "name": "catalogDetail",
        "fallback": "没有设置插槽。"
      }
    }
  ]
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
| `items` | 是 | `readonly { id: string; label: string; content: SchemaContent; disabled?: boolean; }[]` |
| `defaultOpen` | 否 | `readonly string[]` |
| `accordion` | 否 | `boolean` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
