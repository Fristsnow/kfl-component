# 标签 Schema

`type: "tag"`

## JSON 配置

```json
{
  "type": "tag",
  "label": "Mock",
  "tone": "info"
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
| `tone` | 否 | `Tone` |
| `closable` | 否 | `boolean` |
| `closeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
