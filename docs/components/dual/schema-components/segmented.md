# 分段控制 Schema

`type: "segmented"`

## JSON 配置

```json
{
  "type": "segmented",
  "label": "排序偏好",
  "options": [
    {
      "value": "recent",
      "label": "最近"
    },
    {
      "value": "priority",
      "label": "优先"
    }
  ],
  "changeAction": "recordControl"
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
| `options` | 是 | `readonly Option[]` |
| `defaultValue` | 否 | `string` |
| `value` | 否 | `string` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
