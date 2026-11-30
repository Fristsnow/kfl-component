# 徽标 Schema

`type: "badge"`

## JSON 配置

```json
{
  "type": "badge",
  "value": 128,
  "max": 99,
  "label": "未读通知",
  "children": {
    "type": "avatar",
    "name": "林文",
    "src": "/missing-avatar.png",
    "size": 48
  }
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `value` | 否 | `string \| number` |
| `max` | 否 | `number` |
| `dot` | 否 | `boolean` |
| `tone` | 否 | `Tone` |
| `label` | 否 | `string` |
| `children` | 否 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
