# 描述列表 Schema

`type: "descriptions"`

## JSON 配置

```json
{
  "type": "descriptions",
  "label": "项目数据",
  "columns": 2,
  "items": [
    {
      "label": "环境",
      "content": "本地开发"
    },
    {
      "label": "数据来源",
      "content": {
        "type": "tag",
        "label": "Mock",
        "tone": "info"
      }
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
| `label` | 是 | `string` |
| `items` | 是 | `readonly { label: string; content: SchemaContent; }[]` |
| `columns` | 否 | `number` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
