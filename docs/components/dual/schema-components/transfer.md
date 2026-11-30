# 穿梭框 Schema

`type: "transfer"`

## JSON 配置

```json
{
  "type": "transfer",
  "label": "验收范围",
  "options": [
    {
      "value": "api",
      "label": "接口验收"
    },
    {
      "value": "docs",
      "label": "组件文档"
    },
    {
      "value": "release",
      "label": "发布检查",
      "disabled": true
    }
  ],
  "defaultValue": [
    "docs"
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
| `options` | 是 | `readonly Choice[]` |
| `value` | 否 | `readonly string[]` |
| `defaultValue` | 否 | `readonly string[]` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
