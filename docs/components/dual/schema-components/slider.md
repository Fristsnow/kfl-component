# 滑块 Schema

`type: "slider"`

## JSON 配置

```json
{
  "type": "slider",
  "label": "调整可见范围",
  "min": 0,
  "max": 100,
  "step": 10,
  "defaultValue": 40,
  "changeAction": "recordControl"
}
```

在 actions 中注册 recordControl。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `label` | 是 | `string` |
| `min` | 否 | `number` |
| `max` | 否 | `number` |
| `step` | 否 | `number` |
| `defaultValue` | 否 | `number` |
| `value` | 否 | `number` |
| `disabled` | 否 | `boolean` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
