# 进度条 Schema

`type: "progress"`

## JSON 配置

```json
{
  "type": "progress",
  "value": 72,
  "tone": "success",
  "label": "更新进度"
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `value` | 是 | `number` |
| `max` | 否 | `number` |
| `label` | 否 | `string` |
| `tone` | 否 | `Tone` |
| `showValue` | 否 | `boolean` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
